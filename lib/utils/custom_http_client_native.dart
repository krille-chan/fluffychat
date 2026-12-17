// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'dart:io';

import 'package:cronet_http/cronet_http.dart';
import 'package:cupertino_http/cupertino_http.dart';
import 'package:http/http.dart' as http;
import 'package:matrix/matrix_api_lite/utils/logs.dart';

/// Let's Encrypt roots for older Android versions come from
/// `android/app/src/main/res/xml/network_security_config.xml`, which Cronet
/// respects.
http.Client createPlatformHttpClient() {
  if (Platform.isAndroid) {
    try {
      return CronetClient.fromCronetEngine(
        CronetEngine.build(),
        closeEngine: true,
      );
    } catch (_) {
      Logs().d(
        'No cronet provider available. Using default http client. OS proxy won\'t be used!',
      );
      return http.Client();
    }
  }
  if (Platform.isIOS || Platform.isMacOS) {
    return CupertinoClient.defaultSessionConfiguration();
  }
  return http.Client();
}
