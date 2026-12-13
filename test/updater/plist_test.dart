import 'package:fluffychat/utils/updater/update_installer.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('reads string values from an XML Info.plist', () {
    const xml = '''<?xml version="1.0" encoding="UTF-8"?>
<plist version="1.0">
<dict>
	<key>CFBundleIdentifier</key>
	<string>io.github.basilelt.hairychat</string>
	<key>CFBundleShortVersionString</key>
	<string>2.11.6</string>
</dict>
</plist>''';
    expect(
      plistString(xml, 'CFBundleIdentifier'),
      'io.github.basilelt.hairychat',
    );
    expect(plistString(xml, 'CFBundleShortVersionString'), '2.11.6');
    expect(plistString(xml, 'CFBundleVersion'), isNull);
  });
}
