import 'dart:ui';

import 'package:fluffychat/l10n/l10n.dart';
import 'package:fluffychat/utils/macos_desktop.dart';
import 'package:fluffychat/utils/notifications/notification_background_handler.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test(
    'macOS message category exposes reply, mark as read and mute actions',
    () async {
      final l10n = await L10n.delegate.load(const Locale('en'));
      final category = macosNotificationSettings(
        l10n,
      ).notificationCategories.single;
      expect(category.identifier, macosMessageCategory);
      expect(category.actions.first.placeholder, isNotNull);
      expect(category.actions.map((a) => a.identifier), [
        FluffyChatNotificationActions.reply.name,
        FluffyChatNotificationActions.markAsRead.name,
        FluffyChatNotificationActions.mute.name,
      ]);
    },
  );
}
