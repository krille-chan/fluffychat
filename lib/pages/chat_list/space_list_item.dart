// SPDX-FileCopyrightText: 2026-Present Christian Kußowski
// SPDX-FileCopyrightText: 2026-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:fluffychat/config/app_config.dart';
import 'package:fluffychat/l10n/l10n.dart';
import 'package:fluffychat/pages/chat_list/active_call_indicator.dart';
import 'package:fluffychat/pages/chat_list/unread_bubble.dart';
import 'package:fluffychat/pages/space_mute/space_mute_ui.dart';
import 'package:fluffychat/utils/matrix_live_kit_calls/matrix_live_kit_call.dart';
import 'package:fluffychat/utils/room_mute.dart';
import 'package:fluffychat/widgets/avatar.dart';
import 'package:fluffychat/widgets/hover_builder.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';
import 'package:matrix/matrix.dart';

class SpaceListItem extends StatelessWidget {
  const SpaceListItem({
    super.key,
    this.joinedRoom,
    required this.item,
    this.activeChat,
    this.onTap,
    this.onLongPress,
    required this.isAdmin,
    this.trailing,
  });

  final Room? joinedRoom;
  final SpaceRoomsChunk$2 item;
  final String? activeChat;
  final VoidCallback? onTap;
  final void Function(BuildContext context, [Offset? globalPosition])?
  onLongPress;
  final bool isAdmin;
  final Widget? trailing;

  @override
  Widget build(BuildContext context) {
    var joinedRoom = this.joinedRoom;
    final displayname =
        item.name ??
        item.canonicalAlias ??
        joinedRoom?.getLocalizedDisplayname() ??
        L10n.of(context).emptyChat;
    final avatarUrl = item.avatarUrl ?? joinedRoom?.avatar;
    if (joinedRoom?.membership == Membership.leave) {
      joinedRoom = null;
    }
    final theme = Theme.of(context);
    const avatarSize = Avatar.defaultSize / 2;
    final isSpace = item.roomType == 'm.space';

    return Padding(
      padding: isSpace
          ? EdgeInsets.zero
          : const EdgeInsets.symmetric(horizontal: 8),
      child: Material(
        borderRadius: isSpace
            ? null
            : BorderRadius.circular(AppConfig.borderRadius / 2),
        clipBehavior: Clip.hardEdge,
        color: joinedRoom != null && activeChat == joinedRoom.id
            ? theme.colorScheme.secondaryContainer
            : Colors.transparent,
        child: HoverBuilder(
          builder: (context, hovered) => GestureDetector(
            onLongPressStart: onLongPress == null
                ? null
                : (details) {
                    HapticFeedback.heavyImpact();
                    onLongPress?.call(context, details.globalPosition);
                  },
            onSecondaryTapDown: onLongPress == null
                ? null
                : (details) =>
                      onLongPress?.call(context, details.globalPosition),
            child: ListTile(
              minTileHeight: 40,
              contentPadding: isSpace
                  ? null
                  : EdgeInsets.symmetric(horizontal: 8),
              onTap: onTap,
              leading: Avatar(
                size: avatarSize,
                mxContent: avatarUrl,
                name: '#',
                backgroundColor: theme.colorScheme.surfaceContainer,
                textColor: theme.colorScheme.onSurfaceVariant,
                shapeBorder: isSpace
                    ? RoundedSuperellipseBorder(
                        side: BorderSide(
                          color: theme.colorScheme.outlineVariant,
                        ),
                        borderRadius: BorderRadius.circular(
                          AppConfig.borderRadius / 4,
                        ),
                      )
                    : CircleBorder(
                        side: BorderSide(
                          color: theme.colorScheme.outlineVariant,
                        ),
                      ),
              ),
              title: Row(
                children: [
                  if (joinedRoom != null &&
                      joinedRoom.hasActiveMatrixRtcCall == true)
                    Padding(
                      padding: const EdgeInsets.only(right: 4.0),
                      child: ActiveCallIndicator(room: joinedRoom),
                    ),
                  Expanded(
                    child: Text(
                      displayname,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                        color: joinedRoom != null
                            ? null
                            : theme.colorScheme.outline,
                        fontWeight: isSpace ? .w500 : null,
                      ),
                    ),
                  ),
                  if (joinedRoom != null &&
                      joinedRoom.pushRuleState != PushRuleState.notify)
                    Padding(
                      padding: const EdgeInsets.only(left: 4.0),
                      child: Icon(joinedRoom.notificationLevel.icon, size: 16),
                    ),
                  if (joinedRoom != null) UnreadBubble(room: joinedRoom),
                  if (hovered &&
                      onLongPress != null &&
                      (isAdmin || joinedRoom != null))
                    Builder(
                      builder: (context) => IconButton(
                        iconSize: 20,
                        padding: EdgeInsets.zero,
                        hoverColor: Colors.transparent,
                        splashColor: Colors.transparent,
                        mouseCursor: MouseCursor.defer,
                        constraints: const BoxConstraints(),
                        style: IconButton.styleFrom(
                          tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                        ),
                        icon: Icon(Icons.adaptive.more_outlined),
                        onPressed: () => onLongPress!(context),
                      ),
                    ),
                ],
              ),
              trailing: trailing,
            ),
          ),
        ),
      ),
    );
  }
}
