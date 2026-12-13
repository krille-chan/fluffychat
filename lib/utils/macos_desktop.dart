import 'dart:async';

import 'package:fluffychat/config/setting_keys.dart';
import 'package:fluffychat/l10n/l10n.dart';
import 'package:fluffychat/utils/notifications/notification_background_handler.dart';
import 'package:fluffychat/utils/platform_infos.dart';
import 'package:fluffychat/widgets/fluffy_chat_app.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:matrix/matrix.dart';

const macosMessageCategory = 'message';

DarwinInitializationSettings macosNotificationSettings(L10n l10n) =>
    DarwinInitializationSettings(
      notificationCategories: [messageNotificationCategory(l10n)],
    );

abstract class MacosDesktop {
  static const _channel = MethodChannel('hairychat/macos');
  static const _keepRunningKey = 'chat.hairy.macos_keep_running';
  static const _launchAtLoginKey = 'chat.hairy.macos_launch_at_login';

  static final ValueNotifier<int> searchRequests = ValueNotifier(0);

  static bool _initialized = false;
  static int _badge = -1;

  static bool get keepRunning =>
      AppSettings.store.getBool(_keepRunningKey) ?? true;

  static Future<void> setKeepRunning(bool value) async {
    await AppSettings.store.setBool(_keepRunningKey, value);
    await _invoke('setKeepRunning', value);
  }

  static Future<bool> get launchAtLogin async =>
      await _invoke<bool>('getLaunchAtLogin') ?? false;

  static Future<bool> setLaunchAtLogin(bool value) async {
    await _invoke('setLaunchAtLogin', value);
    final enabled = await launchAtLogin;
    await AppSettings.store.setBool(_launchAtLoginKey, enabled);
    return enabled;
  }

  static Future<void> showWindow() => _invoke('showWindow');

  static void init() {
    if (!PlatformInfos.isMacOS || _initialized) return;
    _initialized = true;
    _channel.setMethodCallHandler((call) async {
      if (call.method != 'menu') return;
      final router = FluffyChatApp.router;
      switch (call.arguments) {
        case 'settings':
          router.go('/rooms/settings');
        case 'newChat':
          router.go('/rooms/newprivatechat');
        case 'search':
          router.go('/rooms');
          searchRequests.value++;
      }
    });
    _invoke('setKeepRunning', keepRunning);
  }

  static void updateBadge(Iterable<Client> clients) {
    if (!PlatformInfos.isMacOS) return;
    var count = 0;
    for (final client in clients) {
      for (final room in client.rooms) {
        if (room.membership == Membership.join) count += room.notificationCount;
        if (room.membership == Membership.invite) count++;
      }
    }
    if (count == _badge) return;
    _badge = count;
    _invoke('setBadge', count);
  }

  static Future<T?> _invoke<T>(String method, [Object? arguments]) async {
    try {
      return await _channel.invokeMethod<T>(method, arguments);
    } catch (e, s) {
      Logs().w('macOS desktop call $method failed', e, s);
      return null;
    }
  }
}
