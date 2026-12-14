import 'package:fluffychat/pages/chat/input_bar.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test(
    'keyboard content uri without extension gets one from the mime type',
    () {
      expect(
        insertedContentFileName(
          'content://media/external/images/6758',
          'image/png',
        ),
        '6758.png',
      );
      expect(
        insertedContentFileName('content://x/a.gif', 'image/gif'),
        'a.gif',
      );
      expect(
        insertedContentFileName('content://x/', 'image/jpeg'),
        'image.jpg',
      );
      expect(
        insertedContentFileName('content://x/1', 'application/x-weird'),
        '1',
      );
    },
  );
}
