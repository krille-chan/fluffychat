// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'dart:convert';
import 'dart:math';

import 'package:android_restore_credentials/android_restore_credentials.dart';
import 'package:fluffychat/pages/bootstrap/view_model/bootstrap_view_model.dart';
import 'package:fluffychat/utils/platform_infos.dart';
import 'package:flutter/services.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:matrix/matrix.dart';

/// Android Restore Credentials (Google Play "zero-tap sign-in restoration"):
/// keeps the session in a restore key which survives device transfer and
/// cloud restore, so the new device can take over the session or log in as
/// a new Matrix device.
abstract class RestoreCredentials {
  static final _plugin = AndroidRestoreCredentials();

  static String? _lastBlob;

  // Restore keys are bound to package + signing cert, the rp id needs no
  // assetlinks.json. We have no server verifying them, we only use largeBlob.
  static const _rpId = 'fluffy.chat';

  static String _random() => base64Url
      .encode(List.generate(32, (_) => Random.secure().nextInt(256)))
      .replaceAll('=', '');

  /// Reads or writes the largeBlob of the restore key and returns the
  /// `clientExtensionResults.largeBlob` of the response.
  static Future<Map<String, Object?>?> _largeBlob(
    Map<String, Object?> largeBlob,
  ) async {
    final response = await _plugin.getRestoreKey(
      requestJson: jsonEncode({
        'challenge': _random(),
        'rpId': _rpId,
        'allowCredentials': [],
        'extensions': {'largeBlob': largeBlob},
      }),
    );
    final extensions =
        jsonDecode(response)['clientExtensionResults'] as Map<String, Object?>?;
    return extensions?['largeBlob'] as Map<String, Object?>?;
  }

  /// Cheap to call after every sync: only writes when tokens or the olm
  /// account changed. A stale olm account breaks the takeover.
  static Future<void> store(Client client) async {
    if (!PlatformInfos.isAndroid) return;
    try {
      final userId = client.userID;
      final accessToken = client.accessToken;
      final homeserver = client.homeserver;
      if (userId == null || accessToken == null || homeserver == null) return;
      final stored = await client.database.getClient(client.clientName);
      // Only present if the user chose to store it on this device.
      final recoveryKey = await const FlutterSecureStorage().read(
        key: BootstrapViewModel.recoveryKeyStorageKey(userId),
      );
      final blob = base64Url
          .encode(
            utf8.encode(
              jsonEncode({
                'homeserver': homeserver.toString(),
                'user_id': userId,
                'access_token': accessToken,
                'refresh_token': stored?.tryGet<String>('refresh_token'),
                'oidc_client_id': stored?.tryGet<String>('oidc_client_id'),
                'device_id': client.deviceID,
                'device_name': client.deviceName,
                'olm_account': client.encryption?.pickledOlmAccount,
                'recovery_key': recoveryKey,
              }),
            ),
          )
          .replaceAll('=', '');
      if (blob == _lastBlob) return;
      // Overwrites the previous restore key of this app.
      await _plugin.createRestoreKey(
        requestJson: jsonEncode({
          'challenge': _random(),
          'rp': {'name': PlatformInfos.appDisplayName, 'id': _rpId},
          'user': {'id': _random(), 'name': userId, 'displayName': userId},
          'pubKeyCredParams': [
            {'type': 'public-key', 'alg': -7},
          ],
          'attestation': 'none',
          'authenticatorSelection': {
            'requireResidentKey': true,
            'residentKey': 'required',
            'userVerification': 'required',
          },
          'extensions': {
            'largeBlob': {'support': 'required'},
          },
        }),
      );
      final result = await _largeBlob({'write': blob});
      if (result?['written'] != true) throw Exception('largeBlob not written');
      _lastBlob = blob;
    } catch (e, s) {
      Logs().w('Unable to store restore credentials', e, s);
    }
  }

  static Future<void> clear() async {
    if (!PlatformInfos.isAndroid) return;
    _lastBlob = null;
    try {
      await _plugin.clearRestoreKey();
    } catch (e, s) {
      Logs().w('Unable to clear restore credentials', e, s);
    }
  }

  /// Logs in [client] by taking over the old device, or as a new device if
  /// there is no refresh token. Returns false if there is nothing to restore
  /// or the server does not allow it.
  static Future<bool> restore(Client client) async {
    if (!PlatformInfos.isAndroid) return false;
    String? recoveryKeyStorageKey;
    try {
      final Map<String, Object?>? largeBlob;
      try {
        largeBlob = await _largeBlob({'read': true});
      } on PlatformException catch (e) {
        if (e.code == 'no_credential') return false;
        rethrow;
      }
      final blob = largeBlob?['blob'] as String?;
      if (blob == null) return false;
      final data =
          jsonDecode(utf8.decode(base64Url.decode(base64Url.normalize(blob))))
              as Map<String, Object?>;

      final homeserver = Uri.parse(data['homeserver'] as String);
      client.homeserver = homeserver;

      // Written before login, because login opens the bootstrap page which
      // reads it from there.
      final recoveryKey = data['recovery_key'] as String?;
      if (recoveryKey != null) {
        recoveryKeyStorageKey = BootstrapViewModel.recoveryKeyStorageKey(
          data['user_id'] as String,
        );
        await const FlutterSecureStorage().write(
          key: recoveryKeyStorageKey,
          value: recoveryKey,
        );
      }

      final refreshToken = data['refresh_token'] as String?;
      final olmAccount = data['olm_account'] as String?;
      final deviceId = data['device_id'] as String?;
      if (refreshToken != null && olmAccount != null && deviceId != null) {
        // Take over the old device: refreshing invalidates the refresh token
        // of the old device, which then clears its local session (without
        // logging out the device on the server).
        final oidcClientId = data['oidc_client_id'] as String?;
        final (accessToken, newRefreshToken, expiresIn) = oidcClientId == null
            ? await client
                  .refresh(refreshToken)
                  .then(
                    (r) => (
                      r.accessToken,
                      r.refreshToken,
                      r.expiresInMs == null
                          ? null
                          : Duration(milliseconds: r.expiresInMs!),
                    ),
                  )
            : await client
                  .oidcRefresh(oidcClientId, refreshToken)
                  .then((r) => (r.accessToken, r.refreshToken, r.expiresIn));
        await client.init(
          newToken: accessToken,
          newTokenExpiresAt: expiresIn == null
              ? null
              : DateTime.now().add(expiresIn),
          newRefreshToken: newRefreshToken ?? refreshToken,
          newOidcClientId: oidcClientId,
          newHomeserver: homeserver,
          newUserID: UserId(data['user_id'] as String),
          newDeviceID: DeviceId(deviceId),
          newDeviceName: data['device_name'] as String?,
          newOlmAccount: olmAccount,
          waitForFirstSync: false,
          waitUntilLoadCompletedLoaded: false,
        );
        return true;
      }

      // Without a refresh token we can not kick out the old device, so we
      // need a new one. Servers with MAS never offer this.
      final flows = await client.getLoginFlows();
      if (flows?.any(
            (f) => f.type == LoginType.mLoginToken && f.getLoginToken == true,
          ) !=
          true) {
        throw Exception('Homeserver does not support login via get_token');
      }
      client.accessToken = data['access_token'] as String;
      await client.login(
        LoginType.mLoginToken,
        token: (await client.generateLoginToken()).loginToken,
        initialDeviceDisplayName: PlatformInfos.appDisplayName,
      );
      return true;
    } catch (e, s) {
      Logs().w('Unable to restore session from restore credentials', e, s);
      client.accessToken = null;
      client.homeserver = null;
      if (recoveryKeyStorageKey != null) {
        await const FlutterSecureStorage().delete(key: recoveryKeyStorageKey);
      }
      return false;
    }
  }
}
