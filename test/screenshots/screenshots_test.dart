// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'dart:io';

import 'package:fluffychat/config/setting_keys.dart';
import 'package:fluffychat/config/themes.dart';
import 'package:fluffychat/widgets/fluffy_chat_app.dart';
import 'package:fluffychat/widgets/mxc_image.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:golden_screenshot/golden_screenshot.dart';
import 'package:material_ui/material_ui.dart';
import 'package:matrix/matrix.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../utils/golden_locales.dart';
import '../utils/screenshot_fake_server.dart';
import '../utils/test_client.dart';

/// Screenshot name -> (route, route in two-column mode).
const _pages = {
  // In two-column mode the chat list alone leaves the right column empty.
  'chat_list_page': ('/rooms', '/rooms/newgroup'),
  'chat_page': ('/rooms/!games:example.com', '/rooms/!games:example.com'),
  'space_page': (
    '/rooms?spaceId=!gaming:example.com',
    '/rooms/!general:example.com?spaceId=!gaming:example.com',
  ),
};

/// Sub-spaces which get expanded in the space screenshot.
const _subSpaces = ['Age of Civilizations 7', 'Retro Corner'];

/// The app disposes its clients when it is torn down, so every screenshot
/// needs a fresh one.
Future<Client> _newClient() async {
  final client = await prepareTestClient(httpClient: ScreenshotMatrixApi());
  client.backgroundSync = false;
  client.userDeviceKeys.clear(); // Hide unverified warning
  // Encrypted rooms only allow sending if another member has a device.
  const emma = '@emma:example.com';
  client.userDeviceKeys[emma] = DeviceKeysList(
    UserId(emma),
    client,
    outdated: false,
    deviceKeys: {
      'EMMA': DeviceKeys.fromJson({
        'user_id': emma,
        'device_id': 'EMMA',
        'algorithms': ['m.olm.v1.curve25519-aes-sha2', 'm.megolm.v1.aes-sha2'],
        'keys': {'curve25519:EMMA': 'fake', 'ed25519:EMMA': 'fake'},
        'signatures': {},
      }, client),
    },
  );
  await client.fetchOwnProfile(); // Warm cache for the screenshot
  return client;
}

void main() {
  group('Screenshots', () {
    TestWidgetsFlutterBinding.ensureInitialized();

    setUpAll(() async {
      FakeMatrixApi.syncResponse = screenshotSyncResponse();
      // The chat page toggles the wakelock, which has no platform side here.
      TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
          .setMockMessageHandler(
            'dev.flutter.pigeon.wakelock_plus_platform_interface.WakelockPlusApi.toggle',
            (_) async => const StandardMessageCodec().encodeMessage([null]),
          );
      // RobotoMono (avatar initials) is not bundled. Mock it here because
      // tester.loadAssets ignores its fontsToMock parameter.
      await loadAppFonts(
        onlyLoadTheseFonts: {'RobotoMono'},
        fontsToMock: {'RobotoMono'},
      );
      // Subset of Noto Color Emoji with only the emojis used in the fake chats.
      await (FontLoader('NotoColorEmoji')..addFont(
            File(
              'test/screenshots/fonts/NotoColorEmoji-subset.ttf',
            ).readAsBytes().then(ByteData.sublistView),
          ))
          .load();
    });
    testGoldens('Screenshots', (tester) async {
      for (final MapEntry(key: name, value: (route, columnRoute))
          in _pages.entries) {
        for (final locale in goldenLocals) {
          for (final device in GoldenScreenshotDevices.values) {
            for (final themeMode in {ThemeMode.dark, ThemeMode.light}) {
              final client = (await tester.runAsync(_newClient))!;
              final prefs = await SharedPreferences.getInstance();
              await prefs.setString('theme_mode', themeMode.name);
              // Space channels would crowd the chat list otherwise.
              await prefs.setBool(AppSettings.hideRoomsInSpaces.key, true);
              // Fills the third column on very wide screens.
              await prefs.setBool(
                AppSettings.displayChatDetailsColumn.key,
                true,
              );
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
              final columnMode = FluffyThemes.isColumnMode(
                tester.element(find.byType(FluffyChatApp)),
              );
              FluffyChatApp.router.go(columnMode ? columnRoute : route);
              await tester.pump(const Duration(milliseconds: 100));
              // Timeline, replies and media go through the real database, so
              // wait in real time until no MxcImage shows its placeholder.
              for (var i = 0; i < 50; i++) {
                final loading = find.descendant(
                  of: find.byWidgetPredicate(
                    (w) => w is MxcImage && (w.uri != null || w.event != null),
                  ),
                  matching: find.byWidgetPredicate(
                    (w) =>
                        w is AnimatedCrossFade &&
                        w.crossFadeState == CrossFadeState.showSecond,
                  ),
                );
                // The first rounds let the route and timeline load at all.
                if (i == 5) {
                  for (final subSpace in _subSpaces) {
                    if (find.text(subSpace).evaluate().isEmpty) continue;
                    await tester.tap(find.text(subSpace).first);
                  }
                }
                if (i >= 10 && loading.evaluate().isEmpty) break;
                await tester.runAsync(
                  () => Future.delayed(const Duration(milliseconds: 50)),
                );
                await tester.pump();
              }

              await tester.loadAssets();
              await tester.pump(const Duration(milliseconds: 500));
              await tester.expectScreenshot(
                device.device,
                '${themeMode.name}_$name',
                finder: find.byType(MaterialApp).first,
                langCode: locale.languageCode,
              );
              await tester.pumpWidget(const SizedBox());
              // Lets timers of the disposed app (e.g. sync retries) run out.
              await tester.pump(const Duration(minutes: 1));
            }
          }
        }
      }
    });
  });
}
