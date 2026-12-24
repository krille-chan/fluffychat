// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:material_ui/material_ui.dart';

final rootNavigatorKey = GlobalKey<NavigatorState>();

/// Observes the root [Navigator] and reports whether a popup route, like a
/// dialog or a bottom sheet, is currently displayed on top of it.
///
/// The pages of the app are pushed into a nested [Navigator], created by the
/// go_router `ShellRoute`, while dialogs are pushed into the root navigator.
/// A nested navigator only knows about its own routes, so without this
/// information the Android back gesture pops the page behind the dialog
/// instead of closing the dialog.
class PopupRouteObserver extends NavigatorObserver {
  /// Whether a popup route is the top most route of the root navigator.
  final ValueNotifier<bool> hasPopupRoute = ValueNotifier<bool>(false);

  @override
  void didChangeTop(
    Route<dynamic> topRoute,
    Route<dynamic>? previousTopRoute,
  ) => _update(topRoute);

  void _update(Route<dynamic>? topRoute) {
    // go_router merges the observers of the root navigator into the navigators
    // of its shells, so events of those nested navigators must be ignored:
    // https://github.com/flutter/packages/blob/go_router-v18.2.1/packages/go_router/lib/src/route.dart#L1788
    if (topRoute?.navigator != rootNavigatorKey.currentState) return;
    final hasPopup = topRoute is PopupRoute;
    if (hasPopupRoute.value != hasPopup) hasPopupRoute.value = hasPopup;
  }
}

final rootPopupRouteObserver = PopupRouteObserver();

/// Prevents the back gesture from popping the page behind a dialog, so that the
/// gesture closes the dialog instead.
class PopupRouteBackGuard extends StatelessWidget {
  final Widget child;

  const PopupRouteBackGuard({super.key, required this.child});

  @override
  Widget build(BuildContext context) {
    return ValueListenableBuilder(
      valueListenable: rootPopupRouteObserver.hasPopupRoute,
      builder: (context, hasPopupRoute, child) =>
          PopScope(canPop: !hasPopupRoute, child: child!),
      child: child,
    );
  }
}
