// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:fluffychat/config/setting_keys.dart';
import 'package:fluffychat/widgets/fluffy_chat_app.dart';
import 'package:fluffychat/widgets/mxc_image.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:golden_screenshot/golden_screenshot.dart';
import 'package:material_ui/material_ui.dart';
import 'package:matrix/matrix.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../utils/golden_locales.dart';
import '../utils/screenshot_fake_server.dart';
import '../utils/test_client.dart';

void main() {
  group('ChatList Golden', () {
    TestWidgetsFlutterBinding.ensureInitialized();
    late Client client;

    setUpAll(() async {
      FakeMatrixApi.syncResponse = screenshotSyncResponse();
      client = await prepareTestClient(httpClient: ScreenshotMatrixApi());
      client.backgroundSync = false;
      await client.fetchOwnProfile(); // Warm cache for the first screenshot
      // RobotoMono (avatar initials) is not bundled. Mock it here because
      // tester.loadAssets ignores its fontsToMock parameter.
      await loadAppFonts(
        onlyLoadTheseFonts: {'RobotoMono'},
        fontsToMock: {'RobotoMono'},
      );
    });
    testGoldens('ChatList Screenshot', (tester) async {
      for (final locale in goldenLocals) {
        for (final device in GoldenScreenshotDevices.values) {
          for (final themeMode in {ThemeMode.dark, ThemeMode.light}) {
            client.userDeviceKeys.clear(); // Hide unverified warning
            final prefs = await SharedPreferences.getInstance();
            await prefs.setString('theme_mode', themeMode.name);
            await tester.pumpWidget(
              ScreenshotApp.withConditionalTitlebar(
                title: AppSettings.applicationName.value,
                device: device.device,
                home: FluffyChatApp(
                  clients: [client],
                  store: prefs,
                  appLockSettings: (pincode: null, useBiometrics: false),
                  locale: locale,
                ),
              ),
            );
            await tester.pump(const Duration(milliseconds: 100));
            // Avatar downloads go through the real database, so wait in real
            // time until no MxcImage shows its loading placeholder anymore.
            for (var i = 0; i < 50; i++) {
              final loading = find.descendant(
                of: find.byWidgetPredicate(
                  (w) => w is MxcImage && w.uri != null,
                ),
                matching: find.byWidgetPredicate(
                  (w) =>
                      w is AnimatedCrossFade &&
                      w.crossFadeState == CrossFadeState.showSecond,
                ),
              );
              if (loading.evaluate().isEmpty) break;
              await tester.runAsync(
                () => Future.delayed(const Duration(milliseconds: 50)),
              );
              await tester.pump();
            }

            await tester.loadAssets();
            await tester.pump(const Duration(milliseconds: 500));
            await tester.expectScreenshot(
              device.device,
              '${themeMode.name}_chat_list_page',
              finder: find.byType(MaterialApp).first,
              langCode: locale.languageCode,
            );
            await tester.pumpWidget(const SizedBox());
            await tester.pump(const Duration(milliseconds: 100));
          }
        }
      }
    });
  });
}
