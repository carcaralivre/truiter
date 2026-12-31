// Lists, Communities and Settings in the side nav, in place of the "More" menu (which
// styles.css hides). Each item is a copy of one of X's own nav links, so it
// gets the same layout, hover and collapsed-nav behaviour.
// Runs in the page's world, to navigate with X's own router.
(() => {
  /**
   * The labels are X's own texts, translated by X.
   * @type {{id: string, href: (user: string) => string, native: string, label: string, path: string}[]}
   */
  const ITEMS = [
    {
      id: "lists",
      href: user => `/${user}/lists`,
      native: 'a[href$="/lists"]',
      label: "Lists",
      path: "M3 4.5C3 3.12 4.12 2 5.5 2h13C19.88 2 21 3.12 21 4.5v15c0 1.38-1.12 2.5-2.5 2.5h-13C4.12 22 3 20.88 3 19.5v-15zM5.5 4c-.28 0-.5.22-.5.5v15c0 .28.22.5.5.5h13c.28 0 .5-.22.5-.5v-15c0-.28-.22-.5-.5-.5h-13zM16 10H8V8h8v2zm-8 2h8v2H8v-2z",
    },
    {
      id: "communities",
      href: user => `/${user}/communities`,
      native: 'a[href$="/communities"]',
      label: "Communities",
      path: "M7 12c1.42 0 2.74.42 3.84 1.15a9 9 0 0 0-1.2 1.6A5 5 0 0 0 2 19h6.5v2H0v-2a7 7 0 0 1 7-7M17 12a7 7 0 0 1 7 7v2H10v-2a7 7 0 0 1 7-7m0 2a5 5 0 0 0-5 5h10a5 5 0 0 0-5-5M7 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8m0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4m10-2a4 4 0 1 1 0 8 4 4 0 0 1 0-8m0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4",
    },
    {
      id: "settings",
      href: () => "/settings",
      native: 'a[href^="/settings"]',
      label: "Settings",
      path: "M10.54 1.75h2.92l1.57 2.36c.11.17.32.25.53.21l2.53-.59 2.17 2.17-.58 2.54c-.05.2.04.41.21.53l2.36 1.57v2.92l-2.36 1.57c-.17.12-.26.33-.21.53l.58 2.54-2.17 2.17-2.53-.59c-.21-.04-.42.04-.53.21l-1.57 2.36h-2.92l-1.58-2.36c-.11-.17-.32-.25-.52-.21l-2.54.59-2.17-2.17.58-2.54c.05-.2-.03-.41-.21-.53l-2.35-1.57v-2.92L4.1 8.97c.18-.12.26-.33.21-.53L3.73 5.9 5.9 3.73l2.54.59c.2.04.41-.04.52-.21l1.58-2.36zm1.07 2l-.98 1.47C10.05 6.08 9 6.5 7.99 6.27l-1.46-.34-.6.6.33 1.46c.24 1.01-.18 2.07-1.05 2.64l-1.46.98v.78l1.46.98c.87.57 1.29 1.63 1.05 2.64l-.33 1.46.6.6 1.46-.34c1.01-.23 2.06.19 2.64 1.05l.98 1.47h.78l.97-1.47c.58-.86 1.63-1.28 2.65-1.05l1.45.34.61-.6-.34-1.46c-.23-1.01.18-2.07 1.05-2.64l1.47-.98v-.78l-1.47-.98c-.87-.57-1.28-1.63-1.05-2.64l.34-1.46-.61-.6-1.45.34c-1.02.23-2.07-.19-2.65-1.05l-.97-1.47h-.78zM12 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5zM8.5 12c0-1.93 1.57-3.5 3.5-3.5s3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5-3.5-1.57-3.5-3.5z",
    },
  ];

  // The desktop side nav. The mobile bar wraps each of its links in a <div>.
  const NAV = 'nav:has(> a[href="/home"])';
  // Keep in step with the rule in styles.css which hides it.
  const MORE = ':is(button[aria-haspopup="menu"], [data-slot="xds-menu-trigger"]):not(:has(.x-avatar))';

  /**
   * @typedef {{
   *   navigate: (options: {to: string}) => unknown,
   *   subscribe: (event: string, listener: () => void) => unknown,
   *   options?: {context?: {viewerScreenName?: string, i18n?: {t?: (text: string) => string}}},
   * }} XRouter
   */

  // A new page has the nav from X's server, and React goes over it later. Until
  // then nothing can be added to it, and styles.css draws the items in their place.
  const LOADING = "data-truiter-nav-loading";
  const MAX_WAIT = 10_000;
  const root = document.documentElement;
  let loading = document.readyState === "loading";
  root.toggleAttribute(LOADING, loading);
  const loadingTimer = setTimeout(finishLoading, MAX_WAIT);

  function finishLoading() {
    clearTimeout(loadingTimer);
    loading = false;
    root.removeAttribute(LOADING);
  }

  // The same check as fiberOf in columns.js.
  /** @param {Element} nav */
  function isReady(nav) {
    const key = Object.keys(nav).find(name => name.startsWith("__reactFiber$"));
    if (!key) return false;
    for (let node = /** @type {any} */ (nav)[key]; node; node = node.return) {
      if (!node.alternate && node.flags & (2 | 4096)) return false;
    }
    return true;
  }

  /** @type {XRouter | null} */
  let router = null;

  // X's router, found by walking the React tree from the root. script.js finds
  // it the same way.
  function xRouter() {
    if (router) return router;
    try {
      for (const element of [document.querySelector(NAV), document.querySelector("main"), document]) {
        if (!element) continue;
        const key = Object.keys(element).find(k => /^__react(?:Fiber|Container)\$/.test(k));
        /** @type {any} */
        let fiber = key && /** @type {any} */ (element)[key];
        while (fiber?.return) fiber = fiber.return;
        const stack = [fiber?.stateNode?.current];
        while (stack.length) {
          const node = stack.pop();
          if (!node) continue;
          for (const found of [node.memoizedProps?.router, node.memoizedProps?.value]) {
            if (typeof found?.navigate === "function" && typeof found?.subscribe === "function" &&
                found.options?.context) {
              // Which item is the current page changes with each navigation.
              found.subscribe("onResolved", syncNavItems);
              return router = found;
            }
          }
          stack.push(node.sibling, node.child);
        }
      }
    } catch {
      // Private React internals: try again on the next change.
    }
    return null;
  }

  /** @type {Element | null} */
  let mountedNav = null;
  /** @type {Element | null} */
  let observedTemplate = null;
  let timer = 0;
  let frame = 0;
  let retryDelay = 250;
  const templateObserver = new MutationObserver(syncNavItems);
  const navObserver = new MutationObserver(syncNavItems);

  // The nav can render before the router can be found. Give up after a minute:
  // looking for it walks the whole React tree.
  function retry() {
    if (timer || retryDelay > 32000) return;
    timer = setTimeout(() => { timer = 0; syncNavItems(); }, retryDelay);
    retryDelay *= 2;
  }

  /** @param {Element} link */
  function pathOf(link) {
    try { return new URL(link.getAttribute("href") ?? "", location.origin).pathname; }
    catch { return ""; }
  }

  function syncNavItems() {
    const nav = mountedNav;
    if (!nav?.isConnected) return;
    if (loading && !isReady(nav)) {
      frame ||= requestAnimationFrame(() => { frame = 0; syncNavItems(); });
      return;
    }
    const user = xRouter()?.options?.context?.viewerScreenName;
    if (!user) {
      // Logged out, or still loading.
      if (!xRouter()) retry();
      else finishLoading();
      return;
    }

    // Copy a link that isn't the current page, so the copy doesn't carry the
    // "you are here" style.
    const links = [...nav.querySelectorAll(":scope > a[href]:not(.truiter-nav)")];
    const candidates = links.filter(a => a.querySelector("svg") && pathOf(a) !== location.pathname &&
      !a.hasAttribute("aria-current"));
    const template = candidates.find(a => pathOf(a) === `/${user}`) ??
      candidates.find(a => pathOf(a) === "/home") ?? candidates[0];
    if (!template) return;

    if (observedTemplate !== template) {
      templateObserver.disconnect();
      templateObserver.observe(template, {
        attributes: true, attributeFilter: ["class", "style", "href", "aria-current"],
        childList: true, subtree: true,
      });
      observedTemplate = template;
    }

    // Our own changes to the nav must not start another round.
    navObserver.disconnect();
    let more = [...nav.querySelectorAll(MORE)].at(-1) ?? null;
    while (more && more.parentElement !== nav) more = more.parentElement;
    let previous = links.at(-1);
    for (const item of ITEMS) {
      const existing = nav.querySelector(`#truiter-nav-${item.id}`);
      // X may have the link in the nav already.
      if (nav.querySelector(`:scope > ${item.native}:not(.truiter-nav)`)) {
        existing?.remove();
        continue;
      }
      const link = copyLink(template, item, user);
      if (existing) {
        // Keep focus on the link while X changes its own at a breakpoint.
        if (existing.outerHTML !== link.outerHTML) {
          for (const { name } of [...existing.attributes]) if (!link.hasAttribute(name)) existing.removeAttribute(name);
          for (const { name, value } of link.attributes) existing.setAttribute(name, value);
          existing.replaceChildren(...link.childNodes);
        }
      } else {
        link.addEventListener("click", navigate);
        link.addEventListener("pointerenter", nameIcon);
      }
      const current = existing ?? link;
      if (more) {
        if (!existing) more.before(current);
      } else if (!existing) {
        previous?.after(current);
      }
      previous = current;
    }
    navObserver.observe(nav, { childList: true, subtree: true });
    finishLoading();
  }

  /**
   * @param {Element} template
   * @param {typeof ITEMS[number]} item
   * @param {string} user
   */
  function copyLink(template, item, user) {
    const text = xRouter()?.options?.context?.i18n?.t?.(item.label) || item.label;
    const a = /** @type {HTMLAnchorElement} */ (template.cloneNode(true));
    for (const name of ["aria-current", "data-status", "aria-describedby", "data-testid"]) a.removeAttribute(name);
    // On short windows X hides the items with these classes, moving them to "More".
    for (const name of [...a.classList]) if (name.startsWith("rail-row-")) a.classList.remove(name);
    a.classList.add("truiter-nav");
    a.id = `truiter-nav-${item.id}`;
    a.setAttribute("href", item.href(user));
    a.setAttribute("aria-label", text);
    const isCurrent = `${location.pathname}/`.toLowerCase().startsWith(`${item.href(user)}/`.toLowerCase());
    if (isCurrent) a.setAttribute("aria-current", "page");

    // Notification badges
    for (const badge of a.querySelectorAll(".bg-btn-brand")) badge.remove();

    // The first icon is the regular one. A filled one for the current page can
    // be stacked on it, with the one which doesn't apply made transparent.
    const [svg, ...otherIcons] = a.querySelectorAll("svg");
    for (const icon of otherIcons) icon.remove();
    svg.parentElement?.classList.remove("opacity-0");
    svg.removeAttribute("data-icon");
    svg.setAttribute("viewBox", "0 0 24 24");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", item.path);
    path.setAttribute("fill", "currentColor");
    path.setAttribute("fill-rule", "evenodd");
    svg.replaceChildren(path);

    const label = a.querySelector(".text-headline2") ?? [...a.querySelectorAll("*")].find(el =>
      !el.closest("svg") && el.childElementCount === 0 && el.textContent.trim());
    if (label) {
      label.textContent = text;
      label.classList.remove("font-bold");
      if (isCurrent) label.classList.replace("font-medium", "font-bold");
      // Reserves the width of the bold label.
      if (label.hasAttribute("data-label")) label.setAttribute("data-label", text);
    }
    return a;
  }

  // X names its own items in a tooltip while the nav shows only icons.
  /** @param {PointerEvent} event */
  function nameIcon(event) {
    const link = /** @type {HTMLElement} */ (event.currentTarget);
    const label = link.querySelector(".text-headline2")?.parentElement;
    link.title = label && !label.getBoundingClientRect().width ? link.getAttribute("aria-label") ?? "" : "";
  }

  // Navigate inside the app, like X's own links do, instead of reloading.
  /** @param {MouseEvent} event */
  function navigate(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const to = /** @type {Element} */ (event.currentTarget).getAttribute("href");
    const found = xRouter();
    if (!found || !to) return; // plain navigation, with a reload
    try {
      found.navigate({ to });
      event.preventDefault();
    } catch {
      // The native link still works if X changes its private router.
    }
  }

  function mountNav() {
    if (mountedNav?.isConnected) return;
    navObserver.disconnect();
    templateObserver.disconnect();
    observedTemplate = null;
    mountedNav = document.querySelector(NAV);
    if (!mountedNav) return;
    navObserver.observe(mountedNav, { childList: true, subtree: true });
    syncNavItems();
  }

  // When Truiter is updated, Firefox starts the new version in the tabs which are
  // already open. This one has to stop, or both would keep changing the links.
  const REPLACE_EVENT = "truiter:replace-nav";
  document.dispatchEvent(new Event(REPLACE_EVENT));
  document.addEventListener(REPLACE_EVENT, () => {
    for (const observer of [rootObserver, navObserver, templateObserver]) observer.disconnect();
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    finishLoading();
    for (const link of document.querySelectorAll(".truiter-nav")) link.remove();
    mountedNav = null;
    router = null;
  }, { once: true });

  mountNav();
  // Outside the nav, check only whether the mounted nav is still attached.
  const rootObserver = new MutationObserver(mountNav);
  rootObserver.observe(document, { childList: true, subtree: true });
})();
