// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'dart:async';

import 'package:fluffychat/l10n/l10n.dart';
import 'package:fluffychat/pages/chat/chat.dart';
import 'package:fluffychat/pages/chat/chat_app_bar_list_tile.dart';
import 'package:fluffychat/utils/local_user_names.dart';
import 'package:fluffychat/utils/matrix_sdk_extensions/matrix_locals.dart';
import 'package:fluffychat/widgets/adaptive_dialogs/show_modal_action_popup.dart';
import 'package:fluffychat/widgets/future_loading_dialog.dart';
import 'package:material_ui/material_ui.dart';
import 'package:matrix/matrix.dart';

class PinnedEvents extends StatelessWidget {
  final ChatController controller;

  const PinnedEvents(this.controller, {super.key});

  Future<void> _displayPinnedEventsDialog(BuildContext context) async {
    final l10n = L10n.of(context);
    final eventsResult = await showFutureLoadingDialog(
      context: context,
      future: () => Future.wait(
        controller.room.pinnedEventIds.map(
          (eventId) => controller.room.getEventById(eventId),
        ),
      ),
    );
    final events = eventsResult.result;
    if (events == null) return;
    if (!context.mounted) return;

    final eventId = events.length == 1
        ? events.single?.eventId
        : await showModalActionPopup<String>(
            context: context,
            title: l10n.pin,
            cancelLabel: l10n.cancel,
            actions: events
                .whereType<Event>()
                .map(
                  (event) => AdaptiveModalAction(
                    value: event.eventId,
                    icon: const Icon(Icons.push_pin_outlined),
                    label: l10n.senderMessage(
                      event.senderId == event.room.client.userID
                          ? l10n.you
                          : event.senderFromMemoryOrFallback.localDisplayname(),
                      event
                          .calcLocalizedBody(
                            MatrixLocals(l10n),
                            hideReply: true,
                          )
                          .trim()
                          .replaceAll('\n', ' '),
                    ),
                  ),
                )
                .toList(),
          );

    if (eventId != null) controller.scrollToEventId(eventId);
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    final pinnedEventIds = controller.room.pinnedEventIds;

    if (pinnedEventIds.isEmpty || controller.activeThreadId != null) {
      return const SizedBox.shrink();
    }

    return FutureBuilder<Event?>(
      future: controller.room.getEventById(pinnedEventIds.last),
      builder: (context, snapshot) {
        final event = snapshot.data;
        return ChatAppBarListTile(
          title: event == null
              ? snapshot.connectionState == ConnectionState.done
                    ? L10n.of(context).oopsSomethingWentWrong
                    : L10n.of(context).loadingPleaseWait
              : L10n.of(context).senderMessage(
                  event.senderId == event.room.client.userID
                      ? L10n.of(context).you
                      : event.senderFromMemoryOrFallback.localDisplayname(),
                  event
                      .calcLocalizedBody(
                        MatrixLocals(L10n.of(context)),
                        hideReply: true,
                      )
                      .replaceAll('\n', ' '),
                ),
          leading: IconButton(
            splashRadius: 18,
            iconSize: 18,
            color: theme.colorScheme.onSurfaceVariant,
            icon: const Icon(Icons.push_pin),
            tooltip: L10n.of(context).unpin,
            onPressed: controller.room.canSendEvent(EventTypes.RoomPinnedEvents)
                ? () => controller.unpinEvent(pinnedEventIds.last)
                : null,
          ),
          onTap: () => _displayPinnedEventsDialog(context),
        );
      },
    );
  }
}
