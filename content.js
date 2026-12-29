// The isolated content script owns the preference and publishes a read-only
// snapshot to the page script. Only a real click on the List menu item writes it.
const settings = document.createElement("script");
settings.type = "application/json";
settings.id = "cpftSettings";
let listRetweets = "ignore";
let revision = 0;

/** @param {unknown} value */
function publish(value) {
  listRetweets = value === "hide" ? "hide" : "ignore";
  settings.textContent = JSON.stringify({ listRetweets });
}

publish(listRetweets);
document.documentElement.append(settings);

browser.storage.onChanged.addListener((changes, area) => {
  if (area !== "local" || !changes.listRetweets) return;
  revision++;
  publish(changes.listRetweets.newValue);
});

browser.storage.local.get({ listRetweets: "ignore" }).then(stored => {
  if (revision === 0) publish(stored.listRetweets);
}).catch(error => console.warn("Truiter: could not read the Retweets preference", error));

let pendingWrite = Promise.resolve();
document.addEventListener("click", event => {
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
}, true);
