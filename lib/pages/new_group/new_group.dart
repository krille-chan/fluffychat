// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'dart:async';
import 'dart:typed_data';

import 'package:file_picker/file_picker.dart';
import 'package:fluffychat/l10n/l10n.dart';
import 'package:fluffychat/pages/new_group/new_group_view.dart';
import 'package:fluffychat/utils/file_selector.dart';
import 'package:fluffychat/utils/localized_exception_extension.dart';
import 'package:fluffychat/utils/matrix_live_kit_calls/matrix_live_kit_call_member.dart';
import 'package:fluffychat/widgets/matrix.dart';
import 'package:go_router/go_router.dart';
import 'package:material_ui/material_ui.dart';
import 'package:matrix/matrix.dart' as sdk;
import 'package:matrix/matrix.dart';

class NewGroup extends StatefulWidget {
  final CreateGroupType createGroupType;
  final String? spaceId;
  const NewGroup({
    this.createGroupType = CreateGroupType.group,
    this.spaceId,
    super.key,
  });

  @override
  NewGroupController createState() => NewGroupController();
}

class NewGroupController extends State<NewGroup> {
  TextEditingController nameController = TextEditingController();

  bool publicGroup = false;
  bool groupCanBeFound = false;

  Uint8List? avatar;

  Uri? avatarUrl;

  bool loading = false;

  bool isSearching = false;

  List<Profile> selectedUsers = [];

  final TextEditingController searchController = TextEditingController();

  List<Profile> foundUsers = [];

  CreateGroupType get createGroupType =>
      _createGroupType ?? widget.createGroupType;

  CreateGroupType? _createGroupType;

  void setCreateGroupType(Set<CreateGroupType> b) =>
      setState(() => _createGroupType = b.single);

  void setPublicGroup(bool b) =>
      setState(() => publicGroup = groupCanBeFound = b);

  void setGroupCanBeFound(bool b) => setState(() => groupCanBeFound = b);

  Future<void> selectPhoto() async {
    final photo = await selectFiles(
      context,
      type: FileType.image,
      allowMultiple: false,
    );
    final bytes = await photo.singleOrNull?.readAsBytes();

    setState(() {
      avatarUrl = null;
      avatar = bytes;
    });
  }

  Future<void> _createGroup() async {
    if (!mounted) return;
    final client = Matrix.of(context).client;

    final roomId = await client.createGroupChat(
      visibility: groupCanBeFound
          ? sdk.Visibility.public
          : sdk.Visibility.private,
      preset: publicGroup
          ? sdk.CreateRoomPreset.publicChat
          : sdk.CreateRoomPreset.privateChat,
      invite: selectedUsers.isEmpty
          ? null
          : selectedUsers.map((profile) => profile.userId).toList(),
      groupName: nameController.text.isNotEmpty ? nameController.text : null,
      powerLevelContentOverride: publicGroup
          ? null
          : {
              'events': {MatrixRtcCallMember.eventType: 0},
            },
      initialState: [
        if (avatar != null)
          sdk.StateEvent(
            type: sdk.EventTypes.RoomAvatar,
            content: {'url': avatarUrl.toString()},
          ),
      ],
    );
    await _addToSpace(roomId);
    if (!mounted) return;

    if (widget.spaceId != null) {
      context.go('/rooms?spaceId=${widget.spaceId}');
    } else {
      context.go('/rooms/$roomId');
    }
  }

  Future<void> searchUsers() async {
    final searchTerm = searchController.text.trim().toLowerCase();
    if (searchTerm.isEmpty) {
      final foundUsersMap = <String, Profile>{};
      for (final room in Matrix.of(context).client.rooms) {
        final userId = room.directChatMatrixID;
        if (userId == null) continue;
        final user = room.unsafeGetUserFromMemoryOrFallback(userId);
        foundUsersMap[userId] = Profile(
          userId: userId,
          displayName: user.displayName,
          avatarUrl: user.avatarUrl,
        );
      }
      setState(() {
        foundUsers = foundUsersMap.values.toList();
      });
      return;
    }

    setState(() {
      isSearching = true;
    });

    try {
      final result = await Matrix.of(
        context,
      ).client.searchUserDirectory(searchTerm);
      setState(() {
        foundUsers = result.results;
      });
    } finally {
      setState(() {
        isSearching = false;
      });
    }
  }

  Future<void> _createSpace() async {
    if (!mounted) return;
    final spaceId = await Matrix.of(context).client.createRoom(
      preset: publicGroup
          ? sdk.CreateRoomPreset.publicChat
          : sdk.CreateRoomPreset.privateChat,
      creationContent: {'type': RoomCreationTypes.mSpace},
      visibility: publicGroup ? sdk.Visibility.public : null,
      roomAliasName: publicGroup
          ? nameController.text.trim().toLowerCase().replaceAll(' ', '_')
          : null,
      invite: selectedUsers.isEmpty
          ? null
          : selectedUsers.map((profile) => profile.userId).toList(),
      name: nameController.text.trim(),
      powerLevelContentOverride: {'events_default': 100},
      initialState: [
        if (avatar != null)
          sdk.StateEvent(
            type: sdk.EventTypes.RoomAvatar,
            content: {'url': avatarUrl.toString()},
          ),
      ],
    );
    await _addToSpace(spaceId);
    if (!mounted) return;
    if (widget.spaceId != null) {
      context.go('/rooms?spaceId=${widget.spaceId}');
    } else {
      context.pop<String>(spaceId);
    }
  }

  Future<void> _addToSpace(String roomId) async {
    final spaceId = widget.spaceId;
    if (spaceId != null) {
      final activeSpace = Matrix.of(
        context,
      ).client.getRoomById(RoomId(spaceId));
      if (activeSpace == null) {
        throw Exception('Can not add group to space: Space not found $spaceId');
      }
      await activeSpace.postLoad();
      await activeSpace.setSpaceChild(roomId);
    }
  }

  Future<void> submitAction([_]) async {
    final client = Matrix.of(context).client;

    try {
      if (nameController.text.trim().isEmpty &&
          createGroupType == CreateGroupType.space) {
        ScaffoldMessenger.of(
          context,
        ).showSnackBar(SnackBar(content: Text(L10n.of(context).pleaseFillOut)));
        return;
      }

      setState(() {
        loading = true;
      });

      final avatar = this.avatar;
      avatarUrl ??= avatar == null ? null : await client.uploadContent(avatar);

      if (!mounted) return;

      switch (createGroupType) {
        case CreateGroupType.group:
          await _createGroup();
        case CreateGroupType.space:
          await _createSpace();
      }
    } catch (e, s) {
      sdk.Logs().d('Unable to create group', e, s);
      setState(() {
        ScaffoldMessenger.of(
          context,
        ).showSnackBar(SnackBar(content: Text(e.toLocalizedString(context))));
        loading = false;
      });
    }
  }

  Room? get space {
    final spaceId = widget.spaceId;
    if (spaceId == null) return null;
    return Matrix.of(context).client.getRoomById(RoomId(spaceId));
  }

  void toggleUser(Profile user) {
    setState(() {
      if (!selectedUsers.remove(user)) {
        selectedUsers.add(user);
      }
    });
  }

  @override
  void initState() {
    final space = this.space;
    if (space != null) {
      publicGroup = space.joinRules == JoinRules.public;
    }
    searchUsers();

    super.initState();
  }

  Timer? _searchCoolDown;

  static const Duration _coolDown = Duration(milliseconds: 500);

  void onSearchTextChanged([String? input]) {
    final searchTerm = input ?? searchController.text;
    if (searchTerm.isEmpty) {
      _searchCoolDown?.cancel();
      setState(() {
        _searchCoolDown = null;
      });
      searchUsers();
      return;
    }
    _searchCoolDown?.cancel();
    _searchCoolDown = Timer(_coolDown, searchUsers);
  }

  void cancelSearch() {
    _searchCoolDown?.cancel();
    searchController.clear();
    searchUsers();
  }

  @override
  void dispose() {
    nameController.dispose();
    searchController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => NewGroupView(this);
}

enum CreateGroupType { group, space }
