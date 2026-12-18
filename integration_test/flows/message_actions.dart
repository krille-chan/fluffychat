// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:fluffychat/pages/chat/events/reply_content.dart';
import 'package:fluffychat/widgets/adaptive_dialogs/dialog_text_field.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

import '../data/environment_constants.dart';
import '../utils/fluffy_chat_tester.dart';
import 'auth_flows.dart';
import 'chat_flows.dart';

Future<void> messageActions(WidgetTester widgetTester) => widgetTester
    .startFluffyChatTest()
    .then((tester) => tester._messageActions());

extension on FluffyChatTester {
  Future<void> _messageActions() async {
    await ensureLoggedIn();
    await ensureGroupChatCreated();
    await tapOn(ChatFlows.groupChatName);

    // Pin and unpin:
    await sendMessage('Pin me');
    await longPressOn('Pin me');
    await tapOn(find.byTooltip('Show menu'));
    await tapOn('Pin to room');
    await waitFor('You: Pin me');
    await tapOn(find.byTooltip('Close'));
    await tapOn(find.byTooltip('Unpin'));
    await tapOn(Key('ok_cancel_alert_dialog_ok_button'));
    await waitUntilGone('You: Pin me');

    // Reply:
    await sendMessage('Original message');
    await longPressOn('Original message');
    await tapOn('Reply');
    await sendMessage('This is a reply');
    await waitFor(ReplyContent);

    // Reply in thread:
    await sendMessage('Thread root');
    await longPressOn('Thread root');
    await tapOn(find.byTooltip('Reply in thread'));
    await sendMessage('Thread answer');
    await tapOn(find.byTooltip('Back to main chat'));
    await waitFor('One reply | You: Thread answer');

    // Edit:
    await sendMessage('Typo mesage');
    await longPressOn('Typo mesage');
    await tapOn(find.byTooltip('Edit'));
    await sendMessage('Fixed message');
    await waitFor('(edited)');

    // React and remove reaction:
    await longPressOn('Fixed message');
    await tapOn('👍');
    await waitUntilGone('❤️');
    await waitFor('👍');
    // Taps on a reaction which is still sending are ignored:
    await waitUntilGone(find.byTooltip('Sending'));
    await tapOn('👍');
    await waitUntilGone('👍');

    // Redact:
    await longPressOn('Fixed message');
    await tapOn(find.byTooltip('Redact message'));
    await enterText(DialogTextField, 'Not needed anymore');
    await tapOn('Remove');
    await waitFor(find.textContaining('Redacted by $user1Name'));

    // Send an emoji with the emoji picker:
    await tapOn(find.byTooltip('Emojis'));
    await tapOn(Icons.tag_faces);
    await tapOn('😀');
    await tapOn(find.byTooltip('Emojis'));
    await tapOn(Key('send_button'));
    await waitUntilGone(Key('send_button'));
    await waitFor('😀');

    // Poll:
    await tapOn(Icons.add_circle_outline);
    await tapOn('Start poll');
    // Index 0 is the chat input field behind the sheet:
    await enterText(TextField, 'Pizza or pasta?', index: 1);
    await enterText(TextField, 'Pizza', index: 2);
    await enterText(TextField, 'Pasta', index: 3);
    await tapOn('Add answer option');
    await tapOn(Icons.cancel_outlined, index: 2);
    await tapOn(find.widgetWithText(ElevatedButton, 'Start poll'));
    await waitUntilGone('Start poll');
    await waitFor('Pizza or pasta?');
    await tapOn('Pizza');
    await waitFor('One vote');
    await tapOn('End poll');
    await waitFor('Poll has been ended');

    await goBack();
  }
}
