#!/bin/sh
# Stage only the files intended for the extension and its source archive.
set -eu
cd "$(dirname "$0")/.."
command="${1:-build}"
if [ "$#" -gt 0 ]; then shift; fi
root=$(pwd)
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
trap 'exit 1' HUP INT TERM

mkdir -p "$stage/icons"
cp manifest.json script.js content.js nav.js timeline.js styles.css LICENSE NOTICE README.md "$stage/"
cp icons/truiter.png "$stage/icons/"
case "$command" in
  sources)
    mkdir -p "$stage/tools" "$stage/tests"
    cp BUILD.md "$stage/"
    cp tools/package.json tools/package-lock.json tools/update.sh tools/pre.py \
      tools/prune.mjs tools/truiter.js tools/upstream.js tools/upstream-commit tools/release.sh \
      tools/sources.sh tools/tsconfig.json "$stage/tools/"
    cp tests/artifacts.py tests/runtime.test.cjs tests/firefox.py tests/fixture.html \
      tests/requirements.txt "$stage/tests/"
    version=$(python3 -c 'import json; print(json.load(open("manifest.json"))["version"])')
    mkdir -p "$root/web-ext-artifacts"
    archive="$root/web-ext-artifacts/truiter-$version-sources.zip"
    (cd "$stage" && zip -qr "$stage/source.zip" . -x source.zip)
    mv "$stage/source.zip" "$archive"
    echo "$archive"
    ;;
  lint|build|sign)
    "$root/tools/node_modules/.bin/web-ext" --no-config-discovery "$command" \
      --source-dir "$stage" --artifacts-dir "$root/web-ext-artifacts" "$@"
    ;;
  *)
    echo "Usage: $0 {lint|build|sign|sources}" >&2
    exit 2
    ;;
esac
