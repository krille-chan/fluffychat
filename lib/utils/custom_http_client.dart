// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:http/http.dart' as http;
import 'package:http/retry.dart' as retry;

import 'custom_http_client_stub.dart'
    if (dart.library.io) 'custom_http_client_native.dart';

/// Creates the HTTP client used by the Matrix SDK: Cronet on Android,
/// NSURLSession on iOS/macOS, the default client elsewhere.
class CustomHttpClient {
  static http.Client createHTTPClient() =>
      retry.RetryClient(createPlatformHttpClient());
}
