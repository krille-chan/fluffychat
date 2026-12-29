// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:fluffychat/config/app_config.dart';
import 'package:fluffychat/l10n/l10n.dart';
import 'package:fluffychat/utils/local_user_names.dart';
import 'package:fluffychat/widgets/avatar.dart';
import 'package:fluffychat/widgets/mxc_image_viewer.dart';
import 'package:material_ui/material_ui.dart';
import 'package:matrix/matrix.dart';

class ChatInvitePreview extends StatelessWidget {
  final Room room;

  const ChatInvitePreview({super.key, required this.room});

  @override
  Widget build(BuildContext context) {
    final inviteState = room.unsafeGetUserFromMemoryOrFallback(
      room.client.userID!,
    );
    final sender = room
        .unsafeGetUserFromMemoryOrFallback(inviteState.senderId)
        .localDisplayname();
    final nameOrAlias = room.name.isNotEmpty
        ? room.name
        : room.canonicalAlias.isNotEmpty
        ? room.canonicalAlias
        : null;
    final roomAvatar = room.avatar;

    return Center(
      child: Container(
        padding: const EdgeInsets.all(32.0),
        alignment: .center,
        constraints: BoxConstraints(maxWidth: 320),
        child: Column(
          mainAxisAlignment: .center,
          crossAxisAlignment: .center,
          spacing: 16,
          children: [
            Avatar(
              mxContent: roomAvatar,
              name: room.localDisplayname(),
              size: Avatar.defaultSize * 2.5,
              onTap: roomAvatar != null
                  ? () => showDialog(
                      context: context,
                      builder: (_) => MxcImageViewer(roomAvatar),
                    )
                  : null,
              borderRadius: room.isSpace
                  ? BorderRadius.circular(AppConfig.spaceBorderRadius * 2.5)
                  : null,
            ),
            Text(
              nameOrAlias == null
                  ? L10n.of(context).youInvitedBy(sender)
                  : room.isSpace
                  ? L10n.of(
                      context,
                    ).senderHasInvitedYouToTheSpace(sender, nameOrAlias)
                  : L10n.of(
                      context,
                    ).senderHasInvitedYouToTheChat(sender, nameOrAlias),
              textAlign: .center,
            ),
          ],
        ),
      ),
    );
  }
}
