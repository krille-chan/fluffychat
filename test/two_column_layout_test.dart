// SPDX-FileCopyrightText: 2026-Present Contributors to HairyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:fluffychat/config/setting_keys.dart';
import 'package:fluffychat/widgets/layouts/two_column_layout.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  setUp(() async {
    SharedPreferences.setMockInitialValues({});
    await AppSettings.init(loadWebConfigFile: false);
    TwoColumnLayout.columnWidth.value = 380;
  });

  Future<void> pump(WidgetTester tester) async {
    tester.view.physicalSize = const Size(1400, 900);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(
      const MaterialApp(
        home: TwoColumnLayout(
          hasNavigationRail: false,
          mainView: SizedBox.expand(key: Key('main')),
          sideView: SizedBox.expand(key: Key('side')),
        ),
      ),
    );
  }

  double mainWidth(WidgetTester tester) =>
      tester.getSize(find.byKey(const Key('main'))).width;

  testWidgets('dragging the divider resizes and persists the list width', (
    tester,
  ) async {
    await pump(tester);
    expect(mainWidth(tester), 380);

    await tester.dragFrom(const Offset(382, 450), const Offset(100, 0));
    await tester.pumpAndSettle();
    expect(mainWidth(tester), greaterThan(450));
    expect(AppSettings.chatListWidth.value, mainWidth(tester));

    await tester.dragFrom(
      Offset(mainWidth(tester) + 2, 450),
      const Offset(-1000, 0),
    );
    await tester.pumpAndSettle();
    expect(mainWidth(tester), TwoColumnLayout.minColumnWidth);

    await tester.dragFrom(
      Offset(mainWidth(tester) + 2, 450),
      const Offset(2000, 0),
    );
    await tester.pumpAndSettle();
    expect(mainWidth(tester), TwoColumnLayout.maxColumnWidth);
  });
}
