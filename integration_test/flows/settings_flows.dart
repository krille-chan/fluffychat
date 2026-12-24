// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:fluffychat/widgets/adaptive_dialogs/dialog_text_field.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

import '../data/environment_constants.dart';
import '../utils/fluffy_chat_tester.dart';
import 'auth_flows.dart';
import 'chat_flows.dart';

Future<void> settings(WidgetTester widgetTester) =>
    widgetTester.startFluffyChatTest().then((tester) => tester._settings());

extension on FluffyChatTester {
  Future<void> openSettings() async {
    await tapOn(Key('accounts_and_settings_buttons'));
    await tapOn('Settings');
  }

  Future<void> toggleTwice(String title) async {
    await scrollUntilVisible(title);
    await tapOn(title);
    await tapOn(title);
  }

  Future<void> _settings() async {
    await ensureLoggedIn();
    await ensureGroupChatCreated();

    // Set a status:
    await tapOn(Key('accounts_and_settings_buttons'));
    await tapOn('Set status');
    await enterText(DialogTextField, 'Testing FluffyChat');
    await tapOn('Ok');
    await Future.delayed(const Duration(seconds: 1));
    await tapOn(Key('accounts_and_settings_buttons'));
    await tapOn('Set status');
    await waitFor('Testing FluffyChat');
    await tapOn('Cancel');

    // Change the display name and back:
    await openSettings();
    await tapOn(user1Name);
    await enterText(DialogTextField, 'Alice Tester');
    await tapOn('Ok');
    await Future.delayed(const Duration(seconds: 1));
    await tapOn('Alice Tester');
    await enterText(DialogTextField, user1Name);
    await tapOn('Ok');
    await waitFor(user1Name);

    // Style:
    await tapOn('Change your style');
    await tapOn('Dark');
    await tapOn('Light');
    await tapOn('System');
    await goBack();

    // Notifications:
    await tapOn('Notifications');
    final muteAll = find.descendant(
      of: find.widgetWithText(ListTile, 'Mute all notifications'),
      matching: find.byType(Switch),
    );
    await tapOn(muteAll);
    await tapOn(muteAll);
    await goBack();

    // Devices:
    await tapOn('Devices');
    await waitFor('This device:');
    await goBack();

    // Chat:
    await tapOn('Chat');
    for (final title in [
      'Formatted messages',
      'Hide rooms that are in a space',
      'Hide invalid or unknown message formats',
      'Send on enter',
      'Swipe right to left to reply',
      'Show thumbnails of images and videos',
      'Double-tap to react',
    ]) {
      await toggleTwice(title);
    }
    // The first one is the section header:
    final emotes = find.text('Custom emojis and stickers').last;
    await scrollUntilVisible(emotes);
    await tapOn(emotes);
    await goBack();
    await goBack();

    // Security:
    await tapOn('Security');
    await toggleTwice('Send typing notifications');
    await toggleTwice('Send read receipts');
    await tapOn('Blocked users');
    await goBack();
    await goBack();

    // Homeserver:
    await scrollUntilVisible('About localhost');
    await tapOn('About localhost');
    await waitFor('Server information:');
    await goBack();

    // About:
    await scrollUntilVisible('About');
    await tapOn('About');
    await tapOn('Close');
    await goBack();

    // Hide redacted messages:
    await tapOn(ChatFlows.groupChatName);
    await sendMessage('Delete me');
    await longPressOn('Delete me');
    await tapOn(find.byTooltip('Redact message'));
    await tapOn('Remove');
    await waitFor(find.textContaining('Redacted by'));
    await sendMessage('Still visible');
    await goBack();
    await openSettings();
    await tapOn('Chat');
    await tapOn('Hide redacted messages');
    await goBack();
    await goBack();
    await tapOn(ChatFlows.groupChatName);
    await waitFor('Still visible');
    await waitUntilGone(find.textContaining('Redacted by'));
    await goBack();
    await openSettings();
    await tapOn('Chat');
    await tapOn('Hide redacted messages');
    await goBack();
    await goBack();
  }
}
