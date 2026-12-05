// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:flutter_test/flutter_test.dart';

import '../data/environment_constants.dart';
import '../utils/fluffy_chat_tester.dart';
import 'auth_flows.dart';

Future<void> multiAccount(WidgetTester widgetTester) => widgetTester
    .startFluffyChatTest()
    .then((tester) => tester._multiAccountAndNotifications());

extension on FluffyChatTester {
  Future<void> _multiAccountAndNotifications() async {
    await ensureLoggedIn();

    // Login user 2
    await addAccount(username: user2Name, password: user2Pw);

    // Logout user 2
    await switchAccount(user2Name);
    await logoutActiveAccount();
    await waitFor('One of your clients has been logged out');
  }
}
