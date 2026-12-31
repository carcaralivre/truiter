// Two timelines side by side on Home, in wide windows, each with a title which
// opens the list of timelines.
// X picks the timeline in one component, which renders a feed by its id. This
// wraps that component to render the feed twice, so both are X's own and share
// its data. When X changes and the parts aren't found, Home stays as X made it.
// Runs in the page's world, to reach React's data.
(() => {
  const wide = matchMedia("(min-width: 1400px)");
  const TAB = 'main header[data-page-header] [role="tab"][data-pinned-timeline]';
  const DEFAULT_FEEDS = ["following", "for-you"];

  /**
   * @typedef {{type: any, key: string | null, props: Record<string, any>}} ReactElement
   * @typedef {(props: Record<string, any>) => any} Component
   * @typedef {{
   *   tag: number, type: any, memoizedProps: any, memoizedState: any,
   *   return: Fiber | null, alternate: Fiber | null,
   * }} Fiber
   * @typedef {Record<string, any> & {fetchTop: Function, refreshOrGoTop: Function}} FeedApi
   * @typedef {{current: FeedApi | null}} ApiRef
   */

  let enabled = true;
  /** The second column had an error, so this visit has X's own tabs. */
  let failed = false;
  /** What was picked for each column, and for which account. */
  let feeds = DEFAULT_FEEDS;
  /** @type {string | null} */
  let account = null;
  /** The feeds on screen: a pinned one can have been removed since. */
  let shown = feeds;
  /** A feed changed in this visit, so X's saved scroll position isn't for it. */
  let changed = false;
  /** @type {[ApiRef, ApiRef]} */
  const apis = [{ current: null }, { current: null }];
  /** @type {WeakMap<ApiRef, ApiRef>} */
  const sharedApis = new WeakMap();
  /** @type {WeakMap<Component, Component>} */
  const wrappers = new WeakMap();
  /** @type {WeakMap<Component, Component>} */
  const originals = new WeakMap();

  // X's error boundaries are inside each feed. This one keeps any other error in
  // the second column from taking the page down. React only looks for these members.
  /** @this {any} @param {Record<string, any>} props */
  function Boundary(props) {
    this.props = props;
    this.state = { failed: false };
  }
  Boundary.prototype.isReactComponent = {};
  Boundary.prototype.render = /** @this {any} */ function () {
    return this.state.failed ? null : this.props.children;
  };
  Boundary.getDerivedStateFromError = () => {
    failed = true;
    queueMicrotask(update);
    return { failed: true };
  };

  // X refreshes the open feed through this reference: when it's stale, and when
  // Home or its tab is clicked. The second one goes along.
  /** @param {ApiRef} ref */
  function shareApi(ref) {
    let shared = sharedApis.get(ref);
    if (!shared) {
      shared = {
        get current() { return ref.current; },
        set current(api) {
          apis[0].current = api;
          ref.current = api && {
            ...api,
            fetchTop: (/** @type {unknown[]} */ ...args) => {
              apis[1].current?.fetchTop(...args);
              return api.fetchTop(...args);
            },
            refreshOrGoTop: (/** @type {unknown[]} */ ...args) => {
              // While X scrolls to the top it pads the page, and two timelines
              // doing it together leave the padding there. One is enough: the
              // columns scroll together. At the top there's only the refresh.
              if (scrollY <= 50) apis[1].current?.fetchTop({});
              return api.refreshOrGoTop(...args);
            },
          };
        },
      };
      sharedApis.set(ref, shared);
    }
    return shared;
  }

  /** @param {any} element @returns {ReactElement | null} */
  function findFeed(element) {
    const props = element?.props;
    if (!props) return null;
    if (typeof props.id === "string" && props.api && props.options && props.scribes) return element;
    for (const child of [props.children].flat()) {
      const feed = findFeed(child);
      if (feed) return feed;
    }
    return null;
  }

  /**
   * A copy of the tree with other props in the feed, and its id as the key.
   * @param {any} element
   * @param {ReactElement} feed
   * @param {Record<string, any>} props
   * @returns {any}
   */
  function withFeed(element, feed, props) {
    if (element === feed) return { ...element, props: { ...element.props, ...props } };
    const children = element?.props?.children;
    if (!children || typeof children !== "object") return element;
    return {
      ...element,
      key: element.key === feed.props.id ? props.id : element.key,
      props: {
        ...element.props,
        ...(changed && "initialOffset" in element.props && { initialOffset: 0 }),
        children: Array.isArray(children)
          ? children.map(child => withFeed(child, feed, props))
          : withFeed(children, feed, props),
      },
    };
  }

  /** @param {Record<string, any>} pinned */
  function availableFeeds(pinned) {
    const found = feeds.map(id => DEFAULT_FEEDS.includes(id) || id in pinned ? id : "");
    return found.map(id => id || /** @type {string} */ (DEFAULT_FEEDS.find(other => !found.includes(other))));
  }

  /** @param {Component} original */
  function wrap(original) {
    let wrapper = wrappers.get(original);
    if (!wrapper) {
      wrapper = props => {
        // X's own hooks run in here, so it has to be called every time.
        const only = original(props);
        if (!enabled || failed || !wide.matches) return only;
        try {
          const feed = findFeed(only);
          if (!feed) return only;
          shown = availableFeeds(feed.props.scribes);
          const [id, secondId] = shown;
          const first = withFeed(only, feed, { id, api: shareApi(feed.props.api) });
          const second = withFeed(only, feed, { id: secondId, api: apis[1], onEntriesRendered() {} });
          return [first, {
            ...only,
            type: Boundary,
            key: `truiter-${secondId}`,
            props: { children: { ...second, props: { ...second.props, "data-truiter-column": "second" } } },
          }];
        } catch {
          return only;
        }
      };
      wrappers.set(original, wrapper);
      originals.set(wrapper, original);
    }
    return wrapper;
  }

  /** The component which picks the timeline. @returns {Fiber | null} */
  function findPicker() {
    const header = document.querySelector(TAB)?.closest("header");
    for (const element of header?.parentElement?.children ?? []) {
      if (element === header) continue;
      const key = Object.keys(element).find(name => name.startsWith("__reactFiber$"));
      /** @type {Fiber | null | undefined} */
      const fiber = key ? /** @type {any} */ (element)[key].return : null;
      if (typeof fiber?.type === "function" && "onEntriesRendered" in fiber.memoizedProps &&
          "insertion" in fiber.memoizedProps) return fiber;
    }
    return null;
  }

  // React renders a component again when its state changes. This state is an
  // object with the scroll positions, and an equal copy changes nothing else.
  /** @param {Fiber} fiber */
  function render(fiber) {
    for (let hook = fiber.memoizedState; hook; hook = hook.next) {
      if (hook.memoizedState?.instanceId === undefined || !hook.queue?.dispatch) continue;
      hook.queue.dispatch((/** @type {object} */ state) => ({ ...state }));
      return;
    }
  }

  /** @param {Fiber} fiber @param {Component} type */
  function setType(fiber, type) {
    fiber.type = type;
    if (fiber.alternate) fiber.alternate.type = type;
    render(fiber);
  }

  // content.js keeps the choice of each account in the extension's storage.
  /** @returns {boolean} whether there's a choice to show */
  function load() {
    const current = /(?:^|; )twid=u(?:%3D|=)(\d+)/.exec(document.cookie)?.[1] ?? "";
    if (current === account) return false;
    let stored;
    try { stored = JSON.parse(document.getElementById("cpftSettings")?.textContent ?? "").columns; } catch { /* Not ready */ }
    if (!stored) return false;
    account = current;
    feeds = stored[account] ?? DEFAULT_FEEDS;
    return true;
  }

  function save() {
    document.dispatchEvent(new CustomEvent("truiter:columns", { detail: JSON.stringify({ account, feeds }) }));
  }

  /** @type {Fiber | null} */
  let picker = null;

  // Each visit to Home starts with X's own component.
  function mount() {
    if (location.pathname !== "/home" && !document.querySelector(TAB)) return;
    picker = findPicker();
    const loaded = load();
    if (picker && !originals.has(picker.type)) {
      failed = changed = false;
      open = -1;
      setType(picker, wrap(picker.type));
    } else if (picker && loaded) render(picker);
    syncTitles();
  }

  function update() {
    picker = findPicker();
    if (picker && originals.has(picker.type)) render(picker);
    syncTitles();
  }

  //#region Titles
  const ICONS = {
    down: "M6 9l6 6 6-6",
    check: "M5 12.5l4.5 4.5L19 7.5",
    swap: "M4 8h15m-4-4l4 4-4 4M20 16H5m4-4l-4 4 4 4",
    add: "M12 5v14M5 12h14",
  };
  const titles = document.createElement("div");
  titles.id = "truiter-columns";
  /** The column with an open list. */
  let open = -1;
  let drawn = "";

  /** @param {keyof typeof ICONS} name */
  function icon(name) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", ICONS[name]);
    svg.append(path);
    return svg;
  }

  /**
   * @param {string} key Identifies the button when it's drawn again.
   * @param {string} text
   * @param {Record<string, string>} attributes
   * @param {(Element | null)[]} [icons]
   */
  function button(key, text, attributes, [before, after] = [null, null]) {
    const element = document.createElement("button");
    element.type = "button";
    element.dataset.key = key;
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    const label = document.createElement("span");
    label.textContent = text;
    element.append(...[before, label, after].filter(part => part !== null));
    return element;
  }

  // X's tabs stay in the page, hidden, and tell which timelines there are.
  /** @param {Element} tab @returns {{id: string, name: string} | null} */
  function readTab(tab) {
    const key = Object.keys(tab).find(name => name.startsWith("__reactFiber$"));
    /** @type {Fiber | null} */
    let fiber = key ? /** @type {any} */ (tab)[key] : null;
    for (let depth = 0; fiber && depth < 10; fiber = fiber.return, depth++) {
      const { value, children } = fiber.memoizedProps ?? {};
      if (typeof value === "string" && typeof children === "string") return { id: value, name: children };
    }
    return null;
  }

  /** X's button to pin and remove timelines. @returns {HTMLElement | null | undefined} */
  const manageButton = () => document.querySelector(TAB)?.closest('[role="tablist"]')?.parentElement
    ?.querySelector(':scope > button:not([role="tab"])');

  function syncTitles() {
    const header = document.querySelector(TAB)?.closest("header");
    const tablist = header?.querySelector('[role="tablist"]');
    if (!header || !tablist || !enabled || failed || !wide.matches || !picker || !originals.has(picker.type)) {
      open = -1;
      titles.remove();
      return;
    }
    const options = [...tablist.querySelectorAll('[role="tab"]')].map(readTab).filter(option => option !== null);
    const manage = manageButton()?.getAttribute("aria-label") ?? "";
    const next = JSON.stringify([options, manage, shown, open]);
    if (next !== drawn) {
      drawn = next;
      draw(options, manage);
    }
    const section = [...header.children].find(child => child.contains(tablist));
    if (section && section.nextElementSibling !== titles) section.after(titles);
  }

  /** @param {{id: string, name: string}[]} options @param {string} manage */
  function draw(options, manage) {
    const focused = titles.contains(document.activeElement)
      ? /** @type {HTMLElement} */ (document.activeElement).dataset.key : undefined;
    titles.replaceChildren(...shown.map((feed, column) => {
      const cell = document.createElement("div");
      const name = options.find(({ id }) => id === feed)?.name ?? "";
      cell.append(button(`title:${column}`, name, {
        "aria-haspopup": "menu", "aria-expanded": String(open === column),
      }, [null, icon("down")]));
      if (open !== column) return cell;

      const menu = document.createElement("div");
      menu.setAttribute("role", "menu");
      menu.setAttribute("aria-label", name);
      for (const option of options) {
        const current = option.id === feed;
        // Picking the feed of the other column swaps them.
        const swaps = !current && shown.includes(option.id);
        menu.append(button(`feed:${option.id}`, option.name, {
          role: "menuitemradio", "aria-checked": String(current), tabindex: "-1",
          ...(swaps && { "aria-label": `${option.name}, swap columns` }),
        }, [null, current ? icon("check") : swaps ? icon("swap") : null]));
      }
      if (manage) {
        const line = document.createElement("hr");
        menu.append(line, button("manage", manage, { role: "menuitem", tabindex: "-1" }, [icon("add"), null]));
      }
      cell.append(menu);
      return cell;
    }));
    if (focused) focusButton(focused);
  }

  /** @param {string} key */
  function focusButton(key) {
    /** @type {HTMLElement | undefined} */
    (([...titles.querySelectorAll("button")]).find(({ dataset }) => dataset.key === key))?.focus({ preventScroll: true });
  }

  /** @param {number} column */
  function setOpen(column) {
    const previous = open;
    open = column;
    syncTitles();
    focusButton(open === -1 ? `title:${previous}` : `feed:${shown[open]}`);
  }

  /** @param {number} column @param {string} id */
  function pick(column, id) {
    const other = 1 - column;
    scrollTo(0, 0);
    if (shown[column] === id) {
      apis[column].current?.fetchTop({});
      return;
    }
    const next = [...shown];
    if (next[other] === id) next[other] = next[column];
    next[column] = id;
    feeds = shown = next;
    changed = true;
    save();
    update();
  }

  titles.addEventListener("click", event => {
    // X's own handlers are for the header around it.
    event.stopPropagation();
    const target = /** @type {Element} */ (event.target);
    const [kind, ...rest] = target.closest("button")?.dataset.key?.split(":") ?? [];
    const value = rest.join(":");
    const column = open;
    if (kind === "title") setOpen(open === Number(value) ? -1 : Number(value));
    else if (kind === "feed") {
      setOpen(-1);
      pick(column, value);
    } else if (kind === "manage") {
      setOpen(-1);
      manageButton()?.click();
    } else if (!target.closest('[role="menu"]')) {
      if (open === -1) scrollTo(0, 0);
      else setOpen(-1);
    }
  });

  titles.addEventListener("keydown", event => {
    if (open === -1 || event.altKey || event.ctrlKey || event.metaKey) return;
    const items = /** @type {HTMLElement[]} */ ([...titles.querySelectorAll('[role="menu"] button')]);
    const index = items.indexOf(/** @type {HTMLElement} */ (document.activeElement));
    if (event.key === "Tab") {
      setOpen(-1);
      return;
    }
    if (event.key === "Escape") setOpen(-1);
    else if (event.key === "ArrowDown") items[(index + 1) % items.length].focus();
    else if (event.key === "ArrowUp") items.at(index <= 0 ? -1 : index - 1)?.focus();
    else if (event.key === "Home") items[0].focus();
    else if (event.key === "End") items.at(-1)?.focus();
    else return;
    event.preventDefault();
    event.stopPropagation();
  });

  /** @param {Event} event */
  function onPointerDown(event) {
    if (open === -1 || titles.contains(/** @type {Node} */ (event.target))) return;
    open = -1;
    syncTitles();
  }
  //#endregion

  const observer = new MutationObserver(mount);
  observer.observe(document, { childList: true, subtree: true });
  wide.addEventListener("change", update);
  document.addEventListener("pointerdown", onPointerDown, true);

  // See the same event in nav.js: an update runs in the tabs already open.
  const REPLACE_EVENT = "truiter:replace-columns";
  document.dispatchEvent(new Event(REPLACE_EVENT));
  document.addEventListener(REPLACE_EVENT, () => {
    enabled = false;
    observer.disconnect();
    wide.removeEventListener("change", update);
    document.removeEventListener("pointerdown", onPointerDown, true);
    titles.remove();
    const fiber = findPicker();
    const original = fiber && originals.get(fiber.type);
    if (original) setType(fiber, original);
  }, { once: true });
  mount();
})();
