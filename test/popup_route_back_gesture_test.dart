// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:fluffychat/config/routes.dart';
import 'package:fluffychat/widgets/root_popup_route.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:go_router/go_router.dart';
import 'package:material_ui/material_ui.dart';

GoRouter _buildRouter() => GoRouter(
  navigatorKey: rootNavigatorKey,
  observers: [rootPopupRouteObserver],
  initialLocation: '/rooms',
  routes: [
    ShellRoute(
      navigatorKey: GlobalKey<NavigatorState>(),
      pageBuilder: AppRoutes.defaultPageBuilder,
      routes: [
        GoRoute(
          path: '/rooms',
          pageBuilder: (context, state) => AppRoutes.defaultPageBuilder(
            context,
            state,
            Scaffold(
              body: TextButton(
                onPressed: () => context.go('/rooms/roomid'),
                child: const Text('chat list'),
              ),
            ),
          ),
          routes: [
            GoRoute(
              path: ':roomid',
              pageBuilder: (context, state) => AppRoutes.defaultPageBuilder(
                context,
                state,
                Scaffold(
                  body: TextButton(
                    onPressed: () => showDialog(
                      context: context,
                      builder: (_) =>
                          const Scaffold(body: Center(child: Text('image'))),
                    ),
                    child: const Text('chat'),
                  ),
                ),
              ),
            ),
          ],
        ),
      ],
    ),
  ],
);

Future<GoRouter> _pumpApp(
  WidgetTester tester, {
  required bool openImage,
}) async {
  final router = _buildRouter();
  await tester.pumpWidget(MaterialApp.router(routerConfig: router));
  await tester.pumpAndSettle();
  await tester.tap(find.text('chat list'));
  await tester.pumpAndSettle();
  if (openImage) {
    await tester.tap(find.text('chat'));
    await tester.pumpAndSettle();
  }
  return router;
}

/// Simulates the Android predictive back gesture.
Future<void> _backGesture(WidgetTester tester) async {
  final binding = tester.binding;
  Future<void> send(MethodCall call) async {
    await binding.defaultBinaryMessenger.handlePlatformMessage(
      'flutter/backgesture',
      const StandardMethodCodec().encodeMethodCall(call),
      (_) {},
    );
    await tester.pumpAndSettle();
  }

  await send(
    const MethodCall('startBackGesture', <String, dynamic>{
      'touchOffset': <double>[5.0, 300.0],
      'progress': 0.0,
      'swipeEdge': 0,
    }),
  );
  await send(
    const MethodCall('updateBackGestureProgress', <String, dynamic>{
      'x': 300.0,
      'y': 300.0,
      'progress': 1.0,
      'swipeEdge': 0,
    }),
  );
  await send(const MethodCall('commitBackGesture'));
}

void main() {
  testWidgets('The back gesture closes the open image and keeps the chat', (
    tester,
  ) async {
    final router = await _pumpApp(tester, openImage: true);
    expect(find.text('image'), findsOneWidget);

    await _backGesture(tester);

    expect(find.text('image'), findsNothing);
    expect(find.text('chat'), findsOneWidget);
    expect(router.state.uri.toString(), '/rooms/roomid');
  });

  testWidgets('The back gesture without a dialog pops the chat', (
    tester,
  ) async {
    final router = await _pumpApp(tester, openImage: false);
    expect(find.text('chat'), findsOneWidget);

    await _backGesture(tester);

    expect(find.text('chat'), findsNothing);
    expect(find.text('chat list'), findsOneWidget);
    expect(router.state.uri.toString(), '/rooms');
  });
}
