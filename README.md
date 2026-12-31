# Truiter

Bring back chronological Twitter, without X’s clutter. An extension for Firefox.

A slimmed-down build of [Control Panel for Twitter](https://github.com/insin/control-panel-for-twitter), with only the features I use, always on. It works only on X’s new interface.

## Features

- **Timeline**: Home always opens on Following, newest first, without Retweets, ads, suggestions or “See new Tweets”.
- **Two columns**: in wide windows, Home shows two timelines side by side. Click the name over a column to pick its timeline from the ones you have on X. Truiter remembers both for each account. While Home loads, gray lines hold their place until both are ready.
- **Whole window**: content uses the full width on every page, including Chat, Calls and Grok. Search results keep the sidebar, which has the filters. Tweet text stops at a comfortable width.
- **Menu**: Lists, Communities and Settings take the place of **More**. The names in the menu show on every page, including Grok and Chat. The compose button, account switcher and extra items are hidden.
- **Lists**: the menu of a List gets **Turn off Retweets**, which applies to all Lists.
- **Blocking** takes one click. Quotes and replies from blocked and muted accounts are hidden.
- **Tweets**: photos in a grid instead of a carousel, link headlines, links to quotes and interactions, and the account’s country. View counts and Premium upsells are hidden.
- **Sensitive media** shows without a warning or blur. X’s age checks still apply.
- **Less clutter**: no sidebar, Explore feed, Share button, message drawer or floating Grok button.

## Usage

- Everything works by itself on x.com.
- To see or hide Retweets in Lists, open a List’s menu.
- Community Notes, which only had a link under **More**, are at `x.com/i/communitynotes`.

## Privacy

Nothing is sent to the developer or to third parties. To show an account’s country, Truiter asks X’s own API, with your open session. In the browser, it stores only the Retweets setting for Lists and the timelines of the two columns, with their names. Truiter is independent and not affiliated with X Corp. or Control Panel for Twitter.

## Development

```sh
npm ci --ignore-scripts --prefix tools   # install the tools, in their locked versions
npm test --prefix tools                  # test the generated script
npm run typecheck --prefix tools
sh tools/release.sh lint                 # validate the extension
sh tools/release.sh build                # build the .zip in web-ext-artifacts/
sh tools/sources.sh                      # build the source archive for the store
```

To test the package in Firefox 142 or later with a local page, install `tests/requirements.txt` in a virtual environment and run `python3 tests/firefox.py` after the build. `TRUITER_FIREFOX` can point to another Firefox binary.

`script.js` is generated: never edit it by hand. `sh tools/update.sh` rebuilds it from `tools/upstream.js`, a copy of the original at the commit in `tools/upstream-commit`. To move to another revision, run `sh tools/update.sh <commit>` or `sh tools/update.sh main` and review the result. If the original changes something Truiter depends on, or gains a new option, the build stops with an error instead of losing a feature. See [BUILD.md](BUILD.md).

## Publishing

Raise `version` in `manifest.json` in the pull request. When it reaches `main`, GitHub Actions runs the checks and publishes the new version, with the listing in `store/amo.json`, on addons.mozilla.org.

## License

[MIT](LICENSE), the same as Control Panel for Twitter. See also [NOTICE](NOTICE).
