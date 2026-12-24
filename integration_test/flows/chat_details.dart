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
    // The snack bar would block taps in the timeline even after it faded out:
    await waitFor('Chat description changed');
    await waitUntilGone('Chat description changed');

    // Invite Bob:
    await scrollUntilVisible('Invite');
    await tapOn('Invite');
    await enterText(TextField, '@$user2Name:localhost');
    await tapOn('Invite');
    await waitFor('Invited');
    await goBack();
    await waitFor(find.textContaining('You invited $user2Name'));

    // Upgrade the room, which makes Alice the owner and invites Bob again:
    await tapOn(name);
    await scrollUntilVisible('Access and visibility');
    await tapOn('Access and visibility');
    await scrollUntilVisible(Icons.upgrade_outlined);
    await tapOn(Icons.upgrade_outlined);
    await tapOn('12 (stable)');
    await tapOn('Yes');
    await tapOn('Enter new chat');
    await waitUntilGone('Enter new chat');
    await waitFor(find.textContaining('You invited $user2Name'));

    // Moderator rights:
    await tapOn(name);
    await scrollUntilVisible(user2Name);
    await tapOn(user2Name);
    await tapOn('Make moderator');
    await waitFor('Moderator');
    await tapOn(user2Name);
    await tapOn('Remove moderator rights');
    await waitUntilGone('Moderator');

    // Custom power level:
    await tapOn(user2Name);
    await tapOn('Set power level');
    await enterText(DialogTextField, '30');
    await tapOn('Set power level');
    await Future.delayed(const Duration(seconds: 1));
    await tapOn(user2Name);
    // The menu is a snapshot, so reopen it until the new level came via sync:
    for (var i = 0; i < 10 && !await isVisible(' (30)'); i++) {
      await tapOn('Set power level');
      await tapOn('Cancel');
      await tapOn(user2Name);
    }
    await waitFor(' (30)');
    await tapOn('Set power level');
    await enterText(DialogTextField, '0');
    await tapOn('Set power level');
    await Future.delayed(const Duration(seconds: 1));

    // Admin rights:
    await tapOn(user2Name);
    await tapOn('Make admin');
    await waitFor('Admin');
    await tapOn(user2Name);
    await tapOn('Remove admin rights');
    await waitUntilGone('Admin');

    // Permissions for actions:
    final sendMessages = find.widgetWithText(ListTile, 'Send messages');
    await scrollUntilVisible('Chat permissions');
    await tapOn('Chat permissions');
    await tapOn(
      find.descendant(of: sendMessages, matching: find.text('0 - User')),
    );
    await tapOn(find.text('50 - Moderator').last);
    await waitFor(
      find.descendant(of: sendMessages, matching: find.text('50 - Moderator')),
    );
    await tapOn(
      find.descendant(of: sendMessages, matching: find.text('50 - Moderator')),
    );
    await tapOn(find.text('0 - User').last);
    await waitFor(
      find.descendant(of: sendMessages, matching: find.text('0 - User')),
    );
    await goBack();

    // Access and visibility:
    await tapOn('Access and visibility');
    await tapOn('Anyone can join');
    await waitFor('Are guest users allowed to join?');
    await tapOn('Invited users only');
    await waitUntilGone('Are guest users allowed to join?');
    await tapOn('Visible for everyone');
    await tapOn('Visible for all participants');
    await goBack();

    // Withdraw the invitation again:
    await scrollUntilVisible(user2Name);
    await tapOn(user2Name);
    await tapOn('Kick from chat');
    await tapOn(Key('ok_cancel_alert_dialog_ok_button'));
    await Future.delayed(const Duration(seconds: 1));
    await goBack();
    await waitFor(
      find.textContaining('You have withdrawn the invitation for $user2Name'),
    );
    await goBack();
  }
}
