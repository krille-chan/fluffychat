// SPDX-FileCopyrightText: 2026-Present Contributors to FluffyChat
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'package:flutter/foundation.dart';
import 'package:matrix/matrix.dart';
import 'package:path/path.dart';
import 'package:path_provider/path_provider.dart';
import 'package:sqflite_common_ffi/sqflite_ffi.dart';

/// Stores names that are private to this FluffyChat installation.
///
/// Local names are deliberately kept outside the Matrix SDK database. They
/// are UI preferences, never Matrix profile state, and are scoped by the
/// stable FluffyChat client name so multiple accounts cannot share aliases.
class LocalUserNames extends ChangeNotifier {
  LocalUserNames._();

  static final LocalUserNames instance = LocalUserNames._();

  static const _databaseName = 'local_user_names.sqlite';
  static const _tableName = 'local_user_names';

  Database? _database;
  Future<void>? _initialization;
  final _names = <String, String>{};
  int _revision = 0;

  int get revision => _revision;

  bool get isInitialized => _database != null || kIsWeb;

  Future<void> initialize() {
    return _initialization ??= _initialize();
  }

  Future<void> _initialize() async {
    if (kIsWeb) return;

    try {
      sqfliteFfiInit();
      final directory = await getApplicationSupportDirectory();
      final database = await databaseFactoryFfi.openDatabase(
        join(directory.path, _databaseName),
        options: OpenDatabaseOptions(
          version: 1,
          onCreate: (db, _) async {
            await db.execute('''
              CREATE TABLE $_tableName (
                account_id TEXT NOT NULL,
                matrix_user_id TEXT NOT NULL,
                local_name TEXT NOT NULL,
                updated_at INTEGER NOT NULL,
                PRIMARY KEY (account_id, matrix_user_id)
              )
            ''');
          },
        ),
      );
      _database = database;
      final rows = await database.query(_tableName);
      for (final row in rows) {
        final accountId = row['account_id'] as String?;
        final userId = row['matrix_user_id'] as String?;
        final localName = row['local_name'] as String?;
        if (accountId == null || userId == null || localName == null) continue;
        _names[_key(accountId, userId)] = localName;
      }
    } catch (error, stackTrace) {
      Logs().w(
        'Unable to initialize local user names; using Matrix names',
        error,
        stackTrace,
      );
      _database = null;
    }
  }

  String? localNameFor(Client client, String userId) =>
      _names[_key(client.clientName, userId)];

  String displayNameFor(User user, {MatrixLocalizations? i18n}) {
    final originalName = i18n == null
        ? user.calcDisplayname()
        : user.calcDisplayname(i18n: i18n);
    final localName = localNameFor(user.room.client, user.id);
    return _withOriginalName(localName, originalName);
  }

  String displayNameForId({
    required String accountId,
    required String userId,
    required String fallback,
  }) => _withOriginalName(_names[_key(accountId, userId)], fallback);

  String _withOriginalName(String? localName, String originalName) {
    if (localName == null || localName == originalName) {
      return localName ?? originalName;
    }
    return '$localName ($originalName)';
  }

  String displayNameForProfile(Client client, Profile profile) =>
      displayNameForId(
        accountId: client.clientName,
        userId: profile.userId.toString(),
        fallback: profile.displayName ?? profile.userId.localpart,
      );

  Future<bool> setLocalName({
    required Client client,
    required String userId,
    required String? name,
  }) async {
    final database = _database;
    if (database == null) return false;

    final normalizedName = name?.trim() ?? '';
    final key = _key(client.clientName, userId);
    if (normalizedName.isEmpty) {
      await database.delete(
        _tableName,
        where: 'account_id = ? AND matrix_user_id = ?',
        whereArgs: [client.clientName, userId],
      );
      _names.remove(key);
    } else {
      await database.insert(_tableName, {
        'account_id': client.clientName,
        'matrix_user_id': userId,
        'local_name': normalizedName,
        'updated_at': DateTime.now().millisecondsSinceEpoch,
      }, conflictAlgorithm: ConflictAlgorithm.replace);
      _names[key] = normalizedName;
    }
    _revision++;
    notifyListeners();
    return true;
  }

  Future<bool> clearLocalName({
    required Client client,
    required String userId,
  }) => setLocalName(client: client, userId: userId, name: null);

  String _key(String accountId, String userId) => '$accountId\u0000$userId';
}

extension LocalUserDisplayName on User {
  String localDisplayname({MatrixLocalizations? i18n}) =>
      LocalUserNames.instance.displayNameFor(this, i18n: i18n);
}

extension LocalRoomDisplayName on Room {
  String localDisplayname([
    MatrixLocalizations i18n = const MatrixDefaultLocalizations(),
  ]) {
    if (name.isNotEmpty) return name;

    final canonicalAlias = this.canonicalAlias;
    if (canonicalAlias.isValid && canonicalAlias.localpart.isNotEmpty) {
      return canonicalAlias.localpart;
    }

    final directChatMatrixID = this.directChatMatrixID;
    final heroes = [...?summary.mHeroes];
    if (directChatMatrixID != null && heroes.isEmpty) {
      heroes.add(directChatMatrixID);
    }
    if (heroes.isNotEmpty) {
      final result = heroes
          .where((hero) => hero.isNotEmpty && hero != client.userID)
          .map(
            (hero) => unsafeGetUserFromMemoryOrFallback(
              UserId(hero),
            ).localDisplayname(i18n: i18n),
          )
          .join(', ');
      if (isAbandonedDMRoom) {
        return i18n.wasDirectChatDisplayName(result);
      }
      return isDirectChat ? result : i18n.groupWith(result);
    }
    if (membership == Membership.invite) {
      final ownMember = unsafeGetUserFromMemoryOrFallback(client.userID!);
      if (ownMember.senderId != ownMember.stateKey) {
        return i18n.invitedBy(
          unsafeGetUserFromMemoryOrFallback(
            ownMember.senderId,
          ).localDisplayname(i18n: i18n),
        );
      }
    }
    if (membership == Membership.leave && directChatMatrixID != null) {
      return i18n.wasDirectChatDisplayName(
        unsafeGetUserFromMemoryOrFallback(
          directChatMatrixID,
        ).localDisplayname(i18n: i18n),
      );
    }
    return i18n.emptyChat;
  }
}
