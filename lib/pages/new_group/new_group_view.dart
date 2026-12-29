// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:fluffychat/config/setting_keys.dart';
import 'package:fluffychat/config/themes.dart';
import 'package:fluffychat/l10n/l10n.dart';
import 'package:fluffychat/pages/new_group/new_group.dart';
import 'package:fluffychat/utils/local_user_names.dart';
import 'package:fluffychat/utils/matrix_sdk_extensions/matrix_locals.dart';
import 'package:fluffychat/widgets/avatar.dart';
import 'package:fluffychat/widgets/layouts/max_width_body.dart';
import 'package:fluffychat/widgets/matrix.dart';
import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';
import 'package:matrix/matrix.dart' show CreateRoomPreset;

class NewGroupView extends StatelessWidget {
  final NewGroupController controller;

  const NewGroupView(this.controller, {super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    final avatar = controller.avatar;
    final space = controller.space;
    final filter = controller.searchController.text.trim().toLowerCase();
    final radioScaleFactor =
        {
          TargetPlatform.iOS,
          TargetPlatform.macOS,
        }.contains(defaultTargetPlatform)
        ? 1.5
        : 1.0;
    return Scaffold(
      appBar: AppBar(
        leading: Center(
          child: BackButton(
            onPressed: controller.loading ? null : Navigator.of(context).pop,
          ),
        ),
        title: Text(
          controller.createGroupType == CreateGroupType.space
              ? L10n.of(context).newSpace
              : L10n.of(context).newGroup,
        ),
        actionsPadding: EdgeInsets.symmetric(horizontal: 12),
        actions: [
          ElevatedButton.icon(
            style: ElevatedButton.styleFrom(
              padding: EdgeInsets.symmetric(horizontal: 16, vertical: 12),
              backgroundColor: controller.loading
                  ? theme.colorScheme.primary.withAlpha(128)
                  : theme.colorScheme.primary,
              foregroundColor: theme.colorScheme.onPrimary,
              disabledBackgroundColor: theme.colorScheme.primaryContainer,
            ),
            onPressed: controller.loading ? null : controller.submitAction,
            label: Text(L10n.of(context).create),
            icon: controller.loading
                ? SizedBox.square(
                    dimension: 16,
                    child: CircularProgressIndicator.adaptive(strokeWidth: 2),
                  )
                : null,
          ),
        ],
      ),
      body: MaxWidthBody(
        child: Column(
          children: <Widget>[
            if (space != null)
              Padding(
                padding: const EdgeInsets.only(bottom: 16.0),
                child: Material(
                  color: theme.colorScheme.tertiaryContainer,
                  child: Center(
                    child: Padding(
                      padding: const EdgeInsets.all(8.0),
                      child: Text(
                        L10n.of(context).willBeCreatedInSpace(
                          space.localDisplayname(
                            MatrixLocals(L10n.of(context)),
                          ),
                        ),
                        style: TextStyle(
                          color: theme.colorScheme.onTertiaryContainer,
                        ),
                      ),
                    ),
                  ),
                ),
              )
            else
              SizedBox(height: 16),
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16.0),
              child: TextField(
                controller: controller.nameController,
                autocorrect: false,
                autofocus: true,
                readOnly: controller.loading,
                decoration: InputDecoration(
                  suffixIcon: IconButton(
                    onPressed: controller.loading
                        ? null
                        : controller.selectPhoto,
                    icon: CircleAvatar(
                      child: avatar == null
                          ? const Icon(Icons.add_a_photo_outlined)
                          : ClipRRect(
                              borderRadius: BorderRadius.circular(90),
                              child: Image.memory(
                                avatar,
                                width: Avatar.defaultSize,
                                height: Avatar.defaultSize,
                                fit: BoxFit.cover,
                              ),
                            ),
                    ),
                  ),
                  hintText: L10n.of(context).groupNameHint,
                  labelText: controller.createGroupType == CreateGroupType.space
                      ? L10n.of(context).spaceName
                      : L10n.of(context).groupName,
                ),
              ),
            ),
            if (controller.createGroupType == .space)
              ListTile(subtitle: Text(L10n.of(context).newSpaceDescription))
            else
              SizedBox(height: 8),
            RadioGroup<CreateRoomPreset>(
              groupValue: controller.createRoomPreset,
              onChanged: controller.setCreateRoomPreset,
              child: Column(
                mainAxisSize: .min,
                children: [
                  RadioListTile.adaptive(
                    enabled: !controller.loading,
                    radioScaleFactor: radioScaleFactor,
                    value: CreateRoomPreset.privateChat,
                    title: Text(L10n.of(context).invitedUsersOnly),
                  ),
                  RadioListTile.adaptive(
                    enabled: !controller.loading,
                    radioScaleFactor: radioScaleFactor,
                    value: CreateRoomPreset.publicChat,
                    title: Text(L10n.of(context).anyoneCanJoin),
                  ),
                ],
              ),
            ),
            Padding(
              padding: EdgeInsets.all(16),
              child: TextField(
                controller: controller.searchController,
                readOnly: controller.loading,
                onChanged: controller.onSearchTextChanged,
                decoration: InputDecoration(
                  filled: true,
                  fillColor: theme.colorScheme.secondaryContainer,
                  border: OutlineInputBorder(
                    borderSide: BorderSide.none,
                    borderRadius: BorderRadius.circular(99),
                  ),
                  hintText: L10n.of(context).searchForUsers,
                  prefixIcon: Icon(Icons.search_outlined),
                  suffixIcon: controller.isSearching
                      ? CircularProgressIndicator.adaptive()
                      : controller.searchController.text.isEmpty
                      ? null
                      : IconButton(
                          icon: Icon(Icons.close),
                          onPressed: controller.cancelSearch,
                          tooltip: L10n.of(context).cancel,
                        ),
                ),
              ),
            ),
            AnimatedContainer(
              duration: FluffyThemes.animationDuration,
              curve: FluffyThemes.animationCurve,
              height: controller.selectedUsers.isEmpty ? 0 : 52,
              child: ListView.separated(
                padding: EdgeInsets.symmetric(horizontal: 16),
                scrollDirection: .horizontal,
                itemCount: controller.selectedUsers.length,
                separatorBuilder: (_, _) => const SizedBox(width: 8),
                itemBuilder: (context, i) {
                  final profile = controller.selectedUsers[i];
                  final name = LocalUserNames.instance.displayNameForProfile(
                    Matrix.of(context).client,
                    profile,
                  );
                  return FilterChip(
                    avatar: Avatar(
                      name: name,
                      mxContent: profile.avatarUrl,
                      size: 20,
                    ),
                    label: Text(name),
                    onDeleted: () => controller.toggleUser(profile),
                    onSelected: (_) {},
                  );
                },
              ),
            ),
            ListView.builder(
              shrinkWrap: true,
              physics: NeverScrollableScrollPhysics(),
              itemCount: controller.foundUsers.length,
              itemBuilder: (context, i) {
                final profile = controller.foundUsers[i];
                final isSelected = controller.selectedUsers.contains(profile);
                final name = LocalUserNames.instance.displayNameForProfile(
                  Matrix.of(context).client,
                  profile,
                );
                if (!'$name${profile.userId}'.trim().toLowerCase().contains(
                  filter,
                )) {
                  return const SizedBox.shrink();
                }

                return CheckboxListTile.adaptive(
                  checkboxShape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(90),
                  ),
                  checkboxScaleFactor:
                      {
                        TargetPlatform.iOS,
                        TargetPlatform.macOS,
                      }.contains(defaultTargetPlatform)
                      ? 1.5
                      : 1.0,
                  controlAffinity: ListTileControlAffinity.trailing,
                  secondary: Avatar(name: name, mxContent: profile.avatarUrl),
                  title: Text(name, maxLines: 1, overflow: .ellipsis),
                  subtitle: Text(
                    profile.userId,
                    maxLines: 1,
                    overflow: .ellipsis,
                  ),
                  value: isSelected,
                  onChanged:
                      controller.loading ||
                          (!isSelected &&
                              controller.selectedUsers.length >=
                                  AppSettings.roomCreationMaxInvite.value)
                      ? null
                      : (_) => controller.toggleUser(profile),
                );
              },
            ),
          ],
        ),
      ),
    );
  }
}
