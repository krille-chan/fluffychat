#!/bin/bash

# SPDX-FileCopyrightText: 2019-Present Christian Kußowski
# SPDX-FileCopyrightText: 2019-Present Contributors to FluffyChat
#
# SPDX-License-Identifier: AGPL-3.0-or-later

# Copies translations from lib/l10n/*.arb into ios/Localizable.xcstrings for
# every key used as `String(localized: "<arbKey>", defaultValue: ...)` in the
# iOS Notification Service Extension. Run it after changing those strings or
# the arb files. CI fails if the result differs from the committed file.

set -euo pipefail

xcstrings="./ios/Localizable.xcstrings"

keys=$(grep -ohE 'String\(localized: "[A-Za-z0-9]+", defaultValue:' "./ios/Notification Service Extension/"*.swift |
  sed -E 's/^String\(localized: "([A-Za-z0-9]+)".*/\1/' | sort -u | jq -R . | jq -sc .)

# { arbKey: { lang: { stringUnit: ... } } } for all keys which exist in intl_en.arb
translations=$(jq -n --argjson keys "$keys" '
  # {name} -> %@ (or %lld for ints), positional (%1$@) if there is more than one placeholder.
  def toIos($placeholders):
    ($placeholders | to_entries) as $p
    | reduce range(0; $p | length) as $i (.;
        (if $p[$i].value.type == "int" then "lld" else "@" end) as $format
        | gsub("\\{" + $p[$i].key + "\\}";
            if ($p | length) > 1 then "%\($i + 1)$\($format)" else "%\($format)" end));

  (reduce inputs as $arb ({};
    .[input_filename | capture("intl_(?<lang>.+)\\.arb$").lang | gsub("_"; "-")] =
      ($arb | with_entries(select(.key | ltrimstr("@") as $k | $keys | index($k)))))) as $arbs
  | $arbs.en as $en
  | reduce ($keys[] | select($en[.] != null)) as $key ({};
      .[$key] = ($arbs | with_entries(
        .value[$key] as $value
        # ICU plurals/selects are not supported here, so those languages are skipped:
        | select($value != null and ($value | test(", *(plural|select) *,") | not))
        | .value = {stringUnit: {state: "translated", value: ($value | toIos($en["@" + $key].placeholders // {}))}}
      )))
' lib/l10n/intl_*.arb)

updated=$(jq -S --indent 2 --argjson t "$translations" '
  reduce ($t | keys[]) as $key (.; .strings[$key].localizations = $t[$key])
' "$xcstrings" | sed -E 's/^( *"([^"\\]|\\.)*"): /\1 : /')

# Xcode writes `"key" : value` and no trailing newline, so match it to avoid diffs:
printf '%s' "$updated" > "$xcstrings"

echo "Synced $(echo "$translations" | jq 'keys | length') keys into $xcstrings"
