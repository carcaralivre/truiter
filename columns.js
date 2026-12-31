// A second timeline next to the one open on Home, in wide windows.
// X picks the timeline in one component, which renders a feed by its id. This
// wraps that component to render the feed twice, so both are X's own and share
// its data. When X changes and the parts aren't found, Home keeps one column.
// Runs in the page's world, to reach React's data.
(() => {
  const wide = matchMedia("(min-width: 1400px)");
  const TAB = 'main header[data-page-header] [role="tab"][data-pinned-timeline]';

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
  /** The feeds opened in this tab, the last one first. @type {string[]} */
  let recent = [];
  /** @type {ApiRef} */
  const secondApi = { current: null };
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
  Boundary.getDerivedStateFromError = () => ({ failed: true });

  // X refreshes the open feed through this reference: when it's stale, and when
  // Home or its tab is clicked. The second one goes along.
  /** @param {ApiRef} ref */
  function shareApi(ref) {
    let shared = sharedApis.get(ref);
    if (!shared) {
      shared = {
        get current() { return ref.current; },
        set current(api) {
          ref.current = api && {
            ...api,
            fetchTop: (/** @type {unknown[]} */ ...args) => {
              secondApi.current?.fetchTop(...args);
              return api.fetchTop(...args);
            },
            refreshOrGoTop: (/** @type {unknown[]} */ ...args) => {
              secondApi.current?.refreshOrGoTop(...args);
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
   * A copy of the tree with other props in the feed.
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
      props: {
        ...element.props,
        children: Array.isArray(children)
          ? children.map(child => withFeed(child, feed, props))
          : withFeed(children, feed, props),
      },
    };
  }

  /** The feed which was open before this one. @param {Record<string, any>} props */
  function otherFeed({ id, scribes }) {
    if (recent[0] !== id) recent = [id, ...recent.filter(other => other !== id)];
    // A pinned timeline can have been removed since.
    return recent.slice(1).find(other => ["for-you", "following"].includes(other) || other in scribes) ??
      (id === "following" ? "for-you" : "following");
  }

  /** @param {Component} original */
  function wrap(original) {
    let wrapper = wrappers.get(original);
    if (!wrapper) {
      wrapper = props => {
        // X's own hooks run in here, so it has to be called every time.
        const only = original(props);
        if (!enabled) return only;
        try {
          const feed = findFeed(only);
          if (!feed) return only;
          const id = otherFeed(feed.props);
          if (!wide.matches) return only;
          const first = withFeed(only, feed, { api: shareApi(feed.props.api) });
          const second = withFeed(only, feed, { id, api: secondApi, onEntriesRendered() {} });
          return [first, {
            ...only,
            type: Boundary,
            key: `truiter-${id}`,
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

  // Each visit to Home starts with X's own component.
  function mount() {
    if (location.pathname !== "/home") return;
    const fiber = findPicker();
    if (fiber && !originals.has(fiber.type)) setType(fiber, wrap(fiber.type));
  }

  function onResize() {
    const fiber = findPicker();
    if (fiber && originals.has(fiber.type)) render(fiber);
  }

  const observer = new MutationObserver(mount);
  observer.observe(document, { childList: true, subtree: true });
  wide.addEventListener("change", onResize);

  // See the same event in nav.js: an update runs in the tabs already open.
  const REPLACE_EVENT = "truiter:replace-columns";
  document.dispatchEvent(new Event(REPLACE_EVENT));
  document.addEventListener(REPLACE_EVENT, () => {
    enabled = false;
    observer.disconnect();
    wide.removeEventListener("change", onResize);
    const fiber = findPicker();
    const original = fiber && originals.get(fiber.type);
    if (original) setType(fiber, original);
  }, { once: true });
  mount();
})();
