# Truiter: notes for AMO

The name, summary, description and categories are in `amo.json`, and `publish.yml` sends them with each version. The rest is set by hand in the Developer Hub.

- Icon: `icons/truiter.png`, sent by `store-icon.yml`
- Screenshots: 1) Home in full width, on Following; 2) The menu with Lists, Communities and Settings

## Notes to the reviewer

**Source code is required:** `script.js` is generated. `publish.yml` sends the source archive built by `tools/sources.sh`; the build instructions are in its `BUILD.md`.

A trimmed build of Control Panel for Twitter (MIT, by Jonny Buchanan) with a fixed configuration. No remote code.

- `script.js` is **generated**: upstream's `script.js` at the commit in `tools/upstream-commit` (copied unchanged to `tools/upstream.js`), patched by `tools/pre.py`, which also inserts the hand-written `tools/truiter.js`, and pruned by `tools/prune.mjs` (Babel and recast). The build is deterministic (byte-identical output).
- `script.js` and `nav.js` run in the page world to read React state and routes. `script.js` also wraps the page's `fetch` and `XMLHttpRequest`: requests for the Following timeline are changed to sort by most recent, and `api.x.com/graphql` responses have their sensitive-media flags cleared, so that media shows without a warning. X's age checks (`interstitial_action`) are left in place.
- `nav.js` adds three links (Lists, Communities, Settings) cloned from X's own menu items. Until React is ready, `styles.css` draws them. They navigate with the app's router, or as normal links.
- `columns.js` runs in the page world too. In windows from 1400px wide, it wraps the React component which picks the Home timeline, so X renders two, and puts a title with a list of timelines over each. It starts with the page, and until React is ready only `styles.css` changes how Home looks: gray lines, which go once both timelines are filtered. It makes no requests of its own.
- `content.js` is isolated. It stores the Retweets setting, which only trusted clicks and key presses change, and the timelines of the two columns, with their names, for each account, which `columns.js` sends in an event. That is checked before it is stored, and nothing is stored in private windows.
- `styles.css` has layout tweaks.

The country display queries X's own API (api.x.com) with the open X session. Nothing is sent anywhere else.
