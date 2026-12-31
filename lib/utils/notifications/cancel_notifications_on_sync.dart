// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:fluffychat/l10n/l10n.dart';
import 'package:fluffychat/utils/notifications/push_helper.dart';
import 'package:fluffychat/utils/platform_infos.dart';
import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:matrix/matrix_api_lite/model/sync_update.dart';
import 'package:matrix/matrix_api_lite/utils/try_get_map_extension.dart';

Future<void> cancelNotificationsOnSync(
  SyncUpdate syncUpdate,
  String clientName,
  String userId,
  L10n l10n,
  FlutterLocalNotificationsPlugin flutterLocalNotificationsPlugin,
) async {
  final newReadRoomIds = <String>{
    ...?syncUpdate.rooms?.join?.entries
        .where(
          (entry) =>
              (entry.value.ephemeral?.any(
                    (event) =>
                        event.type == 'm.receipt' &&
                        event.content.values.any(
                          (value) =>
                              value is Map<String, Object?> &&
                              (value
                                          .tryGetMap<String, Object?>('m.read')
                                          ?.keys
                                          .contains(userId) ==
                                      true ||
                                  value
                                          .tryGetMap<String, Object?>(
                                            'm.read.private',
                                          )
                                          ?.keys
                                          .contains(userId) ==
                                      true),
                        ),
                  ) ??
                  false) &&
              entry.value.unreadNotifications?.notificationCount == 0,
        )
        .map((entry) => entry.key)
        .toSet(),
    ...?syncUpdate.rooms?.leave?.keys,
  };
  if (newReadRoomIds.isEmpty) return;

  List<ActiveNotification>? activeNotifications;

  for (final roomId in newReadRoomIds) {
    if (PlatformInfos.isMacOS || PlatformInfos.isIOS || PlatformInfos.isWeb) {
      activeNotifications ??= await flutterLocalNotificationsPlugin
          .getActiveNotifications();
      for (final notification in activeNotifications) {
        final payload = FluffyChatPushPayload.fromString(
          notification.payload ?? '',
        );
        if (payload.clientName != clientName || payload.roomId != roomId) {
          continue;
        }
        final id = notification.id;
        // TODO: notifications from NSE have no id. How to clean them up?
        if (id == null) continue;
        await flutterLocalNotificationsPlugin.cancel(id: id);
      }
      continue;
    }
    final id = '${clientName}_$roomId'.hashCode;
    await flutterLocalNotificationsPlugin.cancel(id: id);
  }

  if (PlatformInfos.isAndroid) {
    await updateSummaryNotification(
      clientName: clientName,
      flutterLocalNotificationsPlugin: flutterLocalNotificationsPlugin,
      l10n: l10n,
    );
  }
  await updateAppBadge(flutterLocalNotificationsPlugin);
}
