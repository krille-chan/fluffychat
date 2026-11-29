#!/usr/bin/env bash

# SPDX-FileCopyrightText: 2019-Present Christian Kußowski
# SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
#
# SPDX-License-Identifier: AGPL-3.0-or-later

set -e
cd "$(dirname "$0")/.."

flutter pub add fcm_shared_isolate:4.0.0
cp scripts/firebase/fcm.dart lib/utils/notifications/fcm.dart
cp scripts/firebase/FcmPushService.kt android/app/src/main/kotlin/chat/fluffy/fluffychat/FcmPushService.kt
