// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:collection/collection.dart';
import 'package:fluffychat/config/app_config.dart';
import 'package:fluffychat/config/themes.dart';
import 'package:fluffychat/pages/chat/chat.dart';
import 'package:fluffychat/pages/chat/events/message.dart';
import 'package:fluffychat/utils/account_config.dart';
import 'package:fluffychat/utils/date_time_extension.dart';
import 'package:fluffychat/utils/matrix_sdk_extensions/filtered_timeline_extension.dart';
import 'package:material_ui/material_ui.dart';
import 'package:matrix/matrix.dart';
import 'package:scroll_to_index/scroll_to_index.dart';

class ChatEventListItem extends StatelessWidget {
  final ChatController controller;
  final Timeline timeline;
  final List<Event> events;
  final int i;

  const ChatEventListItem({
    super.key,
    required this.controller,
    required this.timeline,
    required this.events,
    required this.i,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colors = [theme.secondaryBubbleColor, theme.bubbleColor];
    final hasWallpaper =
        controller.room.client.applicationAccountConfig.wallpaperUrl != null;

    // The message at this index:
    final event = events[i];
    final animateIn =
        (event.transactionId ?? event.eventId) == controller.animateInEventId;

    final nextEvent = i + 1 < events.length ? events[i + 1] : null;
    final previousEvent = i > 0 ? events[i - 1] : null;

    // Collapsed state event
    final canExpand =
        event.isCollapsedState &&
        nextEvent?.isCollapsedState == true &&
        previousEvent?.isCollapsedState != true;
    final isCollapsed =
        event.isCollapsedState &&
        previousEvent?.isCollapsedState == true &&
        !controller.expandedEventIds.contains(event.eventId);

    final displayDate =
        event.type == EventTypes.RoomCreate ||
        nextEvent == null ||
        !event.originServerTs.sameDay(nextEvent.originServerTs);

    return AutoScrollTag(
      key: ValueKey(event.transactionId ?? event.eventId),
      index: i,
      controller: controller.scrollController,
      child: Column(
        mainAxisSize: .min,
        children: [
          if (!isCollapsed && displayDate)
            Padding(
              padding: const EdgeInsets.only(top: 8.0, bottom: 16.0),
              child: Center(
                child: Padding(
                  padding: const EdgeInsets.only(top: 4.0),
                  child: Material(
                    borderRadius: BorderRadius.circular(
                      AppConfig.borderRadius * 2,
                    ),
                    color: theme.colorScheme.inverseSurface.withAlpha(200),
                    child: Padding(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 8.0,
                        vertical: 2.0,
                      ),
                      child: Text(
                        event.originServerTs.localizedDate(context),
                        style: TextStyle(
                          fontWeight: FontWeight.bold,
                          color: theme.colorScheme.onInverseSurface,
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          Message(
            event,
            bigEmojis: controller.bigEmojis,
            animateIn: animateIn,
            onSwipe: () => controller.replyAction(replyTo: event),
            onInfoTab: controller.showEventInfo,
            onMention: () => controller.sendController.text +=
                '${event.senderFromMemoryOrFallback.mention} ',
            highlightMarker: controller.scrollToEventIdMarker == event.eventId,
            onSelect: controller.onSelectMessage,
            scrollToEventId: controller.scrollToEventId,
            longPressSelect: controller.selectedEvents.isNotEmpty,
            selected: controller.selectedEvents.any(
              (e) => e.eventId == event.eventId,
            ),
            singleSelected:
                controller.selectedEvents.singleOrNull?.eventId ==
                event.eventId,
            onEdit: controller.editSelectedEventAction,
            timeline: timeline,
            displayReadMarker:
                i > 0 && controller.readMarkerEventId == event.eventId,
            nextEvent: nextEvent,
            previousEvent: previousEvent,
            wallpaperMode: hasWallpaper,
            scrollController: controller.scrollController,
            colors: colors,
            isCollapsed: isCollapsed,
            enterThread: controller.activeThreadId == null
                ? controller.enterThread
                : null,
            onExpand: canExpand
                ? () => controller.expandEventsFrom(
                    event,
                    !controller.expandedEventIds.contains(event.eventId),
                  )
                : null,
          ),
        ],
      ),
    );
  }
}
