//#region Truiter settings
/** The only setting which isn't fixed when script.js is generated. */
const settings = {hideListRetweets: false}
/** Replaced once the page is being processed. */
let listRetweetsChanged = () => {}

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
  new MutationObserver(read).observe($settings, {childList: true, characterData: true, subtree: true})
  read()
}

watchListRetweets()
//#endregion
// --- xweb ---
//#region Truiter
function refreshListRetweets() {
  // Lists can also be pinned to Home
  if (currentPageType == 'List' || currentPageType == 'HomeTimeline') processCurrentPage()
}

/**
 * Adds "Turn off/on Retweets" to the menu in a List's header. content.js stores
 * the preference, and only for real clicks.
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
  let label = getString(settings.hideListRetweets ? 'TURN_ON_RETWEETS' : 'TURN_OFF_RETWEETS')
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
  $item.addEventListener('click', event => {
    event.preventDefault()
    event.stopPropagation()
    if (!event.isTrusted) return
    $menu.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', code: 'Escape', bubbles: true, cancelable: true}))
  })
  $template.before($item)
}
//#endregion
