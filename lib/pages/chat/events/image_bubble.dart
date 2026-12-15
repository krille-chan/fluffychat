// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:fluffychat/config/app_config.dart';
import 'package:fluffychat/config/setting_keys.dart';
import 'package:fluffychat/utils/file_description.dart';
import 'package:fluffychat/utils/media_autoplay.dart';
import 'package:fluffychat/utils/spoiler_extension.dart';
import 'package:fluffychat/utils/url_launcher.dart';
import 'package:fluffychat/widgets/autoplay_visibility.dart';
import 'package:fluffychat/widgets/mxc_image.dart';
import 'package:fluffychat/widgets/spoiler.dart';
import 'package:flutter_linkify/flutter_linkify.dart';
import 'package:material_ui/material_ui.dart';
import 'package:matrix/matrix.dart';

import '../../../widgets/blur_hash.dart';

class ImageBubble extends StatefulWidget {
  final Event event;
  final bool tapToView;
  final BoxFit fit;
  final Color? backgroundColor;
  final Color? textColor;
  final Color? linkColor;
  final bool thumbnailOnly;
  final bool animated;
  final double width;
  final double height;
  final void Function()? onTap;
  final BorderRadius? borderRadius;
  final Timeline? timeline;

  const ImageBubble(
    this.event, {
    this.tapToView = true,
    this.backgroundColor,
    this.fit = BoxFit.contain,
    this.thumbnailOnly = true,
    this.width = 400,
    this.height = 300,
    this.animated = false,
    this.onTap,
    this.borderRadius,
    this.timeline,
    this.textColor,
    this.linkColor,
    super.key,
  });

  static const autoplayMaxBytes = 10 * 1024 * 1024;

  @override
  State<ImageBubble> createState() => _ImageBubbleState();
}

class _ImageBubbleState extends State<ImageBubble> {
  bool _active = false;
  bool _manualPlay = false;

  Event get event => widget.event;

  @override
  void initState() {
    super.initState();
    MediaAutoplay.instance.ensureStarted();
    MediaAutoplay.instance.unmetered.addListener(_rebuild);
  }

  @override
  void dispose() {
    MediaAutoplay.instance.unmetered.removeListener(_rebuild);
    super.dispose();
  }

  void _rebuild() {
    if (mounted) setState(() {});
  }

  AutoplayKind get _kind => event.messageType == MessageTypes.Sticker
      ? AutoplayKind.still
      : event.autoplayKind;

  bool get _isAnimatedCandidate =>
      _kind == AutoplayKind.gifImage ||
      _kind == AutoplayKind.maybeAnimatedImage;

  bool _wantsFull(BuildContext context) {
    if (!_isAnimatedCandidate || !_active) return false;
    if (_manualPlay) return true;
    final size = event.infoMap.tryGet<int>('size');
    if (size != null && size > ImageBubble.autoplayMaxBytes) return false;
    return MediaAutoplay.instance.allowed(
      MediaAutoplay.instance.gifMode,
      reduceMotion: MediaQuery.disableAnimationsOf(context),
    );
  }

  Widget _thumbnail() => MxcImage(
    key: const ValueKey('thumbnail'),
    cacheKey: event.transactionId ?? event.eventId,
    cacheName: event.room.id,
    event: event,
    width: widget.width,
    height: widget.height,
    fit: widget.fit,
    animated: widget.animated,
    isThumbnail: widget.thumbnailOnly,
    paused: _isAnimatedCandidate,
    placeholder: event.messageType == MessageTypes.Sticker
        ? null
        : (_) => _ImageBubblePlaceholder(
            event: event,
            width: widget.width,
            height: widget.height,
            fit: widget.fit,
          ),
  );

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final width = widget.width;
    final height = widget.height;
    final fit = widget.fit;
    final onTap = widget.onTap;
    final wantsFull = _wantsFull(context);
    final showGifBadge = _kind == AutoplayKind.gifImage && !wantsFull;
    final dpr = MediaQuery.devicePixelRatioOf(context);

    var borderRadius =
        widget.borderRadius ?? BorderRadius.circular(AppConfig.borderRadius);

    final isSpoiler = event.isMsc4193Spoiler;
    final fileDescription = event.fileDescription;
    final textColor = widget.textColor;

    if (fileDescription != null) {
      borderRadius = borderRadius.copyWith(
        bottomLeft: Radius.zero,
        bottomRight: Radius.zero,
      );
    }

    return Column(
      mainAxisSize: .min,
      spacing: 8,
      children: [
        Material(
          color: Colors.transparent,
          clipBehavior: Clip.hardEdge,
          shape: RoundedRectangleBorder(
            borderRadius: borderRadius,
            side: BorderSide(
              color: event.messageType == MessageTypes.Sticker
                  ? Colors.transparent
                  : theme.dividerColor,
            ),
          ),
          child: AutoplayVisibility(
            onActiveChanged: (active) {
              if (_isAnimatedCandidate) setState(() => _active = active);
            },
            child: InkWell(
              onTap: showGifBadge && !_manualPlay && _active
                  ? () => setState(() => _manualPlay = true)
                  : onTap,
              borderRadius: borderRadius,
              child: Stack(
                alignment: Alignment.center,
                children: [
                  Hero(
                    tag: event.eventId,
                    child:
                        AppSettings.showThumbnailsInTimeline.value && !isSpoiler
                        ? wantsFull
                              ? MxcImage(
                                  key: const ValueKey('full'),
                                  event: event,
                                  width: width,
                                  height: height,
                                  fit: fit,
                                  animated: true,
                                  isThumbnail: false,
                                  cacheWidth: (width * dpr).round(),
                                  placeholder: (_) => _thumbnail(),
                                )
                              : _thumbnail()
                        : _ImageBubblePlaceholder(
                            event: event,
                            width: width,
                            height: height,
                            fit: fit,
                          ),
                  ),
                  if (showGifBadge)
                    const Positioned(left: 8, bottom: 8, child: _GifBadge()),
                  if (isSpoiler) const SpoilerWidget(),
                ],
              ),
            ),
          ),
        ),
        if (fileDescription != null && textColor != null)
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
                  color: widget.linkColor,
                  fontSize: AppConfig.messageFontSize,
                  decoration: TextDecoration.underline,
                  decorationColor: widget.linkColor,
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
      padding: EdgeInsets.symmetric(horizontal: 6, vertical: 2),
      child: Text(
        'GIF',
        style: TextStyle(
          color: Colors.white,
          fontSize: 11,
          fontWeight: FontWeight.bold,
        ),
      ),
    ),
  );
}

class _ImageBubblePlaceholder extends StatelessWidget {
  final Event event;
  final double width, height;
  final BoxFit fit;

  const _ImageBubblePlaceholder({
    required this.event,
    required this.width,
    required this.height,
    required this.fit,
  });

  @override
  Widget build(BuildContext context) {
    final blurHashString =
        event.infoMap.tryGet<String>('xyz.amorgan.blurhash') ??
        'LEHV6nWB2yk8pyo0adR*.7kCMdnj';
    return SizedBox(
      width: width,
      height: height,
      child: BlurHash(
        blurhash: blurHashString,
        width: width,
        height: height,
        fit: fit,
      ),
    );
  }
}
