// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:fluffychat/widgets/adaptive_dialogs/dialog_text_field.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

import '../utils/fluffy_chat_tester.dart';
import 'auth_flows.dart';
import 'chat_flows.dart';

Future<void> chatListActions(WidgetTester widgetTester) => widgetTester
    .startFluffyChatTest()
    .then((tester) => tester._chatListActions());

extension on FluffyChatTester {
  Future<void> _chatListActions() async {
    await ensureLoggedIn();
    await ensureGroupChatCreated();
    const chat = ChatFlows.groupChatName;

    // Search:
    await enterText(TextField, 'Group');
    await waitFor(chat);
    await enterText(TextField, 'Nothing matches this');
    await waitUntilGone(chat);
    await tapOn(find.byTooltip('Cancel'));
    await waitFor(chat);

    // Mute and unmute:
    await longPressOn(chat);
    await tapOn('Mute chat');
    await waitFor(Icons.notifications_off_outlined);
    await longPressOn(chat);
    await tapOn('Unmute chat');
    await waitUntilGone(Icons.notifications_off_outlined);

    // Pin and unpin:
    await longPressOn(chat);
    await tapOn('Pin');
    await waitFor(Icons.push_pin);
    await longPressOn(chat);
    await tapOn('Unpin');
    await waitUntilGone(Icons.push_pin);

    // Mark as unread and read:
    await tapOn('Unread');
    await waitUntilGone(chat);
    await tapOn('All');
    await longPressOn(chat);
    await tapOn('Mark as unread');
    await Future.delayed(const Duration(seconds: 1));
    await tapOn('Unread');
    await waitFor(chat);
    await longPressOn(chat);
    await tapOn('Mark as read');
    await waitUntilGone(chat);
    await tapOn('All');

    // Low priority:
    await longPressOn(chat);
    await tapOn('Set low priority');
    await waitFor(Icons.low_priority);
    await longPressOn(chat);
    await tapOn('Unset low priority');
    await waitUntilGone(Icons.low_priority);

    // Tags:
    await longPressOn(chat);
    await tapOn('Add tag');
    await enterText(DialogTextField, 'Work');
    await tapOn('Ok');
    await Future.delayed(const Duration(seconds: 1));
    await tapOn('Work');
    await waitFor(chat);
    await longPressOn(chat);
    await tapOn('Remove tag');
    await waitUntilGone('Work');
  }
}
