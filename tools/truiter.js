//#region Truiter settings
/** The only setting which isn't fixed when script.js is generated. */
const settings = {hideListRetweets: false}
/** Both are replaced once the page is being processed. */
let listRetweetsChanged = () => {}
let tearDown = () => {}

// Follow the snapshot published by the isolated content script (content.js).
async function watchListRetweets() {
  let $settings = await getElement('script#cpftSettings', {
    context: document.documentElement,
    observers: globalObservers,
  })
  if (!$settings) return
  function read() {
    let value
    try { value = JSON.parse($settings.textContent)?.listRetweets } catch { return }
    if (value != 'ignore' && value != 'hide') return
    let hide = value == 'hide'
    if (settings.hideListRetweets == hide) return
    settings.hideListRetweets = hide
    listRetweetsChanged()
  }
  observeElement($settings, read, {
    leading: true, name: 'settings', observers: globalObservers,
  }, {childList: true, characterData: true, subtree: true})
}

// When Truiter is updated, Firefox starts the new version in the tabs which are
// already open, where this one would otherwise go on working next to it.
const REPLACE_EVENT = 'truiter:replace-script'
document.dispatchEvent(new Event(REPLACE_EVENT))
document.addEventListener(REPLACE_EVENT, () => {
  enabled = false
  listRetweetsChanged = () => {}
  tearDown()
  disconnectObservers(modalObservers, 'modal')
  disconnectObservers(pageObservers, 'page')
  disconnectObservers(globalObservers, 'global')
}, {once: true})

watchListRetweets()
//#endregion

//#region X's texts
let xCatalog = null

/**
 * X's own translation of one of its texts, in the languages which Truiter has no
 * texts for. X uses the English text as the key.
 * @param {string} text
 * @returns {string | undefined}
 */
function getXString(text) {
  xCatalog ||= findRouter()?.options?.context?.i18n
  let namespace = [xCatalog?.options?.defaultNS].flat()[0]
  let translation = xCatalog?.getResource?.(xCatalog.language, namespace, text)
  return typeof translation == 'string' ? translation : undefined
}
//#endregion

//#region Account location
// Replaces upstream's version: it asks X to stop for a while when X says there
// have been too many requests, and knows more than one id for the query.
const getAccountLocation = (() => {
  // The id X's own code uses changes with its releases; older ones tend to last.
  // The one which last worked goes first.
  let queryIds = ['ysRHzREnu4E91WyHK0TzZw', 'bRnrA7UOXQ6H9sQwe9202Q']
  let cache = new Map()
  let pausedUntil = 0

  /** @param {string} screenName */
  async function request(screenName) {
    let csrfToken = (document.cookie || '').split(';').map(c => c.trim()).find(c => c.startsWith('ct0='))?.slice(4)
    if (!csrfToken) return null
    let variables = encodeURIComponent(JSON.stringify({
      screenName, __relay_internal__pv__xclientsfeaturesappviewerisloggedinrelayprovider: true,
    }))
    for (let id of [...queryIds]) {
      let response = await fetch(`https://api.x.com/graphql/${id}/AboutAccountQuery?variables=${variables}`, {
        credentials: 'include',
        headers: {
          // The public token of X's web app, the same for everyone
          'authorization': 'Bearer AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs%3D1Zv7ttfk8LF81IUq16cHjhLTvJu4FA33AGWWjCpTnA',
          'content-type': 'application/json',
          'x-twitter-active-user': 'yes',
          'x-twitter-auth-type': 'OAuth2Session',
          'x-twitter-client-language': lang,
          'x-csrf-token': csrfToken,
        },
      })
      if (response.status == 429) {
        let reset = Number(response.headers.get('x-rate-limit-reset')) * 1000
        pausedUntil = reset > Date.now() ? reset : Date.now() + 15 * 60 * 1000
        return null
      }
      if (response.ok) {
        queryIds = [id, ...queryIds.filter(other => other != id)]
        return (await response.json()).data?.user_result_by_screen_name?.result?.about_profile || null
      }
      // An unknown query
      if (response.status != 400 && response.status != 404) return null
    }
    return null
  }

  /**
   * X makes the same request in "About this account", with its current id.
   * @param {string} url
   */
  getAccountLocation.learn = url => {
    let id = /^https:\/\/api\.x\.com\/graphql\/([\w-]+)\/AboutAccountQuery(?:\?|$)/.exec(url)?.[1]
    if (id && !queryIds.includes(id)) queryIds = [id, ...queryIds]
  }

  /** @param {string} screenName */
  function getAccountLocation(screenName) {
    if (!/^[a-zA-Z\d_]{1,20}$/.test(screenName)) return Promise.resolve(null)
    let now = Date.now()
    for (let [key, {created}] of cache) {
      if (now - created < 300000) break
      cache.delete(key)
    }
    let key = screenName.toLowerCase()
    let existing = cache.get(key)
    if (existing) return existing.promise
    if (now < pausedUntil) return Promise.resolve(null)
    let promise = request(screenName).catch(() => null)
    cache.set(key, {created: now, promise})
    return promise
  }

  return getAccountLocation
})()
//#endregion
// --- xweb ---
//#region Truiter
/**
 * X opens many dialogs (reports, shortcuts, adding to a List…) as routes over
 * the current page, showing another URL while the page stays as it was.
 */
function isRoutedModalOpen() {
  if (location.pathname == currentPagePath) return false
  viewerRouter ||= findRouter()
  return viewerRouter?.state?.location?.search?.['@modal'] !== undefined
}

/** @type {string} */
let initialPageType

/**
 * Pages are identified when X sets the title. Until then, the ones which keep
 * their own layout would briefly show with Truiter's.
 */
function markInitialPage() {
  let type = getPageType(location.pathname, '')
  if (!['Search', 'Chat', 'Calls', 'Grok', 'ImmersiveMediaViewer'].includes(type)) return
  observeElement($html, (_, observer) => {
    if (!document.body) return
    observer.disconnect()
    // X can have set the title already
    if (currentPageType) return
    document.body.classList.add(type)
    initialPageType = type
  }, {leading: true, name: 'initial page', observers: globalObservers})
}

/**
 * X's J and K shortcuts go to the next element with this attribute and get
 * stuck when it can't be focused, so hidden items must not have it.
 * @param {Element} $item
 */
function syncNavigationStops($item) {
  let [from, to] = ['data-navigation-stop', 'data-truiter-navigation-stop']
  if (!$item.matches('.HiddenAd, .HiddenTweet')) [from, to] = [to, from]
  for (let $stop of [$item, ...$item.querySelectorAll(`[${from}]`)]) {
    if (!$stop.hasAttribute(from)) continue
    $stop.setAttribute(to, $stop.getAttribute(from))
    $stop.removeAttribute(from)
  }
}

function refreshListRetweets() {
  // Lists can also be pinned to Home
  if (currentPageType == 'List' || currentPageType == 'HomeTimeline') processCurrentPage()
}

/** @type {Element | null} */
let $secondColumn = null
let secondColumnObservers = new Map()

/**
 * columns.js can show another timeline on Home, which is filtered on its own.
 * @param {Element | null} $content
 */
function observeSecondColumn($content) {
  let $column = $content?.querySelector(':scope > [data-truiter-column="second"]') || null
  if ($column == $secondColumn) return
  disconnectObservers(secondColumnObservers, 'second column')
  $secondColumn = $column
  if ($column) observeTimeline($column, {observers: secondColumnObservers})
}

/**
 * X gives up on a response which takes more than 10 seconds to start, so give it
 * the response right away and change the data once X reads it.
 * @param {Response} response
 * @param {string} url
 */
function patchXwebResponse(response, url) {
  if (!response.ok || !/^https:\/\/api\.x\.com\/graphql\/[^/?]+\/[^/?]+(?:\?|$)/.test(url) ||
      !/\bapplication\/json\b/i.test(response.headers.get('content-type') || '')) return response
  return patchResponseBody(response)
}

/** @param {Response} response */
function patchResponseBody(response) {
  let {clone, text} = response
  return Object.defineProperties(response, {
    clone: {value: () => patchResponseBody(clone.call(response))},
    json: {value: async () => parseXwebResponse(await text.call(response))},
    text: {value: async () => {
      let original = await text.call(response)
      return SENSITIVE_RE.test(original) ? JSON.stringify(parseXwebResponse(original)) : original
    }},
  })
}

/**
 * Adds "Turn off/on Retweets" to the menu in a List's header. content.js stores
 * the preference, and only for real clicks and key presses.
 * @param {Element} $portal
 */
function addListRetweetsMenuItem($portal) {
  if (currentPageType != 'List') return
  let $menu = $portal.querySelector('[data-slot="xds-menu-content"]')
  if (!$menu || $menu.querySelector('[data-truiter-list-retweets]')) return
  let $trigger = document.getElementById($menu.getAttribute('aria-labelledby') || '')
  // Tweets in the List and the navigation have menus too
  if (!$trigger?.closest('main') || $trigger.closest('article, li[data-index]')) return
  // The header has a Share menu, followed by a More menu for other people's Lists
  let $triggers = Array.from($trigger.closest('header')?.querySelectorAll('[data-slot="xds-menu-trigger"]') || [])
  if ($triggers.length && $triggers.at(-1) != $trigger) return
  let $template = Array.from($menu.querySelectorAll('[data-slot="xds-menu-item"]')).find($item =>
    $item.querySelector('svg') && !/destructive/.test($item.className) && $item.getAttribute('aria-disabled') != 'true')
  if (!$template) return

  let $item = /** @type {HTMLElement} */ ($template.cloneNode(true))
  let texts = Array.from($item.querySelectorAll('*')).filter($el =>
    !$el.closest('svg') && $el.childElementCount == 0 && $el.textContent.trim())
  let label = settings.hideListRetweets ? 'Turn on Retweets' : 'Turn off Retweets'
  if (texts.length) {
    texts[0].textContent = label
    // Any other text describes the item we copied
    for (let $text of texts.slice(1)) $text.remove()
  } else {
    for (let node of Array.from($item.childNodes)) if (node.nodeType == 3) node.remove()
    $item.append(label)
  }

  let $svg = $item.querySelector('svg')
  let icon = settings.hideListRetweets ? Svgs.RETWEET : Svgs.RETWEETS_OFF
  let $icon = new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${icon}</svg>`, 'image/svg+xml')
  $svg.replaceChildren(...$icon.documentElement.children)
  $svg.setAttribute('viewBox', '0 0 24 24')
  $svg.removeAttribute('data-icon')

  for (let name of ['id', 'href', 'target', 'data-highlighted', 'aria-haspopup', 'aria-expanded']) $item.removeAttribute(name)
  $item.setAttribute('data-truiter-list-retweets', '')
  $item.tabIndex = -1
  /** @param {Event} event */
  function onSelect(event) {
    event.preventDefault()
    event.stopPropagation()
    if (!event.isTrusted) return
    $menu.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', code: 'Escape', bubbles: true, cancelable: true}))
  }
  $item.addEventListener('click', onSelect)
  $item.addEventListener('keydown', event => {
    if (event.key == 'Enter' || event.key == ' ') onSelect(event)
  })
  // X's menu doesn't know about this item: take over the keys which go to it or
  // leave it, and leave the rest to X.
  $menu.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    let $items = /** @type {HTMLElement[]} */ (Array.from($menu.querySelectorAll('[data-slot="xds-menu-item"]')))
    let current = $items.indexOf(/** @type {HTMLElement} */ (document.activeElement))
    let $next = {
      ArrowDown: $items[(current + 1) % $items.length],
      ArrowUp: $items.at(current == -1 ? -1 : current - 1),
      Home: $items[0],
      End: $items.at(-1),
    }[event.key]
    if (!$next || $next != $item && $items[current] != $item) return
    event.preventDefault()
    event.stopPropagation()
    $next.focus()
  }, true)
  $template.before($item)
}
//#endregion
