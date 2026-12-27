// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:async/async.dart';
import 'package:fluffychat/config/setting_keys.dart';
import 'package:fluffychat/l10n/l10n.dart';
import 'package:fluffychat/utils/fluffy_share.dart';
import 'package:fluffychat/utils/platform_infos.dart';
import 'package:fluffychat/widgets/adaptive_dialogs/show_ok_cancel_alert_dialog.dart';
import 'package:fluffychat/widgets/avatar.dart';
import 'package:fluffychat/widgets/matrix.dart';
import 'package:fluffychat/widgets/mxc_image_viewer.dart';
import 'package:go_router/go_router.dart';
import 'package:material_ui/material_ui.dart';
import 'package:matrix/matrix.dart' hide Result;
import 'package:url_launcher/url_launcher.dart';
import 'package:url_launcher/url_launcher_string.dart';

import 'settings.dart';

class SettingsView extends StatelessWidget {
  final SettingsController controller;

  const SettingsView(this.controller, {super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Scaffold(
      appBar: AppBar(
        title: Text(L10n.of(context).settings),
        leading: Center(
          child: BackButton(onPressed: () => context.go('/rooms')),
        ),
      ),
      body: ListTileTheme(
        iconColor: theme.colorScheme.onSurface,
        child: ListView(
          key: const Key('SettingsListViewContent'),
          children: <Widget>[
            FutureBuilder<Profile>(
              future: controller.profileFuture,
              builder: (context, snapshot) {
                final profile = snapshot.data;
                final avatar = profile?.avatarUrl;
                final mxid =
                    Matrix.of(context).client.userID ?? L10n.of(context).user;
                final displayname =
                    profile?.displayName ?? mxid.localpart ?? mxid;
                final avatarActions = [
                  if (PlatformInfos.isMobile) AvatarAction.camera,
                  AvatarAction.file,
                  if (avatar != null) AvatarAction.remove,
                ];
                final avatarButtonStyle = IconButton.styleFrom(
                  backgroundColor: theme.colorScheme.primaryContainer,
                  foregroundColor: theme.colorScheme.onPrimaryContainer,
                  shadowColor: theme.colorScheme.shadow,
                  elevation: 2,
                );
                return Column(
                  crossAxisAlignment: .center,
                  mainAxisSize: .min,
                  children: [
                    Stack(
                      children: [
                        Avatar(
                          mxContent: avatar,
                          name: displayname,
                          size: Avatar.defaultSize * 2.5,
                          animated: true,
                          onTap: avatar != null
                              ? () => showDialog(
                                  context: context,
                                  builder: (_) => MxcImageViewer(avatar),
                                )
                              : null,
                        ),
                        if (profile != null)
                          Positioned(
                            bottom: 0,
                            right: 0,
                            child: avatarActions.length == 1
                                ? IconButton(
                                    style: avatarButtonStyle,
                                    tooltip: L10n.of(context).changeYourAvatar,
                                    onPressed: () => controller.setAvatarAction(
                                      avatarActions.single,
                                    ),
                                    icon: const Icon(Icons.camera_alt_outlined),
                                  )
                                : PopupMenuButton<AvatarAction>(
                                    style: avatarButtonStyle,
                                    tooltip: L10n.of(context).changeYourAvatar,
                                    onSelected: controller.setAvatarAction,
                                    icon: const Icon(Icons.camera_alt_outlined),
                                    itemBuilder: (context) => [
                                      for (final action in avatarActions)
                                        PopupMenuItem(
                                          value: action,
                                          child: Row(
                                            mainAxisSize: .min,
                                            spacing: 12,
                                            children: [
                                              Icon(switch (action) {
                                                AvatarAction.camera =>
                                                  Icons.camera_alt_outlined,
                                                AvatarAction.file =>
                                                  Icons.photo_outlined,
                                                AvatarAction.remove =>
                                                  Icons.delete_outlined,
                                              }),
                                              Text(switch (action) {
                                                AvatarAction.camera => L10n.of(
                                                  context,
                                                ).openCamera,
                                                AvatarAction.file => L10n.of(
                                                  context,
                                                ).openGallery,
                                                AvatarAction.remove => L10n.of(
                                                  context,
                                                ).removeYourAvatar,
                                              }),
                                            ],
                                          ),
                                        ),
                                    ],
                                  ),
                          ),
                      ],
                    ),
                    const SizedBox(height: 8),
                    TextButton.icon(
                      onPressed: controller.setDisplaynameAction,
                      icon: const Icon(Icons.edit_outlined, size: 16),
                      style: TextButton.styleFrom(
                        foregroundColor: theme.colorScheme.onSurface,
                        iconColor: theme.colorScheme.onSurface,
                      ),
                      label: Text(
                        displayname,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(fontSize: 18),
                      ),
                    ),
                    TextButton(
                      onPressed: () => FluffyShare.share(mxid, context),
                      style: TextButton.styleFrom(
                        foregroundColor: theme.colorScheme.secondary,
                        iconColor: theme.colorScheme.secondary,
                      ),
                      child: Text(
                        mxid,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                      ),
                    ),
                    const SizedBox(height: 8),
                  ],
                );
              },
            ),
            SwitchListTile.adaptive(
              controlAffinity: ListTileControlAffinity.trailing,
              value: controller.cryptoIdentityConnected == true,
              secondary: const Icon(Icons.backup_outlined),
              title: Text(L10n.of(context).chatBackup),
              onChanged: controller.firstRunBootstrapAction,
              contentPadding: EdgeInsets.only(left: 16, right: 8),
            ),
            FutureBuilder(
              future: Result.capture(
                Matrix.of(context).client.getAuthMetadata(),
              ).then((result) => result.asValue?.value),
              builder: (context, snapshot) {
                final accountManageUrl = snapshot.data?.accountManagementUri;
                if (accountManageUrl == null) {
                  return const SizedBox.shrink();
                }
                return ListTile(
                  leading: const Icon(Icons.account_circle_outlined),
                  title: Text(L10n.of(context).manageAccount),
                  trailing: const Icon(Icons.open_in_new_outlined),
                  onTap: () => launchUrl(
                    accountManageUrl,
                    mode: LaunchMode.inAppBrowserView,
                  ),
                );
              },
            ),
            _SettingsListTile(
              icon: Icons.format_paint_outlined,
              title: L10n.of(context).changeTheme,
              routingDestination: '/rooms/settings/style',
            ),
            _SettingsListTile(
              icon: Icons.notifications_outlined,
              title: L10n.of(context).notifications,
              routingDestination: '/rooms/settings/notifications',
            ),
            _SettingsListTile(
              icon: Icons.devices_outlined,
              title: L10n.of(context).devices,
              routingDestination: '/rooms/settings/devices',
            ),
            _SettingsListTile(
              icon: Icons.forum_outlined,
              title: L10n.of(context).chat,
              routingDestination: '/rooms/settings/chat',
            ),
            _SettingsListTile(
              icon: Icons.shield_outlined,
              title: L10n.of(context).security,
              routingDestination: '/rooms/settings/security',
            ),
            Divider(color: theme.dividerColor),
            _SettingsListTile(
              icon: Icons.dns_outlined,
              title: L10n.of(context).aboutHomeserver(
                Matrix.of(context).client.userID?.domain ?? 'homeserver',
              ),
              routingDestination: '/rooms/settings/homeserver',
            ),
            _SettingsListTile(
              icon: Icons.privacy_tip_outlined,
              title: L10n.of(context).privacy,
              onTap: () => openPrivacyPolicy(context),
            ),
            _SettingsListTile(
              icon: Icons.info_outline_rounded,
              title: L10n.of(context).about,
              onTap: () => PlatformInfos.showDialog(context),
            ),
            Divider(color: theme.dividerColor),
            _SettingsListTile(
              icon: Icons.logout_outlined,
              title: L10n.of(context).logout,
              onTap: controller.logoutAction,
            ),
          ],
        ),
      ),
    );
  }
}

Future<void> openPrivacyPolicy(BuildContext context) async {
  final result = await showOkCancelAlertDialog(
    context: context,
    title: L10n.of(context).openPrivacyPolicyTitle,
    message: L10n.of(context).openPrivacyPolicyDescription,
  );
  if (result == .ok) {
    await launchUrlString(AppSettings.privacyPolicy.value);
  }
}

class _SettingsListTile extends StatelessWidget {
  final IconData icon;
  final String title;
  final GestureTapCallback? onTap;
  final String? routingDestination;

  const _SettingsListTile({
    required this.icon,
    required this.title,
    this.onTap,
    this.routingDestination,
  });

  @override
  Widget build(BuildContext context) {
    final routingDestination = this.routingDestination;
    final activeRoute = GoRouter.of(
      context,
    ).routeInformationProvider.value.uri.path;
    final theme = Theme.of(context);
    return ListTile(
      leading: Icon(icon),
      title: Text(title),
      onTap:
          onTap ??
          (routingDestination == null
              ? null
              : () => context.go(routingDestination)),
      tileColor:
          routingDestination != null &&
              activeRoute.startsWith(routingDestination)
          ? theme.colorScheme.surfaceContainerHigh
          : null,
    );
  }
}
