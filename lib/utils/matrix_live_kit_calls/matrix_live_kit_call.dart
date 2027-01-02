// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'dart:async';
import 'dart:convert';
import 'dart:math';
import 'dart:typed_data';

import 'package:async/async.dart';
import 'package:collection/collection.dart';
import 'package:fluffychat/config/setting_keys.dart';
import 'package:fluffychat/utils/matrix_live_kit_calls/call_keys_event_content.dart';
import 'package:fluffychat/utils/matrix_live_kit_calls/matrix_live_kit_call_member.dart';
import 'package:matrix/matrix.dart' hide Result;
// ignore: implementation_imports
import 'package:matrix/src/utils/request_and_cache.dart';

extension MatrixRtcClientExtension on Client {
  Future<List<String>> getLiveKitServiceUrls() async {
    final (rtcTransports, wellKnown) = await (
      Result.capture(
        requestAndCache<List<RtcTransport>>(
          getRtcTransports,
          fromJson: (json) => (json['transports'] as List)
              .map((t) => RtcTransport.fromJson(t as Map<String, Object?>))
              .toList(),
          toJson: (transports) => {
            'transports': transports.map((t) => t.toJson()).toList(),
          },
          cacheKey: 'rtc_transports',
          cacheLifetime: const Duration(days: 1),
          throwOnUpdateFailure: false,
        ),
      ),
      Result.capture(getWellknown()),
    ).wait;

    final rtcFoci = wellKnown
        .asValue
        ?.value
        .additionalProperties['org.matrix.msc4143.rtc_foci'];

    return <String>{
      ...?rtcTransports.asValue?.value
          .where((transport) => transport.type == 'livekit')
          .map(
            (transport) => transport.additionalProperties.tryGet<String>(
              'livekit_service_url',
            ),
          )
          .whereType<String>(),
      // Well-known rtc_foci can be a list or a single object (Famedly style)
      for (final foci in rtcFoci is List ? rtcFoci : [rtcFoci])
        if (foci case {'livekit_service_url': final String url}) url,
      if (AppSettings.fallbackLiveKitInstance.value.isNotEmpty)
        AppSettings.fallbackLiveKitInstance.value,
    }.toList();
  }

  Stream<CallKeysEvent> get onCallEncryptionKeys => onToDeviceEvent.stream
      .where((event) => event.type == CallKeysEventContent.eventType)
      .map(CallKeysEvent.fromToDeviceEvent);
}

extension MatrixRtcRoomExtension on Room {
  bool get hasActiveMatrixRtcCall => getActiveMatrixRtcMembers().isNotEmpty;

  MatrixRtcCallIntent? get activeMatrixRtcCallIntent {
    final members = getActiveMatrixRtcMembers();
    if (members.isEmpty) return null;
    if (members.any((member) => member.callIntent == .video)) return .video;
    return .voice;
  }

  bool get hasPermissionForMatrixRtcCall =>
      canChangeStateEvent(MatrixRtcCallMember.eventType);

  List<MatrixRtcCallMember> getActiveMatrixRtcMembers() {
    final states = this.states[MatrixRtcCallMember.eventType];
    if (states == null) return [];
    // Empty content {} means the member has left — filter those out
    final activeMemberStates = states.values
        .where((event) {
          if (event.content.isEmpty) return false;
          if (event is! Event) return false;
          try {
            final validContent = MatrixRtcCallMember.fromJson(
              event.content,
              senderId: event.senderId,
            );
            if (validContent.focusActive?.type != 'livekit') return false;
            final expiresAt = (validContent.createdAt ?? event.originServerTs)
                .add(validContent.expires);
            if (expiresAt.isBefore(DateTime.now())) return false;
            return true;
          } catch (e, s) {
            Logs().d('Invalid "org.matrix.msc3401.call.member" event!', e, s);
            return false;
          }
        })
        .cast<MatrixEvent>()
        .toList();

    DateTime sortOrder(MatrixEvent event) =>
        switch (event.content.tryGet<int>('created_at')) {
          int ts => DateTime.fromMillisecondsSinceEpoch(ts),
          _ => event.originServerTs,
        };
    activeMemberStates.sort((a, b) => sortOrder(a).compareTo(sortOrder(b)));

    return activeMemberStates
        .map(
          (state) => MatrixRtcCallMember.fromJson(
            state.content,
            senderId: state.senderId,
          ),
        )
        .toList();
  }

  String get _ownMatrixRtcMembershipStateKey =>
      '_${client.userID}_${client.deviceID}_m.call';

  MatrixRtcCallMember? get ownMatrixRtcMembership {
    final state = getState(
      MatrixRtcCallMember.eventType,
      _ownMatrixRtcMembershipStateKey,
    );
    if (state == null || state.content.isEmpty) return null;
    try {
      return MatrixRtcCallMember.fromJson(
        state.content,
        senderId: state.senderId,
      );
    } catch (e, s) {
      Logs().d(
        'Unknown format for ${MatrixRtcCallMember.eventType} event',
        e,
        s,
      );
      return null;
    }
  }

  Future<void> setMatrixRtcMembershipState(
    List<MatrixRtcFocusPreferred> fociPreferred, {
    MatrixRtcCallIntent intent = MatrixRtcCallIntent.video,
  }) => client.setRoomStateWithKey(
    id,
    MatrixRtcCallMember.eventType,
    _ownMatrixRtcMembershipStateKey,
    MatrixRtcCallMember(
      application: 'm.call',
      callId: '',
      deviceId: client.deviceID,
      expires: Duration(hours: 4),
      createdAt: DateTime.now(),
      fociPreferred: fociPreferred,
      focusActive: MatrixRtcFocusActive(
        focusSelection: 'oldest_membership',
        type: 'livekit',
      ),
      callIntent: intent,
      membershipId: '${client.userID}:${client.deviceID}',
      scope: 'm.room',
      senderId: null,
    ).toJson(),
  );

  bool participantRaisedHandInMatrixRtcCall(
    String matrixId,
    Timeline timeline,
  ) {
    final stateEvent =
        states[MatrixRtcCallMember.eventType]?[_ownMatrixRtcMembershipStateKey]
            as Event?;
    if (stateEvent == null) return false;
    final aggregatedEvents = timeline
        .aggregatedEvents[stateEvent.eventId]?['m.annotation']
        ?.where(
          (event) =>
              event.senderId == matrixId &&
              event.content
                      .tryGetMap<String, Object?>('m.relates_to')
                      ?.tryGet<String>('key') ==
                  '🖐️',
        );
    if (aggregatedEvents == null || aggregatedEvents.isEmpty) return false;

    return true;
  }

  Future<String?> raiseHandInMatrixRtcCall() async {
    final ownMemberStateEvent =
        states[MatrixRtcCallMember.eventType]?[_ownMatrixRtcMembershipStateKey]
            as Event?;
    if (ownMemberStateEvent == null) return null;
    return await sendReaction(ownMemberStateEvent.eventId, '🖐️');
  }

  Future<String?> lowerHandInMatrixRtcCall(Timeline timeline) async {
    final ownMemberStateEvent =
        states[MatrixRtcCallMember.eventType]?[_ownMatrixRtcMembershipStateKey]
            as Event?;
    if (ownMemberStateEvent == null) return null;
    final reaction = timeline.events.firstWhereOrNull(
      (event) =>
          event.type == EventTypes.Reaction &&
          event.relationshipEventId == ownMemberStateEvent.eventId &&
          event.senderId == client.userID &&
          event.status.isSent &&
          event.content
                  .tryGetMap<String, Object?>('m.relates_to')
                  ?.tryGet<String>('key') ==
              '🖐️',
    );
    if (reaction == null) {
      throw Exception('Hand raise reaction event not found!');
    }
    return await reaction.redactEvent();
  }

  Future<void> shareMatrixRtcCallKey({
    required Uint8List key,
    required int index,
    required String memberId,
    required List<DeviceKeys> deviceKeys,
  }) async {
    if (deviceKeys.isEmpty) {
      Logs().d('No devices to share call keys with');
      return;
    }
    Logs().d(
      'Share call keys with',
      deviceKeys.map((key) => '${key.userId}:${key.deviceId}'),
    );

    final doNotEncryptTo = deviceKeys.where((d) => !d.encryptToDevice);
    if (doNotEncryptTo.isNotEmpty) {
      Logs().w(
        'Not sharing keys with ${doNotEncryptTo.length} device(s) because of key sharing restrictions!',
      );
      deviceKeys.removeWhere((d) => !d.encryptToDevice);
    }

    await client.sendToDeviceEncrypted(
      deviceKeys,
      CallKeysEventContent.eventType,
      CallKeysEventContent(
        keys: CallKeysEntry(index: index, key: base64Encode(key)),
        member: CallKeysMember(id: memberId, claimedDeviceId: client.deviceID!),
        roomId: id,
        sentTs: DateTime.now().millisecondsSinceEpoch,
        session: CallKeysSession(
          application: 'm.call',
          callId: '',
          scope: 'm.room',
        ),
      ).toJson(),
    );
  }

  Future<MatrixRtcCredentials> joinMatrixRtcCall({
    MatrixRtcCallIntent intent = MatrixRtcCallIntent.video,
    List<String>? urls,
  }) async {
    await postLoad();
    if (ownMatrixRtcMembership != null) {
      Logs().w(
        'User has already an active rtc membership state in this room. Resetting it now...',
      );
    }
    Logs().d('[Join MatrixRtc Call] (1/5) Get LiveKit Backend Urls...');

    final hasActiveMatrixRtcCall = this.hasActiveMatrixRtcCall;

    urls ??= getActiveMatrixRtcMembers()
        .expand(
          (member) =>
              member.fociPreferred.map((focus) => focus.livekitServiceUrl),
        )
        .toSet()
        .toList();

    if (urls.isEmpty) {
      urls.addAll(await client.getLiveKitServiceUrls());
    }

    Logs().v('Available SFUs', urls);
    if (urls.isEmpty) {
      throw Exception('This server does not support livekit calls!');
    }

    Logs().v('[Join MatrixRtc Call] (2/5) Request OpenId Token...');
    final openIdCredentials = await client.requestOpenIdToken(
      client.userID!,
      {},
    );

    String? usedUrl;
    MatrixRtcCredentials? credentials;
    var deniedAccessCount = 0;
    for (final url in urls) {
      try {
        Logs().d(
          '[Join MatrixRtc Call] (3/5) Try authenticate to LiveKit instance $url...',
        );
        final response = await client.httpClient.post(
          Uri.parse('${url.replaceAll(RegExp(r'/+$'), '')}/sfu/get'),
          headers: {'Content-Type': 'application/json'},
          body: jsonEncode({
            'room': id,
            'openid_token': openIdCredentials.toJson(),
            'device_id': client.deviceID,
          }),
        );
        if (response.statusCode != 200) {
          if ({401, 403}.contains(response.statusCode)) deniedAccessCount++;
          throw Exception('${response.statusCode}: ${response.body}');
        }
        final json =
            jsonDecode(utf8.decode(response.bodyBytes)) as Map<String, Object?>;
        credentials = MatrixRtcCredentials.fromJson(json);
        usedUrl = url;
        break;
      } catch (e) {
        Logs().v(
          '[Join MatrixRtc Call] (3/5) Unable to authenticate to $url',
          e,
        );
      }
    }
    if (credentials == null || usedUrl == null) {
      if (deniedAccessCount == urls.length) {
        throw LiveKitAccessDeniedException(urls);
      }
      throw Exception(
        'Unable to authenticate to any of the visible LiveKit instances!\nSFU list: $urls\nActive Call: $hasActiveMatrixRtcCall',
      );
    }
    Logs().d('Use SFU', usedUrl);

    Logs().d(
      '[Join MatrixRtc Call] (4/5) Set "${MatrixRtcCallMember.eventType}" State event...',
    );
    // Only publish the SFU we actually authenticated to, so others join the same one.
    await setMatrixRtcMembershipState([
      MatrixRtcFocusPreferred(
        type: 'livekit',
        livekitServiceUrl: usedUrl,
        livekitAlias: id,
      ),
    ], intent: intent);

    if (!hasActiveMatrixRtcCall) {
      Logs().v('[Join MatrixRtc Call] (5/5) Send call notification...');
      final dmUserId = directChatMatrixID;
      if (dmUserId != null) {
        await sendRtcNotification(type: .ring, userIds: [dmUserId]);
      } else {
        await sendRtcNotification(type: .notification, mentionRoom: true);
      }
    }

    return credentials;
  }

  /// MSC4140: Schedules our leave on the homeserver, which sends it unless the
  /// returned timer keeps restarting it, so a crashed client leaves the call.
  /// Returns null if the homeserver does not support delayed events.
  Future<DelayedMatrixRtcLeave?> scheduleDelayedMatrixRtcLeave({
    // Same timings as Element Call uses by default.
    int delayMs = 18000,
  }) async {
    final versions = await client.getVersions();
    if (versions.unstableFeatures?['org.matrix.msc4140'] != true) return null;
    final String delayId;
    try {
      delayId = await client.setRoomStateWithKeyWithDelay(
        id,
        MatrixRtcCallMember.eventType,
        _ownMatrixRtcMembershipStateKey,
        delayMs,
        {},
      );
    } on MatrixException catch (e) {
      // The homeserver caps the delay and tells us its maximum.
      final maxDelay = e.raw.tryGet<int>('org.matrix.msc4140.max_delay');
      if (e.raw['org.matrix.msc4140.errcode'] != 'M_MAX_DELAY_EXCEEDED' ||
          maxDelay == null ||
          maxDelay >= delayMs) {
        rethrow;
      }
      return scheduleDelayedMatrixRtcLeave(delayMs: maxDelay);
    }
    final restartTimer = Timer.periodic(
      Duration(milliseconds: min(4000, delayMs ~/ 2)),
      (timer) => client.manageDelayedEvent(delayId, .restart).catchError((e) {
        Logs().w('Unable to restart delayed leave event', e);
        // Already sent or cancelled, so there is nothing left to restart.
        if (e is MatrixException && e.error == MatrixError.M_NOT_FOUND) {
          timer.cancel();
        }
      }),
    );
    return (delayId: delayId, restartTimer: restartTimer);
  }

  Future<void> leaveMatrixRtcCall({DelayedMatrixRtcLeave? delayedLeave}) async {
    if (delayedLeave != null) {
      delayedLeave.restartTimer.cancel();
      try {
        // Sends the scheduled leave now, so it can not fire after a rejoin.
        await client.manageDelayedEvent(delayedLeave.delayId, .send);
        return;
      } catch (e) {
        Logs().w('Unable to send delayed leave event', e);
      }
    }
    await client.setRoomStateWithKey(
      id,
      MatrixRtcCallMember.eventType,
      _ownMatrixRtcMembershipStateKey,
      {},
    );
  }
}

typedef DelayedMatrixRtcLeave = ({String delayId, Timer restartTimer});

class MatrixRtcCredentials {
  final String url, jwt;
  const MatrixRtcCredentials({required this.url, required this.jwt});
  factory MatrixRtcCredentials.fromJson(Map<String, Object?> json) =>
      MatrixRtcCredentials(
        url: json['url'] as String,
        jwt: json['jwt'] as String,
      );
}

enum MatrixRtcCallIntent {
  voice(callKitType: 0),
  video(callKitType: 1);

  final int callKitType;
  const MatrixRtcCallIntent({required this.callKitType});
}

/// Every LiveKit JWT service answered 401/403, usually because it only serves
/// users of an allowlist of homeservers.
class LiveKitAccessDeniedException implements Exception {
  final List<String> urls;
  const LiveKitAccessDeniedException(this.urls);

  @override
  String toString() => 'LiveKitAccessDeniedException: $urls';
}
