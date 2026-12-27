/**
 * Flutter Local Notifications - Service Worker
 * 
 * This service worker handles notification clicks for the flutter_local_notifications_web plugin.
 * It enables notifications to work even when the Flutter app is closed or in the background.
 * 
 * HOW IT WORKS:
 * 1. When a notification is clicked, the browser triggers a 'notificationclick' event
 * 2. This service worker intercepts that event and checks if the app is already open
 * 3. If the app is open, it sends the notification data via postMessage()
 * 4. If the app is closed, it opens the app with notification details as URL query parameters
 * 
 * CUSTOMIZATION:
 * - To change the URL opened when clicking notifications, modify the `url` variable in _handleNotif()
 * - To add custom notification handling logic, extend the _handleNotif() function
 * - To handle additional notification actions, check the `event.action` property
 * 
 * IMPORTANT NOTES:
 * - This file is automatically registered by the plugin during initialization
 * - The service worker must be served from the root of your domain for security reasons
 * - Changes to this file require re-registering the service worker (clear browser cache or increment version)
 */

'use strict';

const appRoot = new URL(self.location.href.split('assets/packages/')[0]);

// Handles a clicked notification.
//
// If an app tab is open, focuses it and sends the details via postMessage().
// Otherwise, opens the app with the details as query parameters.
async function _handleNotif(event) {
  let appClients = (await clients.matchAll({ type: 'window', includeUncontrolled: true }))
    // Path only: clients are same-origin. The added '/' also matches `/app` for `/app/`.
    .filter(client => (new URL(client.url).pathname + '/').startsWith(appRoot.pathname));

  // Extract reply text if available (Chrome-only feature for text input actions)
  // Note: event.reply is only available in Chrome and only for text input actions
  let reply = '';
  if (event.reply !== undefined && event.reply !== null) {
    reply = event.reply;
  }

  let message = {
    id: event.notification.tag,
    payload: event.notification.data?.payload || '',
    action: event.action || '',
    reply: reply,
  };

  if (appClients.length == 0) {
    let url = `${appRoot.href}?notification_id=${encodeURIComponent(message.id)}`
      + `&notification_payload=${encodeURIComponent(message.payload)}`
      + `&notification_action=${encodeURIComponent(message.action)}`
      + `&notification_reply=${encodeURIComponent(message.reply)}`;
    await clients.openWindow(url);
  } else {
    let client = appClients[0];
    try {
      await client.focus();
    } catch (_) {
      // Still deliver the click if the browser rejects focus.
    }
    await client.postMessage(message);
  }

  // Close the notification after handling
  event.notification.close();
}

// waitUntil keeps the worker alive until the click is handled.
self.addEventListener("notificationclick", event => event.waitUntil(_handleNotif(event)));

// Normally, a service worker only takes effect the _next_ time it is installed.
// These next lines make sure it takes effect the first time.
self.addEventListener("install", event => { self.skipWaiting(); });
self.addEventListener("activate", event => { event.waitUntil(clients.claim()); });

