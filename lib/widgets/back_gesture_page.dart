// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:material_ui/material_ui.dart';

/// Disables a nested page's back gesture when an outer route covers it.
///
/// See https://github.com/flutter/flutter/issues/152323.
class BackGesturePage<T> extends MaterialPage<T> {
  const BackGesturePage({required super.child, super.key, super.restorationId});

  @override
  Route<T> createRoute(BuildContext context) => _BackGesturePageRoute<T>(this);
}

class _BackGesturePageRoute<T> extends PageRoute<T>
    with MaterialRouteTransitionMixin<T> {
  _BackGesturePageRoute(MaterialPage<T> page) : super(settings: page);

  MaterialPage<T> get _page => settings as MaterialPage<T>;

  @override
  Widget buildContent(BuildContext context) => _page.child;

  @override
  bool get maintainState => _page.maintainState;

  @override
  bool get popGestureEnabled =>
      super.popGestureEnabled && !_isCovered(navigator!);

  static bool _isCovered(NavigatorState navigator) {
    final outer = ModalRoute.of(navigator.context);
    if (outer == null) return false;
    return !outer.isCurrent || _isCovered(outer.navigator!);
  }
}
