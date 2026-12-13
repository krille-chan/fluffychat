// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:fluffychat/config/setting_keys.dart';
import 'package:fluffychat/config/themes.dart';
import 'package:fluffychat/l10n/l10n.dart';
import 'package:fluffychat/pages/new_group/new_group.dart';
import 'package:fluffychat/utils/matrix_sdk_extensions/matrix_locals.dart';
import 'package:fluffychat/widgets/avatar.dart';
import 'package:fluffychat/widgets/layouts/max_width_body.dart';
import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';

class NewGroupView extends StatelessWidget {
  final NewGroupController controller;

  const NewGroupView(this.controller, {super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    final avatar = controller.avatar;
    final space = controller.space;
    final filter = controller.searchController.text.trim().toLowerCase();
    return Scaffold(
      appBar: AppBar(
        leading: Center(
          child: BackButton(
            onPressed: controller.loading ? null : Navigator.of(context).pop,
          ),
        ),
        centerTitle: true,
        title: SegmentedButton<CreateGroupType>(
          selected: {controller.createGroupType},
          onSelectionChanged: controller.loading
              ? null
              : controller.setCreateGroupType,
          segments: [
            ButtonSegment(
              value: CreateGroupType.group,
              label: Text(L10n.of(context).group),
            ),
            ButtonSegment(
              value: CreateGroupType.space,
              label: Text(L10n.of(context).space),
            ),
          ],
        ),

        actionsPadding: EdgeInsets.symmetric(horizontal: 12),
      ),
      body: MaxWidthBody(
        child: Column(
          children: <Widget>[
            if (space != null)
              Material(
                color: theme.colorScheme.tertiaryContainer,
                child: Center(
                  child: Padding(
                    padding: const EdgeInsets.all(8.0),
                    child: Text(
                      L10n.of(context).willBeCreatedInSpace(
                        space.getLocalizedDisplayname(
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
            Padding(
              padding: EdgeInsets.all(32),
              child: Text(
                controller.createGroupType == CreateGroupType.space
                    ? L10n.of(context).newSpace
                    : L10n.of(context).newGroup,
                style: theme.textTheme.titleLarge,
              ),
            ),
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16.0),
              child: Row(
                children: [
                  Expanded(
                    child: TextField(
                      controller: controller.nameController,
                      autocorrect: false,
                      readOnly: controller.loading,
                      decoration: InputDecoration(
                        hintText:
                            controller.createGroupType == CreateGroupType.space
                            ? L10n.of(context).spaceName
                            : L10n.of(context).groupName,
                      ),
                    ),
                  ),
                  const SizedBox(width: 16),
                  InkWell(
                    borderRadius: BorderRadius.circular(Avatar.defaultSize / 2),
                    onTap: controller.loading ? null : controller.selectPhoto,
                    child: CircleAvatar(
                      radius: Avatar.defaultSize / 2,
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
                  const SizedBox(width: 12),
                ],
              ),
            ),
            const SizedBox(height: 16),
            SwitchListTile.adaptive(
              title: Text(
                controller.createGroupType == CreateGroupType.space
                    ? L10n.of(context).spaceIsPublic
                    : L10n.of(context).groupIsPublic,
              ),
              value: controller.publicGroup,
              onChanged: controller.loading ? null : controller.setPublicGroup,
            ),
            AnimatedSize(
              duration: FluffyThemes.animationDuration,
              curve: FluffyThemes.animationCurve,
              child: controller.publicGroup
                  ? SwitchListTile.adaptive(
                      title: Text(L10n.of(context).groupCanBeFoundViaSearch),
                      value: controller.groupCanBeFound,
                      onChanged: controller.loading
                          ? null
                          : controller.setGroupCanBeFound,
                    )
                  : const SizedBox.shrink(),
            ),
            AnimatedSize(
              duration: FluffyThemes.animationDuration,
              curve: FluffyThemes.animationCurve,
              child: controller.createGroupType == CreateGroupType.space
                  ? const SizedBox.shrink()
                  : SwitchListTile.adaptive(
                      title: Text(
                        L10n.of(context).enableEncryption,
                        style: TextStyle(color: theme.colorScheme.onSurface),
                      ),
                      value: !controller.publicGroup,
                      onChanged: null,
                    ),
            ),
            AnimatedSize(
              duration: FluffyThemes.animationDuration,
              curve: FluffyThemes.animationCurve,
              child: controller.createGroupType == CreateGroupType.space
                  ? ListTile(
                      contentPadding: const EdgeInsets.symmetric(
                        horizontal: 32,
                      ),
                      trailing: const Padding(
                        padding: EdgeInsets.symmetric(horizontal: 16.0),
                        child: Icon(Icons.info_outlined),
                      ),
                      subtitle: Text(L10n.of(context).newSpaceDescription),
                    )
                  : const SizedBox.shrink(),
            ),
            Padding(
              padding: const EdgeInsets.all(16.0),
              child: SizedBox(
                width: double.infinity,
                child: ElevatedButton.icon(
                  style: ElevatedButton.styleFrom(
                    padding: EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                    backgroundColor: controller.loading
                        ? theme.colorScheme.primary.withAlpha(128)
                        : theme.colorScheme.primary,
                    foregroundColor: theme.colorScheme.onPrimary,
                    disabledBackgroundColor: theme.colorScheme.primaryContainer,
                  ),
                  onPressed: controller.loading
                      ? null
                      : controller.submitAction,
                  label: Text(L10n.of(context).create),
                  icon: controller.loading
                      ? SizedBox.square(
                          dimension: 16,
                          child: CircularProgressIndicator.adaptive(
                            strokeWidth: 2,
                          ),
                        )
                      : null,
                ),
              ),
            ),
            Divider(height: 32),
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
                  final name = profile.displayName ?? profile.userId.localpart;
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
                if (!'${profile.displayName ?? ''}${profile.userId}'
                    .trim()
                    .toLowerCase()
                    .contains(filter)) {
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
                  secondary: Avatar(
                    name: profile.displayName ?? profile.userId.localpart,
                    mxContent: profile.avatarUrl,
                  ),
                  title: Text(
                    profile.displayName ?? profile.userId.localpart,
                    maxLines: 1,
                    overflow: .ellipsis,
                  ),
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
