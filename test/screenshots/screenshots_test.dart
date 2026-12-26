// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'dart:collection';
import 'dart:io';

import 'package:cupertino_ui/cupertino_ui.dart' show CupertinoActivityIndicator;
import 'package:fluffychat/config/setting_keys.dart';
import 'package:fluffychat/config/themes.dart';
import 'package:fluffychat/pages/call/call_page.dart';
import 'package:fluffychat/pages/call/call_tile.dart';
import 'package:fluffychat/pages/call/call_view_model.dart';
import 'package:fluffychat/utils/matrix_live_kit_calls/matrix_live_kit_call_member.dart';
import 'package:fluffychat/widgets/fluffy_chat_app.dart';
import 'package:fluffychat/widgets/matrix.dart';
import 'package:fluffychat/widgets/mxc_image.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:golden_screenshot/golden_screenshot.dart';
import 'package:livekit_client/livekit_client.dart' as lk;
import 'package:material_ui/material_ui.dart';
import 'package:matrix/matrix.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../utils/golden_locales.dart';
import '../utils/screenshot_fake_server.dart';
import '../utils/test_client.dart';

/// Screenshot name -> (route, route in two-column mode).
const _pages = {
  'chat_page': ('/rooms/!games:example.com', '/rooms/!games:example.com'),
  // In two-column mode the chat list alone leaves the right column empty.
  'chat_list_page': ('/rooms', '/rooms/newgroup'),
  'space_page': (
    '/rooms?spaceId=!gaming:example.com',
    '/rooms/!general:example.com?spaceId=!gaming:example.com',
  ),
  'call_page': ('/rooms/!games:example.com', '/rooms/!games:example.com'),
};

/// Skips LiveKit, which can not run in widget tests, and shows a call which
/// everyone joined with their camera on.
class _FakeCallViewModel extends CallViewModel {
  _FakeCallViewModel({required super.room});

  @override
  Future<void> init() async {
    value.room = _FakeLiveKitRoom(_FakeLocalParticipant(room.client), [
      _FakeRemoteParticipant('@emma:example.com', isSpeaking: true),
      _FakeRemoteParticipant('@noah:example.com', micMuted: true),
    ]);
    notifyListeners();
  }

  // Disposing the audio player fails without its platform side.
  @override
  // ignore: must_call_super
  void dispose() {}
}

// LiveKit objects can only be created by a connected room, so these fakes
// implement just what the call page reads.

class _FakeLiveKitRoom implements lk.Room {
  _FakeLiveKitRoom(this.localParticipant, List<lk.RemoteParticipant> remotes)
    : remoteParticipants = UnmodifiableMapView({
        for (final p in remotes) p.identity: p,
      });

  @override
  final lk.LocalParticipant localParticipant;
  @override
  final UnmodifiableMapView<String, lk.RemoteParticipant> remoteParticipants;

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

class _FakeRemoteParticipant implements lk.RemoteParticipant {
  _FakeRemoteParticipant(
    String userId, {
    this.isSpeaking = false,
    bool micMuted = false,
  }) : identity = '$userId:$_callDevice',
       videoTrackPublications = [
         _FakeRemotePublication(_FakeRemoteVideoTrack(userId)),
       ],
       audioTrackPublications = [_FakeRemotePublication(null, muted: micMuted)];

  @override
  final String identity;
  @override
  final bool isSpeaking;
  @override
  final List<lk.RemoteTrackPublication<lk.RemoteVideoTrack>>
  videoTrackPublications;
  @override
  final List<lk.RemoteTrackPublication<lk.RemoteAudioTrack>>
  audioTrackPublications;

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

class _FakeLocalParticipant implements lk.LocalParticipant {
  _FakeLocalParticipant(Client client)
    : identity = '${client.userID}:${client.deviceID}',
      videoTrackPublications = [
        _FakeLocalPublication(_FakeLocalVideoTrack(client.userID!)),
      ],
      audioTrackPublications = [_FakeLocalPublication(null)];

  @override
  final String identity;
  @override
  final List<lk.LocalTrackPublication<lk.LocalVideoTrack>>
  videoTrackPublications;
  @override
  final List<lk.LocalTrackPublication<lk.LocalAudioTrack>>
  audioTrackPublications;
  @override
  bool get isSpeaking => false;
  @override
  bool isMicrophoneEnabled() => true;
  @override
  bool isCameraEnabled() => true;
  @override
  bool isScreenShareEnabled() => false;

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

class _FakeRemotePublication<T extends lk.RemoteTrack>
    implements lk.RemoteTrackPublication<T> {
  _FakeRemotePublication(this.track, {this.muted = false});
  @override
  final T? track;
  @override
  final bool muted;
  @override
  String get name => 'camera';
  @override
  bool get isScreenShare => false;
  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

class _FakeLocalPublication<T extends lk.LocalTrack>
    implements lk.LocalTrackPublication<T> {
  _FakeLocalPublication(this.track);
  @override
  final T? track;
  @override
  bool get muted => false;
  @override
  String get name => 'camera';
  @override
  bool get isScreenShare => false;
  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

/// The "video" is a photo of the user, see [CallTile.videoRenderer].
abstract class _FakeVideo {
  String get userId;
}

class _FakeRemoteVideoTrack implements lk.RemoteVideoTrack, _FakeVideo {
  _FakeRemoteVideoTrack(this.userId);
  @override
  final String userId;
  @override
  bool get muted => false;
  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

class _FakeLocalVideoTrack implements lk.LocalVideoTrack, _FakeVideo {
  _FakeLocalVideoTrack(this.userId);
  @override
  final String userId;
  @override
  bool get muted => false;
  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

const _callDevice = 'DEVICE';

/// Lets Emma, Noah and the own user join a call in Board Game Night.
void _startCall(Client client) {
  final room = client.getRoomById(RoomId('!games:example.com'))!;
  for (final (userId, deviceId) in [
    ('@emma:example.com', _callDevice),
    ('@noah:example.com', _callDevice),
    (client.userID!, client.deviceID!),
  ]) {
    // ignore: invalid_use_of_internal_member
    room.setState(
      Event.fromJson({
        'type': MatrixRtcCallMember.eventType,
        'state_key': '_${userId}_${deviceId}_m.call',
        'sender': userId,
        'event_id': '\$call_$userId',
        'origin_server_ts': DateTime.now().millisecondsSinceEpoch,
        'content': {
          'application': 'm.call',
          'call_id': '',
          'device_id': deviceId,
          'expires': const Duration(hours: 4).inMilliseconds,
          'focus_active': {
            'type': 'livekit',
            'focus_selection': 'oldest_membership',
          },
          'foci_preferred': [],
          'scope': 'm.room',
        },
      }, room),
    );
  }
  CallPage.createViewModel = (room) => _FakeCallViewModel(room: room);
  CallTile.videoRenderer = (track, fit) => SizedBox.expand(
    child: Image.memory(
      screenshotCallVideo((track as _FakeVideo).userId),
      fit: fit == lk.VideoViewFit.cover ? BoxFit.cover : BoxFit.contain,
    ),
  );
}

final _devices = [
  for (final d in GoldenScreenshotDevices.values)
    d == GoldenScreenshotDevices.androidPhone
        // Play Store allows at most 2:1, the package's Pixel 9 Pro is ~2.23:1.
        ? const ScreenshotDevice(
            platform: TargetPlatform.android,
            resolution: Size(1280, 2560),
            pixelRatio: 3,
            goldenSubFolder: 'phoneScreenshots/',
            frameBuilder: ScreenshotFrame.androidPhone,
          )
        : d.device,
];

/// Stores sort screenshots by file name: all light pages first, then all dark
/// ones, each in the order of [_pages].
String _number(String name, ThemeMode themeMode) {
  final index =
      _pages.keys.toList().indexOf(name) +
      (themeMode == ThemeMode.dark ? _pages.length : 0) +
      1;
  return index.toString().padLeft(2, '0');
}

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
          for (final device in _devices) {
            for (final themeMode in {ThemeMode.light, ThemeMode.dark}) {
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
                  device: device,
                  // The status bar and titlebar take their colors from here.
                  themeMode: themeMode,
                  darkTheme: ThemeData.dark(),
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
              if (name == 'call_page') {
                _startCall(client);
                tester
                        .state<MatrixState>(find.byType(Matrix))
                        .activeCallRoomId
                        .value =
                    '!games:example.com';
              }
              // Timeline, replies and media go through the real database, so
              // wait in real time until no MxcImage shows its placeholder.
              final tappedSubSpaces = <String>{};
              var idleRounds = 0;
              for (var i = 0; i < 100; i++) {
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
                // E.g. the timeline before it is loaded.
                final spinner = find.byWidgetPredicate(
                  (w) =>
                      w is CircularProgressIndicator ||
                      w is CupertinoActivityIndicator,
                );
                // Sub-spaces only appear once the space hierarchy is loaded.
                for (final subSpace in _subSpaces) {
                  if (tappedSubSpaces.contains(subSpace) ||
                      find.text(subSpace).evaluate().isEmpty) {
                    continue;
                  }
                  tappedSubSpaces.add(subSpace);
                  await tester.tap(find.text(subSpace).first);
                }
                final busy =
                    loading.evaluate().isNotEmpty ||
                    spinner.evaluate().isNotEmpty;
                idleRounds = busy ? 0 : idleRounds + 1;
                // The first rounds let the route and timeline load at all, and
                // slow machines need a few idle rounds to be sure.
                if (i >= 10 && idleRounds >= 3) break;
                await tester.runAsync(
                  () => Future.delayed(const Duration(milliseconds: 50)),
                );
                await tester.pump();
              }

              await tester.loadAssets();
              await tester.pump(const Duration(milliseconds: 500));
              await tester.expectScreenshot(
                device,
                '${_number(name, themeMode)}_${themeMode.name}_$name',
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
