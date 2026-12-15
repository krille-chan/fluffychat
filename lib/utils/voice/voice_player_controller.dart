// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

// AudioDeviceType is flagged experimental by audio_session but is its only way to detect headsets.
// ignore_for_file: experimental_member_use

import 'dart:async';
import 'dart:io';

import 'package:audio_session/audio_session.dart';
import 'package:fluffychat/utils/matrix_sdk_extensions/filtered_timeline_extension.dart';
import 'package:fluffychat/utils/voice/voice_earpiece.dart';
import 'package:fluffychat/utils/voice/voice_media_session.dart';
import 'package:fluffychat/utils/voice/voice_prefs.dart';
import 'package:fluffychat/utils/voice/voice_queue.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/widgets.dart';
import 'package:just_audio/just_audio.dart';
import 'package:matrix/matrix.dart';
import 'package:mime/mime.dart';
import 'package:ogg_caf_converter/ogg_caf_converter.dart';
import 'package:path_provider/path_provider.dart';
import 'package:proximity_sensor/proximity_sensor.dart';
import 'package:shared_preferences/shared_preferences.dart';

class VoiceTrack {
  final Event event;
  final bool loading;
  const VoiceTrack(this.event, {this.loading = false});
}

class VoiceSource {
  final String? path;
  final Uint8List? bytes;
  final String mimeType;
  const VoiceSource({this.path, this.bytes, required this.mimeType});
}

typedef VoiceSourceLoader =
    Future<VoiceSource> Function(Event event, void Function(double?) progress);

class VoicePlayerController with WidgetsBindingObserver {
  static final VoicePlayerController instance = VoicePlayerController();

  final AudioPlayer Function() _playerFactory;
  final VoiceSourceLoader _loadSource;
  final Future<List<VoiceQueueItem>?> Function(Event) _loadQueue;

  VoicePlayerController({
    AudioPlayer Function()? playerFactory,
    VoiceSourceLoader? sourceLoader,
    Future<List<VoiceQueueItem>?> Function(Event)? queueLoader,
    VoicePrefs? prefs,
  }) : _playerFactory = playerFactory ?? AudioPlayer.new,
       _loadSource = sourceLoader ?? loadVoiceSource,
       _loadQueue = queueLoader ?? _loadRoomQueue,
       _prefs = prefs;

  VoicePrefs? _prefs;
  Future<VoicePrefs>? _prefsFuture;

  final ValueNotifier<VoiceTrack?> track = ValueNotifier(null);
  final ValueNotifier<bool> playing = ValueNotifier(false);
  final ValueNotifier<Duration> position = ValueNotifier(Duration.zero);
  final ValueNotifier<Duration?> duration = ValueNotifier(null);
  final ValueNotifier<double?> downloadProgress = ValueNotifier(null);
  final ValueNotifier<double> speed = ValueNotifier(1.0);
  final ValueNotifier<int> playedRevision = ValueNotifier(0);
  final ValueNotifier<int> bubbleRevision = ValueNotifier(0);

  final Map<String, int> _mountedBubbles = {};
  AudioPlayer? _player;
  final List<StreamSubscription<dynamic>> _subs = [];
  int _generation = 0;
  bool _countedAsPlayed = false;
  bool _completing = false;
  VoiceMediaSession? _session;
  VoiceEarpieceController? _earpiece;

  bool get ready => _prefs != null;
  String? get currentEventId => track.value?.event.eventId;

  Future<VoicePrefs> ensureReady() => _prefsFuture ??= () async {
    final existing = _prefs;
    if (existing != null) {
      speed.value = existing.speed;
      return existing;
    }
    final prefs = _prefs = VoicePrefs(await SharedPreferences.getInstance());
    speed.value = prefs.speed;
    playedRevision.value++;
    return prefs;
  }();

  void bubbleMounted(String eventId) {
    _mountedBubbles.update(eventId, (v) => v + 1, ifAbsent: () => 1);
    _notifyBubbles();
  }

  void bubbleUnmounted(String eventId) {
    final count = (_mountedBubbles[eventId] ?? 1) - 1;
    if (count <= 0) {
      _mountedBubbles.remove(eventId);
    } else {
      _mountedBubbles[eventId] = count;
    }
    _notifyBubbles();
  }

  bool isBubbleMounted(String eventId) => _mountedBubbles.containsKey(eventId);

  void _notifyBubbles() => scheduleMicrotask(() => bubbleRevision.value++);

  bool isPlayed(Event event) =>
      event.senderId == event.room.client.userID ||
      (_prefs?.isPlayed(event.room.client.userID ?? '', event.eventId) ?? true);

  Duration savedPosition(Event event) =>
      _prefs?.resumePosition(event.room.client.userID ?? '', event.eventId) ??
      Duration.zero;

  Future<void> saveScrubPosition(Event event, Duration position) async {
    final prefs = await ensureReady();
    await prefs.setResumePosition(
      event.room.client.userID ?? '',
      event.eventId,
      position,
    );
    playedRevision.value++;
  }

  Future<void> play(
    Event event, {
    double? startFraction,
    void Function(Object, StackTrace)? onError,
  }) async {
    await ensureReady();
    final current = track.value;
    if (current != null &&
        current.event.eventId == event.eventId &&
        !current.loading &&
        _player != null) {
      if (startFraction != null) await seekFraction(startFraction);
      await toggle();
      return;
    }
    await _open(event, startFraction: startFraction, onError: onError);
  }

  Future<void> toggle() async {
    final player = _player;
    if (player == null) return;
    if (player.playing) {
      await player.pause();
    } else {
      if (_atEnd(player)) await player.seek(Duration.zero);
      unawaited(player.play());
    }
  }

  Future<void> pause() async => _player?.pause();

  Future<void> resume() async {
    final player = _player;
    if (player != null && !player.playing) unawaited(player.play());
  }

  Future<void> seek(Duration to) async {
    final player = _player;
    if (player == null) return;
    await player.seek(to);
    position.value = to;
    _pushSession();
  }

  Future<void> seekFraction(double fraction) async {
    final total = duration.value;
    if (total == null) return;
    await seek(total * fraction.clamp(0.0, 1.0));
  }

  Future<double> cycleSpeed() async {
    final prefs = await ensureReady();
    final next = VoicePrefs.nextSpeed(speed.value);
    speed.value = next;
    await prefs.setSpeed(next);
    await _player?.setSpeed(next);
    _pushSession();
    return next;
  }

  Future<void> skipToNext() async {
    final event = track.value?.event;
    if (event == null) return;
    final next = await _findNext(event, requireUnplayed: false);
    if (next != null) await _open(next);
  }

  Future<void> close() async {
    _generation++;
    await _saveCurrentPosition();
    await _detachPlayer();
    track.value = null;
    _pushSession();
  }

  bool _atEnd(AudioPlayer player) {
    final total = player.duration;
    return total == null || player.position >= total;
  }

  Future<void> _saveCurrentPosition() async {
    final event = track.value?.event;
    final prefs = _prefs;
    final player = _player;
    if (event == null || prefs == null || player == null) return;
    final total = player.duration;
    final pos = player.position;
    final finished =
        total != null && pos >= total - const Duration(milliseconds: 800);
    await prefs.setResumePosition(
      event.room.client.userID ?? '',
      event.eventId,
      finished ? null : pos,
    );
    playedRevision.value++;
  }

  Future<void> _detachPlayer() async {
    WidgetsBinding.instance.removeObserver(this);
    for (final sub in _subs) {
      await sub.cancel();
    }
    _subs.clear();
    await _earpiece?.stop();
    final player = _player;
    _player = null;
    playing.value = false;
    position.value = Duration.zero;
    duration.value = null;
    downloadProgress.value = null;
    if (player != null) {
      await player.stop();
      await player.dispose();
    }
  }

  Future<void> _open(
    Event event, {
    double? startFraction,
    void Function(Object, StackTrace)? onError,
  }) async {
    final prefs = await ensureReady();
    final gen = ++_generation;
    await _saveCurrentPosition();
    if (gen != _generation) return;
    await _detachPlayer();
    _countedAsPlayed = false;
    _completing = false;
    track.value = VoiceTrack(event, loading: true);
    _pushSession();

    final VoiceSource source;
    try {
      source = await _loadSource(event, (p) {
        if (gen == _generation) downloadProgress.value = p;
      });
    } catch (e, s) {
      Logs().v('Could not download audio file', e, s);
      if (gen != _generation) return;
      track.value = null;
      _pushSession();
      onError?.call(e, s);
      return;
    }
    if (gen != _generation) return;

    final player = _player = _playerFactory();
    try {
      final total = source.path != null
          ? await player.setFilePath(source.path!)
          : await player.setAudioSource(
              AudioSource.uri(
                Uri.dataFromBytes(source.bytes!, mimeType: source.mimeType),
              ),
            );
      if (gen != _generation) return;
      duration.value = total;
      var start = startFraction != null && total != null
          ? total * startFraction.clamp(0.0, 1.0)
          : prefs.resumePosition(event.room.client.userID ?? '', event.eventId);
      if (total != null && start >= total - const Duration(seconds: 1)) {
        start = Duration.zero;
      }
      if (start > Duration.zero) await player.seek(start);
      await player.setSpeed(speed.value);
      position.value = start;
    } catch (e, s) {
      if (e is PlayerInterruptedException) return;
      Logs().v('Could not load audio file', e, s);
      if (gen == _generation) {
        track.value = null;
        await _detachPlayer();
        _pushSession();
        onError?.call(e, s);
      }
      return;
    }
    if (gen != _generation) return;

    track.value = VoiceTrack(event);
    _subs.addAll([
      player.playerStateStream.listen((state) => _onState(gen, state)),
      player.positionStream.listen((p) {
        if (gen == _generation) position.value = p;
      }),
      player.durationStream.listen((d) {
        if (gen == _generation && d != null) duration.value = d;
      }),
    ]);
    WidgetsBinding.instance.addObserver(this);
    _ensureSession();
    unawaited(
      player.play().onError((Object e, s) {
        if (e is PlayerInterruptedException) return;
        Logs().w('Audio playback failed', e, s);
        onError?.call(e, s);
      }),
    );
  }

  void _onState(int gen, PlayerState state) {
    if (gen != _generation) return;
    final isPlaying =
        state.playing && state.processingState != ProcessingState.completed;
    if (playing.value != isPlaying) {
      playing.value = isPlaying;
      _updateEarpiece(isPlaying);
      if (!isPlaying && state.processingState != ProcessingState.completed) {
        unawaited(_saveCurrentPosition());
      }
    }
    if (state.playing &&
        state.processingState == ProcessingState.ready &&
        !_countedAsPlayed) {
      _countedAsPlayed = true;
      _markPlayed();
    }
    _pushSession();
    if (state.processingState == ProcessingState.completed && !_completing) {
      _completing = true;
      unawaited(_onCompleted(gen));
    }
  }

  void _markPlayed() {
    final event = track.value?.event;
    final prefs = _prefs;
    if (event == null || prefs == null || isPlayed(event)) return;
    prefs
        .markPlayed(event.room.client.userID ?? '', event.eventId)
        .then((_) => playedRevision.value++);
  }

  Future<void> _onCompleted(int gen) async {
    final event = track.value?.event;
    if (event == null) return;
    await _prefs?.setResumePosition(
      event.room.client.userID ?? '',
      event.eventId,
      null,
    );
    playedRevision.value++;
    Event? next;
    try {
      next = await _findNext(event);
    } catch (e, s) {
      Logs().w('Could not look up next voice message', e, s);
    }
    if (gen != _generation) return;
    if (next != null) {
      await _open(next);
    } else {
      await close();
    }
  }

  Future<Event?> _findNext(Event event, {bool requireUnplayed = true}) async {
    final queue = await _loadQueue(event);
    if (queue == null) return null;
    final id = nextVoiceId(
      queue,
      event.eventId,
      isPlayed: (id) =>
          _prefs?.isPlayed(event.room.client.userID ?? '', id) ?? true,
      requireUnplayed: requireUnplayed,
    );
    if (id == null) return null;
    return event.room.getEventById(EventId(id));
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state != AppLifecycleState.resumed) unawaited(_saveCurrentPosition());
  }

  void _ensureSession() {
    if (_session != null || !VoiceMediaSession.supported) return;
    _session = VoiceMediaSession(
      onPlay: resume,
      onPause: pause,
      onSeek: seek,
      onStop: close,
      onSkipToNext: skipToNext,
    );
    unawaited(
      _session!.init().then((_) => _pushSession()).catchError((Object e, s) {
        Logs().w('Could not start media session', e, s);
        _session = null;
      }),
    );
  }

  void _pushSession() {
    final session = _session;
    if (session == null) return;
    final current = track.value;
    final event = current?.event;
    session.update(
      title: event?.senderFromMemoryOrFallback.calcDisplayname(),
      album: event?.room.getLocalizedDisplayname(),
      loading: current?.loading ?? false,
      active: current != null,
      playing: playing.value,
      position: _player?.position ?? position.value,
      duration: duration.value,
      speed: speed.value,
    );
  }

  void _updateEarpiece(bool isPlaying) {
    if (kIsWeb || !(Platform.isAndroid || Platform.isIOS)) return;
    final earpiece = _earpiece ??= VoiceEarpieceController(
      proximity: () => ProximitySensor.events.map((e) => e > 0),
      route: _routeToEarpiece,
      screenOff: ProximitySensor.setProximityScreenOff,
      outputIsExternal: _externalOutputConnected,
    );
    if (isPlaying) {
      earpiece.start();
    } else {
      unawaited(earpiece.stop());
    }
  }

  Future<void> _routeToEarpiece(bool earpiece) async {
    final session = await AudioSession.instance;
    await session.configure(
      earpiece
          ? const AudioSessionConfiguration(
              avAudioSessionCategory: AVAudioSessionCategory.playAndRecord,
              avAudioSessionMode: AVAudioSessionMode.voiceChat,
              androidAudioAttributes: AndroidAudioAttributes(
                contentType: AndroidAudioContentType.speech,
                usage: AndroidAudioUsage.voiceCommunication,
              ),
              androidAudioFocusGainType: AndroidAudioFocusGainType.gain,
            )
          : const AudioSessionConfiguration.speech(),
    );
  }

  Future<bool> _externalOutputConnected() async {
    final session = await AudioSession.instance;
    final devices = await session.getDevices(includeInputs: false);
    return devices.any((d) => externalOutputTypes.contains(d.type));
  }

  static const externalOutputTypes = {
    AudioDeviceType.wiredHeadset,
    AudioDeviceType.wiredHeadphones,
    AudioDeviceType.bluetoothA2dp,
    AudioDeviceType.bluetoothSco,
    AudioDeviceType.bluetoothLe,
    AudioDeviceType.usbAudio,
    AudioDeviceType.hdmi,
    AudioDeviceType.airPlay,
  };
}

Future<List<VoiceQueueItem>?> _loadRoomQueue(Event event) async {
  final latest = await _queueFrom(event, null);
  if (latest.any((e) => e.id == event.eventId)) return latest;
  return _queueFrom(event, event.eventId);
}

Future<List<VoiceQueueItem>> _queueFrom(
  Event event,
  EventId? contextEventId,
) async {
  final room = event.room;
  final timeline = await room.getTimeline(
    limit: 80,
    eventContextId: contextEventId,
  );
  try {
    final own = room.client.userID;
    return timeline.events
        .filterByVisibleInGui()
        .reversed
        .map(
          (e) => VoiceQueueItem(
            e.eventId,
            e.type == EventTypes.Message && e.messageType == MessageTypes.Audio
                ? VoiceQueueKind.voice
                : e.status.isSent
                ? VoiceQueueKind.other
                : VoiceQueueKind.ignored,
            isOwn: e.senderId == own,
          ),
        )
        .toList();
  } finally {
    timeline.cancelSubscriptions();
  }
}

Future<VoiceSource> loadVoiceSource(
  Event event,
  void Function(double?) progress,
) async {
  final info = event.content.tryGetMap<String, Object?>('info');
  final mime = (info?.tryGet<String>('mimetype') ?? 'audio/ogg')
      .split(';')
      .first
      .trim()
      .toLowerCase();
  final mxc = event.attachmentOrThumbnailMxcUrl();
  File? cached;
  if (!kIsWeb && mxc != null) {
    final dir = await getTemporaryDirectory();
    final name = event.body;
    final ext =
        extensionFromMime(mime) ??
        (name.contains('.') ? name.split('.').last.toLowerCase() : 'audio');
    cached = File(
      '${dir.path}/voice_${Uri.encodeComponent(mxc.pathSegments.last)}.$ext',
    );
  }
  final isAppleOgg =
      !kIsWeb && (Platform.isIOS || Platform.isMacOS) && mime == 'audio/ogg';
  final playable = isAppleOgg && cached != null
      ? File('${cached.path}.caf')
      : cached;
  if (playable != null && await playable.exists()) {
    return VoiceSource(path: playable.path, mimeType: mime);
  }

  final size = info?.tryGet<int>('size');
  final file = await event.downloadAndDecryptAttachment(
    onDownloadProgress: size != null && size > 0
        ? (received) => progress(received / size < 1 ? received / size : null)
        : null,
  );
  if (cached == null) {
    return VoiceSource(bytes: file.bytes, mimeType: file.mimeType);
  }
  await cached.writeAsBytes(file.bytes);
  if (isAppleOgg) {
    await OggCafConverter().convertOggToCaf(
      input: cached.path,
      output: playable!.path,
    );
  }
  return VoiceSource(path: playable!.path, mimeType: mime);
}
