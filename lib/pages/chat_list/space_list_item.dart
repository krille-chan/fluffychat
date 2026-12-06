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
    required this.filter,
    this.activeChat,
    this.onTap,
    this.onLongPress,
    required this.isAdmin,
  });

  final Room? joinedRoom;
  final SpaceRoomsChunk$2 item;
  final String filter;
  final String? activeChat;
  final VoidCallback? onTap, onLongPress;
  final bool isAdmin;

  @override
  Widget build(BuildContext context) {
    var joinedRoom = this.joinedRoom;
    final displayname =
        item.name ??
        item.canonicalAlias ??
        joinedRoom?.getLocalizedDisplayname() ??
        L10n.of(context).emptyChat;
    final avatarUrl = item.avatarUrl ?? joinedRoom?.avatar;
    if (!displayname.toLowerCase().contains(filter)) {
      return const SizedBox.shrink();
    }
    if (joinedRoom?.membership == Membership.leave) {
      joinedRoom = null;
    }
    final theme = Theme.of(context);
    const avatarSize = Avatar.defaultSize / 2;

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 1),
      child: Material(
        borderRadius: BorderRadius.circular(AppConfig.borderRadius),
        clipBehavior: Clip.hardEdge,
        color: joinedRoom != null && activeChat == joinedRoom.id
            ? theme.colorScheme.secondaryContainer
            : Colors.transparent,
        child: HoverBuilder(
          builder: (context, hovered) => ListTile(
            minTileHeight: 48,
            contentPadding: EdgeInsets.only(
              left: 8,
              right: joinedRoom == null ? 0 : 8,
            ),
            onTap: onTap,
            onLongPress: joinedRoom != null ? onLongPress : null,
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
                : Avatar(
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
                              color: theme.colorScheme.surfaceContainerHighest,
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
            title: Row(
              children: [
                if (joinedRoom != null &&
                    joinedRoom.hasActiveMatrixRtcCall == true)
                  Padding(
                    padding: const EdgeInsets.only(right: 4.0),
                    child: ActiveCallIndicator(room: joinedRoom),
                  ),
                Expanded(
                  child: Opacity(
                    opacity: joinedRoom == null ? 0.5 : 1,
                    child: Text(
                      displayname,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ),
                ),
                if (joinedRoom != null &&
                    joinedRoom.pushRuleState != PushRuleState.notify)
                  const Padding(
                    padding: EdgeInsets.only(left: 4.0),
                    child: Icon(Icons.notifications_off_outlined, size: 16),
                  ),
                if (joinedRoom != null) UnreadBubble(room: joinedRoom),
                if (item.roomType == 'm.space')
                  Icon(Icons.chevron_right_outlined, size: 20),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
