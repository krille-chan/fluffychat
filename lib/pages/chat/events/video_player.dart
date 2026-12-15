// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'dart:async';
import 'dart:math';

import 'package:fluffychat/config/app_config.dart';
import 'package:fluffychat/config/setting_keys.dart';
import 'package:fluffychat/utils/file_description.dart';
import 'package:fluffychat/utils/matrix_sdk_extensions/event_extension.dart';
import 'package:fluffychat/utils/media_autoplay.dart';
import 'package:fluffychat/utils/platform_infos.dart';
import 'package:fluffychat/utils/spoiler_extension.dart';
import 'package:fluffychat/utils/url_launcher.dart';
import 'package:fluffychat/utils/video_temp_file.dart';
import 'package:fluffychat/widgets/autoplay_visibility.dart';
import 'package:fluffychat/widgets/blur_hash.dart';
import 'package:fluffychat/widgets/mxc_image.dart';
import 'package:fluffychat/widgets/spoiler.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_linkify/flutter_linkify.dart';
import 'package:material_ui/material_ui.dart';
import 'package:matrix/matrix.dart';
import 'package:video_player/video_player.dart';

import '../../image_viewer/image_viewer.dart';

class EventVideoPlayer extends StatefulWidget {
  final Event event;
  final Timeline? timeline;
  final Color? textColor;
  final Color? linkColor;

  const EventVideoPlayer(
    this.event, {
    this.timeline,
    this.textColor,
    this.linkColor,
    super.key,
  });

  static const String fallbackBlurHash = 'L5H2EC=PM+yV0g-mq.wG9c010J}I';
  static const autoplayMaxBytes = 25 * 1024 * 1024;

  @override
  State<EventVideoPlayer> createState() => _EventVideoPlayerState();
}

class _EventVideoPlayerState extends State<EventVideoPlayer> {
  bool _active = false;
  bool _manualPlay = false;

  Event get event => widget.event;
  Timeline? get timeline => widget.timeline;
  Color? get textColor => widget.textColor;
  Color? get linkColor => widget.linkColor;

  bool get _isGif => event.isMutedGifVideo;

  PlaybackSlots get _slots =>
      _isGif ? PlaybackSlots.gifVideos : PlaybackSlots.videos;

  @override
  void initState() {
    super.initState();
    MediaAutoplay.instance.ensureStarted();
    MediaAutoplay.instance.unmetered.addListener(_rebuild);
    PlaybackSlots.videos.addListener(_rebuild);
    PlaybackSlots.gifVideos.addListener(_rebuild);
  }

  @override
  void dispose() {
    MediaAutoplay.instance.unmetered.removeListener(_rebuild);
    PlaybackSlots.videos.removeListener(_rebuild);
    PlaybackSlots.gifVideos.removeListener(_rebuild);
    _slots.release(this);
    super.dispose();
  }

  void _rebuild() {
    if (mounted) setState(() {});
  }

  void _sync(bool wantsPlay) {
    if (!mounted) return;
    if (!wantsPlay) {
      _slots.release(this);
    } else if (!_slots.has(this) && _slots.acquire(this)) {
      setState(() {});
    }
  }

  bool _wantsPlay(BuildContext context) {
    if (!PlatformInfos.supportsVideoPlayer || !_active) return false;
    if (event.isMsc4193Spoiler) return false;
    if (_manualPlay) return true;
    final size = event.infoMap.tryGet<int>('size');
    if (size == null ? !_isGif : size > EventVideoPlayer.autoplayMaxBytes) {
      return false;
    }
    final mode = _isGif
        ? MediaAutoplay.instance.gifMode
        : MediaAutoplay.instance.videoMode;
    return MediaAutoplay.instance.allowed(
      mode,
      reduceMotion: MediaQuery.disableAnimationsOf(context),
    );
  }

  @override
  Widget build(BuildContext context) {
    final wantsPlay = _wantsPlay(context);
    final playing = wantsPlay && _slots.has(this);
    WidgetsBinding.instance.addPostFrameCallback((_) => _sync(wantsPlay));
    final supportsVideoPlayer = PlatformInfos.supportsVideoPlayer;

    final blurHash =
        (event.infoMap as Map<String, dynamic>).tryGet<String>(
          'xyz.amorgan.blurhash',
        ) ??
        EventVideoPlayer.fallbackBlurHash;
    final isSpoiler = event.isMsc4193Spoiler;
    final fileDescription = event.fileDescription;
    const maxDimension = 300.0;
    final infoMap = event.content.tryGetMap<String, Object?>('info');
    final w = infoMap?.tryGet<int>('w');
    final h = infoMap?.tryGet<int>('h');
    final hasSize = w != null && h != null && w > 0 && h > 0;
    final videoWidth = hasSize ? w : maxDimension;
    final videoHeight = hasSize ? h : maxDimension;

    final modifier = max(videoWidth, videoHeight) / maxDimension;
    final width = videoWidth / modifier;
    final height = videoHeight / modifier;

    final durationInt = infoMap?.tryGet<int>('duration');
    final duration = durationInt == null
        ? null
        : Duration(milliseconds: durationInt);

    return Column(
      mainAxisSize: .min,
      spacing: 8,
      children: [
        AutoplayVisibility(
          onActiveChanged: (active) => setState(() => _active = active),
          child: Material(
            color: Colors.black,
            borderRadius: BorderRadius.circular(AppConfig.borderRadius),
            child: InkWell(
              onTap: () => _isGif && supportsVideoPlayer && !playing
                  ? setState(() => _manualPlay = true)
                  : supportsVideoPlayer
                  ? showDialog(
                      context: context,
                      builder: (_) => ImageViewer(
                        event,
                        timeline: timeline,
                        outerContext: context,
                      ),
                    )
                  : event.saveFile(context),
              borderRadius: BorderRadius.circular(AppConfig.borderRadius),
              child: SizedBox(
                width: width,
                height: height,
                child: Hero(
                  tag: event.eventId,
                  child: Stack(
                    children: [
                      if (event.hasThumbnail &&
                          !isSpoiler &&
                          AppSettings.showThumbnailsInTimeline.value)
                        MxcImage(
                          event: event,
                          cacheKey: event.transactionId ?? event.eventId,
                          cacheName: event.room.id,
                          isThumbnail: true,
                          width: width,
                          height: height,
                          fit: BoxFit.cover,
                          placeholder: (context) => BlurHash(
                            blurhash: blurHash,
                            width: width,
                            height: height,
                            fit: BoxFit.cover,
                          ),
                        )
                      else
                        BlurHash(
                          blurhash: blurHash,
                          width: width,
                          height: height,
                          fit: BoxFit.cover,
                        ),
                      if (playing)
                        Positioned.fill(
                          child: _InlineVideo(
                            key: ValueKey(event.eventId),
                            event: event,
                            fit: BoxFit.cover,
                          ),
                        ),
                      if (!playing)
                        Center(
                          child: _isGif && supportsVideoPlayer
                              ? const _GifBadge()
                              : Column(
                                  spacing: 8,
                                  mainAxisAlignment: MainAxisAlignment.center,
                                  children: [
                                    if (isSpoiler) const SpoilerWidget(),
                                    CircleAvatar(
                                      child: supportsVideoPlayer
                                          ? const Icon(
                                              Icons.play_arrow_outlined,
                                            )
                                          : const Icon(
                                              Icons.file_download_outlined,
                                            ),
                                    ),
                                  ],
                                ),
                        ),
                      if (duration != null && !_isGif)
                        Positioned(
                          bottom: 8,
                          left: 16,
                          child: Text(
                            '${duration.inMinutes.toString().padLeft(2, '0')}:${(duration.inSeconds % 60).toString().padLeft(2, '0')}',
                            style: TextStyle(
                              color: Colors.white,
                              backgroundColor: Colors.black.withAlpha(32),
                            ),
                          ),
                        ),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ),
        if (fileDescription != null && textColor != null && linkColor != null)
          SizedBox(
            width: width,
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              child: Linkify(
                text: fileDescription,
                textScaleFactor: MediaQuery.textScalerOf(context).scale(1),
                style: TextStyle(
                  color: textColor,
                  fontSize: AppConfig.messageFontSize,
                ),
                options: const LinkifyOptions(humanize: false),
                linkStyle: TextStyle(
                  color: linkColor,
                  fontSize: AppConfig.messageFontSize,
                  decoration: TextDecoration.underline,
                  decorationColor: linkColor,
                ),
                onOpen: (url) => UrlLauncher(context, url.url).launchUrl(),
              ),
            ),
          ),
      ],
    );
  }
}

class _GifBadge extends StatelessWidget {
  const _GifBadge();

  @override
  Widget build(BuildContext context) => DecoratedBox(
    decoration: BoxDecoration(
      color: Colors.black.withAlpha(160),
      borderRadius: BorderRadius.circular(4),
    ),
    child: const Padding(
      padding: EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      child: Text(
        'GIF',
        style: TextStyle(
          color: Colors.white,
          fontSize: 13,
          fontWeight: FontWeight.bold,
        ),
      ),
    ),
  );
}

class _InlineVideo extends StatefulWidget {
  final Event event;
  final BoxFit fit;

  const _InlineVideo({required this.event, required this.fit, super.key});

  @override
  State<_InlineVideo> createState() => _InlineVideoState();
}

class _InlineVideoState extends State<_InlineVideo> {
  VideoPlayerController? _controller;
  Size _size = Size.zero;
  bool _disposed = false;

  @override
  void initState() {
    super.initState();
    unawaited(_start());
  }

  Future<void> _start() async {
    try {
      final videoFile = await widget.event.downloadAndDecryptAttachment();
      if (_disposed) return;
      final VideoPlayerController controller;
      if (kIsWeb) {
        controller = VideoPlayerController.networkUrl(
          Uri.dataFromBytes(videoFile.bytes, mimeType: videoFile.mimeType),
        );
      } else {
        final file = await writeVideoTempFile(widget.event, videoFile);
        if (_disposed) return;
        controller = VideoPlayerController.file(
          file,
          videoPlayerOptions: VideoPlayerOptions(mixWithOthers: true),
        );
      }
      _controller = controller;
      await controller.initialize();
      if (_disposed) {
        await controller.dispose();
        return;
      }
      _size = controller.value.size;
      if (mounted) setState(() {});
      await controller.setVolume(0);
      await controller.setLooping(true);
      await controller.play();
    } catch (e, s) {
      Logs().d('Unable to autoplay video', e, s);
    }
  }

  @override
  void dispose() {
    _disposed = true;
    _controller?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final controller = _controller;
    if (controller == null || _size.isEmpty) {
      return const SizedBox.shrink();
    }
    return FittedBox(
      fit: widget.fit,
      clipBehavior: Clip.hardEdge,
      child: SizedBox(
        width: _size.width,
        height: _size.height,
        child: VideoPlayer(controller),
      ),
    );
  }
}
