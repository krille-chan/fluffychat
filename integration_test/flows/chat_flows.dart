// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:fluffychat/pages/chat_list/chat_list.dart';
import 'package:fluffychat/widgets/chat_settings_popup_menu.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

import '../utils/fluffy_chat_tester.dart';
import 'auth_flows.dart';

Future<void> archiveChats(WidgetTester widgetTester) =>
    widgetTester.startFluffyChatTest().then((tester) => tester._archiveChats());

extension ChatFlows on FluffyChatTester {
  static const String groupChatName = 'Test Group 01';

  Future<void> ensureGroupChatCreated() async {
    if (await isVisible(groupChatName)) return;
    await tapOn(FloatingActionButton);
    await tapOn('Create group');
    await enterText(TextField, groupChatName);
    await scrollUntilVisible('Create a group and invite users');
    await tapOn('Create a group and invite users');
    await waitFor('Invite contact');
    await goBack();
    await goBack();
  }

  Future<void> sendMessage(String text, {bool confirmTrust = false}) async {
    await enterText(Key('chat_input_field'), text);
    await tapOn(Key('send_button'));
    // Trust the crypto identity of a new contact:
    if (confirmTrust) await tapOn('Continue');
    await waitUntilGone(Key('send_button'));
    await waitFor(text);
  }

  Future<void> _archiveChats() async {
    await ensureLoggedIn();
    await ensureGroupChatCreated();
    await tapOn(groupChatName);
    await tapOn(ChatSettingsPopupMenu);
    await tapOn('Leave');
    await waitFor('Are you sure?');
    await tapOn('Leave');
    await waitFor(ChatList);

    await tapOn(Key('accounts_and_settings_buttons'));
    await tapOn('Archive');
    await waitFor(groupChatName);
    await tapOn('Clear archive');
    await tapOn('Yes');
    await waitUntilGone(groupChatName);
    await goBack();
  }
}
