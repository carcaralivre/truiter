# Rebuilding Truiter

Truiter ships a generated `script.js` based on
[Control Panel for Twitter](https://github.com/insin/control-panel-for-twitter).
Requirements are Node.js 24 or 25, npm, Python 3, Git, GNU patch and access to
the upstream Git repository. Packaging the source archive also requires ZIP.

Run these commands from the project root:

```sh
npm ci --prefix tools
sh tools/update.sh
npm test --prefix tools
npm run typecheck --prefix tools
sh tools/release.sh lint
sh tools/release.sh build
sh tools/fontes.sh
```

`tools/upstream-commit` pins the upstream revision. `tools/pre.py` makes
upstream-specific text edits, `tools/prune.mjs` applies the fixed options and
removes unused code, and `tools/runtime.patch` applies the local runtime
fixes to the pruned output. The update command only replaces the bundled code
after the patch applies and the result passes the syntax check. With the same
revision and lockfile, `script.js` is byte-identical. Use
`git diff --exit-code -- script.js tools/upstream-commit` on a clean checkout
to check this.

Update the patch alongside any local changes to the generated file. The
release script stages an explicit file list for both archives. Firefox tests
use the packaged extension against a local fixture and require the packages in
`tests/requirements.txt`.
