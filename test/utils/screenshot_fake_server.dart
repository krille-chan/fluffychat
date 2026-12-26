// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'dart:io';

import 'package:http/http.dart';
import 'package:matrix/matrix.dart';

const _me = '@test:fakeServer.notExisting';

/// Avatars are served from `test/screenshots/avatars/<mediaId>.<ext>`.
File? _avatarFile(String mediaId) => Directory('test/screenshots/avatars')
    .listSync()
    .whereType<File>()
    .where((f) => f.uri.pathSegments.last.split('.').first == mediaId)
    .firstOrNull;

/// Null without an image file, so the avatar falls back to initials.
String? _avatar(String mediaId) =>
    _avatarFile(mediaId) == null ? null : 'mxc://example.com/$mediaId';

const _names = {
  _me: 'Alex',
  '@emma:example.com': 'Emma',
  '@noah:example.com': 'Noah',
  '@mom:example.com': 'Mom',
  '@jonas:example.com': 'Jonas',
  '@sophia:example.com': 'Sophia',
  '@liam:example.com': 'Liam',
};

var _eventId = 0;

/// Messages are dated today at fixed clock times, so the chat list always
/// renders the same times regardless of when the test runs.
int _today(int hour, int minute) {
  final now = DateTime.now();
  return DateTime(
    now.year,
    now.month,
    now.day,
    hour,
    minute,
  ).millisecondsSinceEpoch;
}

Map<String, dynamic> _member(String userId) => {
  'type': 'm.room.member',
  'state_key': userId,
  'sender': userId,
  'event_id': '\$screenshot${_eventId++}',
  'origin_server_ts': _today(0, 0),
  'content': {
    'membership': 'join',
    'displayname': _names[userId],
    'avatar_url': _avatar(
      userId == _me ? 'alex' : userId.substring(1).split(':').first,
    ),
  },
};

Map<String, dynamic> _text(String sender, String body, int h, int m) => {
  'type': 'm.room.message',
  'sender': sender,
  'event_id': '\$screenshot${_eventId++}',
  'origin_server_ts': _today(h, m),
  'content': {'msgtype': 'm.text', 'body': body},
};

Map<String, dynamic> _room({
  String? name,
  String? avatar,
  required List<String> members,
  required List<Map<String, dynamic>> timeline,
  int unread = 0,
  int highlight = 0,
  String? tag,
}) => {
  'summary': {
    'm.heroes': members.where((m) => m != _me).toList(),
    'm.joined_member_count': members.length,
    'm.invited_member_count': 0,
  },
  'state': {
    'events': [
      for (final m in members) _member(m),
      if (name != null)
        {
          'type': 'm.room.name',
          'state_key': '',
          'sender': members.first,
          'event_id': '\$screenshot${_eventId++}',
          'origin_server_ts': _today(0, 0),
          'content': {'name': name},
        },
      if (avatar != null && _avatar(avatar) != null)
        {
          'type': 'm.room.avatar',
          'state_key': '',
          'sender': members.first,
          'event_id': '\$screenshot${_eventId++}',
          'origin_server_ts': _today(0, 0),
          'content': {'url': _avatar(avatar)},
        },
    ],
  },
  'timeline': {'events': timeline, 'limited': false, 'prev_batch': 't0'},
  'unread_notifications': {
    'notification_count': unread,
    'highlight_count': highlight,
  },
  'ephemeral': {'events': []},
  'account_data': {
    'events': [
      if (tag != null)
        {
          'type': 'm.tag',
          'content': {
            'tags': {tag: {}},
          },
        },
    ],
  },
};

/// Replaces [FakeMatrixApi.syncResponse] to show inviting, realistic chats in
/// store screenshots.
Map<String, dynamic> screenshotSyncResponse() => {
  'next_batch': 'screenshot_batch',
  'device_one_time_keys_count': {'curve25519': 10, 'signed_curve25519': 100},
  'account_data': {
    'events': [
      {
        'type': 'm.push_rules',
        'content': {
          'global': {
            'override': [
              // Mutes Board Game Night
              {
                'rule_id': '!games:example.com',
                'default': false,
                'enabled': true,
                'actions': [],
                'conditions': [
                  {
                    'kind': 'event_match',
                    'key': 'room_id',
                    'pattern': '!games:example.com',
                  },
                ],
              },
            ],
          },
        },
      },
      {
        'type': 'm.direct',
        'content': {
          '@emma:example.com': ['!emma:example.com'],
          '@noah:example.com': ['!noah:example.com'],
          '@mom:example.com': ['!mom:example.com'],
        },
      },
    ],
  },
  'rooms': {
    'join': {
      '!emma:example.com': _room(
        members: [_me, '@emma:example.com'],
        unread: 2,
        tag: 'm.favourite',
        timeline: [
          _text('@emma:example.com', 'Hey Alex! How was your week?', 9, 2),
          _text(_me, 'Busy, but good! Finally done with the project.', 9, 5),
          _text('@emma:example.com', 'Perfect timing then...', 9, 6),
          _text(
            '@emma:example.com',
            "I'm throwing a little rooftop party on Saturday at 8pm!",
            9,
            40,
          ),
          _text(
            '@emma:example.com',
            'Are you in? Bring snacks and good vibes!',
            9,
            41,
          ),
        ],
      ),
      '!noah:example.com': _room(
        members: [_me, '@noah:example.com'],
        timeline: [
          _text('@noah:example.com', 'Dinner at the new ramen place?', 8, 51),
          _text(_me, 'Sounds great, see you at 8!', 8, 54),
        ],
      ),
      '!mom:example.com': _room(
        members: [_me, '@mom:example.com'],
        unread: 1,
        highlight: 1,
        timeline: [
          _text(
            '@mom:example.com',
            "Alex, don't forget to call grandma, it's her birthday today!",
            8,
            2,
          ),
        ],
      ),
      '!flat:example.com': _room(
        name: 'Flat 3B',
        tag: 'm.lowpriority',
        avatar: 'flat',
        members: [_me, '@liam:example.com', '@jonas:example.com'],
        timeline: [
          _text('@liam:example.com', 'Who finished my pizza?', 7, 48),
          _text(_me, 'No idea... but it was delicious', 7, 50),
        ],
      ),
      '!games:example.com': _room(
        name: 'Board Game Night',
        avatar: 'games',
        members: [
          _me,
          '@noah:example.com',
          '@emma:example.com',
          '@liam:example.com',
        ],
        timeline: [
          _text(
            '@noah:example.com',
            "Next round is at my place, I'll bring Catan!",
            7,
            15,
          ),
        ],
      ),
    },
    'invite': {
      '!camping:example.com': {
        'invite_state': {
          'events': [
            {
              'type': 'm.room.name',
              'state_key': '',
              'sender': '@sophia:example.com',
              'content': {'name': 'Summer Camping Trip'},
            },
            if (_avatar('camping') != null)
              {
                'type': 'm.room.avatar',
                'state_key': '',
                'sender': '@sophia:example.com',
                'content': {'url': _avatar('camping')},
              },
            {
              'type': 'm.room.member',
              'state_key': _me,
              'sender': '@sophia:example.com',
              'content': {'membership': 'invite'},
            },
          ],
        },
      },
    },
  },
};

/// [FakeMatrixApi] that names the own user "Alex" and serves avatar files.
class ScreenshotMatrixApi extends FakeMatrixApi {
  ScreenshotMatrixApi() {
    api['GET']!['/client/v3/profile/${Uri.encodeComponent(_me)}'] = (_) => {
      'displayname': _names[_me],
      'avatar_url': _avatar('alex'),
    };
  }

  @override
  Future<StreamedResponse> send(BaseRequest request) async {
    final mediaId = RegExp(
      r'/media/(?:download|thumbnail)/[^/]+/([^/]+)$',
    ).firstMatch(request.url.path)?[1];
    if (mediaId == null) return super.send(request);

    final file = _avatarFile(mediaId);
    if (file == null) {
      return StreamedResponse(
        Stream.value('{"errcode":"M_NOT_FOUND"}'.codeUnits),
        404,
      );
    }
    // Sync read: async file IO never completes inside the fake async zone of widget tests.
    return StreamedResponse(Stream.value(file.readAsBytesSync()), 200);
  }
}
