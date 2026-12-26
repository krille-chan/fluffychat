<!--
SPDX-FileCopyrightText: 2019-Present Christian Kußowski
SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat

SPDX-License-Identifier: AGPL-3.0-or-later
-->

# Screenshot media

Files in this folder are served as media (avatars, chat images) by
`ScreenshotMatrixApi`
(`test/utils/screenshot_fake_server.dart`). The file name without extension is
the media ID, e.g. `emma.jpg` is served for `mxc://example.com/emma`.
Missing files fall back to the initials avatar.

Users: `alex` (own account), `emma`, `noah`, `mom`, `jonas`, `sophia`, `liam`

Rooms: `flat`, `games`, `camping`, `gaming`, `turtle`

Chat images: `melon`

Call video frames: `<user>_call`, e.g. `emma_call`
