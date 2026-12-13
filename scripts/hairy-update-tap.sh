#!/usr/bin/env bash
set -euo pipefail

if [ $# -ne 2 ]; then
  echo "usage: $0 <version> <tap-dir>" >&2
  exit 2
fi
version=${1#v}
tap=$2
repo=${HAIRY_REPO:-basilelt/hairychat}
notarized=${HAIRY_NOTARIZED:-false}
root=$(cd "$(dirname "$0")/.." && pwd)

target=${HAIRY_MIN_MACOS:-$(sed -n 's/.*MACOSX_DEPLOYMENT_TARGET = \([0-9]*\).*/\1/p' "$root/macos/Runner.xcodeproj/project.pbxproj" | head -n1)}
case "$target" in
  12) min=monterey ;;
  13) min=ventura ;;
  14) min=sonoma ;;
  15) min=sequoia ;;
  26) min=tahoe ;;
  *) echo "unknown macOS deployment target '$target'" >&2; exit 1 ;;
esac

assets=$(gh api "repos/$repo/releases/tags/v$version" --jq '.assets')
name=HairyChat-$version-macos.zip
url=$(jq -r --arg n "$name" '.[] | select(.name == $n) | .browser_download_url' <<<"$assets")
sum=$(jq -r --arg n "$name" '.[] | select(.name == $n) | .digest // ""' <<<"$assets")
if [ -z "$url" ]; then
  echo "release v$version has no asset $name" >&2
  exit 1
fi
sum=${sum#sha256:}
if ! [[ "$sum" =~ ^[0-9a-f]{64}$ ]]; then
  echo "release v$version has no sha256 digest for $name" >&2
  exit 1
fi
if ! [[ "$version" =~ ^([0-9]+\.[0-9]+\.[0-9]+)-hairy\.([0-9]+)$ ]]; then
  echo "version '$version' is not of the form X.Y.Z-hairy.N" >&2
  exit 1
fi
core=${BASH_REMATCH[1]}
n=${BASH_REMATCH[2]}
base=$(sed -n 's/^version: *[^+]*+\([0-9]*\).*/\1/p' "$root/pubspec.yaml" | head -n1)
build=${HAIRY_BUILD_NUMBER:-$(( ${base:-0} * 100 + n ))}
if [ $(( build % 100 )) -ne "$n" ]; then
  echo "build number $build does not end in hairy.$n" >&2
  exit 1
fi
cask_url=${url//$version/\#\{version.csv.first\}-hairy.\#\{hairy\}}

postflight=""
if [ "$notarized" != true ]; then
  postflight='
  postflight do
    system_command "/usr/bin/xattr",
                   args: ["-dr", "com.apple.quarantine", "#{appdir}/HairyChat.app"]
  end
'
fi

mkdir -p "$tap/Casks"
cat >"$tap/Casks/hairychat.rb" <<RUBY
cask "hairychat" do
  version "$core,$build"
  sha256 "$sum"

  hairy = version.csv.second.to_i % 100
  url "$cask_url"
  name "HairyChat"
  desc "Matrix client, a FluffyChat fork"
  homepage "https://github.com/$repo"

  livecheck do
    skip "Bumped by the HairyChat release workflow"
  end

  auto_updates true
  depends_on arch: :arm64
  depends_on macos: :$min

  app "HairyChat.app"
$postflight
  zap trash: [
    "~/Library/Application Support/io.github.basilelt.hairychat",
    "~/Library/Caches/io.github.basilelt.hairychat",
    "~/Library/Containers/io.github.basilelt.hairychat",
    "~/Library/HTTPStorages/io.github.basilelt.hairychat",
    "~/Library/Preferences/io.github.basilelt.hairychat.plist",
    "~/Library/Saved Application State/io.github.basilelt.hairychat.savedState",
    "~/Library/WebKit/io.github.basilelt.hairychat",
  ]
end
RUBY

echo "hairychat $version written to $tap"
