// SPDX-FileCopyrightText: 2019-Present Christian Kußowski
// SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import 'dart:convert';

import 'package:fluffychat/config/setting_keys.dart';
import 'package:fluffychat/pages/intro/intro_page.dart';
import 'package:fluffychat/pages/sign_in/view_model/model/public_homeserver_data.dart';
import 'package:fluffychat/utils/localized_exception_extension.dart';
import 'package:fluffychat/utils/matrix_sdk_extensions/oidc_session_json_extension.dart';
import 'package:fluffychat/utils/platform_infos.dart';
import 'package:fluffychat/utils/restore_credentials.dart';
import 'package:fluffychat/utils/sign_in_flows/check_homeserver.dart';
import 'package:fluffychat/widgets/matrix.dart';
import 'package:flutter/foundation.dart';
import 'package:go_router/go_router.dart';
import 'package:material_ui/material_ui.dart';
import 'package:matrix/matrix_api_lite/utils/logs.dart';
import 'package:matrix/msc_extensions/msc_2964_oidc_login_flow/msc_2964_oidc_login_flow.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:universal_html/universal_html.dart' as web;

class IntroPagePresenter extends StatefulWidget {
  const IntroPagePresenter({super.key});

  @override
  State<IntroPagePresenter> createState() => _IntroPagePresenterState();
}

class _IntroPagePresenterState extends State<IntroPagePresenter> {
  bool isLoading = kIsWeb || PlatformInfos.isAndroid;
  String? loggingInToHomeserver;

  @override
  void initState() {
    super.initState();

    if (kIsWeb) _finishOidcLogin();
    if (PlatformInfos.isAndroid) _restoreLogin();
  }

  /// Zero-tap sign-in after moving to a new Android device.
  Future<void> _restoreLogin() async {
    final matrix = Matrix.of(context);
    // Also used to add an account: never restore into an existing login.
    if (!matrix.widget.clients.any((c) => c.isLogged())) {
      await RestoreCredentials.restore(await matrix.getLoginClient());
    }
    if (mounted) setState(() => isLoading = false);
  }

  Future<void> _finishOidcLogin() async {
    final store = await SharedPreferences.getInstance();
    final storedHomeserverString = store.getString(
      OidcSessionJsonExtension.homeserverStoreKey,
    );
    final homeserverUrl = storedHomeserverString == null
        ? null
        : Uri.tryParse(storedHomeserverString);

    final oidcSessionString = store.getString(
      OidcSessionJsonExtension.storeKey,
    );
    final session = oidcSessionString == null
        ? null
        : OidcSessionJsonExtension.fromJson(jsonDecode(oidcSessionString));

    await store.remove(OidcSessionJsonExtension.storeKey);
    await store.remove(OidcSessionJsonExtension.homeserverStoreKey);
    if (!mounted) return;

    if (homeserverUrl == null || session == null) {
      setState(() {
        isLoading = false;
      });

      return;
    }
    setState(() {
      loggingInToHomeserver = homeserverUrl.origin;
    });

    try {
      final returnUrl = Uri.parse(web.window.location.href);
      final queryParameters = returnUrl.hasFragment
          ? Uri.parse(returnUrl.fragment).queryParameters
          : returnUrl.queryParameters;
      final code = queryParameters['code'] as String;
      final state = queryParameters['state'] as String;

      final client = await Matrix.of(context).getLoginClient();
      await client.checkHomeserver(homeserverUrl);
      await client.oidcLogin(session: session, code: code, state: state);
      if (!mounted) return;
      context.go('/backup');
    } catch (e, s) {
      Logs().w('Unable to login via OIDC', e, s);
      if (mounted) {
        ScaffoldMessenger.of(
          context,
        ).showSnackBar(SnackBar(content: Text(e.toLocalizedString(context))));
      }
    } finally {
      if (mounted) {
        setState(() {
          isLoading = false;
        });
      }
    }
  }

  void _login() {
    final presetHomeserver = AppSettings.presetHomeserver.value;
    if (presetHomeserver.isEmpty) {
      context.go('${GoRouterState.of(context).uri.path}/sign_in');
      return;
    }

    connectToHomeserverFlow(
      PublicHomeserverData(name: presetHomeserver),
      context,
      (snapshot) {},
      false,
    );
  }

  @override
  Widget build(BuildContext context) {
    return IntroPage(
      isLoading: isLoading,
      loggingInToHomeserver: loggingInToHomeserver,
      hasPresetHomeserver: AppSettings.presetHomeserver.value.isNotEmpty,
      welcomeText: AppSettings.welcomeText.value.isEmpty
          ? null
          : AppSettings.welcomeText.value,
      login: _login,
    );
  }
}
