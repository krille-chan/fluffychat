// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

import '../utils/fluffy_chat_tester.dart';
import 'auth_flows.dart';
import 'chat_flows.dart';

Future<void> settings(WidgetTester widgetTester) =>
    widgetTester.startFluffyChatTest().then((tester) => tester._settings());

extension on FluffyChatTester {
  Future<void> toggleChatSetting(String title) async {
    await tapOn(Key('accounts_and_settings_buttons'));
    await tapOn('Settings');
    await tapOn('Chat');
    await scrollUntilVisible(title);
    await tapOn(title);
    await goBack();
    await goBack();
  }

  Future<void> _settings() async {
    await ensureLoggedIn();
    await ensureGroupChatCreated();

    // Redact a message:
    await tapOn(ChatFlows.groupChatName);
    await sendMessage('Delete me');
    await longPressOn('Delete me');
    await tapOn(find.byTooltip('Redact message'));
    await tapOn('Remove');
    await waitFor(find.textContaining('Redacted by'));
    await sendMessage('Still visible');
    await goBack();

    // Hide redacted messages:
    await toggleChatSetting('Hide redacted messages');
    await tapOn(ChatFlows.groupChatName);
    await waitFor('Still visible');
    await waitUntilGone(find.textContaining('Redacted by'));
    await goBack();
    await toggleChatSetting('Hide redacted messages');
  }
}
