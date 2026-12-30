// Remembers where you left off in the Following timeline: the newest Tweet you had
// seen on your last visit gets a line above it, and a button takes you there.
// It only reads the page. Nothing is inserted between X's own rows, since X
// recycles them while scrolling.
(() => {
  if (browser.extension.inIncognitoContext) return;

  // Coming back after this long counts as a new visit.
  const AWAY_MS = 10 * 60_000;
  const SAVE_MS = 30_000;
  const STALLED_MS = 8000;
  const FOLLOWING = 'main [role="tab"][data-pinned-timeline="following"][aria-selected="true"]';
  const ROWS = 'main :is([id^="urt:"], [data-cpft-timeline^="urt:"]) > ul > li[data-index]';
  const LISTS_LINK = 'nav:has(> a[href="/home"]) a[href$="/lists"]';

  /** @typedef {{newest: string, marker: string, seenAt: number}} Position */

  /** @type {Position | null} */
  let position = null;
  let account = "";
  let loading = false;
  let savedAt = 0;
  let reached = false;
  /** @type {{stop: () => void} | null} */
  let search = null;
  let failedUntil = 0;

  // Tweet ids grow with time, but don't fit in a number.
  /** @param {string} a @param {string} b */
  const isNewer = (a, b) => a.length === b.length ? a > b : a.length > b.length;

  /** The newest Tweet in a row, or "" when it has none on screen. @param {Element} row */
  function tweetId(row) {
    let newest = "";
    for (const item of row.children) {
      if (item.matches(".HiddenAd, .HiddenTweet")) continue;
      const tweet = item.matches("[data-href]") ? item : item.querySelector("[data-href]:has(> article)");
      const id = /^\/[^/]+\/status\/(\d+)/.exec(tweet?.getAttribute("data-href") ?? "")?.[1];
      if (id && isNewer(id, newest)) newest = id;
    }
    return newest;
  }

  const tweetRows = () => [...document.querySelectorAll(ROWS)]
    .map(row => ({ row, id: tweetId(row) }))
    .filter(({ id }) => id)
    .sort((a, b) => Number(a.row.getAttribute("data-index")) - Number(b.row.getAttribute("data-index")));

  // The first row after every new one. In a thread, older Tweets come before the
  // new reply, so the first old row isn't enough.
  /** @param {{row: Element, id: string}[]} rows @param {string} marker */
  function boundary(rows, marker) {
    const last = rows.findLastIndex(({ id }) => isNewer(id, marker));
    return last === -1 ? null : rows[last + 1]?.row ?? null;
  }

  /** @param {Element} row */
  function onScreen(row) {
    const { top, bottom, height } = row.getBoundingClientRect();
    return height > 0 && bottom > 0 && top < innerHeight;
  }

  const button = document.createElement("button");
  button.type = "button";
  button.id = "truiter-left-off";
  button.addEventListener("click", () => search ? search.stop() : jump());

  /** @param {string} text */
  function showButton(text) {
    if (button.textContent !== text) button.textContent = text;
    if (!button.isConnected) document.body.append(button);
  }

  function clear() {
    search?.stop();
    button.remove();
    for (const row of document.querySelectorAll("[data-truiter-left-off]")) row.removeAttribute("data-truiter-left-off");
  }

  /** @param {string} user */
  async function load(user) {
    loading = true;
    try {
      const key = `leftOff:${user}`;
      const stored = (await browser.storage.local.get(key))[key] ?? { newest: "", marker: "", seenAt: 0 };
      if (user !== account || stored.marker !== position?.marker) reached = false;
      position = stored;
      account = user;
    } finally {
      loading = false;
    }
    schedule();
  }

  function save() {
    savedAt = Date.now();
    browser.storage.local.set({ [`leftOff:${account}`]: position }).catch(() => {});
  }

  function check() {
    if (document.hidden) return;
    if (!document.body?.classList.contains("HomeTimeline") || !document.querySelector(FOLLOWING)) return clear();
    const user = document.querySelector(LISTS_LINK)?.getAttribute("href")?.split("/")[1]?.toLowerCase();
    if (!user || loading) return;
    if (!position || user !== account) {
      load(user).catch(() => {});
      return;
    }

    const rows = tweetRows();
    const seen = rows.filter(({ row }) => onScreen(row));
    if (!seen.length) return;
    const now = Date.now();
    let changed = false;
    if (position.newest && now - position.seenAt > AWAY_MS) {
      position.marker = position.newest;
      reached = false;
      changed = true;
    }
    for (const { id } of seen) {
      if (!isNewer(id, position.newest)) continue;
      position.newest = id;
      changed = true;
    }
    position.seenAt = now;
    if (changed || now - savedAt > SAVE_MS) save();

    const { marker } = position;
    const target = marker ? boundary(rows, marker) : null;
    for (const row of document.querySelectorAll("[data-truiter-left-off]")) if (row !== target) row.removeAttribute("data-truiter-left-off");
    if (target && !target.hasAttribute("data-truiter-left-off")) target.setAttribute("data-truiter-left-off", "");
    if (search) return;
    // X may show the old list for a moment before the new Tweets arrive.
    const hasNew = Boolean(marker) && isNewer(position.newest, marker);
    // Seen, or already below it.
    if (hasNew && (target ? onScreen(target) : !isNewer(rows[0].id, marker))) reached = true;
    if (now < failedUntil) return;
    if (hasNew && !reached) showButton("↓ Where you left off");
    else button.remove();
  }

  // X loads older Tweets as the end of the list comes into view. Any scrolling, key
  // or click stops the search.
  async function jump() {
    let stopped = false;
    const stop = () => { stopped = true; };
    search = { stop };
    /** @param {Event} event */
    const interrupt = event => { if (event.target !== button) stop(); };
    const events = ["wheel", "touchstart", "pointerdown", "keydown"];
    for (const name of events) addEventListener(name, interrupt, { capture: true, passive: true });
    showButton("Looking… Click to stop");
    let last = "";
    let progressAt = Date.now();
    let found = false;
    try {
      while (!stopped && position && Date.now() - progressAt < STALLED_MS) {
        const rows = tweetRows();
        const target = boundary(rows, position.marker);
        if (target) {
          target.scrollIntoView({ block: "center" });
          found = reached = true;
          break;
        }
        const end = rows.at(-1);
        if (end && end.id !== last) {
          last = end.id;
          progressAt = Date.now();
        }
        end?.row.scrollIntoView({ block: "end" });
        scrollBy(0, 200);
        await new Promise(done => setTimeout(done, 250));
      }
    } finally {
      for (const name of events) removeEventListener(name, interrupt, { capture: true });
      search = null;
    }
    if (!found && !stopped) {
      failedUntil = Date.now() + 4000;
      reached = true;
      showButton("Couldn’t find where you left off");
      setTimeout(schedule, 4100);
    }
    schedule();
  }

  let timer = 0;
  function schedule() {
    timer ||= setTimeout(() => {
      timer = 0;
      check();
    }, 200);
  }

  const observer = new MutationObserver(schedule);
  observer.observe(document.documentElement, {
    childList: true, subtree: true, attributes: true, attributeFilter: ["aria-selected", "class", "data-href"],
  });
  addEventListener("scroll", schedule, { capture: true, passive: true });
  // Another tab may have seen newer Tweets.
  function onVisible() {
    if (!document.hidden && account) load(account).catch(() => {});
  }
  document.addEventListener("visibilitychange", onVisible);

  // See the same event in nav.js: an update runs in the tabs already open.
  const REPLACE_EVENT = "truiter:replace-timeline";
  document.dispatchEvent(new Event(REPLACE_EVENT));
  document.addEventListener(REPLACE_EVENT, () => {
    observer.disconnect();
    clearTimeout(timer);
    timer = -1;
    removeEventListener("scroll", schedule, { capture: true });
    document.removeEventListener("visibilitychange", onVisible);
    clear();
  }, { once: true });
  schedule();
})();
