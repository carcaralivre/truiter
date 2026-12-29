#!/bin/sh
# Build and validate a candidate before updating the checked-in artifact.
# upstream.js is a copy of upstream's script.js at upstream-commit. Without
# arguments only that copy is used; with a commit or branch, it's updated too.
set -eu
cd "$(dirname "$0")"
[ -d node_modules ] || npm ci --no-audit
tmp=$(mktemp -d ../.truiter-update.XXXXXX)
trap 'rm -rf "$tmp"' EXIT
trap 'exit 1' HUP INT TERM

if [ "$#" -gt 0 ]; then
  git clone -q --no-checkout https://github.com/insin/control-panel-for-twitter.git "$tmp/cpft"
  git -C "$tmp/cpft" checkout -q "$1"
  cp "$tmp/cpft/script.js" "$tmp/upstream.js"
  git -C "$tmp/cpft" rev-parse HEAD > "$tmp/upstream-commit"
else
  cp upstream.js upstream-commit "$tmp/"
fi
python3 -I pre.py "$tmp/upstream.js" "$tmp/pre.js"
node prune.mjs "$tmp/pre.js" "$tmp/script.js"
node --check "$tmp/script.js"
mv "$tmp/script.js" ../script.js
mv "$tmp/upstream.js" upstream.js
mv "$tmp/upstream-commit" upstream-commit
echo "script.js gerado a partir de $(cut -c1-7 upstream-commit)"
