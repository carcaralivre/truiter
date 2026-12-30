# Rebuilding Truiter

Truiter ships a generated `script.js` based on
[Control Panel for Twitter](https://github.com/insin/control-panel-for-twitter).
Requirements are Node.js 24 or 25, npm and Python 3. Packaging the source archive also requires ZIP.

Run these commands from the project root:

```sh
npm ci --ignore-scripts --prefix tools
sh tools/update.sh
npm test --prefix tools
npm run typecheck --prefix tools
sh tools/release.sh lint
sh tools/release.sh build
sh tools/sources.sh
```

`tools/upstream.js` is an unchanged copy of upstream's `script.js` at the commit
in `tools/upstream-commit`. `tools/pre.py` makes
upstream-specific text edits and inserts Truiter's own code from
`tools/truiter.js`, then `tools/prune.mjs` applies the fixed options and
removes unused code. Both stop with an error when upstream no longer matches.
The update command only replaces the bundled code after the result passes the
syntax check. With the same revision and lockfile, `script.js` is
byte-identical. Use `git diff --exit-code -- script.js` on a clean
checkout to check this. To compare the copy with upstream, or to move to another
revision, run `sh tools/update.sh <commit>`, which needs Git and downloads it.

Never edit `script.js` by hand: change `tools/truiter.js` or `tools/pre.py`. The
release script stages an explicit file list for both archives. Firefox tests
use the packaged extension against a local fixture and require the packages in
`tests/requirements.txt`.
