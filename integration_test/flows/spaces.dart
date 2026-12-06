// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:fluffychat/pages/chat_list/space_view.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

import '../utils/fluffy_chat_tester.dart';
import 'auth_flows.dart';
import 'chat_flows.dart';

Future<void> spaces(WidgetTester widgetTester) =>
    widgetTester.startFluffyChatTest().then((tester) => tester._spaces());

extension on FluffyChatTester {
  static const spaceName = 'Test Space';

  Future<void> openSpaceMenu() =>
      tapOn(find.byType(PopupMenuButton<SpaceActions>));

  Future<void> createSpace(String name) async {
    await tapOn('Space');
    await enterText(TextField, name);
    await tapOn(find.widgetWithText(ElevatedButton, 'New space'));
  }

  Future<void> _spaces() async {
    await ensureLoggedIn();
    await ensureGroupChatCreated();

    // Create a space:
    await tapOn(FloatingActionButton);
    await tapOn('Create group');
    await createSpace(spaceName);
    await tapOn(spaceName);

    // Create a channel in the space:
    await openSpaceMenu();
    await tapOn('Add chat or sub space');
    await enterText(TextField, 'Space Channel');
    await tapOn('Create a group and invite users');
    await waitFor('Invite contact');
    await goBack();
    await sendMessage('Hello space!');
    await goBack();
    await waitFor('Space Channel');

    // Create a sub space:
    await openSpaceMenu();
    await tapOn('Add chat or sub space');
    await createSpace('Sub Space');
    await waitFor('Sub Space');

    // Mute a channel inside the space:
    await longPressOn('Space Channel');
    await tapOn('Mute chat');
    await waitFor(Icons.notifications_off_outlined);
    await longPressOn('Space Channel');
    await tapOn('Unmute chat');
    await waitUntilGone(Icons.notifications_off_outlined);

    // Add an existing chat to the space and remove it again:
    await tapOn(find.byTooltip('Chats'));
    await longPressOn(ChatFlows.groupChatName);
    await tapOn('More');
    await tapOn('Add to space');
    await tapOn(find.text(spaceName).last);
    await tapOn(find.byTooltip(spaceName));
    await waitFor(ChatFlows.groupChatName);
    await longPressOn(ChatFlows.groupChatName);
    await tapOn('Remove from space');
    await tapOn(Key('ok_cancel_alert_dialog_ok_button'));
    await waitUntilGone(ChatFlows.groupChatName);

    // Space settings:
    await openSpaceMenu();
    await tapOn('Settings');
    await waitFor('Chat details');
    await goBack();

    // Leave the space:
    await openSpaceMenu();
    await tapOn('Leave');
    await tapOn(Key('ok_cancel_alert_dialog_ok_button'));
    await waitUntilGone(spaceName);
  }
}
