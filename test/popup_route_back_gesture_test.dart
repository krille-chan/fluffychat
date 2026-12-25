// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:fluffychat/config/routes.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:go_router/go_router.dart';
import 'package:material_ui/material_ui.dart';

Widget _page(BuildContext context, String label, String? next) => Scaffold(
  body: Column(
    children: [
      Text(label),
      if (next != null)
        TextButton(
          onPressed: () => context.go(next),
          child: const Text('next'),
        ),
      TextButton(
        onPressed: () => showDialog<void>(
          context: context,
          builder: (_) => const AlertDialog(content: Text('dialog')),
        ),
        child: const Text('open dialog'),
      ),
      TextButton(
        onPressed: () => showModalBottomSheet<void>(
          context: context,
          useRootNavigator: true,
          builder: (_) => const Text('bottom sheet'),
        ),
        child: const Text('open bottom sheet'),
      ),
    ],
  ),
);

GoRouter _buildRouter() => GoRouter(
  initialLocation: '/rooms',
  routes: [
    ShellRoute(
      pageBuilder: AppRoutes.noTransitionPageBuilder,
      routes: [
        GoRoute(
          path: '/rooms',
          pageBuilder: (context, state) => AppRoutes.defaultPageBuilder(
            context,
            state,
            _page(context, 'chat list', '/rooms/chat'),
          ),
          routes: [
            GoRoute(
              path: 'chat',
              pageBuilder: (context, state) => AppRoutes.defaultPageBuilder(
                context,
                state,
                _page(context, 'chat', null),
              ),
            ),
            ShellRoute(
              pageBuilder: AppRoutes.noTransitionPageBuilder,
              routes: [
                GoRoute(
                  path: 'settings',
                  pageBuilder: (context, state) => AppRoutes.defaultPageBuilder(
                    context,
                    state,
                    _page(context, 'settings', '/rooms/settings/detail'),
                  ),
                  routes: [
                    GoRoute(
                      path: 'detail',
                      pageBuilder: (context, state) =>
                          AppRoutes.defaultPageBuilder(
                            context,
                            state,
                            _page(context, 'settings detail', null),
                          ),
                    ),
                  ],
                ),
              ],
            ),
          ],
        ),
      ],
    ),
  ],
);

Future<GoRouter> _pumpApp(WidgetTester tester, String location) async {
  final router = _buildRouter();
  addTearDown(router.dispose);
  await tester.pumpWidget(
    MaterialApp.router(
      theme: ThemeData(platform: TargetPlatform.android),
      routerConfig: router,
    ),
  );
  await tester.pumpAndSettle();
  router.go(location);
  await tester.pumpAndSettle();
  return router;
}

Future<Object?> _sendGesture(WidgetTester tester, MethodCall call) async {
  ByteData? response;
  await tester.binding.defaultBinaryMessenger.handlePlatformMessage(
    'flutter/backgesture',
    const StandardMethodCodec().encodeMethodCall(call),
    (data) => response = data,
  );
  await tester.pump();
  final result = response;
  return result == null
      ? null
      : const StandardMethodCodec().decodeEnvelope(result);
}

Future<bool> _startGesture(WidgetTester tester) async =>
    await _sendGesture(
          tester,
          const MethodCall('startBackGesture', <String, dynamic>{
            'touchOffset': <double>[5.0, 300.0],
            'progress': 0.0,
            'swipeEdge': 0,
          }),
        )
        as bool;

Future<void> _updateGesture(WidgetTester tester) async {
  await _sendGesture(
    tester,
    const MethodCall('updateBackGestureProgress', <String, dynamic>{
      'x': 300.0,
      'y': 300.0,
      'progress': 0.5,
      'swipeEdge': 0,
    }),
  );
  await tester.pumpAndSettle();
}

void main() {
  for (final location in ['/rooms/chat', '/rooms/settings/detail']) {
    for (final popup in ['dialog', 'bottom sheet']) {
      testWidgets('Back closes $popup over $location without popping it', (
        tester,
      ) async {
        final router = await _pumpApp(tester, location);
        await tester.tap(find.text('open $popup'));
        await tester.pumpAndSettle();
        expect(find.text(popup), findsOneWidget);
        final pageLabel = location.endsWith('chat')
            ? 'chat'
            : 'settings detail';
        final route = ModalRoute.of(
          tester.element(find.text(pageLabel, skipOffstage: false)),
        )!;
        expect(route.popDisposition, RoutePopDisposition.pop);
        expect(route.popGestureEnabled, isFalse);

        // Android sends an ordinary back event when no gesture handler accepts.
        expect(await _startGesture(tester), isFalse);
        await tester.binding.handlePopRoute();
        await tester.pumpAndSettle();

        expect(find.text(popup), findsNothing);
        expect(router.state.uri.toString(), location);
        expect(find.text(pageLabel), findsOneWidget);
        expect(await _startGesture(tester), isTrue);
        await _sendGesture(tester, const MethodCall('cancelBackGesture'));
        await tester.pumpAndSettle();
      });
    }
  }

  testWidgets('Uncovered page previews, cancels and commits predictive back', (
    tester,
  ) async {
    final router = await _pumpApp(tester, '/rooms/chat');
    final startOffset = tester.getTopLeft(find.text('chat'));

    expect(await _startGesture(tester), isTrue);
    await _updateGesture(tester);
    expect(
      tester.getTopLeft(find.text('chat')).dx,
      greaterThan(startOffset.dx),
    );
    expect(router.state.uri.toString(), '/rooms/chat');
    await _sendGesture(tester, const MethodCall('cancelBackGesture'));
    await tester.pumpAndSettle();
    expect(router.state.uri.toString(), '/rooms/chat');
    expect(find.text('chat'), findsOneWidget);

    expect(await _startGesture(tester), isTrue);
    await _updateGesture(tester);
    await _sendGesture(tester, const MethodCall('commitBackGesture'));
    await tester.pumpAndSettle();
    expect(router.state.uri.toString(), '/rooms');
    expect(find.text('chat list'), findsOneWidget);
  });

  testWidgets('Ordinary back closes the dialog before the page', (
    tester,
  ) async {
    final router = await _pumpApp(tester, '/rooms/chat');
    await tester.tap(find.text('open dialog'));
    await tester.pumpAndSettle();

    await tester.binding.handlePopRoute();
    await tester.pumpAndSettle();
    expect(find.text('dialog'), findsNothing);
    expect(router.state.uri.toString(), '/rooms/chat');

    await tester.binding.handlePopRoute();
    await tester.pumpAndSettle();
    expect(router.state.uri.toString(), '/rooms');
  });

  testWidgets('Back closes a dialog in column mode', (tester) async {
    tester.view.physicalSize = const Size(1200, 800);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
    final router = await _pumpApp(tester, '/rooms/chat');
    await tester.tap(find.text('open dialog'));
    await tester.pumpAndSettle();

    expect(await _startGesture(tester), isFalse);
    await tester.binding.handlePopRoute();
    await tester.pumpAndSettle();
    expect(find.text('dialog'), findsNothing);
    expect(router.state.uri.toString(), '/rooms/chat');
  });
}
