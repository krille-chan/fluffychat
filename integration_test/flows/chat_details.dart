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

Future<void> chatDetails(WidgetTester widgetTester) =>
    widgetTester.startFluffyChatTest().then((tester) => tester._chatDetails());

extension on FluffyChatTester {
  Future<void> _chatDetails() async {
    await ensureLoggedIn();
    await ensureGroupChatCreated();
    const name = ChatFlows.groupChatName;
    const newName = 'Renamed Group';

    await tapOn(name);
    await tapOn(name);
    await waitFor('Chat details');

    // Rename and rename back:
    await tapOn(name);
    await enterText(DialogTextField, newName);
    await tapOn('Ok');
    await waitFor(newName);
    await tapOn(newName);
    await enterText(DialogTextField, name);
    await tapOn('Ok');
    await waitFor(name);

    // Set a description:
    await tapOn(find.byTooltip('Set chat description'));
    await enterText(DialogTextField, 'A group for integration tests');
    await tapOn('Ok');
    await waitFor('A group for integration tests');

    // Invite Bob:
    await scrollUntilVisible('Invite');
    await tapOn('Invite');
    await enterText(TextField, '@$user2Name:localhost');
    await tapOn('Invite');
    await waitFor('Invited');
    await goBack();
    await waitFor(find.textContaining('You invited $user2Name'));

    // Withdraw the invitation again:
    await tapOn(name);
    await scrollUntilVisible(user2Name);
    await tapOn(user2Name);
    await tapOn('Kick from chat');
    await tapOn(Key('ok_cancel_alert_dialog_ok_button'));
    await goBack();
    await waitFor(
      find.textContaining('You have withdrawn the invitation for $user2Name'),
    );
    await goBack();
  }
}
