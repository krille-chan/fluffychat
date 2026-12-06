// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

import '../data/environment_constants.dart';
import '../utils/fluffy_chat_tester.dart';
import 'auth_flows.dart';
import 'chat_flows.dart';

Future<void> directChat(WidgetTester widgetTester) =>
    widgetTester.startFluffyChatTest().then((tester) => tester._directChat());

extension on FluffyChatTester {
  Future<void> _directChat() async {
    await ensureLoggedIn();
    await ensureGroupChatCreated();

    // Bob starts a chat with Alice:
    await addAccount(username: user2Name, password: user2Pw);
    await tapOn(FloatingActionButton);
    await enterText(TextField, '@$user1Name:localhost');
    await tapOn(user1Name);
    await tapOn('Create new chat');
    await sendMessage('Hello Alice!', confirmTrust: true);
    await goBack();

    // Alice accepts and answers:
    await switchAccount(user1Name);
    await tapOn(user2Name);
    await tapOn('Accept');
    await waitFor('Hello Alice!');
    await sendMessage('Hello Bob!', confirmTrust: true);

    // Alice forwards Bob's message into the group:
    await longPressOn('Hello Alice!');
    await tapOn('Forward');
    await tapOn(ChatFlows.groupChatName);
    await tapOn(find.widgetWithText(ElevatedButton, 'Forward'));
    await tapOn(Key('ok_cancel_alert_dialog_ok_button'));
    await waitFor('Hello Alice!');
    await goBack();

    // Bob reads the answer and logs out:
    await switchAccount(user2Name);
    await tapOn(user1Name);
    await waitFor('Hello Bob!');
    await goBack();
    await logoutActiveAccount();
    await waitFor('One of your clients has been logged out');
  }
}
