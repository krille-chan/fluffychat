// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:fluffychat/config/setting_keys.dart';
import 'package:fluffychat/l10n/l10n.dart';
import 'package:fluffychat/utils/matrix_sdk_extensions/matrix_locals.dart';
import 'package:fluffychat/utils/platform_infos.dart';
import 'package:fluffychat/widgets/app_lock.dart';
import 'package:fluffychat/widgets/fluffy_chat_app.dart';
import 'package:fluffychat/widgets/matrix.dart';
import 'package:material_ui/material_ui.dart';
import 'package:matrix/matrix.dart';
import 'package:tray_manager/tray_manager.dart' as tray;
import 'package:window_manager/window_manager.dart';

/// When [AppSettings.minimizeToTray] is enabled, closing the window only hides
/// it and a tray icon offers the latest chats, "open" and "quit".
class DesktopTray extends StatefulWidget {
  final Widget child;

  const DesktopTray({required this.child, super.key});

  static _DesktopTrayState? _instance;

  static Future<void> setEnabled(bool enabled) async =>
      _instance?._setEnabled(enabled);

  @override
  State<DesktopTray> createState() => _DesktopTrayState();
}

class _DesktopTrayState extends State<DesktopTray> with WindowListener {
  tray.TrayIcon? _trayIcon;
  // The native menu and its items must stay reachable while they are shown.
  // ignore: unused_field
  List<Object> _menuHandles = [];

  @override
  void initState() {
    super.initState();
    if (!PlatformInfos.isDesktop) return;
    DesktopTray._instance = this;
    windowManager.addListener(this);
    // On macOS closing the window only hides it, like most macOS apps do.
    if (PlatformInfos.isMacOS) windowManager.setPreventClose(true);
    if (AppSettings.minimizeToTray.value) {
      // L10n is not available in initState.
      WidgetsBinding.instance.addPostFrameCallback((_) => _setEnabled(true));
    }
  }

  @override
  void dispose() {
    if (PlatformInfos.isDesktop) {
      DesktopTray._instance = null;
      windowManager.removeListener(this);
      _removeTrayIcon();
    }
    super.dispose();
  }

  void _removeTrayIcon() {
    _trayIcon?.setVisible(false);
    _trayIcon?.dispose();
    _trayIcon = null;
    _menuHandles = [];
  }

  Future<void> _setEnabled(bool enabled) async {
    _removeTrayIcon();
    // Without a tray (e.g. GNOME without AppIndicator) a hidden window could
    // not be brought back.
    if (enabled && !tray.TrayManager.instance.isSupported()) {
      Logs().w('System tray is not supported on this desktop');
      enabled = false;
    }
    if (!PlatformInfos.isMacOS) await windowManager.setPreventClose(enabled);
    if (!enabled || !mounted) return;

    final trayIcon = _trayIcon = tray.TrayIcon.create();
    if (trayIcon == null) {
      Logs().w('Unable to create tray icon');
      if (!PlatformInfos.isMacOS) await windowManager.setPreventClose(false);
      return;
    }
    trayIcon
      ..icon = tray.ImageAsset.fromAsset(
        PlatformInfos.isMacOS
            ? 'assets/logo/mini/logo_mono_mini.png'
            : 'assets/logo/mini/logo_mini.png',
      )
      // Lets macOS tint the white icon for light and dark menu bars.
      ..isIconTemplate = PlatformInfos.isMacOS
      ..setTooltip(AppSettings.applicationName.value)
      // macOS menu bar items open their menu on any click.
      ..setContextMenuTrigger(
        PlatformInfos.isMacOS
            ? tray.ContextMenuTrigger.clicked
            : tray.ContextMenuTrigger.rightClicked,
      )
      ..addListener((event) {
        if (event is tray.TrayIconClickedEvent && !PlatformInfos.isMacOS) {
          _showWindow();
        }
      })
      ..setVisible(true);
    _setMenu(trayIcon);
  }

  // The chat list is only built when the tray is enabled, usually at app start.
  Future<void> _setMenu(tray.TrayIcon trayIcon) async {
    final l10n = L10n.of(context);
    // Do not leak chat names next to a locked app.
    final rooms = AppLock.of(context).isActive
        ? <Room>[]
        : Matrix.of(context).client.rooms
              .where(
                (room) =>
                    room.membership == Membership.join &&
                    !room.isSpace &&
                    room.pushRuleState == PushRuleState.notify,
              )
              .take(10)
              .toList();

    final menu = tray.Menu.create()!;
    final handles = <Object>[menu];
    void addItem(String label, VoidCallback onClick) {
      final item = tray.MenuItem.createWithLabelAndType(
        label,
        tray.MenuItemType.normal,
      )!;
      item.addListener((event) {
        if (event is tray.MenuItemClickedEvent) onClick();
      });
      menu.addItem(item);
      handles.add(item);
    }

    for (final room in rooms) {
      await room.loadHeroUsers();
      addItem(room.getLocalizedDisplayname(MatrixLocals(l10n)), () {
        _showWindow();
        FluffyChatApp.router.go('/rooms/${room.id}');
      });
    }
    if (rooms.isNotEmpty) menu.addSeparator();
    addItem(l10n.open, _showWindow);
    addItem(l10n.quit, windowManager.destroy);

    trayIcon.setContextMenu(menu);
    _menuHandles = handles;
  }

  Future<void> _showWindow() async {
    await windowManager.show();
    await windowManager.focus();
  }

  @override
  void onWindowClose() {
    if (_trayIcon != null || PlatformInfos.isMacOS) windowManager.hide();
  }

  @override
  Widget build(BuildContext context) => widget.child;
}
