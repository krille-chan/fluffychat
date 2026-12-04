// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:cupertino_ui/cupertino_ui.dart';
import 'package:fluffychat/config/setting_keys.dart';
import 'package:fluffychat/config/themes.dart';
import 'package:fluffychat/l10n/l10n.dart';
import 'package:fluffychat/pages/chat/chat.dart';
import 'package:fluffychat/pages/chat/chat_event_list_item.dart';
import 'package:fluffychat/pages/chat/chat_invite_preview.dart';
import 'package:fluffychat/pages/chat/encryption_info.dart';
import 'package:fluffychat/pages/chat/seen_by_row.dart';
import 'package:fluffychat/pages/chat/typing_indicators.dart';
import 'package:fluffychat/utils/matrix_sdk_extensions/filtered_timeline_extension.dart';
import 'package:fluffychat/utils/platform_infos.dart';
import 'package:material_ui/material_ui.dart';

class ChatEventList extends StatelessWidget {
  final ChatController controller;

  const ChatEventList({super.key, required this.controller});

  @override
  Widget build(BuildContext context) {
    final timeline = controller.timeline;

    if (controller.room.membership == .invite) {
      return ChatInvitePreview(room: controller.room);
    }

    if (timeline == null) {
      return const Center(child: CupertinoActivityIndicator());
    }

    final horizontalPadding = FluffyThemes.isColumnMode(context) ? 8.0 : 0.0;

    final events = timeline.events.filterByVisibleInGui(
      threadId: controller.activeThreadId,
    );

    // create a map of eventId --> index to greatly improve performance of
    // ListView's findChildIndexCallback
    final thisEventsKeyMap = <String, int>{};
    for (var i = 0; i < events.length; i++) {
      thisEventsKeyMap[events[i].eventId] = i;
    }

    // Without the split event in the list (e.g. in a thread) there is no split:
    final splitEventIndex = thisEventsKeyMap[controller.futureSplitEventId];
    final splitIndex = splitEventIndex ?? 0;
    const centerKey = ValueKey('chat_event_list_center');

    return SelectionArea(
      child: MediaQuery(
        data: MediaQuery.of(context).copyWith(
          textScaler: TextScaler.linear(AppSettings.fontSizeFactor.value),
        ),
        child: CustomScrollView(
          reverse: true,
          center: splitEventIndex == null
              ? controller.footerSliverKey
              : centerKey,
          controller: controller.scrollController,
          keyboardDismissBehavior: PlatformInfos.isIOS
              ? ScrollViewKeyboardDismissBehavior.onDrag
              : ScrollViewKeyboardDismissBehavior.manual,
          slivers: [
            // Footer to display typing indicator and read receipts:
            SliverPadding(
              key: controller.footerSliverKey,
              padding: EdgeInsets.only(
                bottom:
                    8 +
                    (controller.inputBarHeight ??
                        (72 + (FluffyThemes.isColumnMode(context) ? 16 : 0))),
                left: horizontalPadding,
                right: horizontalPadding,
              ),
              // Only request more events once the footer is in view:
              sliver: SliverLayoutBuilder(
                builder: (context, constraints) {
                  if (timeline.canRequestFuture &&
                      !timeline.isRequestingFuture &&
                      constraints.remainingCacheExtent > 0) {
                    WidgetsBinding.instance.addPostFrameCallback(
                      (_) => controller.requestFuture(),
                    );
                  }
                  return SliverToBoxAdapter(
                    child: timeline.canRequestFuture
                        ? Center(
                            child: TextButton.icon(
                              onPressed: timeline.isRequestingFuture
                                  ? null
                                  : controller.requestFuture,
                              icon: timeline.isRequestingFuture
                                  ? CircularProgressIndicator.adaptive(
                                      strokeWidth: 2,
                                    )
                                  : const Icon(Icons.arrow_downward_outlined),
                              label: Text(L10n.of(context).loadMore),
                            ),
                          )
                        : Column(
                            mainAxisSize: .min,
                            children: [
                              if (events.isNotEmpty)
                                SeenByRow(
                                  event: events.first,
                                  timeline: timeline,
                                ),
                              TypingIndicators(controller),
                              EncryptionInfo(room: controller.room),
                            ],
                          ),
                  );
                },
              ),
            ),
            // Events newer than the split, laid out from the center downwards
            // so that newly loaded events are appended at the end:
            SliverPadding(
              padding: EdgeInsets.symmetric(horizontal: horizontalPadding),
              sliver: SliverList(
                delegate: SliverChildBuilderDelegate(
                  (context, i) {
                    final event = events[splitIndex - 1 - i];
                    return ChatEventListItem(
                      key: ValueKey(event.transactionId ?? event.eventId),
                      controller: controller,
                      timeline: timeline,
                      events: events,
                      i: splitIndex - 1 - i,
                    );
                  },
                  childCount: splitIndex,
                  findChildIndexCallback: (key) {
                    final i = controller.findChildIndexCallback(
                      key,
                      thisEventsKeyMap,
                    );
                    return i == null || i >= splitIndex
                        ? null
                        : splitIndex - 1 - i;
                  },
                ),
              ),
            ),
            SliverPadding(
              key: centerKey,
              padding: EdgeInsets.symmetric(horizontal: horizontalPadding),
              sliver: SliverList(
                delegate: SliverChildBuilderDelegate(
                  (context, i) {
                    final event = events[splitIndex + i];
                    return ChatEventListItem(
                      key: ValueKey(event.transactionId ?? event.eventId),
                      controller: controller,
                      timeline: timeline,
                      events: events,
                      i: splitIndex + i,
                    );
                  },
                  childCount: events.length - splitIndex,
                  findChildIndexCallback: (key) {
                    final i = controller.findChildIndexCallback(
                      key,
                      thisEventsKeyMap,
                    );
                    return i == null || i < splitIndex ? null : i - splitIndex;
                  },
                ),
              ),
            ),
            // Request history button or progress indicator:
            SliverPadding(
              padding: EdgeInsets.only(
                top: 8 + MediaQuery.paddingOf(context).top,
                left: horizontalPadding,
                right: horizontalPadding,
              ),
              // Only request more events once the button is in view:
              sliver: SliverLayoutBuilder(
                builder: (context, constraints) {
                  if (controller.activeThreadId == null &&
                      timeline.canRequestHistory &&
                      !timeline.isRequestingHistory &&
                      constraints.remainingCacheExtent > 0) {
                    WidgetsBinding.instance.addPostFrameCallback(
                      controller.requestHistory,
                    );
                  }
                  return SliverToBoxAdapter(
                    child:
                        controller.activeThreadId != null ||
                            !timeline.canRequestHistory
                        ? const SizedBox.shrink()
                        : Center(
                            child: TextButton.icon(
                              onPressed: timeline.isRequestingHistory
                                  ? null
                                  : controller.requestHistory,
                              icon: timeline.isRequestingHistory
                                  ? CircularProgressIndicator.adaptive(
                                      strokeWidth: 2,
                                    )
                                  : const Icon(Icons.arrow_upward_outlined),
                              label: Text(L10n.of(context).loadMore),
                            ),
                          ),
                  );
                },
              ),
            ),
          ],
        ),
      ),
    );
  }
}
