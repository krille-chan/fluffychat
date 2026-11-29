// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

// OSS stub without Google services.
// scripts/add-firebase-messaging.sh replaces it with scripts/firebase/fcm.dart.

const fcmEnabled = false;

class FcmSharedIsolate {
  Future<String?> getToken() async => null;

  Future<bool> requestPermission() async => false;

  void setListeners({void Function(Map<String, Object?>)? onMessage}) {}
}
