#!/bin/sh
# Build and validate a candidate before updating the checked-in artifact.
set -eu
cd "$(dirname "$0")"
commit="${1:-$(cat upstream-commit)}"
[ -d node_modules ] || npm ci --no-audit
tmp=$(mktemp -d ../.truiter-update.XXXXXX)
trap 'rm -rf "$tmp"' EXIT
trap 'exit 1' HUP INT TERM

git clone -q --no-checkout https://github.com/insin/control-panel-for-twitter.git "$tmp/cpft"
git -C "$tmp/cpft" checkout -q "$commit"
python3 -I pre.py "$tmp/cpft/script.js" "$tmp/pre.js"
node prune.mjs "$tmp/pre.js" "$tmp/script.js"
node --check "$tmp/script.js"
git -C "$tmp/cpft" rev-parse HEAD > "$tmp/upstream-commit"
mv "$tmp/script.js" ../script.js
mv "$tmp/upstream-commit" upstream-commit
echo "script.js gerado a partir de $(cut -c1-7 upstream-commit)"
