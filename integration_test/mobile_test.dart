// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:flutter_test/flutter_test.dart';
import 'package:integration_test/integration_test.dart';

import 'flows/auth_flows.dart';
import 'flows/basic_messaging.dart';
import 'flows/chat_details.dart';
import 'flows/chat_flows.dart';
import 'flows/chat_list_actions.dart';
import 'flows/direct_chat.dart';
import 'flows/login_and_chat_backup.dart';
import 'flows/message_actions.dart';
import 'flows/multi_account.dart';
import 'flows/settings_flows.dart';
import 'flows/spaces.dart';

void main() {
  IntegrationTestWidgetsFlutterBinding.ensureInitialized();

  group('FluffyChat Integration Tests', () {
    testWidgets('Login and logout flow', loginAndChatBackup);
    testWidgets('Basic Messaging', basicMessaging);
    testWidgets('Message actions', messageActions);
    testWidgets('Chat list actions', chatListActions);
    testWidgets('Chat details', chatDetails);
    testWidgets('Settings', settings);
    testWidgets('Spaces', spaces);
    testWidgets('Multi-Account', multiAccount);
    testWidgets('Direct chat', directChat);
    testWidgets('Archive chats', archiveChats);
    testWidgets('Final logout', finalLogout);
  });
}
