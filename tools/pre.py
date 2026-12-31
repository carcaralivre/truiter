# Text-level edits to CPFT's script.js before pruning. Keeps only the code for
# the new X site ("xweb"), replaces the options page and its config bridge with
# fixed settings, and adds Truiter's own code from truiter.js.
# Every edit must match exactly once, so an upstream change fails the build
# instead of silently dropping a feature.
import sys
from pathlib import Path

src, dst = sys.argv[1:]
s = open(src, encoding='utf8').read()
outer, inner = Path(__file__).with_name('truiter.js').read_text(encoding='utf8').split('// --- xweb ---\n')


def once(text):
    assert s.count(text) == 1, (s.count(text), text)
    return s.index(text)


def cut(start, end, new='', keep_end=False):
    global s
    a = once(start)
    b = s.index(end, a + len(start))
    s = s[:a] + new + s[b if keep_end else b + len(end):]


def replace(old, new=''):
    global s
    a = once(old)
    s = s[:a] + new + s[a + len(old):]


# The old site and everything which only handles the options page.
cut('//#region Default settings\n', '//#endregion\n')
cut('//#region rweb\n', '//#region xweb\n', keep_end=True)
cut("let isSafari = navigator.userAgent", '\n\n')
# Replaced by the version in truiter.js.
cut('const getAccountLocation = (() => {\n', '\n})()\n')
cut('//#region Setup\n', '//#endregion\n', outer)
replace('/** @type {import("./types").UserSettings} */\nlet settings\n')
replace("  setupConfig({main, onSettingsChanged, onDisabled, onDebugChanged})\n", '  main()\n')
replace("  storeConfigChanges({lastSiteVersion: 'xweb'})\n")
replace("""    /** @type {'mobile' | 'desktop'} */
    let lastLayout = mobile ? 'mobile' : 'desktop'
    log('layout', lastLayout)
    storeConfigChanges({lastLayout})
""")

# Upstream's way of opening the new site before it was available to everyone.
replace("""  if (isXwebEntryPage()) {
    configureXwebEntryPage(main)
    return
  }
""")
cut('// XXX Remove when xweb has fully rolled out\n', "function main() {\n  // XXX Redirect", keep_end=True)
cut('  // XXX Redirect /i/xweb to force xweb for rweb accounts\n', '    return\n  }\n\n')
replace(" && !isXwebEntryPage() ||\n      location.pathname.startsWith('/oauth", " ||\n      location.pathname.startsWith('/oauth")
replace("    let init = hasXwebEntry ? xweb : hasRwebEntry && !isXwebEntryPage() ? rweb : null\n    if (!init) return\n",
        "    // Nothing to do on the old site\n    if (hasRwebEntry) observer.disconnect()\n    if (!hasXwebEntry) return\n")
replace("    observer.disconnect()\n    init()\n", "    observer.disconnect()\n    xweb()\n")

# Features Truiter leaves off which can't be folded away setting by setting:
# Twitter branding, hidden notification counts and custom CSS.
cut('/**\n * xweb always applies the current notification count', '\n})()\n')
cut('function restorePageTitle() {\n', '\n}\n\n')
cut('/** @param {string} title */\nfunction formatPageTitle(', '//#endregion\n', keep_end=True)
replace("""  title = configureTitleSetter.consume(title)
  title = updatePageTitle((title || '').trim(), {native})
  currentNotificationCount = TITLE_NOTIFICATION_RE.exec(title)?.[0] || ''
""", "  title = (title || '').trim()\n")
replace("function onTitleChange(title, {force = false, native = false} = {}) {", "function onTitleChange(title, {force = false} = {}) {")
replace("      onTitleChange(document.title, {native: true})\n      observeFavicon.update()\n", "      onTitleChange(document.title)\n")
cut('const configureBrandingMessages = (() => {\n', '\n})()\n')
cut('// SVG path attributes need patching only in Safari\n', '\n})()\n')
cut('const observeFavicon = (() => {\n', '\n})()\n')
cut('//#region Custom CSS\n', '//#endregion\n')
replace('  log(\'processing page\', {type, title: currentPage, path: currentPagePath, url: currentPageUrl})\n  configureCss.refreshPremium()\n  configureBranding()\n',
        "  configureCss.refreshPremium()\n")
replace('    configureBrandingMessages()\n    configureRedirects()\n', '    configureRedirects()\n')
replace("""  configureTitleSetter()
  configureVideoLooping()
  configureRedirects()
  configureFastBlock()
  bypassMediaContextMenu()
  configureCleanTweetLinks()

""", """  if (settings.disableVideoLooping) configureVideoLooping()
  configureRedirects()
  configureFastBlock()
  if (settings.bypassMediaContextMenu) bypassMediaContextMenu()
  if (settings.cleanTweetLinks) configureCleanTweetLinks()
  listRetweetsChanged = refreshListRetweets
  tearDown = onDisabled

""")
replace("""  configureBranding()
  configureBlueChecks()
  // Custom CSS needs to follow feature CSS in the cascade
  configureCustomCss()
  observeFavicon()
""", '  configureBlueChecks()\n')
replace("  document.querySelector('style#cpftLoading')?.remove()\n")
cut('function onDebugChanged() {\n', '\n}\n\n')
# Runs when another version of Truiter takes over the page.
cut('function onDisabled() {\n', '\n}\n', """function onDisabled() {
  configureFastBlock()
  configureRedirects()
  configureCss()
  configureBlueChecks()
  if (initialPageType) document.body?.classList.remove(initialPageType)
  resetPage()
}
""")
cut('/** @param {Set<import("./types").UserSettingsKey>} changedSettings */\nfunction onSettingsChanged(', '\n}\n\n')

# Both account location settings are on, and prune.mjs can't fold a computed key.
replace("    let setting = focused ? 'addFocusedTweetAccountLocation' : 'addUserHoverCardAccountLocation'\n")
replace(' || !settings[setting] || ', ' || ')

# Full width and no sidebar on every page, not just timelines. Search results
# keep the sidebar for its filters; the rest have their own layout. Keep in step
# with styles.css.
replace("let fullWidthPages = ':is(.HomeTimeline, .List, .Community, .Profile, .History, .Tweet, .Notifications)'",
        "let fullWidthPages = ':not(:is(.Search, .Chat, .Calls, .Grok, .ImmersiveMediaViewer))'")

# Let X open its search dropdown when the user focuses the field, rather than
# focusing it on arrival. The CSS which hides the Explore feed stays.
replace("  } else if (type == 'Explore') {\n    tweakExplorePage()\n")
cut('async function tweakExplorePage() {\n', '\n}\n\n')

# The separate Retweets tab, which Truiter doesn't have.
cut('  // Home links include both the desktop logo/navigation and mobile bottom nav\n', "\n  let $title = null\n", "  let $title = null\n")
cut("      let nextScope = timelineId.startsWith(", '        scope = nextScope\n      }\n')
replace("if (!scopeChanged && rows.has($item)", "if (rows.has($item)")
replace("  if (separatedTweetsTimelineSelected == separated) return\n  separatedTweetsTimelineSelected = separated\n")
cut("    if ($tab == $newTab) {\n", "\n    }\n")

cut("  function onTabPointerDown(event) {\n", "\n  }\n\n")
cut("  function onTabKeyDown(event) {\n", "\n  }\n\n")
for call, after in (('?.remove', "      removeTab()\n      $tabs = null\n"), ('?.remove', "      removeTab()\n      $tabs = $nextTabs\n"), ('?.add', "    }\n")):
    replace("".join(f"      $tabs{call}EventListener('{event}', {listener}, true)\n" for event, listener in
                    (('keydown', 'onTabKeyDown'), ('pointerdown', 'onTabPointerDown'), ('mousedown', 'onTabPointerDown'))) + after, after)
replace("    $tabs?.classList.remove('cpft-separated-tweets-selected')\n")
replace("""'[role="tab"][aria-selected="true"]:not(#cpftSeparatedTweetsTab)'""", """'[role="tab"][aria-selected="true"]'""")
cut("  if (isOnSeparatedTweetsTimeline()) {\n    if (!retweet", "\n  }\n")
# Themes and font sizes, which only change with a setting.
cut('/** Browser chrome and embed activation follow the native root theme */\n', '\n})()\n')
cut("/** @param {'Chat' | 'Calls'} type */\nasync function observeEmbeddedTheme(", '\n}\n')
replace("  if (type == 'Chat' || type == 'Calls') observeEmbeddedTheme(type)\n")
replace("  observeTheme()\n")
replace("[getPageAccentRules(), getFontSizeRules(':root'), `", "[`")
replace("""    for (let mode of ['light', 'dark']) {
      let theme = getConfiguredTheme(mode)
      if (theme) cssRules.push(getPageThemeRules(theme))
    }

""")
# The order of replies is X's.
replace("""      if (method == 'GET') {
        url = patchReplySortUrl(url)
""", """      getAccountLocation.learn(url)
      if (method == 'GET') {
""")
replace("  configureReplySort(tweetPath)\n")
cut('/** @param {string} tweetPath */\nfunction configureReplySort(', '\n}\n\n')
cut("  if (type != 'Tweet' && !MEDIA_VIEWER_PAGE_TYPES.has(getPageType(location.pathname, ''))) {\n    replySortTweetId", '  }\n')
# So are the replies from verified accounts, AI labels and paid partnerships.
cut('  /** @type {Record<string, import("./types").TimelineItemType>} */\n  let replyTypes = {\n', '\n  }\n')
cut('    let ids = new Set(focusedId ? [focusedId] : [])\n    for (let $item of $items) {\n', '    let opId = state?.authors.get(focusedId)?.id\n')
replace("        cached.isAi = (settings.hideAiTweets || debug) && hasAiDisclosure($tweet)\n")
cut("      let match = /^\\/([a-zA-Z\\d_]{1,20})\\/status\\/(\\d+)/.exec($tweet?.getAttribute('data-href') || '')\n      let author",
    "      let index = Number(", keep_end=True)
replace("""      let context = JSON.stringify([reply, isOp, isUser, user])
      if (!changed && cached.context == context) return
      cached.context = context
""", """      if (!changed && cached.reply == reply) return
      cached.reply = reply
""")
cut('      let isAi = cached.isAi\n', '      let hidden = ', keep_end=True)
cut('      hidden ||= settings.hideAiTweets &&', "      if (debug) $item.setAttribute('data-item-type', `${type}", keep_end=True)
replace("if (debug) $item.setAttribute('data-item-type', `${type}${isAi ? ' / AI' : ''}`)\n      else ")
cut("      // Paid partnerships preserve focus/ancestor context", "      $item.classList.toggle('HiddenAd', ad)\n",
    "      $item.classList.toggle('HiddenAd', type == 'PROMOTED_TWEET')\n")
# Videos scroll in X's full screen viewer, which only needs to be left alone.
cut('function observeImmersiveVideoFeed() {\n', '\n}\n\n')
replace("  } else if (type == 'ImmersiveMediaViewer') {\n    observeImmersiveVideoFeed()\n")
replace("  } else {\n    requestedFollowing = null\n", "  } else if (type != 'ImmersiveMediaViewer') {\n    requestedFollowing = null\n")

# Fixes to upstream, some made by functions in truiter.js.
# Usernames which start with "tos" or "privacy" aren't those pages.
replace("(tos|privacy)(\\/previous(\\/version_\\d+)?)?/", "(tos|privacy)(\\/previous(\\/version_\\d+)?)?\\/?$/")
# Dialogs with their own URL don't replace the page behind them.
replace("""  let selector = ROUTED_MODAL_SELECTORS.get(getPageType(location.pathname, ''))?.()
  if (!selector || !document.querySelector(selector)) return null
""", """  let type = getPageType(location.pathname, '')
  let selector = ROUTED_MODAL_SELECTORS.get(type)?.()
  if (!(selector && document.querySelector(selector)) && !((selector || !type) && isRoutedModalOpen())) return null
""")
# Keep X's J and K shortcuts working around hidden items.
def then_sync(old, end=''):
    indent = old[:len(old) - len(old.lstrip())]
    replace(old + end, f'{old}{indent}syncNavigationStops($item)\n{end}')


then_sync("        $item.classList.toggle('HiddenTweet', type == 'DISCOVER_MORE' ? settings.hideDiscoverSuggestions : settings.hideSuggestedContentTimeline)\n")
then_sync("      $item.classList.toggle('HiddenTweet', hidden)\n", '    }\n')
then_sync("    $item.classList.toggle('HiddenTweet', hidden)\n", '  }\n}\n')
then_sync("    $item.classList.remove('HiddenAd', 'HiddenTweet')\n")
# Keep the rules for sensitive media, used by patchXwebResponse() in truiter.js,
# and leave out the ones for Twitter branding. Only the responses with something
# to change go through them.
cut('/**\n * @param {Response} response\n * @param {string} url\n * @param {HeadersInit} [requestHeaders]\n */\n',
    '    let data = JSON.parse(text, (key, value) => {\n      if (!unblur) return value\n',
    """const SENSITIVE_RE = /"possibly_sensitive":\\s*true|"(?:sensitive_media_warning|blurred_image_interstitial)":\\s*[^n\\s]|"profile_interstitial_type":\\s*"(?:sensitive_media|offensive_profile_content)"/

/** @param {string} text */
function parseXwebResponse(text) {
  if (!SENSITIVE_RE.test(text)) return JSON.parse(text)
  return JSON.parse(text, (key, value) => {
""")
cut("    // Replace \"Posted\" with \"Tweeted\" in Home timeline\n", '\n}\n', '}\n')
for old in ("""_type = null
        changed = true
""", """_interstitial = null
        changed = true
""", """_sensitive = false
        changed = true
""", """_warning = null
            changed = true
"""):
    replace(old, old.split('\n')[0] + '\n')
a = once('function parseXwebResponse(')
b = s.index('\n}\n', a)
rules = s.index('\n      ', a)
s = s[:rules] + s[rules:b].replace('\n  ', '\n') + s[b:]
# X asks for an age check with the same field as the blur, plus an action. That
# isn't Truiter's to skip.
replace("""        value.media_visibility_results?.blurred_image_interstitial != null) {
""", """        value.media_visibility_results?.blurred_image_interstitial != null &&
        value.media_visibility_results.blurred_image_interstitial.interstitial_action == null) {
""")
# Pages with their own layout don't start with Truiter's.
replace("  ltr = dir == 'ltr'\n  resetPage()\n", "  ltr = dir == 'ltr'\n  resetPage()\n  markInitialPage()\n")
replace("  if (currentPageType && currentPageType != type) document.body.classList.remove(currentPageType)\n",
        "  for (let previous of [initialPageType, currentPageType]) {\n    if (previous && previous != type) document.body.classList.remove(previous)\n  }\n  initialPageType = ''\n")
# X's texts in the languages Truiter doesn't have.
replace("  return (locales[lang] || locales['en'])[key] || locales['en'][key];\n",
        "  return locales[lang]?.[key] || getXString(locales.en[key]) || locales.en[key]\n")
replace("  let labels = locales[lang] || locales.en\n")
for key in ('UNFOLLOW_USER', 'FOLLOWING_USER', 'FOLLOW_USER', 'FOLLOW_BACK_USER'):
    replace(f"labels.{key}, ", f"getString('{key}'), ")
# X's Portuguese texts. "Ver" is what X had before "Visualizar".
replace("Array.from($frame.querySelectorAll('button')).some($button => $button.textContent.trim() == getString('VIEW'))",
        "Array.from($frame.querySelectorAll('button')).some($button => [getString('VIEW'), 'Visualizar'].includes($button.textContent.trim()))")
replace("    HOME: 'Página Inicial',\n", "    HOME: 'Página inicial',\n")
replace("    QUOTE_COUNT: '{formattedCount} {count, plural, one {comentar} other {comentar}}',\n",
        "    QUOTE_COUNT: '{formattedCount} {count, plural, one {comentário} other {comentários}}',\n"
        "    REPOST_COUNT: '{formattedCount} {count, plural, one {Retweet} other {Retweets}}',\n")

# The second column on Home, made by columns.js.
replace("""      $content = $nextContent
      tweakTimelineTabs($content)
""", """      $content = $nextContent
      observeSecondColumn($content)
      tweakTimelineTabs($content)
""")
replace("      $content = null\n      cancelTabWait()\n",
        "      $content = null\n      observeSecondColumn(null)\n      cancelTabWait()\n")
replace("    containerSelector: ':scope > div:has(> header[data-page-header])',\n    onContentChanged($nextContent) {\n",
        "    containerSelector: ':scope > div:has(> header[data-page-header])',\n"
        "    timelineSelector: ':is([id^=\"urt:\"], [data-cpft-timeline^=\"urt:\"]):not([data-truiter-column=\"second\"] *)',\n"
        "    onContentChanged($nextContent) {\n")

# Truiter's own code for the new site, and its hook into X's menus.
replace('//#region Tweet functions\n', inner + '\n//#region Tweet functions\n')
replace("      if (settings.defaultFollowingToRecent && currentPageType == 'HomeTimeline') {\n",
        "      addListRetweetsMenuItem($portal)\n"
        "      if (settings.defaultFollowingToRecent && currentPageType == 'HomeTimeline') {\n")

open(dst, 'w', encoding='utf8').write(s)
