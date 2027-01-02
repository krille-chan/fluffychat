<!--
SPDX-FileCopyrightText: 2019-Present Christian Kußowski
SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat

SPDX-License-Identifier: AGPL-3.0-or-later
-->

# Contributing to FluffyChat
Contributions are always welcome but limited to collaborators only for now duo to spam. You can request collaboration access to the repository in an issue. Further collaboration will then be decided on the quality of your first pull request.

To improve the process please make sure that you read the following guidelines carefully:

## Contributing Guidelines

1. Always create a Pull Request for any changes.
2. We do not vibe code! You are required to understand and be able to explain every single line of code of your contribution.
3. Whenever possible please make sure that your Pull Request only contains **one** commit. Cases where multiple commits make sense are very rare.
4. Do not add merge commits. Use rebases.
5. Every Pull Request should change only one thing. For bigger changes it is often better to split them up in multiple Pull Requests.
6. [Sign your commits](https://docs.github.com/en/authentication/managing-commit-signature-verification/signing-commits).
7. Format the commit message as [Conventional Commits](https://www.conventionalcommits.org).
8. For bigger or complex changes (more than a couple of code lines) write an issue or refer to an existing issue and ask for approval from the maintainers (@krille-chan) **before** starting to implement it. This way you reduce the risk that your Pull Request get's declined.
9. Prefer simple and easy to maintain solutions over complexity and fancy ones.
10. Translations in the .arb files are managed in [Weblate](https://hosted.weblate.org/projects/fluffychat/) and not here.
11. Do not comment your code! Code comments are a sign that the code is not self-explanatory. Instead use comments to mark workarounds (always with a link to the upstream problem!) or explain **why** something is done in an unusual way.
12. Do not fire&forget a pull request! Contributing also means taking over responsibility, reacting on comments and reviews and be able to collaborate.
13. Do not overengineer something. Not everything needs to be abstracted, if it isn't used in more than one place. Code must fit in the current architecture.
14. Avoid using `else` and prefer function guards, early returns and `switch`.
15. Do not add functionality in the platform-directories. We try to not differ from the default as these creates huge conflicts on upgrading Flutter versions. We do not have our own platform channels but abstracted them in external packages. We must try to get rid of existing workarounds and not extend them! Exceptions are for edge cases like the Notification Service Extension on iOS.
16. Keep all dependencies and external packages minimal. Make sure that new packages are well maintained and no threat to future dependency hell.

## AI Policy

> Please note: This section may change frequently as this whole field is constantly changing and it is hard to keep track on it.

FluffyChat is an "AI sceptical" projekt but **not** a complete anti AI project. We use AI agents, built on LLMs like Claude Code very carefully and deliberately and we expect the same from all contributors.

#### General Guide Lines:

First guide line: Do not use it! Especially if you do not know what you do. Contributions are gate keeped to "real" developers who can develop Flutter applications without AI tools. If you are a developer, use it with care to speed up your performance instead of outsourcing your brain.

1. Do not let AI tools generate code, that you do not understand 100%. You must be able to explain every single line of code, that you contribute! Do not act like you understand it, while you are actually not sure about certain parts.
2. For small code changes, do not use AI tools at all. They barely safe time.
3. Do not generate new tests just for the sake of it. Most tests generated from AI tools these days barely have a real benefit.
4. Be thrifty with tokens. Even if you have enough money, think about the environment! Do not use it, if it does not safe you a significant amount of time. Often you are much faster manually than you think.
5. Do not use it to generate commit messages, pull request descriptions or any kind of large texts as AI written text is often hard to read.
6. Do not use it in communication with other people like in PR comments! People must know if they write with a human being or with a bot.
7. Mark everything which is written with the help of an AI tool. Also add what tool has been used.
8. Do not use AI tools to let your summarize long texts. You should have learned in primary school how to read. So ... just read! A human being invested time to write it and that should be respected.

# Code Style

FluffyChat tries to be as minimal as possible even in the code style. We try to keep the code clean, simple and easy to read. The source code of the app is under `/lib` with the main entry point `/lib/main.dart`.

<!-- editorconfig-checker-disable -->
<!-- prettier-ignore-start -->

<!-- START doctoc generated TOC please keep comment here to allow auto update -->
<!-- DON'T EDIT THIS SECTION, INSTEAD RE-RUN doctoc TO UPDATE -->
**Table of Contents**

- [Directory Structure:](#directory-structure)
- [Separation of Controllers and Views](#separation-of-controllers-and-views)
- [Formatting](#formatting)
- [Code Analyzis](#code-analyzis)

<!-- END doctoc generated TOC please keep comment here to allow auto update -->

<!-- prettier-ignore-end -->
<!-- editorconfig-checker-enable -->

### Directory Structure:


- /lib
  - /config
    - app_config.dart
    - ...Constants, styles and other configurations
  - /utils
    - handy_function.dart
    - ...Helper functions and extensions
  - /pages
    - /chat
      - chat.dart
      - chat_view.dart
    - /chat_list
      - chat_list.dart
      - chat_list_view.dart
    - ...The pages of the app separated in Controllers and Views
  - /widgets
    - /layouts
    - ...Custom widgets created for this project
  - main.dart


Most of the business model is in the Matrix Dart SDK. We try to not keep a model inside of the source code but extend it under `/utils`.

### Separation of Controllers and Views

We split views and controller logic with stateful widgets as controller where the build method just builds a stateless widget which receives the state as the only parameter. A common controller would look like this:

```dart
// /lib/controller/enter_name_controller.dart
import 'package:flutter/material.dart';

class EnterName extends StatefulWidget {
  @override
  EnterNameController createState() => EnterNameController();
}

class EnterNameController extends State<EnterName> {
  final TextEditingController textEditingController = TextEditingController();
  String name = 'Unknown';

  /// Changes the name with the content in the textfield. If the textfield is
  /// empty, this breaks up and displays a SnackBar.
  void setNameAction() {
    if (textEditingController.text.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text('You have not entered your name'),
        ),
      );
      return;
    }
    setState(() => name = textEditingController.text);
  }

  @override
  Widget build(BuildContext context) => EnterNameView(this);
}
```

So we have a controller for a `EnterName` view which as a `TextEditingController`, a state `name` and an action `void setNameAction()`. Actions must always be methods of a type, that we dont need to pass parameters in the corresponding view class.

The view class could look like this:

```dart
// /lib/views/enter_name_view.dart
import 'package:flutter/material.dart';

class EnterNameView extends StatelessWidget {
  final EnterNameController controller;

  const EnterNameView(this.controller, {Key key}) : super(key: key);
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Your name: ${controller.name}'),
      ),
      body: Center(
        child: TextField(
          controller: controller.textEditingController,
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: controller.setNameAction,
        child: Icon(Icons.save),
      ),
    );
  }
}
```

Views should just contain code which describes the view. All other parameters or logic should be in the controller. The job of the view class is just to take the current state and build the widget tree and pipe the callbacks back. If there is any calulation necessary which is not solveable as a simple if-else or switch statement, it should be done in an external helper function unter `/lib/utils/`.

All file names must be lower_snake_case. All views must have a `View` suffix and all controller must have a `Controller` suffix. Widgets may have a controller too but they should pass the callbacks back to the view where possible. Calling one line methods directly in the view is only recommended if there is no need to pass a parameter.

To perform an action on state initialization we use the initState method:
```dart
@override
  void initState() {
    // TODO: implement initState
    super.initState();
  }
```

And the dispose method to perform an action on disposing:
```dart
@override
  void dispose() {
    // TODO: implement dispose
    super.dispose();
  }
```

To run code after the widget was created first we use the WidgetBindings in the initState:
```dart
@override
  void initState() {
    WidgetsBinding.instance.addPostFrameCallback((_) {
      // Do something when build is finished
    });
    super.initState();
  }
```

### Formatting

We do not allow code with wrong formatting. Please run `flutter format lib` if your IDE doesn't do this automatically.

### Code Analyzis

We do not allow codes with dart errors or warnings. We use the [flutter_lints](https://pub.dev/packages/flutter_lints) package for static code analysis with additional rules under `analysis_options.yaml`.
