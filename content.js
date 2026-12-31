// The isolated content script owns the preferences and publishes a read-only
// snapshot to the page scripts. Only a real click or key press on the List menu
// item changes the Retweets one. After an update, the tab has the previous version's element.
const existing = document.getElementById("cpftSettings");
const settings = existing ?? document.createElement("script");
let listRetweets = "ignore";
let revision = 0;
/** The timelines of Home's columns, by account. @type {Record<string, string[]> | undefined} */
let columns;
/** Their names. @type {Record<string, string[]>} */
let columnNames = {};

/** @param {unknown} value */
function publish(value) {
  listRetweets = value === "hide" ? "hide" : "ignore";
  settings.textContent = JSON.stringify({ listRetweets, columns, columnNames });
}

if (!existing) {
  settings.setAttribute("type", "application/json");
  settings.id = "cpftSettings";
  publish(listRetweets);
  document.documentElement.append(settings);
}

browser.storage.onChanged.addListener((changes, area) => {
  if (area !== "local") return;
  if (changes.columns || changes.columnNames) {
    if (changes.columns) columns = changes.columns.newValue ?? {};
    if (changes.columnNames) columnNames = changes.columnNames.newValue ?? {};
    publish(listRetweets);
  }
  if (!changes.listRetweets) return;
  revision++;
  publish(changes.listRetweets.newValue);
});

browser.storage.local.get({ listRetweets: "ignore", columns: {}, columnNames: {} }).then(stored => {
  if (!columns) ({ columns, columnNames } = stored);
  publish(revision === 0 ? stored.listRetweets : listRetweets);
}).catch(error => {
  console.warn("Truiter: could not read the preferences", error);
  columns ??= {};
  publish(listRetweets);
});

// Version 3.1 marked where the person left off in Following. Clear what it stored,
// and its button in the tabs which were open during the update.
document.getElementById("truiter-left-off")?.remove();
browser.storage.local.get(null).then(stored => {
  const keys = Object.keys(stored).filter(key => key.startsWith("leftOff:"));
  if (keys.length) return browser.storage.local.remove(keys);
}).catch(error => console.warn("Truiter: could not clear the old positions", error));

let pendingWrite = Promise.resolve();

// columns.js runs in the page's world, so what it sends is checked here.
document.addEventListener("truiter:columns", event => {
  if (browser.extension.inIncognitoContext) return;
  /** @type {{account?: unknown, feeds?: unknown, names?: unknown}} */
  let choice;
  try { choice = JSON.parse(String(/** @type {CustomEvent} */ (event).detail)); } catch { return; }
  const { account, feeds, names } = choice ?? {};
  if (typeof account !== "string" || !/^\d{0,20}$/.test(account)) return;
  if (!Array.isArray(feeds) || feeds.length !== 2 || feeds[0] === feeds[1] ||
      !feeds.every(id => typeof id === "string" && /^[\w:-]{1,100}$/.test(id))) return;
  if (!Array.isArray(names) || names.length !== 2 ||
      !names.every(name => typeof name === "string" && name.length <= 100)) return;
  pendingWrite = pendingWrite.then(async () => {
    try {
      const stored = await browser.storage.local.get({ columns: {}, columnNames: {} });
      await browser.storage.local.set({
        columns: { ...stored.columns, [account]: feeds },
        columnNames: { ...stored.columnNames, [account]: names },
      });
    } catch (error) {
      console.warn("Truiter: could not save the columns", error);
    }
  });
});

/** @param {Event} event */
function toggle(event) {
  if (!event.isTrusted || !(event.target instanceof Element) ||
      !event.target.closest('[data-slot="xds-menu-content"] [data-truiter-list-retweets]')) return;

  revision++;
  pendingWrite = pendingWrite.then(async () => {
    const current = await browser.storage.local.get({ listRetweets }).catch(() => ({ listRetweets }));
    const next = current.listRetweets === "hide" ? "ignore" : "hide";
    try {
      await browser.storage.local.set({ listRetweets: next });
    } catch (error) {
      publish(next);
      console.warn("Truiter: could not save the Retweets preference", error);
    }
  });
}
document.addEventListener("click", toggle, true);
document.addEventListener("keydown", event => {
  if ((event.key === "Enter" || event.key === " ") && !event.repeat) toggle(event);
}, true);
