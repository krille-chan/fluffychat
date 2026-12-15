// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:fluffychat/config/setting_keys.dart';
import 'package:fluffychat/config/themes.dart';
import 'package:material_ui/material_ui.dart';

class TwoColumnLayout extends StatelessWidget {
  final Widget mainView;
  final Widget sideView;
  final bool hasNavigationRail;

  const TwoColumnLayout({
    super.key,
    required this.mainView,
    required this.sideView,
    this.hasNavigationRail = true,
  });

  static const double minColumnWidth = 280.0;
  static const double maxColumnWidth = 640.0;

  static final ValueNotifier<double> columnWidth = ValueNotifier(
    AppSettings.chatListWidth.value,
  );

  static void _save(double width) {
    columnWidth.value = width;
    AppSettings.chatListWidth.setItem(width);
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final rail = hasNavigationRail ? FluffyThemes.navRailWidth : 0.0;

    return ScaffoldMessenger(
      child: Scaffold(
        body: LayoutBuilder(
          builder: (context, constraints) {
            final max = (constraints.maxWidth - rail - FluffyThemes.columnWidth)
                .clamp(minColumnWidth, maxColumnWidth);
            return ValueListenableBuilder(
              valueListenable: columnWidth,
              builder: (context, stored, _) {
                final width = stored.clamp(minColumnWidth, max);
                return Row(
                  children: [
                    Container(
                      clipBehavior: Clip.antiAlias,
                      decoration: const BoxDecoration(),
                      width: width + rail,
                      child: mainView,
                    ),
                    MouseRegion(
                      cursor: SystemMouseCursors.resizeColumn,
                      child: GestureDetector(
                        behavior: HitTestBehavior.opaque,
                        onHorizontalDragUpdate: (details) =>
                            columnWidth.value = (width + details.delta.dx)
                                .clamp(minColumnWidth, max),
                        onHorizontalDragEnd: (_) => _save(columnWidth.value),
                        onDoubleTap: () => _save(FluffyThemes.columnWidth),
                        child: SizedBox(
                          width: 5,
                          child: Center(
                            child: Container(
                              width: 1.0,
                              color: theme.dividerColor,
                            ),
                          ),
                        ),
                      ),
                    ),
                    Expanded(child: ClipRRect(child: sideView)),
                  ],
                );
              },
            );
          },
        ),
      ),
    );
  }
}
