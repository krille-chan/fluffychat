// SPDX-FileCopyrightText: 2026-Present Christian Kußowski
// SPDX-FileCopyrightText: 2026-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:fluffychat/config/app_config.dart';
import 'package:fluffychat/l10n/l10n.dart';
import 'package:fluffychat/pages/chat_list/active_call_indicator.dart';
import 'package:fluffychat/pages/chat_list/unread_bubble.dart';
import 'package:fluffychat/utils/matrix_live_kit_calls/matrix_live_kit_call.dart';
import 'package:fluffychat/utils/string_color.dart';
import 'package:fluffychat/widgets/avatar.dart';
import 'package:fluffychat/widgets/hover_builder.dart';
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
  final VoidCallback? onTap, onLongPress;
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

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 8),
      child: Material(
        borderRadius: BorderRadius.circular(AppConfig.borderRadius),
        clipBehavior: Clip.hardEdge,
        color: joinedRoom != null && activeChat == joinedRoom.id
            ? theme.colorScheme.secondaryContainer
            : Colors.transparent,
        child: HoverBuilder(
          builder: (context, hovered) => ListTile(
            minTileHeight: 40,
            contentPadding: EdgeInsets.symmetric(horizontal: 8),
            onTap: onTap,
            onLongPress: onLongPress,
            leading: hovered && (isAdmin || joinedRoom != null)
                ? SizedBox.square(
                    dimension: avatarSize,
                    child: IconButton(
                      splashRadius: avatarSize,
                      iconSize: 14,
                      style: IconButton.styleFrom(
                        foregroundColor: theme.colorScheme.onTertiaryContainer,
                        backgroundColor: theme.colorScheme.tertiaryContainer,
                      ),
                      onPressed: onLongPress,
                      icon: const Icon(Icons.edit_outlined),
                    ),
                  )
                : Opacity(
                    opacity: joinedRoom == null ? 0.5 : 1.0,
                    child: Avatar(
                      size: avatarSize,
                      mxContent: avatarUrl,
                      name: '#',
                      backgroundColor: theme.colorScheme.surfaceContainer,
                      textColor:
                          item.name?.colorScheme.primary ??
                          theme.colorScheme.onSurface,
                      shapeBorder: item.roomType == 'm.space'
                          ? RoundedSuperellipseBorder(
                              side: BorderSide(
                                color:
                                    theme.colorScheme.surfaceContainerHighest,
                              ),
                              borderRadius: BorderRadius.circular(
                                AppConfig.borderRadius / 4,
                              ),
                            )
                          : null,
                      borderRadius: item.roomType == 'm.space'
                          ? BorderRadius.circular(AppConfig.borderRadius / 4)
                          : null,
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
                  ),
                ),
                if (joinedRoom != null &&
                    joinedRoom.pushRuleState != PushRuleState.notify)
                  const Padding(
                    padding: EdgeInsets.only(left: 4.0),
                    child: Icon(Icons.notifications_off_outlined, size: 16),
                  ),
                if (joinedRoom != null) UnreadBubble(room: joinedRoom),
              ],
            ),
            trailing: trailing,
          ),
        ),
      ),
    );
  }
}
