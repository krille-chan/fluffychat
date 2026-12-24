// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:fluffychat/main.dart' as app;
import 'package:fluffychat/widgets/fluffy_chat_app.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';

extension type FluffyChatTester(WidgetTester tester) {
  static int _printCounter = 1;

  void _print(String message) {
    debugPrint(
      '[INTEGRATION TEST] ${DateTime.now().toIso8601String()} | Step ${_printCounter++} -  $message',
    );
  }

  Future<bool> isVisible(
    Object object, {
    Duration timeout = const Duration(seconds: 3),
  }) async {
    final end = DateTime.now().add(timeout);
    while (object.toFinder().evaluate().isEmpty) {
      if (DateTime.now().isAfter(end)) {
        return false;
      }
      await tester.pump(const Duration(milliseconds: 500));
    }
    return true;
  }

  Future<void> waitFor(
    Object object, {
    Duration timeout = const Duration(seconds: 30),
  }) async {
    _print('👀 Waiting for "${object.describe()}" (${timeout.inSeconds}s)');
    final end = DateTime.now().add(timeout);
    while (object.toFinder().evaluate().isEmpty) {
      if (DateTime.now().isAfter(end)) {
        throw Exception('⏱️ Timed out waiting for "${object.describe()}"!');
      }
      await tester.pump(const Duration(milliseconds: 500));
    }
  }

  Future<void> waitUntilGone(
    Object object, {
    Duration timeout = const Duration(seconds: 30),
  }) async {
    _print(
      '👻 Waiting until "${object.describe()}" is gone (${timeout.inSeconds}s)',
    );
    final end = DateTime.now().add(timeout);
    while (object.toFinder().evaluate().isNotEmpty) {
      if (DateTime.now().isAfter(end)) {
        throw Exception(
          '⏱️ Timed out waiting for "${object.describe()}" to disappear!',
        );
      }
      await tester.pump(const Duration(milliseconds: 500));
    }
  }

  Future<Finder> _ensureVisible(Object object, {int? index}) async {
    var finder = object.toFinder();
    if (finder.evaluate().isEmpty) await waitFor(object);

    if (finder.evaluate().length > 1) {
      if (index == null) {
        throw Exception(
          '⚠️ Found ${finder.evaluate().length} "${object.describe()}" objects. Please specify an index!',
        );
      }
      if (finder.evaluate().length <= index) {
        throw Exception(
          '⚠️ Found ${finder.evaluate().length} "${object.describe()}" objects. So index $index does not exist!',
        );
      }
      finder = finder.at(index);
    }

    // Page transitions and dialog barriers swallow gestures until they are gone:
    if (finder.hitTestable().evaluate().isEmpty) {
      await waitFor(finder.hitTestable());
    }
    return finder;
  }

  Future<void> wait([Duration duration = const Duration(seconds: 1)]) =>
      Future.delayed(duration);

  Future<void> tapOn(
    Object object, {
    int? index,
    bool pumpAndSettle = true,
  }) async {
    final finder = await _ensureVisible(object, index: index);

    _print('👆 Tapping on "${object.describe()}"');
    await tester.tap(finder);
    if (pumpAndSettle) await tester.pumpAndSettle();
  }

  Future<void> longPressOn(Object object, {int? index}) async {
    final finder = await _ensureVisible(object, index: index);

    _print('👇 Long pressing on "${object.describe()}"');
    await tester.longPress(finder);
    await tester.pumpAndSettle();
  }

  Future<void> goBack() => tapOn(find.byTooltip('Back'));

  Future<void> enterText(
    Object object,
    String text, {
    int? index,
    bool pumpAndSettle = true,
  }) async {
    final finder = await _ensureVisible(object, index: index);

    _print('⌨️ Enter "$text" into "${object.describe()}"');
    await tester.enterText(finder, text);
    FocusManager.instance.primaryFocus?.unfocus();
    // Otherwise the next enterText into the same field won't reconnect the keyboard:
    tester.binding.focusedEditable = null;
    if (pumpAndSettle) await tester.pumpAndSettle();
  }

  Future<void> scrollUntilVisible(
    Object object, {
    int? index,
    Object? scrollable,
  }) async {
    _print('📜 Scrolling to "${object.describe()}"');
    await tester.scrollUntilVisible(
      object.toFinder(),
      500.0,
      scrollable: scrollable?.toFinder() ?? find.byType(Scrollable).last,
    );
    await tester.pumpAndSettle();
  }
}

extension on Object {
  String describe() => switch (this) {
    final Finder finder => finder.describeMatch(Plurality.one),
    _ => toString(),
  };

  Finder toFinder() => switch (this) {
    final Finder finder => finder,
    final String string => find.text(string),
    final Key key => find.byKey(key),
    final IconData icon => find.byIcon(icon),
    final Type type => find.byType(type),
    final Widget widget => find.byWidget(widget),
    _ => throw Exception('Unsupported finder type: $runtimeType'),
  };
}

extension StartTest on WidgetTester {
  Future<FluffyChatTester> startFluffyChatTest() async {
    // The framework cancels pointers itself (e.g. when a route is pushed during
    // a long press). Without this, those cancel events are dropped and the
    // gesture recognizers get stuck:
    final liveBinding = binding as LiveTestWidgetsFlutterBinding;
    liveBinding.shouldPropagateDevicePointerEvents = true;
    addTearDown(() => liveBinding.shouldPropagateDevicePointerEvents = false);
    // The router is static and would start where the previous test stopped:
    FluffyChatApp.router.go('/');
    final flutterTestOnError = FlutterError.onError;
    app.main(['integration_test']);
    // The app forwards Flutter errors to its zone, which makes flutter_test
    // hang after a failed test instead of reporting it:
    FlutterError.onError = flutterTestOnError;

    return FluffyChatTester(this);
  }
}
