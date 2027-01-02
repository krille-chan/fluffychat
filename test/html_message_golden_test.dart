// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:fluffychat/config/app_config.dart';
import 'package:fluffychat/config/themes.dart';
import 'package:fluffychat/pages/chat/events/html_message.dart';
import 'package:fluffychat/widgets/matrix.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:golden_screenshot/golden_screenshot.dart';
import 'package:material_ui/material_ui.dart';
import 'package:matrix/matrix.dart';
import 'package:provider/provider.dart';

import 'utils/test_client.dart';

/// The avatars in user pills read the client from [Matrix.of].
class _FakeMatrixState extends MatrixState {
  _FakeMatrixState(this.client);
  @override
  final Client client;
}

const _html = '''
<h1>H1</h1><h2>H2</h2><h3>H3</h3><h4>H4</h4><h5>H5</h5><h6>H6</h6>
<p><b>bold</b> <i>italic</i> <u>underline</u> <del>strike</del> x<sup>2</sup> H<sub>2</sub>O
<span data-mx-color="#ff0000" data-mx-bg-color="#ffff00">color</span>
<span data-mx-spoiler>spoiler</span> <code>inline</code><br>
<a href="https://example.com">link</a> https://fluffy.chat
<a href="https://matrix.to/#/@alice:example.com">Alice</a>
<a href="https://matrix.to/#/#room:example.com">#room</a>
<img src="https://example.com/x.png" alt="[img alt]"></p>
<blockquote>quote</blockquote>
<ul><li>bullet</li><li class="task-list-item"><input type="checkbox" checked="true"> task</li></ul>
<ol start="3"><li>three</li><li>four</li></ol>
<pre><code class="language-dart">void main() => print('hi');</code></pre>
<table><thead><tr><th>A</th><th>B</th></tr></thead><tbody><tr><td>1</td><td>2</td></tr></tbody></table>
<hr>
<details><summary>details</summary>hidden</details>
<mx-reply>ignored</mx-reply><script>ignored()</script>
''';

void main() {
  late Room room;
  setUpAll(() async {
    await loadAppFonts();
    room = Room(
      id: RoomId('!room:example.com'),
      client: await prepareTestClient(),
    );
    // Known member, so the user pill does not request it from the server.
    // ignore: invalid_use_of_internal_member
    room.setState(
      StrippedStateEvent(
        type: EventTypes.RoomMember,
        senderId: UserId('@alice:example.com'),
        stateKey: '@alice:example.com',
        content: {'membership': 'join', 'displayname': 'Alice'},
      ),
    );
  });

  testWidgets('HtmlMessage renders all supported tags', (tester) async {
    tester.view.physicalSize = const Size(800, 1000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(
      Provider<MatrixState>.value(
        value: _FakeMatrixState(room.client),
        child: MaterialApp(
          builder: (context, child) => Theme(
            data: FluffyThemes.buildTheme(context, Brightness.light),
            child: child!,
          ),
          home: Builder(
            builder: (context) {
              final theme = Theme.of(context);
              final linkColor = theme.colorScheme.primaryFixed;
              // Same bubble as an own message in lib/pages/chat/events/message.dart.
              return Scaffold(
                body: SingleChildScrollView(
                  padding: const EdgeInsets.all(8),
                  child: RepaintBoundary(
                    key: const Key('bubble'),
                    child: Container(
                      constraints: const BoxConstraints(
                        maxWidth: FluffyThemes.columnWidth * 1.5,
                      ),
                      padding: const EdgeInsets.symmetric(
                        horizontal: 16,
                        vertical: 8,
                      ),
                      decoration: BoxDecoration(
                        color: theme.bubbleColor,
                        borderRadius: const BorderRadius.only(
                          topLeft: Radius.circular(AppConfig.borderRadius),
                          topRight: Radius.circular(AppConfig.borderRadius),
                          bottomLeft: Radius.circular(AppConfig.borderRadius),
                          bottomRight: Radius.circular(3),
                        ),
                      ),
                      child: HtmlMessage(
                        html: _html,
                        room: room,
                        textColor: theme.onBubbleColor,
                        fontSize: AppConfig.messageFontSize,
                        linkStyle: TextStyle(
                          color: linkColor,
                          fontSize: AppConfig.messageFontSize,
                          decoration: TextDecoration.underline,
                          decorationColor: linkColor,
                        ),
                        onOpen: (_) {},
                      ),
                    ),
                  ),
                ),
              );
            },
          ),
        ),
      ),
    );

    await tester.tap(find.text('spoiler', findRichText: true));
    await tester.tap(find.textContaining('details', findRichText: true));
    await tester.pump();
    await expectLater(
      find.byKey(const Key('bubble')),
      matchesGoldenFile('goldens/html_message.png'),
    );
  });
}
