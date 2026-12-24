// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:matrix/matrix.dart';

extension Msc4193SpoilerEventExtension on Event {
  bool get isMsc4193Spoiler {
    if (!{MessageTypes.Image, MessageTypes.Video}.contains(messageType)) {
      return false;
    }

    final spoiler = content['page.codeberg.everypizza.msc4193.spoiler'];

    return spoiler != null && spoiler != false;
  }
}
