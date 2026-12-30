// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'dart:convert';
import 'dart:io';
import 'dart:math';
import 'dart:typed_data';

import 'package:http/http.dart';
import 'package:matrix/matrix.dart';

const _me = '@test:fakeServer.notExisting';

/// Media is served from `test/screenshots/media/<mediaId>.<ext>`.
File? _mediaFile(String mediaId) => Directory('test/screenshots/media')
    .listSync()
    .whereType<File>()
    .where((f) => f.uri.pathSegments.last.split('.').first == mediaId)
    .firstOrNull;

/// Null without an image file, so the avatar falls back to initials.
String? _avatar(String mediaId) =>
    _mediaFile(mediaId) == null ? null : 'mxc://example.com/$mediaId';

/// Media id of a user's avatar.
String _avatarId(String userId) =>
    userId == _me ? 'alex' : userId.substring(1).split(':').first;

/// Fake camera picture of a user in calls.
Uint8List screenshotCallVideo(String userId) =>
    _mediaFile('${_avatarId(userId)}_call')!.readAsBytesSync();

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
    'avatar_url': _avatar(_avatarId(userId)),
  },
};

Map<String, dynamic> _event(
  String sender,
  Map<String, dynamic> content,
  int h,
  int m, {
  String type = 'm.room.message',
  String? id,
}) => {
  'type': type,
  'sender': sender,
  'event_id': id ?? '\$screenshot${_eventId++}',
  'origin_server_ts': _today(h, m),
  'content': content,
};

Map<String, dynamic> _text(
  String sender,
  String body,
  int h,
  int m, {
  String? id,
  String? replyTo,
}) => _event(
  sender,
  {
    'msgtype': 'm.text',
    'body': body,
    if (replyTo != null)
      'm.relates_to': {
        'm.in_reply_to': {'event_id': replyTo},
      },
  },
  h,
  m,
  id: id,
);

Map<String, dynamic> _reaction(
  String sender,
  String eventId,
  String key,
  int h,
  int m,
) => _event(
  sender,
  {
    'm.relates_to': {
      'rel_type': 'm.annotation',
      'event_id': eventId,
      'key': key,
    },
  },
  7,
  59,
  type: 'm.reaction',
);

Map<String, dynamic> _room({
  String? name,
  String? avatar,
  required List<String> members,
  required List<Map<String, dynamic>> timeline,
  int unread = 0,
  int highlight = 0,
  String? tag,
  bool encrypted = true,
  List<Map<String, dynamic>> extraState = const [],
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
      // Messages stay unencrypted in the sync, only the room is marked as
      // encrypted so the UI looks like it does for real users.
      if (encrypted)
        {
          'type': 'm.room.encryption',
          'state_key': '',
          'sender': members.first,
          'event_id': '\$screenshot${_eventId++}',
          'origin_server_ts': _today(0, 0),
          'content': {'algorithm': 'm.megolm.v1.aes-sha2'},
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
      ...extraState,
    ],
  },
  'timeline': {'events': timeline, 'limited': false},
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

const _gaming = '!gaming:example.com';
const _general = '!general:example.com';
const _turtle = '!turtle:example.com';

/// Space id -> its channels and sub-spaces (room id -> name), in display order.
const _spaceChildren = {
  _gaming: {
    _general: '💬 general',
    '!announcements:example.com': '📢 announcements',
    '!lfg:example.com': '🎮 looking-for-group',
    '!memes:example.com': '🤣 memes',
    '!aoc7:example.com': 'Age of Civilizations 7',
    '!retro:example.com': 'Retro Corner',
  },
  '!aoc7:example.com': {
    '!aoc7-strategy:example.com': '🧠 strategy-talk',
    '!aoc7-multiplayer:example.com': '🏆 multiplayer',
    '!aoc7-mods:example.com': '🔧 mods',
  },
  '!retro:example.com': {
    '!speedruns:example.com': '🏁 speedruns',
    '!pixel-art:example.com': '🎨 pixel-art',
  },
  _turtle: {},
};

const _channelUnread = {
  '!lfg:example.com': 3,
  '!memes:example.com': 12,
  '!aoc7-multiplayer:example.com': 2,
};

/// Marks spaces as such and links their children.
List<Map<String, dynamic>> _spaceState(String roomId) => [
  if (_spaceChildren[roomId] case final children?) ...[
    // Created by Noah, so the own user is no admin.
    {
      'type': 'm.room.create',
      'state_key': '',
      'sender': '@noah:example.com',
      'event_id': '\$screenshot${_eventId++}',
      'origin_server_ts': _today(0, 0),
      'content': {'type': 'm.space'},
    },
    // Without power levels anyone may add rooms to the space.
    {
      'type': 'm.room.power_levels',
      'state_key': '',
      'sender': '@noah:example.com',
      'event_id': '\$screenshot${_eventId++}',
      'origin_server_ts': _today(0, 0),
      'content': {},
    },
    for (final child in children.keys)
      {
        'type': 'm.space.child',
        'state_key': child,
        'sender': _me,
        'event_id': '\$screenshot${_eventId++}',
        'origin_server_ts': _today(0, 0),
        'content': {
          'via': ['example.com'],
        },
      },
  ],
];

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
        members: [_me, '@noah:example.com', '@emma:example.com'],
        timeline: [
          _text(
            '@emma:example.com',
            'Who is in for board game night on Friday?',
            6,
            40,
            id: r'$games_invite',
          ),
          _text(_me, 'Count me in!', 6, 42, replyTo: r'$games_invite'),
          _reaction('@noah:example.com', r'$games_invite', '👍', 6, 41),
          _event(
            _me,
            {
              'msgtype': 'm.audio',
              'body': 'Voice message.ogg',
              'url': 'mxc://example.com/voice',
              'info': {
                'mimetype': 'audio/ogg',
                'duration': 14000,
                'size': 23000,
              },
              'org.matrix.msc1767.audio': {
                'duration': 14000,
                'waveform': [
                  for (var i = 0; i < 40; i++)
                    (300 + 600 * sin(i * 0.7).abs() * sin(i * 0.23).abs())
                        .round(),
                ],
              },
              'org.matrix.msc3245.voice': {},
            },
            6,
            43,
          ),
          _event(
            '@emma:example.com',
            {
              'msgtype': 'm.image',
              'body': 'I will bring some snacks',
              'filename': 'melon.jpg',
              'url': 'mxc://example.com/melon',
              'info': {
                'mimetype': 'image/jpeg',
                'w': 800,
                'h': 533,
                'size': _mediaFile('melon')!.lengthSync(),
              },
            },
            7,
            5,
            id: r'$games_snacks',
          ),
          _reaction(_me, r'$games_snacks', '😋', 7, 6),
          _reaction('@noah:example.com', r'$games_snacks', '😋', 7, 6),
          _text(
            '@noah:example.com',
            "Next round is at my place, I'll bring Catan!",
            7,
            15,
          ),
        ],
      ),
      _gaming: _room(
        name: 'Gaming Lounge',
        avatar: 'gaming',
        members: [_me],
        timeline: [],
        encrypted: false,
        extraState: _spaceState(_gaming),
      ),
      _turtle: _room(
        name: 'Turtle Club',
        avatar: 'turtle',
        members: [_me],
        timeline: [],
        encrypted: false,
        extraState: [
          ..._spaceState(_turtle),
          // Being its own child hides it from the chat list (rooms in spaces
          // are hidden) but not from the navigation rail (only nested spaces).
          {
            'type': 'm.space.child',
            'state_key': _turtle,
            'sender': '@noah:example.com',
            'event_id': r'$turtle_child',
            'origin_server_ts': _today(0, 0),
            'content': {
              'via': ['example.com'],
            },
          },
        ],
      ),
      for (final children in _spaceChildren.values)
        for (final MapEntry(key: id, value: name) in children.entries)
          if (id != _general)
            id: _room(
              name: name,
              members: [_me],
              timeline: [],
              unread: _channelUnread[id] ?? 0,
              extraState: _spaceState(id),
            ),
      _general: _room(
        name: '💬 general',
        avatar: 'gaming',
        members: [_me, '@noah:example.com', '@emma:example.com'],
        extraState: [
          {
            'type': 'm.room.topic',
            'state_key': '',
            'sender': '@noah:example.com',
            'event_id': r'$general_topic',
            'origin_server_ts': _today(0, 0),
            'content': {
              'topic': 'Patch notes, strategies and late-night lobbies',
            },
          },
        ],
        timeline: [
          _text(
            '@noah:example.com',
            'Age of Civilizations 7 patch notes are out. Naval trade routes are back!',
            10,
            12,
            id: r'$aoc7_patch',
          ),
          _reaction(_me, r'$aoc7_patch', '🎉', 10, 12),
          _reaction('@emma:example.com', r'$aoc7_patch', '🎉', 10, 12),
          _text(
            '@emma:example.com',
            'Finally! My island empire strategy is so back 😂',
            10,
            14,
          ),
          _text(_me, "Multiplayer tonight? I'll host the lobby.", 10, 15),
          _text(
            '@noah:example.com',
            "I'm in! But no early rush this time, Alex...",
            10,
            16,
            id: r'$aoc7_rush',
          ),
          _reaction('@emma:example.com', r'$aoc7_rush', '😂', 10, 16),
          _text(
            '@emma:example.com',
            "I'm going for a culture victory. You two can fight over the map 🙌",
            10,
            18,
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
    // Shows the call button in the chat page.
    api['GET']!['/client/v1/rtc/transports'] = (_) => {
      'transports': [
        {
          'type': 'livekit',
          'livekit_service_url': 'https://livekit.example.com',
        },
      ],
    };
  }

  @override
  Future<StreamedResponse> send(BaseRequest request) async {
    final spaceId = RegExp(
      r'/rooms/([^/]+)/hierarchy$',
    ).firstMatch(request.url.path)?[1];
    if (spaceId != null) {
      final children = _spaceChildren[Uri.decodeComponent(spaceId)] ?? {};
      return StreamedResponse(
        Stream.value(
          utf8.encode(
            jsonEncode({
              'rooms': [
                for (final MapEntry(key: id, value: name) in children.entries)
                  {
                    'room_id': id,
                    'name': name,
                    'num_joined_members': 42,
                    'world_readable': false,
                    'guest_can_join': false,
                    'join_rule': 'public',
                    'children_state': [],
                    if (_spaceChildren.containsKey(id)) 'room_type': 'm.space',
                  },
              ],
            }),
          ),
        ),
        200,
      );
    }
    // The sync already contains the whole history.
    if (request.url.path.endsWith('/messages')) {
      return StreamedResponse(
        Stream.value(utf8.encode('{"chunk":[],"start":"t0"}')),
        200,
      );
    }
    final mediaId = RegExp(
      r'/media/(?:download|thumbnail)/[^/]+/([^/]+)$',
    ).firstMatch(request.url.path)?[1];
    if (mediaId == null) return super.send(request);

    final file = _mediaFile(mediaId);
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
