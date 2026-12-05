// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:fluffychat/utils/size_string.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  group('SizeString', () {
    test('formats bytes, KB, MB and GB', () {
      expect(512.sizeString, '512 Bytes');
      expect(1500.sizeString, '1.5 KB');
      expect((5 * 1000 * 1000).sizeString, '5.0 MB');
      expect((1000 * 1000 * 1000).sizeString, '1.0 GB');
      expect((2500 * 1000 * 1000).sizeString, '2.5 GB');
    });
  });
}
