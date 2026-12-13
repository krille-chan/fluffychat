#!/usr/bin/env bash
set -euo pipefail

root=$(cd "$(dirname "$0")/.." && pwd)
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT

mkdir -p "$work/bin"
cat >"$work/bin/gh" <<'SH'
#!/usr/bin/env bash
v=9.8.7-hairy.3
base=https://github.com/basilelt/hairychat/releases/download/v$v
case "$FAKE" in
  ok)
    printf '[{"name":"HairyChat-%s-macos.zip","browser_download_url":"%s/HairyChat-%s-macos.zip","digest":"sha256:%s"},{"name":"HairyChat-%s-macos.dmg","browser_download_url":"%s/HairyChat-%s-macos.dmg","digest":"sha256:%s"}]\n' \
      "$v" "$base" "$v" "$(printf zip | sha256sum | cut -d' ' -f1)" "$v" "$base" "$v" "$(printf dmg | sha256sum | cut -d' ' -f1)" ;;
  nodigest)
    printf '[{"name":"HairyChat-%s-macos.zip","browser_download_url":"%s/HairyChat-%s-macos.zip","digest":null}]\n' "$v" "$base" "$v" ;;
  noasset)
    echo '[]' ;;
esac
SH
chmod +x "$work/bin/gh"
run() { FAKE=$1 PATH="$work/bin:$PATH" "$root/scripts/hairy-update-tap.sh" "${@:2}"; }

fail=0
check() {
  if "$@"; then echo "ok   $CASE"; else echo "FAIL $CASE"; fail=1; fi
}
zipsum=$(printf zip | sha256sum | cut -d' ' -f1)
cask=$work/tap/Casks/hairychat.rb

CASE="adhoc cask"
run ok v9.8.7-hairy.3 "$work/tap" >/dev/null
check grep -q "version \"9.8.7,$(( $(sed -n 's/^version: *[^+]*+\([0-9]*\).*/\1/p' "$root/pubspec.yaml") * 100 + 3 ))\"" "$cask"
check grep -q "sha256 \"$zipsum\"" "$cask"
check grep -qF '  hairy = version.csv.second.to_i % 100' "$cask"
check grep -qF 'url "https://github.com/basilelt/hairychat/releases/download/v#{version.csv.first}-hairy.#{hairy}/HairyChat-#{version.csv.first}-hairy.#{hairy}-macos.zip"' "$cask"
check grep -q 'skip "Bumped by the HairyChat release workflow"' "$cask"
check grep -q '^  auto_updates true$' "$cask"
check grep -q 'depends_on arch: :arm64' "$cask"
check grep -q 'depends_on macos: :monterey$' "$cask"
check grep -q 'com.apple.quarantine' "$cask"
check grep -q '"~/Library/Containers/io.github.basilelt.hairychat",' "$cask"
if command -v ruby >/dev/null; then CASE="ruby syntax (adhoc)"; check ruby -c "$cask" >/dev/null; fi

CASE="notarized cask has no quarantine workaround"
HAIRY_NOTARIZED=true run ok 9.8.7-hairy.3 "$work/tap" >/dev/null
check bash -c "! grep -q quarantine '$cask'"
check grep -q 'app "HairyChat.app"' "$cask"
if command -v ruby >/dev/null; then CASE="ruby syntax (notarized)"; check ruby -c "$cask" >/dev/null; fi

CASE="explicit build number"
HAIRY_BUILD_NUMBER=4200003 run ok 9.8.7-hairy.3 "$work/tap" >/dev/null
check grep -q 'version "9.8.7,4200003"' "$cask"
CASE="build number that does not match hairy.N is refused"
check bash -c "! HAIRY_BUILD_NUMBER=4200004 FAKE=ok PATH='$work/bin:$PATH' '$root/scripts/hairy-update-tap.sh' 9.8.7-hairy.3 '$work/t4' 2>/dev/null"

CASE="missing digest is refused"
check bash -c "! FAKE=nodigest PATH='$work/bin:$PATH' '$root/scripts/hairy-update-tap.sh' 9.8.7-hairy.3 '$work/t2' 2>/dev/null"
CASE="missing asset is refused"
check bash -c "! FAKE=noasset PATH='$work/bin:$PATH' '$root/scripts/hairy-update-tap.sh' 9.8.7-hairy.3 '$work/t3' 2>/dev/null"
exit "$fail"
