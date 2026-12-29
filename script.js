void function() {


//#region Locales
/**
 * @type {Record<string, import("./types").Locale>}
 */
const locales = {
  en: {
    ACCOUNT_BASED_IN: 'Account based in {country}',
    ADD_ANOTHER_TWEET: 'Add another Tweet',
    ADD_MUTED_WORD: 'Add muted word',
    AD_FROM: 'Ad from {url}',
    EMBED_TWEET: 'Embed Tweet',
    FOLLOWING_USER: 'Following @{screenName}',
    FOLLOW_BACK_USER: 'Follow back @{screenName}',
    FOLLOW_USER: 'Follow @{screenName}',
    GROK_ACTIONS: 'Grok actions',
    HOME: 'Home',
    LIKES: 'Likes',
    LIKE_COUNT: '{formattedCount} {count, plural, one {Like} other {Likes}}',
    LIVE_ON_X: 'Live on X',
    MEDIA_VIEWER: 'Media Viewer',
    MUTE_THIS_CONVERSATION: 'Mute this conversation',
    NEW_TWEET: 'New Tweet',
    POST: 'Post',
    POST_ALL: 'Post all',
    POST_TITLE: '{name} on X: "{text}"',
    POST_UNAVAILABLE: 'This post is unavailable.',
    PROFILE_SUMMARY: 'Profile Summary',
    QUOTE: 'Quote',
    QUOTES: 'Quotes',
    QUOTE_COUNT: '{formattedCount} {count, plural, one {quote} other {quotes}}',
    QUOTE_TWEET: 'Quote Tweet',
    QUOTE_TWEETS: 'Quote Tweets',
    QUOTE_TWEET_COUNT: '{formattedCount} {count, plural, one {Quote Tweet} other {Quote Tweets}}',
    RECENT: 'Recent',
    REPORT_TWEET: 'Report Tweet',
    REPOST: 'Repost',
    REPOSTS: 'Reposts',
    REPOST_COUNT: '{formattedCount} {count, plural, one {repost} other {reposts}}',
    RETWEET: 'Retweet',
    RETWEETS: 'Retweets',
    RETWEET_COUNT: '{formattedCount} {count, plural, one {Retweet} other {Retweets}}',
    SHARED: 'Shared',
    SHARED_TWEETS: 'Shared Tweets',
    SHOW: 'Show',
    SHOW_MORE_REPLIES: 'Show more replies',
    SHOW_TWEETS: '{count, plural, one {Show # Tweet} other {Show # Tweets}}',
    SORT_BY: 'Sort by',
    SORT_REPLIES: 'Sort replies',
    TURN_OFF_QUOTE_TWEETS: 'Turn off Quote Tweets',
    TURN_OFF_RETWEETS: 'Turn off Retweets',
    TURN_ON_RETWEETS: 'Turn on Retweets',
    TWEET: 'Tweet',
    TWEETED: 'Tweeted',
    TWEETS: 'Tweets',
    TWEET_ALL: 'Tweet all',
    TWEET_ANALYTICS: 'Tweet Analytics',
    TWEET_COUNT: '{formattedCount} {count, plural, one {Tweet} other {Tweets}}',
    TWEET_INTERACTIONS: 'Tweet interactions',
    TWEET_NOUN: 'Tweet',
    TWEET_SENT: 'Your Tweet was sent.',
    TWEET_TITLE: '{name} on Twitter: "{text}"',
    TWEET_YOUR_REPLY: 'Tweet your reply',
    TWITTER: 'Twitter',
    UNDO_RETWEET: 'Undo Retweet',
    UNFOLLOW_USER: 'Unfollow @{screenName}',
    UNSENT_TWEETS: 'Unsent Tweets',
    USER_RETWEETED: '{name} Retweeted',
    VIEW: 'View',
    VIEW_TWEET_ANALYTICS: 'View Tweet analytics',
    YOU_RETWEETED: 'You Retweeted',
  },

  pt: {
    ACCOUNT_BASED_IN: 'Conta com sede em {country}',
    ADD_ANOTHER_TWEET: 'Adicionar outro Tweet',
    ADD_MUTED_WORD: 'Adicionar palavra silenciada',
    AD_FROM: 'Anúncio de {url}',
    EMBED_TWEET: 'Incorporar Tweet',
    FOLLOWING_USER: 'Seguindo @{screenName}',
    FOLLOW_BACK_USER: 'Seguir de volta @{screenName}',
    FOLLOW_USER: 'Seguir @{screenName}',
    GROK_ACTIONS: 'Ações do Grok',
    HOME: 'Página Inicial',
    LIKES: 'Curtidas',
    LIKE_COUNT: '{formattedCount} {count, plural, one {curtida} many {curtidas} other {curtidas}}',
    LIVE_ON_X: 'Ao vivo no X',
    MEDIA_VIEWER: 'Visualizador de mídia',
    MUTE_THIS_CONVERSATION: 'Silenciar esta conversa',
    NEW_TWEET: 'Novo Tweet',
    POST: 'Postar',
    POST_ALL: 'Postar tudo',
    POST_TITLE: '{name} no X: "{text}"',
    POST_UNAVAILABLE: 'Este post está indisponível.',
    PROFILE_SUMMARY: 'Resumo do perfil',
    QUOTE: 'Comentar',
    QUOTES: 'Comentários',
    QUOTE_COUNT: '{formattedCount} {count, plural, one {comentar} other {comentar}}',
    QUOTE_TWEET: 'Comentar o Tweet',
    QUOTE_TWEETS: 'Tweets com comentário',
    QUOTE_TWEET_COUNT:
      '{formattedCount} {count, plural, one {Tweet com comentário} many {Tweets com comentário} other {Tweets com comentário}}',
    RECENT: 'Recente',
    REPORT_TWEET: 'Denunciar Tweet',
    REPOST: 'Repostar',
    RETWEET: 'Retweetar',
    RETWEET_COUNT:
      '{formattedCount} {count, plural, one {Retweet} many {Retweets} other {Retweets}}',
    SHARED: 'Compartilhado',
    SHARED_TWEETS: 'Tweets Compartilhados',
    SHOW: 'Mostrar',
    SHOW_MORE_REPLIES: 'Mostrar mais respostas',
    SHOW_TWEETS:
      '{count, plural, one {Mostrar # Tweet} many {Mostrar # Tweets} other {Mostrar # Tweets}}',
    SORT_BY: 'Classificar por',
    SORT_REPLIES: 'Ordenar respostas',
    TURN_OFF_QUOTE_TWEETS: 'Desativar Tweets com comentário',
    TURN_OFF_RETWEETS: 'Desativar Retweets',
    TURN_ON_RETWEETS: 'Ativar Retweets',
    TWEET: 'Tweetar',
    TWEETED: 'Tweetou',
    TWEET_ALL: 'Tweetar tudo',
    TWEET_ANALYTICS: 'Estatísticas do Tweet',
    TWEET_COUNT: '{formattedCount} {count, plural, one {Tweet} many {Tweets} other {Tweets}}',
    TWEET_INTERACTIONS: 'Interações com Tweet',
    TWEET_SENT: 'Seu Tweet foi enviado.',
    TWEET_TITLE: '{name} no Twitter: "{text}"',
    TWEET_YOUR_REPLY: 'Tweetar sua resposta',
    UNDO_RETWEET: 'Desfazer Retweet',
    UNFOLLOW_USER: 'Deixar de seguir @{screenName}',
    UNSENT_TWEETS: 'Tweets não enviados',
    USER_RETWEETED: '{name} Retweetou',
    VIEW: 'Ver',
    VIEW_TWEET_ANALYTICS: 'Ver estatísticas do Tweet',
    YOU_RETWEETED: 'Você retweetou',
  }
}

//#region Locale functions
/**
 * @param {import("./types").LocaleKey} key
 * @param {number} count
 * @param {string} formattedCount - Omit the number when formatting a separate label
 */
function formatCountString(key, count, formattedCount = '') {
  let template = getString(key)
  let plural = parseCountTemplate(template)
  if (plural) {
    let category = new Intl.PluralRules(lang).select(count)
    let branch = plural.forms.get(`=${count}`) ?? plural.forms.get(category) ?? plural.forms.get('other')
    template = template.replace(plural.clause, () => branch.replaceAll('#', () => formattedCount))
  }
  return template.replaceAll('{formattedCount}', () => formattedCount)
}

/**
 * @param {import("./types").LocaleKey} key
 * @param {string} placeholder
 * @param {string | number} value
 */
function formatString(key, placeholder, value) {
  return getString(key).replaceAll(`{${placeholder}}`, () => String(value))
}

/**
 * @param {import("./types").LocaleKey} key
 */
function getString(key) {
  return (locales[lang] || locales['en'])[key] || locales['en'][key];
}

/**
 * @param {string} template
 * @param {string} text
 */
function matchTemplate(template, text) {
  let placeholders = new Map()
  let pattern = template.split(/(\{\w+\})/).map(part => {
    if (/^\{\w+\}$/.test(part)) {
      if (placeholders.has(part)) return `\\k<value${placeholders.get(part)}>`
      let index = placeholders.size
      placeholders.set(part, index)
      return `(?<value${index}>[\\s\\S]*?)`
    }
    return part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  }).join('')
  let match = new RegExp(`^${pattern}(?![\\s\\S])`, 'u').exec(text)
  if (!match) return null
  return new Map(Array.from(placeholders, ([placeholder, index]) => [placeholder, match.groups[`value${index}`]]))
}

/** @param {string} template */
function parseCountTemplate(template) {
  let match = template.match(/\{\w+,\s*plural,\s*((?:(?:zero|one|two|few|many|other|=\d+)\s*\{[^{}]*\}\s*)+)\}/u)
  if (!match) return null
  let forms = new Map(Array.from(match[1].matchAll(/(zero|one|two|few|many|other|=\d+)\s*\{([^{}]*)\}/gu),
    ([, category, branch]) => [category, branch]))
  return {clause: match[0], forms}
}

/** @enum {string} */
const Svgs = {
  TWITTER_BLUE_LOGO_PATH: 'M16.5 3H2v18h15c3.038 0 5.5-2.46 5.5-5.5 0-1.4-.524-2.68-1.385-3.65-.08-.09-.089-.22-.023-.32.574-.87.908-1.91.908-3.03C22 5.46 19.538 3 16.5 3zm-.796 5.99c.457-.05.892-.17 1.296-.35-.302.45-.684.84-1.125 1.15.004.1.006.19.006.29 0 2.94-2.269 6.32-6.421 6.32-1.274 0-2.46-.37-3.459-1 .177.02.357.03.539.03 1.057 0 2.03-.35 2.803-.95-.988-.02-1.821-.66-2.109-1.54.138.03.28.04.425.04.206 0 .405-.03.595-.08-1.033-.2-1.811-1.1-1.811-2.18v-.03c.305.17.652.27 1.023.28-.606-.4-1.004-1.08-1.004-1.85 0-.4.111-.78.305-1.11 1.113 1.34 2.775 2.22 4.652 2.32-.038-.17-.058-.33-.058-.51 0-1.23 1.01-2.22 2.256-2.22.649 0 1.235.27 1.647.7.514-.1.997-.28 1.433-.54-.168.52-.526.96-.992 1.23z',
  MUTE: '<g><path d="M18 6.59V1.2L8.71 7H5.5C4.12 7 3 8.12 3 9.5v5C3 15.88 4.12 17 5.5 17h2.09l-2.3 2.29 1.42 1.42 15.5-15.5-1.42-1.42L18 6.59zm-8 8V8.55l6-3.75v3.79l-6 6zM5 9.5c0-.28.22-.5.5-.5H8v6H5.5c-.28 0-.5-.22-.5-.5v-5zm6.5 9.24l1.45-1.45L16 19.2V14l2 .02v8.78l-6.5-4.06z"></path></g>',
  PROMOTED_PATH: 'M19.498 3h-15c-1.381 0-2.5 1.12-2.5 2.5v13c0 1.38 1.119 2.5 2.5 2.5h15c1.381 0 2.5-1.12 2.5-2.5v-13c0-1.38-1.119-2.5-2.5-2.5zm-3.502 12h-2v-3.59l-5.293 5.3-1.414-1.42L12.581 10H8.996V8h7v7z',
  RETWEET: '<g><path d="M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.79-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.79 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z"></path></g>',
  RETWEETS_OFF: '<g><path d="M3.707 21.707l18-18-1.414-1.414-2.088 2.088C17.688 4.137 17.11 4 16.5 4H11v2h5.5c.028 0 .056 0 .084.002l-10.88 10.88c-.131-.266-.204-.565-.204-.882V7.551l2.068 1.93 1.365-1.462L4.5 3.882.068 8.019l1.365 1.462 2.068-1.93V16c0 .871.278 1.677.751 2.334l-1.959 1.959 1.414 1.414zM18.5 9h2v7.449l2.068-1.93 1.365 1.462-4.433 4.137-4.432-4.137 1.365-1.462 2.067 1.93V9zm-8.964 9l-2 2H13v-2H9.536z"></path></g>',
  TWITTER_FEATHER_PLUS_PATH: 'M23 3c-6.62-.1-10.38 2.421-13.05 6.03C7.29 12.61 6 17.331 6 22h2c0-1.007.07-2.012.19-3H12c4.1 0 7.48-3.082 7.94-7.054C22.79 10.147 23.17 6.359 23 3zm-7 8h-1.5v2H16c.63-.016 1.2-.08 1.72-.188C16.95 15.24 14.68 17 12 17H8.55c.57-2.512 1.57-4.851 3-6.78 2.16-2.912 5.29-4.911 9.45-5.187C20.95 8.079 19.9 11 16 11zM4 9V6H1V4h3V1h2v3h3v2H6v3H4z',
  TWITTER_HOME_ACTIVE_PATH: 'M12 1.696L.622 8.807l1.06 1.696L3 9.679V19.5C3 20.881 4.119 22 5.5 22h13c1.381 0 2.5-1.119 2.5-2.5V9.679l1.318.824 1.06-1.696L12 1.696zM12 16.5c-1.933 0-3.5-1.567-3.5-3.5s1.567-3.5 3.5-3.5 3.5 1.567 3.5 3.5-1.567 3.5-3.5 3.5z',
  TWITTER_HOME_INACTIVE_PATH: 'M12 9c-2.209 0-4 1.791-4 4s1.791 4 4 4 4-1.791 4-4-1.791-4-4-4zm0 6c-1.105 0-2-.895-2-2s.895-2 2-2 2 .895 2 2-.895 2-2 2zm0-13.304L.622 8.807l1.06 1.696L3 9.679V19.5C3 20.881 4.119 22 5.5 22h13c1.381 0 2.5-1.119 2.5-2.5V9.679l1.318.824 1.06-1.696L12 1.696zM19 19.5c0 .276-.224.5-.5.5h-13c-.276 0-.5-.224-.5-.5V8.429l7-4.375 7 4.375V19.5z',
  TWITTER_LOGO_PATH: 'M23.643 4.937c-.835.37-1.732.62-2.675.733.962-.576 1.7-1.49 2.048-2.578-.9.534-1.897.922-2.958 1.13-.85-.904-2.06-1.47-3.4-1.47-2.572 0-4.658 2.086-4.658 4.66 0 .364.042.718.12 1.06-3.873-.195-7.304-2.05-9.602-4.868-.4.69-.63 1.49-.63 2.342 0 1.616.823 3.043 2.072 3.878-.764-.025-1.482-.234-2.11-.583v.06c0 2.257 1.605 4.14 3.737 4.568-.392.106-.803.162-1.227.162-.3 0-.593-.028-.877-.082.593 1.85 2.313 3.198 4.352 3.234-1.595 1.25-3.604 1.995-5.786 1.995-.376 0-.747-.022-1.112-.065 2.062 1.323 4.51 2.093 7.14 2.093 8.57 0 13.255-7.098 13.255-13.254 0-.2-.005-.402-.014-.602.91-.658 1.7-1.477 2.323-2.41z',
  X_HOME_ACTIVE_PATH: 'M10.059 2.593c1.175-.784 2.707-.784 3.882 0l6.5 4.333C21.415 7.575 22 8.668 22 9.838V18.5c0 1.933-1.567 3.5-3.5 3.5h-4.25v-5.25c0-1.243-1.007-2.25-2.25-2.25s-2.25 1.007-2.25 2.25V22H5.5C3.567 22 2 20.433 2 18.5V9.838c0-1.17.585-2.263 1.559-2.912l6.5-4.333z',
  X_HOME_INACTIVE_PATH: 'M20 9.838c0-.502-.25-.97-.668-1.248l-6.5-4.333c-.504-.336-1.16-.336-1.664 0l-6.5 4.333C4.251 8.868 4 9.336 4 9.838V18.5c0 .828.672 1.5 1.5 1.5h3v-3.5c0-1.933 1.567-3.5 3.5-3.5s3.5 1.567 3.5 3.5V20h3c.828 0 1.5-.672 1.5-1.5V9.838zm2 8.662c0 1.933-1.567 3.5-3.5 3.5h-5v-5.5c0-.829-.672-1.5-1.5-1.5s-1.5.671-1.5 1.5V22h-5C3.567 22 2 20.433 2 18.5V9.838c0-1.17.585-2.263 1.559-2.912l6.5-4.333c1.175-.784 2.707-.784 3.882 0l6.5 4.333C21.415 7.575 22 8.668 22 9.838V18.5z',
  PLUS_PATH: 'M10.938 4.5H9.9c-1.136 0-1.929 0-2.546.05-.605.05-.953.143-1.216.277-.564.288-1.023.747-1.31 1.31-.135.264-.228.612-.277 1.218C4.5 7.97 4.5 8.765 4.5 9.9v4.2c0 1.136 0 1.929.05 2.546.05.605.143.953.277 1.216.288.565.747 1.023 1.31 1.31.264.135.612.228 1.217.277.617.05 1.41.051 2.546.051h4.2c1.136 0 1.929 0 2.545-.05.606-.05.954-.143 1.217-.277.565-.288 1.023-.746 1.31-1.31.135-.264.228-.612.277-1.217.05-.617.051-1.41.051-2.546v-1.037h2V14.1c0 1.103.001 1.992-.058 2.709-.06.728-.185 1.368-.487 1.96-.48.941-1.245 1.707-2.185 2.186-.593.302-1.233.428-1.961.488-.718.058-1.606.057-2.71.057H9.9c-1.103 0-1.991.001-2.709-.058-.728-.06-1.368-.185-1.96-.487-.941-.48-1.707-1.245-2.186-2.185-.302-.593-.428-1.233-.487-1.961-.059-.718-.058-1.606-.058-2.71V9.9c0-1.103-.001-1.991.058-2.709.06-.728.185-1.368.487-1.96.48-.941 1.245-1.707 2.185-2.186.593-.302 1.233-.428 1.961-.487.718-.059 1.606-.058 2.71-.058h1.037v2z',
};

//#endregion

/** Matches any notification count at the start of the title */
const TITLE_NOTIFICATION_RE = /^\(\d+\+?\) /;
/** @type {boolean} */
let desktop
/** @type {boolean} */
let mobile

let isSafari = navigator.userAgent.includes('Safari/') && !/Chrom(e|ium)\//.test(navigator.userAgent)

/** @type {HTMLHtmlElement} */
let $html = /** @type {HTMLHtmlElement} */ (document.documentElement)
/** @type {string} */
let lang
/** @type {string} */
let dir
/** @type {boolean} */
let ltr

/** Title of the rendered page, or the virtual separated tweets timeline */
let currentPage = ''

/** Path of the rendered page, even when the URL points to a desktop modal */
let currentPagePath = ''

/** @type {Map<string, import("./types").Disconnectable>} */
let globalObservers = new Map()

/** URL pathname from the last handled title change */
let lastUrlPath = ''

let logObserverDisconnects = true

/**
 * MutationObservers active on the current page, or anything else we want to
 * clean up when the user moves off the current page.
 * @type {Map<string, import("./types").Disconnectable>}
 */
let pageObservers = new Map()
//#endregion

//#region Logging
function log(...args) {}

function warn(...args) {}

function error(...args) {
  console.log(`❌ ${currentPage ? `(${currentPage})` : ''}`, ...args)
}
//#endregion

//#region Utility functions
function addQuestionMark(text, add) {
  if (!add) return text
  return ltr ? `${text}?` : `؟${text}`
}

function addStyle(css = '') {
  let $style = document.createElement('style')
  if (css) {
    $style.textContent = css
  }
  document.head.appendChild($style)
  return $style
}

/**
 * @param {string} str
 * @returns {string}
 */
function dedent(str) {
  str = str.replace(/^[ \t]*\r?\n/, '')
  let indent = /^[ \t]+/m.exec(str)
  if (indent) str = str.replace(new RegExp('^' + indent[0], 'gm'), '')
  return str.replace(/(\r?\n)[ \t]+$/, '$1')
}

/**
 * @param {Map<string, import("./types").Disconnectable>} observers
 * @param {'global' | 'page' | 'modal'} scope
 */
function disconnectObservers(observers, scope) {
  if (observers.size == 0) return
  log(
    `disconnecting ${observers.size} ${scope} observer${s(observers.size)}`,
    Array.from(observers.keys())
  )
  logObserverDisconnects = false
  for (let observer of observers.values()) observer.disconnect()
  logObserverDisconnects = true
}

function findRouter() {
  let visited = new Set()
  for (let $element of [document.querySelector('main'), document.querySelector('article'), document]) {
    if (!$element) continue
    for (let key of Object.keys($element).filter(key => /^__react(?:Fiber|Container)\$/.test(key))) {
      let fiber = $element[key]
      while (fiber?.return) fiber = fiber.return
      let root = fiber?.stateNode?.current
      if (!root) continue
      let stack = [root]
      while (stack.length) {
        let node = stack.pop()
        if (!node || visited.has(node)) continue
        visited.add(node)
        for (let candidate of [node.memoizedProps?.router, node.memoizedProps?.value]) {
          if (typeof candidate?.navigate == 'function' && typeof candidate?.subscribe == 'function' &&
              typeof candidate?.options?.context?.relayEnvironment?.getStore == 'function') return candidate
        }
        if (node.sibling) stack.push(node.sibling)
        if (node.child) stack.push(node.child)
      }
    }
  }
  return null
}

/**
 * @param {string | (() => Element | null)} selector
 * @param {{
 *   context?: HTMLElement
 *   mutationObserverOptions?: MutationObserverInit
 *   name?: string
 *   observers?: Map<string, import("./types").Disconnectable>
 *   stopIf?: () => boolean
 *   timeout?: number
 * }?} options
 * @returns {Promise<HTMLElement | null>}
 */
function getElement(selector, {
  context = document.body || document.documentElement,
  mutationObserverOptions = {childList: true, subtree: true},
  name = null,
  observers = pageObservers,
  stopIf = null,
  timeout = Infinity,
} = {}) {
  return new Promise((resolve) => {
    let startTime = Date.now()
    let observer
    let intervalId
    let timeoutId
    let resolved = false
    let queryCount = 0

    function stop($element, stopReason) {
      if (resolved) return warn(`getElement: ${name || selector} already resolved`, {stopReason})
      resolved = true
      if ($element != null) {} else {
        log(`getElement: stopped waiting for ${name || selector} after ${stopReason}`)
      }
      observer?.disconnect()
      if (timeoutId) clearTimeout(timeoutId)
      if (intervalId) clearInterval(intervalId)
      resolve($element)
    }

    if (stopIf?.() === true) return stop(null, 'stopIf condition met (initial query)')

    let $element = typeof selector == 'function' ? selector() : context.querySelector(selector)
    if ($element) return stop($element, 'initial query')

    observer = observeElement(context, () => {
      if (stopIf?.() === true) return stop(null, 'stopIf condition met (observer)')
      queryCount++
      let $element = typeof selector == 'function' ? selector() : context.querySelector(selector)
      if ($element) return stop($element)
    }, {
      name: `getElement: ${name || selector}`,
      observers,
      onDisconnect() {
        if (!resolved) stop(null, 'observer disconnected')
      },
    }, mutationObserverOptions)

    if (stopIf) {
      intervalId = setInterval(() => {
        if (stopIf() === true) stop(null, 'stopIf condition met (interval)')
      }, 250)
    }

    if (timeout !== Infinity) {
      timeoutId = setTimeout(stop, timeout, null, `${timeout}ms timeout`)
    }
  });
}

/**
 * @param {*} value
 * @returns {value is string}
 */
function isString(value) {
  return Object.getPrototypeOf(value) === String.prototype
}

/**
 * Convenience wrapper for the MutationObserver API:
 * - Observers have associated names - existing observers in the given scope map
 *   will be disconnected first.
 * - Optional leading call for callback
 * - MutationObserver options default to `{childList: true}`
 * @param {Node} $target
 * @param {MutationCallback} callback
 * @param {string | {
 *   leading?: boolean
 *   logElement?: boolean
 *   name: string
 *   observers: Map<string, import("./types").Disconnectable>
 *   onDisconnect?: () => void
 * }} nameOrOptions
 * @param {MutationObserverInit} mutationObserverOptions
 * @returns {import("./types").NamedMutationObserver}
 */
function observeElement(
  $target,
  callback,
  nameOrOptions,
  mutationObserverOptions = {childList: true}
) {
  // Passing just a name opts out of the rest of the wrapper features
  if (isString(nameOrOptions)) {
    let observer = Object.assign(new MutationObserver(callback), {name: nameOrOptions})
    observer.observe($target, mutationObserverOptions)
    return observer
  }

  let {leading, logElement, name, observers, onDisconnect} = nameOrOptions

  let observer = Object.assign(new MutationObserver(callback), {name})
  let disconnect = observer.disconnect.bind(observer)
  let disconnected = false
  observer.disconnect = () => {
    if (disconnected) return
    disconnected = true
    disconnect()
    onDisconnect?.()
    observers.delete(name)
    if (logObserverDisconnects) {
      log(`disconnected ${name} observer`)
    }
  }

  if (observers.has(name)) {
    log(`disconnecting existing ${name} observer`)
    logObserverDisconnects = false
    observers.get(name).disconnect()
    logObserverDisconnects = true
  }

  observers.set(name, observer)
  if (logElement) {
    log(`observing ${name}`, $target)
  } else {
    log(`observing ${name}`)
  }
  observer.observe($target, mutationObserverOptions)
  if (leading) {
    callback([], observer)
  }
  return observer
}

/**
 * @param {number} n
 * @returns {string}
 */
function s(n, singular = '', plural = 's') {
  return n == 1 ? singular : plural
}

/** @param {import("./types").XTheme} theme */
function getEmbeddedThemeRules(theme, highContrast = false) {
  let selector = `:is([data-xchat-root], [data-xchat-portal], [data-xcalls-root], [data-xcalls-portal])[data-theme="${theme.mode}"]`
  let tokens = {...theme.embedTokens, ...(highContrast ? theme.embedHighContrastTokens : {})}
  return getThemeRules(selector, theme, highContrast) + getThemeTokenRules(selector, tokens)
}

/** @param {import("./types").XTheme} theme */
function getThemeRules(selector, theme, highContrast = false) {
  let hover = `color-mix(in srgb, var(--x-fg-primary) ${theme.mode == 'light' ? 4 : 8}%, transparent)`
  let tokens = {
    '--x-btn-ghost-hover': hover,
    '--x-btn-ghost-pressed': 'color-mix(in srgb, var(--x-fg-primary) 15%, transparent)',
    '--x-hover-subtle': hover,
    '--x-hover-faint': 'color-mix(in srgb, var(--x-fg-primary) 3%, transparent)',
    ...theme.tokens,
    ...(highContrast ? theme.highContrastTokens : {}),
  }
  let rgb = tokens['--x-bg-primary'].slice(1).match(/.{2}/g).map(channel => parseInt(channel, 16)).join(' ')
  for (let alpha of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20, 30, 40, 50, 60, 70, 80, 85, 90, 95, 100]) {
    tokens[`--x-bg-alpha-${String(alpha).padStart(2, '0')}`] = `rgb(${rgb} / ${alpha / 100})`
  }
  return getThemeTokenRules(selector, tokens)
}

/** @param {Record<string, string>} tokens */
function getThemeTokenRules(selector, tokens) {
  return `${selector} { ${Object.entries(tokens).map(([name, value]) => `${name}: ${value} !important;`).join('\n')} }`
}
//#endregion

//#region Requests
const getAccountLocation = (() => {
  let cache = new Map()
  /**
   * @param {string} screenName
   * @param {'rweb' | 'xweb'} site
   */
  return function getAccountLocation(screenName, site = 'rweb') {
    if (!/^[a-zA-Z\d_]{1,20}$/.test(screenName)) return Promise.resolve(null)
    let key = `${site}:${screenName.toLowerCase()}`
    let existing = cache.get(key)
    if (existing && Date.now() - existing.created < 300000) return existing.promise
    let promise = (async () => {
      try {
        let csrfToken = (document.cookie || '').split(';').map(c => c.trim()).find(c => c.startsWith('ct0='))?.slice(4)
        if (!csrfToken) return null
        let variables = site == 'xweb'
          ? {screenName, __relay_internal__pv__xclientsfeaturesappviewerisloggedinrelayprovider: true}
          : {screenName}
        let endpoint = site == 'xweb'
          ? 'https://api.x.com/graphql/bRnrA7UOXQ6H9sQwe9202Q/AboutAccountQuery'
          : '/i/api/graphql/XRqGa7EeokUU5kppkh13EA/AboutAccountQuery'
        let response = await fetch(`${endpoint}?variables=${encodeURIComponent(JSON.stringify(variables))}`, {
          credentials: 'include',
          headers: {
            'authorization': 'Bearer AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs%3D1Zv7ttfk8LF81IUq16cHjhLTvJu4FA33AGWWjCpTnA',
            'content-type': 'application/json',
            'x-twitter-active-user': 'yes',
            'x-twitter-auth-type': 'OAuth2Session',
            'x-twitter-client-language': lang,
            'x-csrf-token': csrfToken,
          },
        })
        if (!response.ok) return null
        return (await response.json()).data?.user_result_by_screen_name?.result?.about_profile || null
      } catch (e) {
        return null;
      }
    })()
    cache.set(key, {created: Date.now(), promise})
    return promise
  };
})()

/** @param {string} url */
function isFollowingTimelineRequest(url) {
  try {
    let request = new URL(url, location.origin)
    return ['x.com', 'twitter.com', 'api.x.com', 'api.twitter.com'].includes(request.hostname) &&
      /^\/(?:i\/api\/)?graphql\/[^/]+\/HomeLatestTimeline(?:Query)?$/.test(request.pathname)
  } catch { return false }
}

/** @param {any} variables */
function forceRecentFollowing(variables) {
  if (variables?.enableRanking !== true) return false
  variables.enableRanking = false
  return true
}

/** @param {string} body */
function patchFollowingBody(body) {
  try {
    let data = JSON.parse(body)
    return forceRecentFollowing(data?.variables) ? JSON.stringify(data) : body
  } catch (e) { error('defaultFollowingToRecent: error patching body', e); return body }
}

/** @param {string} url */
function patchFollowingUrl(url) {
  if (!isFollowingTimelineRequest(url)) return url
  try {
    let request = new URL(url, location.origin)
    let variables = JSON.parse(request.searchParams.get('variables'))
    if (!forceRecentFollowing(variables)) return url
    request.searchParams.set('variables', JSON.stringify(variables))
    return request.href
  } catch (e) { error('defaultFollowingToRecent: error patching URL', e); return url }
}

/**
 * @param {{
 *   patchUrl: (method: string, url: string) => string
 *   shouldPatchBody: (method: string, url: string) => boolean
 *   patchBody: (body: string) => string
 *   patchResponse?: (response: Response, url: string, headers?: HeadersInit) => Response | Promise<Response>
 * }} patches
 */
function patchRequests({patchUrl, shouldPatchBody, patchBody, patchResponse}) {
  if (typeof XMLHttpRequest != 'undefined') {
    let open = XMLHttpRequest.prototype.open
    let send = XMLHttpRequest.prototype.send
    let requests = new WeakMap()
    XMLHttpRequest.prototype.open = function(...args) {
      let method = String(args[0]).toUpperCase()
      let url = String(args[1])
      requests.set(this, {method, url})
      if (settings) {
        let patched = patchUrl(method, url)
        if (patched != url) args[1] = patched
      }
      return open.apply(this, args)
    }
    XMLHttpRequest.prototype.send = function(body) {
      let request = requests.get(this)
      if (settings && typeof body == 'string' && request && shouldPatchBody(request.method, request.url)) body = patchBody(body)
      return send.call(this, body)
    }
  }
  if (typeof fetch == 'function') {
    let originalFetch = fetch
    globalThis.fetch = function(input, init) {
      if (!settings) return originalFetch.call(this, input, init)
      let request = typeof Request != 'undefined' && input instanceof Request ? input : null
      let url = request ? request.url : String(input)
      let method = String(init?.method || request?.method || 'GET').toUpperCase()
      let patchedUrl = patchUrl(method, url)
      let patch = shouldPatchBody(method, url)
      let send = (body) => {
        let options = body == null ? init : {...init, body}
        let result = request && patchedUrl != url
          ? originalFetch.call(this, new Request(patchedUrl, new Request(request, options)))
          : originalFetch.call(this, patchedUrl != url ? patchedUrl : input, options)
        return patchResponse ? result.then(response => settings ? patchResponse(response, url, options?.headers ?? request?.headers) : response) : result;
      }
      if (patch && typeof init?.body == 'string') {
        let body = patchBody(init.body)
        return send(body == init.body ? null : body)
      }
      if (patch && request && !Object.hasOwn(init || {}, 'body')) {
        try {
          return request.clone().text().then(body => {
            if (!settings || !shouldPatchBody(method, url)) return originalFetch.call(this, input, init)
            let patched = patchBody(body)
            return send(patched == body ? null : patched)
          }, () => originalFetch.call(this, input, init));
        } catch { return originalFetch.call(this, input, init) }
      }
      return send(null)
    }
  }
}
//#endregion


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

//#region xweb
const xweb = function() {
  const CAROUSEL_SELECTOR = ':is([class~="group/carousel"], [class~="group/slides"])';
  const COMPOSER_SELECTOR = '[data-media-upload-dropzone] form'
  const COMPOSER_MODAL_SELECTOR = `[data-slot="xds-modal-surface"]:has(${COMPOSER_SELECTOR})`
  const COMPOSER_SUBMIT_BUTTON_SELECTOR = `${COMPOSER_SELECTOR} button.bg-btn-primary`
  const COMPOSER_TOOLBAR_SELECTOR = `${COMPOSER_SELECTOR} div:has(> [data-truncated-list], > ${CAROUSEL_SELECTOR})`
  const COMPOSE_BUTTON_SELECTOR = ':is(#sidebar-compose-post, button[data-compose-fab="true"])'
  const COMPOSE_ICON_SELECTOR = `${COMPOSE_BUTTON_SELECTOR} svg:is([data-icon="icon-edit-plus"], [data-icon="icon-new-chat"])`
  const DESKTOP_NAV_CONTAINER_SELECTOR = '[data-app-frame-nav]'
  const EMBED_ACCENT_TOKENS = ['--x-fg-brand', '--x-fg-on-brand', '--x-btn-brand', '--x-btn-brand-hover', '--x-btn-brand-pressed']
  const FOCUSED_TWEET_SELECTOR = ':is([data-navigation-stop][tabindex="-1"], [data-cpft-focused-tweet]):has(> article)'
  const HOME_TIMELINE_TAB_SELECTOR = 'main [role="tab"][data-pinned-timeline]'
  const MEDIA_VIEWER_SELECTOR = () => `[role="dialog"][data-slot="xds-modal-surface"][aria-label=${JSON.stringify(getString('MEDIA_VIEWER'))}]`
  const MOBILE_NAV_SELECTOR = 'nav:has(> div > a[href="/home"], > div svg:is([data-icon="icon-home"], [data-icon="icon-home-fill"]))'
  const HOME_ICON_SELECTOR = `:is(nav:has(> a[href="/home"]) a[href="/home"], ${MOBILE_NAV_SELECTOR} > div > :is(a, button)) svg`
  const SETTINGS_MODAL_SELECTOR = '[data-base-ui-portal] [role="dialog"][data-slot="xds-modal-surface"]:has(nav a[href="/settings/account"])'
  const TAB_UNDERLINE_SELECTOR = '[role="tab"] > span[class~="h-[3px]"]'
  const TWEET_ENGAGEMENT_PATH_RE = /^(\/[a-zA-Z\d_]{1,20}\/status\/\d+)\/(quotes|retweets|reposts|likes)\/?$/

  //#region Routes
  /** @type {[string, RegExp][]} */
  const PAGE_ROUTES = [
    ['Calls', /^\/i\/calls(?:\/|$)/],
    ['Chat', /^\/i\/chat(?:\/|$)/],
    ['Communities', /^\/(?:[a-zA-Z\d_]{1,20}\/communities(?:\/explore)?|i\/communities(?:\/suggested)?)\/?$/],
    ['Community', /^\/i\/communities\/\d+(?:\/(?:latest|media|about))?\/?$/],
    ['CommunityMembers', /^\/i\/communities\/\d+\/(?:members|moderators)\/?$/],
    ['ComposeTweetPage', /^\/compose\/post(?:\/|$)/],
    ['Connect', /^\/i\/(?:connect_people|follow_people)(?:\/|$)/],
    ['Explore', /^\/explore(?:\/|$)/],
    ['FollowList', /^\/[a-zA-Z\d_]{1,20}\/(?:verified_followers|follow(?:ing|ers|ers_you_follow)|creator-subscriptions\/subscriptions)\/?$/],
    ['Grok', /^\/i\/grok(?:\/|$)/],
    ['History', /^\/i\/history(?:\/|$)/],
    ['HomeTimeline', /^\/home\/?$/],
    ['List', /^\/i\/lists\/\d+(?:\/|$)/],
    ['Lists', /^\/[a-zA-Z\d_]{1,20}\/lists\/?$/],
    ['ImmersiveMediaViewer', /^\/[a-zA-Z\d_]{1,20}\/status\/\d+\/mediaviewer\/?$/],
    ['MediaViewer', /^\/[a-zA-Z\d_]{1,20}\/status\/\d+\/(?:photo|video)\/\d+\/?$/],
    ['Notifications', /^\/notifications(?:\/|$)/],
    ['PremiumSignup', /^\/i\/premium_sign_up(?:\/|$)/],
    ['Search', /^\/(?:search|hashtag)(?:\/|$)/],
    ['Settings', /^\/settings(?:\/|$)/],
    ['Trending', /^\/i\/trending\/\d+\/?$/],
    ['Tweet', /^\/[a-zA-Z\d_]{1,20}\/status\/\d+\/?$/],
    ['QuoteTweets', /^\/[a-zA-Z\d_]{1,20}\/status\/\d+\/quotes\/?$/],
    ['TweetEngagement', /^\/[a-zA-Z\d_]{1,20}\/status\/\d+\/(?:retweets|reposts|likes)\/?$/],
  ]
  const PERSISTENT_TAB_PAGES = new Set(['Communities', 'Community', 'History', 'Notifications', 'Profile', 'Search'])
  const MEDIA_VIEWER_PAGE_TYPES = new Set(['MediaViewer', 'ImmersiveMediaViewer'])
  const ROUTED_MODAL_SELECTORS = new Map([
    ['Settings', () => SETTINGS_MODAL_SELECTOR],
    ['ComposeTweetPage', () => '[data-base-ui-portal] [role="dialog"][data-slot="xds-modal-surface"]'],
    ['MediaViewer', () => `[data-base-ui-portal] ${MEDIA_VIEWER_SELECTOR()}`],
  ])
  //#endregion
  //#endregion

  //#region State
  let $pageMain = null
  let currentPageType = ''
  let currentPageUrl = ''
  let refreshHomeTimeline = null
  let requestedFollowing = null
  let selectedHomeTab = ''
  let separatedTweetsTimelineSelected = false
  let userSortedFollowing = false
  let viewerRouter = null
  let wasForYouTabSelected = false
  let replySortTweetId = ''
  //#endregion

  //#region React state functions
  function createConversationStateReader() {
    let router = null
    let lastSource = null
    let indexed = false
    let recordIds = new Map()
    /** @param {Set<string>} ids */
    function readConversationState(ids) {
      router ||= findRouter()
      let context = router?.options?.context
      let source = context?.relayEnvironment?.getStore()?.getSource()
      if (typeof source?.get != 'function') return null
      if (source != lastSource) {
        lastSource = source
        recordIds.clear()
        indexed = false
      }
      let authors = new Map()
      let counts = new Map()
      for (let id of ids) {
        // Relay normally keys tweets by base64 Tweet:<rest_id> - other keys need an index
        let tweet = source.get(btoa(`Tweet:${id}`))
        if (tweet?.__typename != 'Tweet' || String(tweet.rest_id) != id) {
          if (!indexed && typeof source.getRecordIDs == 'function') {
            for (let key of source.getRecordIDs()) {
              let record = source.get(key)
              if (record?.__typename == 'Tweet') recordIds.set(String(record.rest_id), key)
            }
            indexed = true
          }
          let key = recordIds.get(id)
          tweet = key ? source.get(key) : null
        }
        if (tweet?.__typename == 'Tweet' && String(tweet.rest_id) == id) {
          authors.set(id, getRelayTweetAuthor(source, tweet))
          // Relay stores tweet counts in a separate normalized record
          let metrics = typeof tweet.counts?.__ref == 'string' ? source.get(tweet.counts.__ref) : tweet.counts
          let count = key => typeof metrics?.[key] == 'number' && Number.isFinite(metrics[key]) && metrics[key] >= 0 ? metrics[key] : null
          counts.set(id, {quotes: count('quote_count'), retweets: count('retweet_count'), likes: count('favorite_count'), bookmarks: count('bookmark_count')})
        }
      }
      return {viewer: {id: context.viewerId, screenName: context.viewerScreenName}, authors, counts}
    }

    function subscribeCounts(id, onChange) {
      readConversationState(new Set([id]))
      let store = router?.options?.context?.relayEnvironment?.getStore()
      if (typeof store?.lookup != 'function' || typeof store?.subscribe != 'function') return null
      let node = {
        kind: 'Fragment', name: 'CPFTFocusedMetrics', type: 'Tweet', metadata: null,
        abstractKey: null, argumentDefinitions: [],
        selections: [{
          kind: 'LinkedField', name: 'counts', alias: null, args: null,
          concreteType: 'ApiCounts', plural: false, storageKey: null,
          selections: ['quote_count', 'retweet_count', 'favorite_count'].map(name => ({
            kind: 'ScalarField', name, alias: null, args: null, storageKey: null,
          })),
        }],
      }
      // Relay's reader requires a request owner even for this local-only read
      let owner = {
        identifier: `cpft-focused-metrics:${id}`, variables: {}, cacheConfig: {},
        node: {
          kind: 'Request', fragment: node,
          operation: {kind: 'Operation', name: node.name, argumentDefinitions: [], selections: []},
          params: {name: node.name, operationKind: 'query', id: null, text: null, metadata: {}},
        },
      }
      try {
        let snapshot = store.lookup({dataID: recordIds.get(id) || btoa(`Tweet:${id}`), node, variables: {}, owner})
        let subscription = store.subscribe(snapshot, onChange)
        return () => subscription.dispose()
      } catch {
        return null
      }
    }
    return Object.assign(readConversationState, {subscribeCounts})
  }

  function getRelayTweetAuthor(source, tweet) {
    function at(record, ...fields) {
      for (let field of fields) {
        record = record?.[field]
        if (typeof record?.__ref == 'string') record = source.get(record.__ref)
      }
      return record ?? null
    }
    let result = at(tweet, 'core', 'user_results', 'result')
    let user = at(result, 'user') || result
    if (!user) return null
    return {
      id: user.rest_id ?? null,
      screenName: at(user, 'core', 'screen_name'),
      following: at(user, 'relationship_perspectives', 'following'),
      followedBy: at(user, 'relationship_perspectives', 'followed_by'),
      followersCount: at(user, 'relationship_counts', 'followers'),
      blueVerified: at(user, 'verification', 'is_blue_verified'),
      verifiedType: at(user, 'verification', 'verified_type'),
    }
  }

  function viewerHasPremium() {
    let context = findRouter()?.options?.context
    let claims = context?.viewerClaims
    if (!context?.viewerId || !Array.isArray(context.viewerClaimEntries) || typeof claims?.hasSubscription != 'function') return null
    // Premium tiers and verified organizations qualify under X's general Premium check
    return ['premium_basic', 'premium_standard', 'premium_plus'].some(tier => claims.hasSubscription(tier)) ||
      claims.isPaidVerifiedOrg?.() === true || claims.isVerifiedOrgAffiliate?.() === true || claims.isLegacyVerifiedOrg?.() === true
  }

  function viewerCanAddWorkExperience() {
    let context = findRouter()?.options?.context
    let claims = context?.viewerClaims
    if (!context?.viewerId || !Array.isArray(context.viewerClaimEntries) || typeof claims?.hasSubscription != 'function') return null
    return claims.hasSubscription('premium_standard') || claims.hasSubscription('premium_plus')
  }
  //#endregion

  //#region Title handling

  /** @param {string} title */
  function onTitleChange(title, {force = false} = {}) {
    title = (title || '').trim()
    let background = getModalBackgroundLocation()
    if (background) {
      if (currentPagePath != background.pathname || ROUTED_MODAL_SELECTORS.has(currentPageType)) {
        currentPagePath = background.pathname
        lastUrlPath = background.pathname
        currentPageUrl = background.pathname + background.search
        currentPage = getString('HOME')
        processCurrentPage()
      } else if (force) processCurrentPage()
      return
    }
    title = title.replace(TITLE_NOTIFICATION_RE, '')
    // Tweet text and search terms can contain slashes - strip only brand prefixes/suffixes
    for (let brand of ['X', getString('TWITTER')]) {
      if (title.endsWith(` / ${brand}`)) title = title.slice(0, -` / ${brand}`.length)
      else if (title.startsWith(`${brand} \\ `)) title = title.slice(`${brand} \\ `.length)
    }
    let path = location.pathname
    let url = path + location.search
    let isTweet = getPageType(path, '') == 'Tweet'
    let genericTitle = !title || title == 'X' || title == getString('TWITTER')
    // A cached focused Tweet can render while its route still has a generic title
    if (genericTitle && !isTweet) return
    if (!force && isTweet && currentPageType == 'Tweet' && url == currentPageUrl) {
      if (!genericTitle) currentPage = title
      return
    }
    if (!force && title == currentPage &&
        (url == currentPageUrl || (PERSISTENT_TAB_PAGES.has(currentPageType) && syncPageUrl()))) return
    currentPage = title
    currentPagePath = path
    lastUrlPath = path
    currentPageUrl = url
    processCurrentPage()
  }

  //#endregion

  //#region Page functions
  function getModalBackgroundLocation() {
    let selector = ROUTED_MODAL_SELECTORS.get(getPageType(location.pathname, ''))?.()
    if (!selector || !document.querySelector(selector)) return null
    // Identify Home by its tabs
    if (document.querySelector(HOME_TIMELINE_TAB_SELECTOR)) return {pathname: '/home', search: ''}
    if (currentPagePath && !ROUTED_MODAL_SELECTORS.has(currentPageType) && $pageMain?.isConnected &&
        document.querySelector('main') == $pageMain) {
      return {pathname: currentPagePath, search: currentPageUrl.slice(currentPagePath.length)}
    }
    return null
  }

  function getPageType(path, title) {
    for (let [type, pattern] of PAGE_ROUTES) {
      if (pattern.test(path)) return type
    }
    let username = /^\/([a-zA-Z\d_]{1,20})(?:\/(?:all|affiliates|with_replies|reposts|subs|superfollows|highlights|articles|media|likes))?\/?$/.exec(path)?.[1]?.toLowerCase()
    if (username && (title.toLowerCase().includes(`@${username}`) || title.toLowerCase().includes(`${username}@`))) {
      return 'Profile'
    }
    return ''
  }

  // Routed overlays leave the rendered page and its observers intact
  function getPageLocation() {
    return getModalBackgroundLocation() || {pathname: location.pathname, search: location.search}
  }

  function getSeparatedTweetsTimelineTitle() {
    return getString('REPOSTS');
  }

  function hasSeparatedTweetsTimeline() {
    return false;
  }

  function isOnSeparatedTweetsTimeline() {
    return currentPageType == 'HomeTimeline' && separatedTweetsTimelineSelected && hasSeparatedTweetsTimeline()
  }

  function processCurrentPage() {
    if (!currentPagePath || !document.body) return
    disconnectObservers(pageObservers, 'page')
    $pageMain = document.querySelector('main')
    let type = getPageType(currentPagePath, currentPage)
    if (currentPageType && currentPageType != type) document.body.classList.remove(currentPageType)
    if (type) document.body.classList.add(type)
    currentPageType = type
    if (type != 'Tweet' && !MEDIA_VIEWER_PAGE_TYPES.has(getPageType(location.pathname, ''))) {
      replySortTweetId = ''
    }
    configureCss.refreshPremium()
    if (configureRedirects()) return
    if (type == 'PremiumSignup') dismissPremiumSignupModal()
    if (type == 'Chat' || type == 'Calls') observeEmbeddedTheme(type)

    if (type == 'QuoteTweets' || type == 'TweetEngagement') {
      tweakTweetEngagementPage()
    } else if (type == 'HomeTimeline') {
      tweakHomeTimelinePage()
    } else if (type == 'ImmersiveMediaViewer') {
      observeImmersiveVideoFeed()
    } else if (ROUTED_MODAL_SELECTORS.has(type)) {
      tweakRoutedModalPage(type)
    } else {
      requestedFollowing = null
      if (type == 'List' || type == 'Profile' || type == 'Trending' || type == 'Community') {
        if (type == 'Profile') observeProfileSubscriptions()
        observePageTimeline({containerSelector: ':scope > div'})
      } else if (type == 'FollowList') {
        // A direct visit can reach title setup before the follow-list UI mounts
        getElement('main [role="tablist"] > a[role="tab"][href$="/followers"]', {
          name: 'follow list tabs', observers: pageObservers,
        }).then($tabs => { if ($tabs && syncPageUrl()) configureRedirects() })
      } else if (type == 'Tweet') {
        tweakIndividualTweetPage()
      } else if (type == 'History') {
        observePageTimeline({
          containerSelector: 'header[data-page-header] + *',
          // Search retains the hidden bookmarks timeline while mounting results separately
          timelineSelector: () => new URLSearchParams(getPageLocation().search).get('search') == 'true'
            ? ':is([id^="urt:bookmark-search:"], [data-cpft-timeline^="urt:bookmark-search:"])'
            : ':is([id^="urt:"], [data-cpft-timeline^="urt:"]):not(:is([id^="urt:bookmark-search:"], [data-cpft-timeline^="urt:bookmark-search:"]))',
        })
      } else if (PERSISTENT_TAB_PAGES.has(type)) {
        observePageTimeline({containerSelector: 'header[data-page-header] + div'})
      }
    }
  }

  function resetPage() {
    if (currentPageType) document.body?.classList.remove(currentPageType)
    $pageMain = null
    currentPage = ''
    currentPagePath = ''
    currentPageType = ''
    currentPageUrl = ''
    lastUrlPath = ''
    requestedFollowing = null
    selectedHomeTab = ''
    separatedTweetsTimelineSelected = false
    wasForYouTabSelected = false
    viewerRouter = null
    replySortTweetId = ''
  }

  /** @param {boolean} separated */
  function selectHomeTimeline(separated) {
    if (separatedTweetsTimelineSelected == separated) return
    separatedTweetsTimelineSelected = separated
    refreshHomeTimeline?.()
  }

  /**
   * Tabbed pages retain their observers across URL changes within the same page type.
   * @returns {boolean}
   */
  function syncPageUrl() {
    let {pathname: path, search} = getPageLocation()
    let persistent = PERSISTENT_TAB_PAGES.has(currentPageType)
    if (path != currentPagePath && (!persistent || getPageType(path, currentPage) != currentPageType)) return false
    let url = path + search
    if (persistent && url != currentPageUrl) {
      log('page tab URL changed', {type: currentPageType, from: currentPageUrl, to: url})
      currentPagePath = path
      lastUrlPath = path
      currentPageUrl = url
    }
    return true
  }

  //#endregion

  //#region Global observers
  /**
   * @param {Element} $target
   * @param {string} screenName
   * @param {{focused?: boolean, isCurrent: () => boolean}} options
   */
  function addXwebAccountLocation($target, screenName, {focused = false, isCurrent}) {
    let cancelled = false
    let $label = null
    let $separator = null
    if (!focused) {
      $label = document.createElement('div')
      $label.className = 'cpft-account-location cpft-hovercard-account-location text-subtext2 text-secondary truncate'
      $label.textContent = '\u00a0'
      $label.setAttribute('aria-hidden', 'true')
      $target.appendChild($label)
    }
    getAccountLocation(screenName, 'xweb').then(location => {
      if (cancelled || !$target.isConnected || !isCurrent() || !location?.account_based_in) return
      if (focused) {
        $label = document.createElement('span')
        $label.className = 'cpft-account-location text-body text-secondary'
      }
      $label.removeAttribute('aria-hidden')
      $label.textContent = addQuestionMark(focused ? location.account_based_in : formatString('ACCOUNT_BASED_IN', 'country', location.account_based_in), !location.location_accurate)
      if (!focused) $label.setAttribute('title', $label.textContent)
      if (focused) {
        $separator = document.createElement('span')
        $separator.className = 'cpft-account-location shrink-0 px-1'
        $separator.setAttribute('aria-hidden', 'true')
        $separator.textContent = '·'
        $target.appendChild($separator)
        $target.appendChild($label)
      } else $target.appendChild($label)
    })
    return () => {
      cancelled = true;
      $separator?.remove()
      $label?.remove()
    }
  }

  const configureBlueChecks = (() => {
    let name = 'blue check symbol'
    /** @type {MutationObserver} */
    let observer
    /** @type {Element | null} */
    let $path = null
    let originalD = null

    function restore() {
      if ($path?.getAttribute('d') == Svgs.TWITTER_BLUE_LOGO_PATH) {
        if (originalD == null) $path.removeAttribute('d')
        else $path.setAttribute('d', originalD)
      }
      $path = null
      originalD = null
    }

    function update() {
      observer.disconnect()
      let $sprite = document.querySelector('body > svg[aria-hidden="true"]')
      let $symbol = $sprite?.querySelector('symbol#icon-verified-premium-color')
      let $nextPath = $symbol?.querySelector(':scope > path') || null
      if ($nextPath != $path) {
        restore()
        $path = $nextPath
        originalD = $path?.getAttribute('d') ?? null
      }
      if ($path && $path.getAttribute('d') != Svgs.TWITTER_BLUE_LOGO_PATH) {
        originalD = $path.getAttribute('d')
        $path.setAttribute('d', Svgs.TWITTER_BLUE_LOGO_PATH)
      }
      observer.observe(document.body || document.documentElement, {childList: true})
      if ($sprite) observer.observe($sprite, {childList: true})
      if ($symbol) observer.observe($symbol, {childList: true})
    }

    return function configureBlueChecks() {
      if (globalObservers.has(name)) {
        update()
        return
      }
      observer = observeElement(document.documentElement, update, name)
      globalObservers.set(name, {
        name,
        disconnect() {
          observer.disconnect()
          restore()
          globalObservers.delete(name)
        },
      })
      update()
    };
  })()



  function configureFastBlock() {
    let name = 'fast block clicks'
    if (globalObservers.has(name)) return
    let attempt = null
    function cancel() {
      attempt = null
      pageObservers.get('getElement: block confirmation')?.disconnect()
    }
    function normalized(text) {
      return text.toLowerCase().replace(/[\p{P}\p{Cf}\s]/gu, '')
    }
    function onClick(event) {
      cancel()
      if (event.button != 0) return
      let $item = event.target?.closest?.('[data-slot="xds-menu-item"]')
      if (!$item?.querySelector('svg[data-icon="icon-block"]') || $item.getAttribute('aria-disabled') == 'true') return
      let text = $item.textContent.trim()
      let username = /@[a-zA-Z\d_]{1,20}\b/.exec(text)?.[0]
      if (!username) return
      let action = normalized(text.replace(username, ''))
      if (!action) return
      let token = attempt = {}
      getElement('[data-base-ui-portal] [role="dialog"][data-slot="xds-modal-surface"] [data-slot="xds-modal-footer-actions"] > button[data-slot="xds-button"].bg-btn-destructive', {
        name: 'block confirmation', observers: pageObservers,
      }).then($button => {
        if (!$button || attempt != token || !$button.isConnected) return
        attempt = null
        let $dialog = $button.closest('[role="dialog"]')
        let heading = $dialog.querySelector('h2')?.textContent || ''
        // Match selected account and action
        let accounts = heading.match(/@[a-zA-Z\d_]{1,20}\b/g) || []
        if (!accounts.some(account => account.toLowerCase() == username.toLowerCase()) || normalized($button.textContent) != action) return
        log('fastBlock: confirming block', {username})
        $button.click()
      })
    }
    document.addEventListener('click', onClick, true)
    globalObservers.set(name, {name, disconnect() {
      cancel()
      document.removeEventListener('click', onClick, true)
      globalObservers.delete(name)
    }})
  }

  const configureRedirects = (() => {
    let name = 'router navigation'
    let router = null
    let redirect = () => false
    let followersPath = /^\/(?:[a-zA-Z\d_]{1,20}|\$username)\/verified_followers\/?$/
    let homePath = /^\/(?:home\/?)?$/

    function redirectedPath(path) {
      if (typeof path != 'string') return null
      if (followersPath.test(path)) {
        return path.replace(/verified_followers\/?$/, 'followers')
      }
      return null
    }

    return function configureRouterNavigation() {
      let nextRouter = findRouter()
      if (!nextRouter) return false
      if (nextRouter == router) return redirect()
      globalObservers.get(name)?.disconnect()
      router = nextRouter
      let originalNavigate = router.navigate
      let patchedRouter = router
      function navigate(options) {
        // A masked Settings/Compose route may legitimately retain Home underneath
        let target = options?.mask?.to || options?.to
        let to = redirectedPath(target)
        if (to) {
          log('Redirecting native navigation', {from: target, to})
          options = {...options, to}
          if (homePath.test(target.split(/[?#]/)[0])) {
            options = {...options, search: {}, hash: ''}
          }
        }
        return originalNavigate.call(this, options)
      }
      router.navigate = navigate
      let pending = null
      redirect = () => {
        // Use the actual URL, not the rendered background behind a routed modal
        let path = location.pathname
        let to = redirectedPath(path)
        if (!to) return false
        let key = `${path}:${to}`
        if (pending == key) return true
        pending = key
        let options = homePath.test(path)
          ? {to, replace: true, search: {}, hash: ''}
          : {to, replace: true, search: true, hash: true}
        Promise.resolve(router.navigate(options)).catch(error => {
          pending = null
          warn('Native redirect failed', {path, to, error})
        })
        return true
      }
      let unsubscribe = router.subscribe('onResolved', () => {
        pending = null
        redirect()
      })
      globalObservers.set(name, {
        name,
        disconnect() {
          unsubscribe?.()
          if (patchedRouter.navigate == navigate) patchedRouter.navigate = originalNavigate
          router = null
          redirect = () => false
          globalObservers.delete(name)
        },
      })
      return redirect()
    };
  })()

  const dismissPremiumSignupModal = (() => {
    let dismissed = new WeakSet()
    return function dismissPremiumSignupModal() {
      if (!/^\/i\/premium_sign_up\/?$/.test(location.pathname)) return
      let $surface = document.querySelector('[data-base-ui-portal] [role="dialog"][data-slot="xds-modal-surface"].x-commerce-modal[data-open]')
      if (!$surface || dismissed.has($surface)) return
      let $portal = $surface.closest('[data-base-ui-portal]')
      let $backdrop = /** @type {HTMLElement} */ (Array.from($portal.querySelectorAll('[data-slot="xds-modal-backdrop"][data-open]'))
        .find($node => $node.closest('[data-base-ui-portal]') == $portal))
      if (!$backdrop) return
      dismissed.add($surface)
      $backdrop.click()
    };
  })()

  /** @param {Element} $shell */
  function observeAccountHovercard($shell) {
    let $card = null
    let screenName = ''
    let cleanup = () => {}
    let observer = observeElement($shell, update, 'account hovercard')
    function update() {
      observer.disconnect()
      let $avatar = $shell.querySelector('a:has(> .x-avatar)')
      let profilePath = $avatar?.getAttribute('href') || ''
      let nextName = /^\/([a-zA-Z\d_]{1,20})\/?$/.exec(profilePath)?.[1] || ''
      let $following = nextName ? $shell.querySelector(`a[href="/${nextName}/following"]`) : null
      if (!$following) {
        cleanup()
        cleanup = () => {}
        $card = null
        screenName = ''
        // Avatar and counts can mount separately inside loading content
        observer.observe($shell, {childList: true, subtree: true})
        return
      }
      let $nextCard = $avatar.parentElement
      while ($nextCard != $shell && !$nextCard.contains($following)) $nextCard = $nextCard.parentElement
      for (let $node of [$avatar, $following]) {
        for (let $parent = $node.parentElement; $parent; $parent = $parent.parentElement) {
          observer.observe($parent, {childList: true})
          if ($parent == $shell) break
        }
      }
      if ($nextCard == $card && nextName == screenName) return
      cleanup()
      $card = $nextCard
      screenName = nextName
      let card = $card
      let account = screenName
      cleanup = addXwebAccountLocation($following.parentElement.parentElement, account, {isCurrent: () =>
        $card == card && screenName == account && $following.getAttribute('href') == `/${account}/following` &&
        card.querySelector('a:has(> .x-avatar)')?.getAttribute('href') == profilePath})
    }
    update()
    return () => {
      observer.disconnect()
      observer = null
      cleanup()
    }
  }

  /** @param {'Chat' | 'Calls'} type */
  async function observeEmbeddedTheme(type) {
    let $main = /** @type {HTMLElement} */ (document.querySelector('main'))
    if (!$main) return
    let path = currentPagePath
    let $container = await getElement(':scope > div', {
      context: $main, name: `${type} embed container`, observers: pageObservers,
      mutationObserverOptions: {childList: true},
    })
    if (!$container || currentPagePath != path) return
    let rootSelector = type == 'Chat' ? '[data-xchat-root]' : '[data-xcalls-root]'
    let $host = null
    let $style = null
    let rafId = null
    function clear() {
      if (rafId != null) cancelAnimationFrame(rafId)
      rafId = null
      if ($style) observeTheme.removeEmbed($style)
      $style = null
      $host = null
    }
    function attach() {
      if (!$container.isConnected || currentPagePath != path) {
        clear()
        return
      }
      let $nextHost = Array.from($container.children).find($child => $child.shadowRoot?.querySelector(rootSelector))
      if ($nextHost && $nextHost == $host) return
      clear()
      $host = $nextHost
      if (!$host) {
        // Shadow attachment and the embed's first render don't mutate page DOM
        rafId = requestAnimationFrame(attach)
        return
      }
      $style = document.createElement('style')
      observeTheme.addEmbed($style)
      $host.shadowRoot.appendChild($style)
      log(`${type} embed theme attached`)
    }
    observeElement($container, attach, {
      name: `${type} embed host`, observers: pageObservers, leading: true, logElement: true,
      onDisconnect: clear,
    })
  }


  function observeLayout() {
    let name = 'layout media query'
    globalObservers.get(name)?.disconnect()

    let mediaQuery = window.matchMedia('(width < 512px)')
    function updateLayout() {
      mobile = mediaQuery.matches
      desktop = !mobile
      configureCss()
      if (currentPagePath) processCurrentPage()
    }

    mediaQuery.addEventListener('change', updateLayout)
    globalObservers.set(name, {
      name,
      disconnect() {
        mediaQuery.removeEventListener('change', updateLayout)
        globalObservers.delete(name)
      },
    })
    updateLayout()
  }

  const observeOverlays = (() => {
    let name = 'portals'
    let checkedFollowingMenus = new WeakSet()
    let observer = null
    let $viewer = null
    /** @type {Map<string, import("./types").Disconnectable>} */
    let mediaViewerObservers = new Map()
    /** @type {Map<Element, () => void>} */
    let hovercards = new Map()
    /** @type {Map<Element, Map<string, import("./types").Disconnectable>>} */
    // Each portal owns a temporary subtree wait; it ends on discovery or close.
    let modalDiscoveryObservers = new Map()
    function clearHovercards() {
      for (let cleanup of hovercards.values()) cleanup()
      hovercards.clear()
    }

    function tweetPath($items, id) {
      let focusedId = /^urt:conversation:(\d+)(?::|$)/.exec(id)?.[1]
      if (!focusedId) return ''
      let $focused = $items.map(getTimelineItemContent).find($item => $item.matches(FOCUSED_TWEET_SELECTOR))
      // A media portal's focused permalink can precede the router URL update
      let paths = Array.from($focused?.querySelectorAll('a[href]') || []).map($link => $link.getAttribute('href'))
      paths.push(location.pathname)
      for (let path of paths) {
        let match = /^(\/[a-zA-Z\d_]{1,20}\/status\/(\d+))(?:\/|$)/.exec(path)
        if (match?.[2] == focusedId) return match[1]
      }
      return ''
    }

    function clear() {
      disconnectObservers(mediaViewerObservers, 'modal')
      $viewer = null
    }

    function update() {
      if (!observer) return
      observer.disconnect()
      // Hovercard portals can mount inside a media viewer's portal
      let portals = document.querySelectorAll('[data-base-ui-portal]')
      observer.observe(document.body || document.documentElement, {childList: true})
      for (let $wrapper of document.querySelectorAll('body > .contents')) observer.observe($wrapper, {childList: true})
      dismissPremiumSignupModal()
      let $nextViewer = null
      let nextHovercards = new Set()
      for (let $portal of portals) {
        for (let $parent = $portal.parentElement; $parent && $parent != document.body; $parent = $parent.parentElement) {
          observer.observe($parent, {childList: true})
        }
        observer.observe($portal, {childList: true})
        // Base UI can insert menu contents after their positioning wrapper
        for (let $positioner of $portal.querySelectorAll(':scope > [role="presentation"]')) observer.observe($positioner, {childList: true})
        let $surface = $portal.querySelector('[data-slot="xds-modal-surface"]')
        if ($surface) {
          let waits = modalDiscoveryObservers.get($portal)
          if (waits) disconnectObservers(waits, 'modal')
          modalDiscoveryObservers.delete($portal)
          // Persistent lifecycle checks: detect surface removal/replacement after discovery.
          for (let $parent = $surface.parentElement; $parent && $parent != $portal; $parent = $parent.parentElement) {
            observer.observe($parent, {childList: true})
          }
          if ($surface.matches(MEDIA_VIEWER_SELECTOR())) $nextViewer ||= $surface
        } else if (!modalDiscoveryObservers.has($portal)) {
          let waits = new Map()
          modalDiscoveryObservers.set($portal, waits)
          getElement('[data-slot="xds-modal-surface"]', {
            context: /** @type {HTMLElement} */ ($portal), name: 'modal surface', observers: waits,
          }).then($found => {
            if ($found && observer && modalDiscoveryObservers.get($portal) == waits) update()
          })
        }
        for (let $shell of $portal.querySelectorAll(':scope > [role="presentation"] > [data-base-ui-focusable]')) {
          nextHovercards.add($shell)
          if (!hovercards.has($shell)) hovercards.set($shell, observeAccountHovercard($shell))
        }
        addListRetweetsMenuItem($portal)
        if (currentPageType == 'HomeTimeline') {
          let $following = document.querySelector('[data-pinned-timeline="following"]')
          let $menu = $portal.querySelector('[data-slot="xds-menu-content"]')
          if ($following?.id && $menu?.getAttribute('aria-labelledby') == $following.id && !checkedFollowingMenus.has($menu)) {
            let $recent = /** @type {HTMLElement} */ (Array.from($menu.querySelectorAll('[role="menuitemradio"]')).find($item =>
              $item.querySelector(':scope > span:first-child')?.textContent.trim() == getString('RECENT')))
            if ($recent) {
              checkedFollowingMenus.add($menu)
              if (!userSortedFollowing && $recent.getAttribute('aria-checked') != 'true') $recent.click()
              $menu.addEventListener('click', event => {
                if (!/** @type {Element} */ (event.target)?.closest?.('[role="menuitemradio"]')) return
                userSortedFollowing = true
              }, true)
            }
          }
        }
      }
      for (let [$portal, waits] of modalDiscoveryObservers) {
        if (!$portal.isConnected) {
          disconnectObservers(waits, 'modal')
          modalDiscoveryObservers.delete($portal)
        }
      }
      for (let [$shell, cleanup] of hovercards) {
        if (!nextHovercards.has($shell)) {
          cleanup()
          hovercards.delete($shell)
        }
      }
      if ($nextViewer == $viewer) return
      clear()
      $viewer = $nextViewer
      if (!$viewer) return
      // Timeline discovery follows loading content and Hide/View post panel replacements
      let path = ''
      let processItems = null
      let initialFocused = observeInitialFocusedTweet($viewer, {isCurrent: () => Boolean($viewer?.isConnected)})
      observeTimeline($viewer, {
        observers: mediaViewerObservers,
        isCurrent: () => Boolean($viewer?.isConnected),
        timelineSelector: ':is([id^="urt:conversation:"], [data-cpft-timeline^="urt:conversation:"])',
        onItemsChanged($items, id, changedItems) {
          if ($items.some($item => getTimelineItemContent($item).matches(FOCUSED_TWEET_SELECTOR))) initialFocused.disconnect()
          let idMatch = /^urt:conversation:(\d+)(?::|$)/.exec(id)?.[1]
          let nextPath = tweetPath($items, id) || (idMatch == /\/status\/(\d+)/.exec(path)?.[1] ? path : '')
          if (!nextPath) return
          if (nextPath != path) {
            path = nextPath
            processItems = createIndividualTweetTimelineProcessor(path)
          }
          return processItems($items, id, changedItems)
        },
        onContentChanged() { initialFocused.update() },
        onDisconnect() { initialFocused.disconnect() },
      })
    }

    function observePortals() {
      globalObservers.get(name)?.disconnect()
      observer = observeElement(document.body || document.documentElement, update, name)
      globalObservers.set(name, {name, disconnect() {
        observer?.disconnect()
        observer = null
        clear()
        clearHovercards()
        for (let waits of modalDiscoveryObservers.values()) disconnectObservers(waits, 'modal')
        modalDiscoveryObservers.clear()
        globalObservers.delete(name)
      }})
      update()
    }
    observePortals.refresh = () => {
      clear()
      clearHovercards()
      update()
    }
    return observePortals
  })()

  /** Browser chrome and embed activation follow the native root theme */
  const observeTheme = (() => {
    let name = 'theme'
    /** @type {Map<Element, {original: string, replacement: string}>} */
    let originals = new Map()
    /** @type {Set<HTMLStyleElement>} */
    let embedStyles = new Set()

    function updateEmbeds() {
      let theme = getConfiguredTheme(document.documentElement.getAttribute?.('data-theme'))
      for (let $style of embedStyles) {
        $style.media = 'all'
        $style.textContent = getEmbeddedAccentRules() +
          getFontSizeRules(':host, [data-theme], .light-theme, .dark-theme') +
          (theme ? getEmbeddedThemeRules(theme, document.documentElement.getAttribute?.('data-high-contrast') == 'true') : '') +
          ('')
      }
    }

    function restoreMeta() {
      for (let [$meta, {original, replacement}] of originals) {
        if ($meta.getAttribute('content') == replacement) $meta.setAttribute('content', original)
      }
      originals.clear()
    }

    function observeTheme() {
      globalObservers.get(name)?.disconnect()
      let observer = observeElement(document.documentElement, update, name, {
        attributes: true,
        attributeFilter: ['data-theme', 'data-high-contrast'],
      })
      function update() {
        observer.disconnect()
        restoreMeta()
        let theme = getConfiguredTheme(document.documentElement.getAttribute?.('data-theme'))
        for (let $meta of document.querySelectorAll('meta[name="theme-color"]')) {
          let content = $meta.getAttribute('content')
          let nativeColour = theme?.mode == 'dark' ? /^#(?:000000|050505)$/i : /^#(?:fff|ffffff)$/i
          if (theme && nativeColour.test(content)) {
            let replacement = theme.tokens['--x-bg-primary']
            originals.set($meta, {original: content, replacement})
            $meta.setAttribute('content', replacement)
          }
          observer.observe($meta, {attributes: true, attributeFilter: ['content']})
        }
        observer.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ['data-theme', 'data-high-contrast'],
        })
        if (document.head) observer.observe(document.head, {childList: true})
        updateEmbeds()
      }
      globalObservers.set(name, {name, disconnect() {
        observer.disconnect()
        restoreMeta()
        globalObservers.delete(name)
        updateEmbeds()
      }})
      update()
    }
    observeTheme.addEmbed = ($style) => { embedStyles.add($style); updateEmbeds() }
    observeTheme.removeEmbed = ($style) => { embedStyles.delete($style); $style.remove() }
    return observeTheme
  })()

  function observePageChanges() {
    // Home links include both the desktop logo/navigation and mobile bottom nav
    function onHomeClick(event) {
      if (event.button != 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if (!event.target?.closest?.('a[href="/home"]')) return
      if (separatedTweetsTimelineSelected) {
        if (/^\/home\/?$/.test(location.pathname)) selectHomeTimeline(false)
        else separatedTweetsTimelineSelected = false
      }
    }
    document.addEventListener('click', onHomeClick, true)
    globalObservers.set('Home navigation', {
      name: 'Home navigation',
      disconnect() {
        document.removeEventListener('click', onHomeClick, true)
        globalObservers.delete('Home navigation')
      },
    })

    let $title = null
    observeElement(document.head || document.documentElement, () => {
      let $nextTitle = document.querySelector('head > title')
      if ($nextTitle == $title) return
      globalObservers.get('page title')?.disconnect()
      $title = $nextTitle
      if (!$title) return
      observeElement($title, () => {
        onTitleChange(document.title)
      }, {
        leading: true,
        name: 'page title',
        observers: globalObservers,
      }, {childList: true, characterData: true, subtree: true})
    }, {
      leading: true,
      name: 'title element',
      observers: globalObservers,
      onDisconnect() {
        globalObservers.get('page title')?.disconnect()
        $title = null
      },
    })

    // Main replacement occurs along the app's ancestor chain
    let name = 'page content'
    globalObservers.get(name)?.disconnect()
    let $main = document.querySelector('main')
    let observer = observeElement(document.documentElement, update, name)
    function update() {
      observer.disconnect()
      let $nextMain = document.querySelector('main')
      // Before main mounts, its future parent can be anywhere in the app shell
      observer.observe(document.documentElement, {childList: true, ...(!$nextMain && {subtree: true})})
      for (let $el = $nextMain?.parentElement; $el && $el != document.documentElement; $el = $el.parentElement) {
        observer.observe($el, {childList: true})
      }
      configureRedirects()
      if (currentPageType == 'QuoteTweets' || currentPageType == 'TweetEngagement') tweakTweetEngagementPage()
      if ($nextMain == $main) return
      $main = $nextMain
      if ($main) onTitleChange(document.title, {force: true})
    }
    globalObservers.set(name, {name, disconnect: () => observer.disconnect()})
    update()
  }
  //#endregion

  //#region CSS
  /** @param {string} selector */
  function getFontSizeRules(selector) {
    let scale = {xSmall: '0.9', small: '0.95', large: '1.1', xLarge: '1.2'}['default']
    return scale ? getThemeTokenRules(selector, {'--x-font-scale': scale}) : ''
  }

  /** @returns {import("./types").XTheme | null} */
  function getConfiguredTheme(mode) {
    return null
  }

  function getEmbeddedAccentRules() {
    return getThemeTokenRules(':host, [data-theme], .light-theme, .dark-theme',
      Object.fromEntries(EMBED_ACCENT_TOKENS.map(token =>
        [token, `var(--cpft-embed-${token.slice(4)})`])))
  }

  /** @param {boolean} following */
  function getFollowButtonSelector(following) {
    let labels = locales[lang] || locales.en
    // English is also needed when a native catalog falls back to its source keys
    let templates = following
      ? [labels.UNFOLLOW_USER, labels.FOLLOWING_USER, locales.en.UNFOLLOW_USER, locales.en.FOLLOWING_USER]
      : [labels.FOLLOW_USER, labels.FOLLOW_BACK_USER, locales.en.FOLLOW_USER, locales.en.FOLLOW_BACK_USER]
    let selectors = []
    for (let template of new Set(templates)) {
      if (!template) continue
      let [prefix, suffix] = template.split('{screenName}')
      if (suffix == null) continue
      // Following opens a confirmation dialog even where Follow/Following translations overlap
      let state = following ? '[aria-haspopup="dialog"]' : ':not([aria-haspopup])'
      let label = (prefix ? `[aria-label^=${JSON.stringify(prefix)}]` : '') +
        (suffix ? `[aria-label$=${JSON.stringify(suffix)}]` : '')
      selectors.push(`span.inline-grid > button[data-slot="xds-button"]${state}${label}`)
    }
    return `:is(${selectors.join(', ')})`
  }

  function getPageAccentRules() {
    // Resolve the app accent here so embed defaults cannot turn it blue again
    return getThemeTokenRules(':root', Object.fromEntries(EMBED_ACCENT_TOKENS.map(token =>
      [`--cpft-embed-${token.slice(4)}`, `var(${token})`])))
  }

  /** @param {import("./types").XTheme} theme */
  function getPageThemeRules(theme) {
    let root = `:root[data-theme="${theme.mode}"]`
    let nested = `:is([data-theme="${theme.mode}"], .${theme.mode}-theme)`
    let highContrastRoot = `${root}[data-high-contrast="true"]`
    return getThemeRules(`${root}, ${root} ${nested}`, theme) + `
      ${root}, ${root} body { background-color: var(--x-bg-primary) !important; }
    ` + getThemeTokenRules(`${highContrastRoot}, ${highContrastRoot} ${nested}`, theme.highContrastTokens)
  }

  const configureCss = (() => {
    /** @type {HTMLStyleElement} */
    let $style
    let premium = null
    let workExperience = null

    function configureCss() {
      premium = viewerHasPremium()
      workExperience = viewerCanAddWorkExperience()

      /** @type {string[]} */
      let cssRules = [getPageAccentRules(), getFontSizeRules(':root'), `
        .cpft-unavailable-content, .cpft-unavailable-tweet { display: none !important; }
        .cpft-hovercard-account-location { order: 1; min-height: 1lh; }
        .cpft-interaction-links {
          display: flex;
          flex-wrap: wrap;
          gap: 8px 20px;
          margin-top: 6px;
          padding: 14px 0;
          border-top: 1px solid var(--x-border-divider);
          border-bottom: 1px solid var(--x-border-divider);
        }
        .cpft-interaction-links a { color: inherit; text-decoration: none; }
        .cpft-interaction-links a:hover { text-decoration: underline; }
        :is([id^="urt:"], [data-cpft-timeline^="urt:"]) > ul > li[data-index]:has(> :is(.HiddenAd, .HiddenTweet)):not(:has(> :not(.HiddenAd, .HiddenTweet))) {
          height: 1px !important;
          min-height: 1px !important;
          overflow: hidden !important;
        }
        :is([id^="urt:"], [data-cpft-timeline^="urt:"]) > ul > li[data-index] > :is(.HiddenAd, .HiddenTweet) {
          display: none !important;
        }
      `]
      /** @type {string[]} */
      let hideCssSelectors = [
        // Mobile account-menu app promotion
        '[role="dialog"]:has(nav a[href="/logout"]) > div:not(:has(nav)):has([data-icon="icon-logo-x"]):has(button [data-icon="icon-close-md"])',
      ]

      cssRules.push(`
        [data-cpft-media-grid-frame] {
          height: auto !important;
          padding-bottom: 0 !important;
        }
        [data-cpft-media-grid-layer] {
          position: static !important;
        }
        [data-cpft-media-grid-carousel], [data-cpft-media-grid-wrap] {
          height: auto !important;
          margin: 0 !important;
          --x-carousel-bleed-start: 0px;
          --x-carousel-bleed-end: 0px;
        }
        [data-cpft-media-grid-container] > [aria-hidden="true"],
        [data-cpft-media-grid-carousel] > :not([data-cpft-media-grid-wrap]) {
          display: none !important;
        }
        [data-cpft-media-grid] {
          display: grid !important;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          grid-template-rows: repeat(2, minmax(0, 1fr));
          gap: 2px !important;
          aspect-ratio: 16 / 9;
          width: 100% !important;
          height: auto !important;
          padding: 0 !important;
          overflow: hidden !important;
          border: 1px solid var(--x-border-normal);
          border-radius: var(--radius-md, 12px);
          scroll-snap-type: none !important;
        }
        [data-cpft-media-grid] > * {
          grid-column: span 2;
          position: relative;
          min-width: 0 !important;
          min-height: 0 !important;
          width: auto !important;
          height: 100% !important;
          aspect-ratio: auto !important;
          border: 0 !important;
          border-radius: 0 !important;
        }
        [data-cpft-media-grid]:is([data-cpft-media-grid="2"], [data-cpft-media-grid="3"], [data-cpft-media-grid="4"]) {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        [data-cpft-media-grid]:is([data-cpft-media-grid="2"], [data-cpft-media-grid="3"], [data-cpft-media-grid="4"]) > * {
          grid-column: auto;
        }
        [data-cpft-media-grid="2"] { grid-template-rows: minmax(0, 1fr); }
        [data-cpft-media-grid="3"] > :first-child { grid-row: span 2; }
        [data-cpft-media-grid="5"] > :nth-child(-n+2) { grid-column: span 3; }
        [data-cpft-media-grid]:not([data-cpft-media-grid-expanded]) > :nth-child(n+7) {
          display: none !important;
        }
        [data-cpft-media-grid-expanded] {
          aspect-ratio: auto;
          grid-template-rows: none;
        }
        [data-cpft-media-grid-expanded] > * {
          height: auto !important;
          aspect-ratio: 32 / 27 !important;
        }
        [data-cpft-media-grid] a[href*="/photo/"] {
          display: block;
          width: 100%;
          height: 100%;
        }
        [data-cpft-media-grid] > * [style*="aspect-ratio"] {
          aspect-ratio: auto !important;
          height: 100% !important;
        }
        [data-cpft-media-grid] img[src*="pbs.twimg.com/media/"] {
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
        }
        [data-cpft-media-grid-more] {
          position: absolute;
          inset: 0;
          z-index: 1;
          display: grid;
          place-items: center;
          width: 100%;
          border: 0;
          padding: 0;
          background: rgb(0 0 0 / 50%);
          color: white;
          font: inherit;
          font-size: 24px;
          font-weight: bold;
          cursor: pointer;
        }
        [data-cpft-media-grid-more]:hover { background: rgb(0 0 0 / 60%); }
        [data-cpft-media-grid-more]:focus-visible { outline: 2px solid white; outline-offset: -4px; }
      `)

      for (let mode of ['light', 'dark']) {
        let theme = getConfiguredTheme(mode)
        if (theme) cssRules.push(getPageThemeRules(theme))
      }

      let fullWidthPages = ':not(:is(.Search, .Chat, .Calls, .Grok, .ImmersiveMediaViewer))'
      if (desktop) {
        let main = `body${fullWidthPages} main`
        let grid = `body${fullWidthPages} div:has(> main)`
        // Timelines and their loading skeletons share this width token
        cssRules.push(`
          ${main} {
            --x-timeline-max-width: none !important;
            max-width: none !important;
          }
          ${grid} {
            grid-template-columns: minmax(0, 1fr) !important;
          }
        `)
        hideCssSelectors.push(`${main} + aside`)
      }

      cssRules.push(`
        [data-slot="xds-menu-content"] :is([role="menuitem"], [role="menuitemradio"], [role="menuitemcheckbox"]) {
          font-weight: var(--font-weight-normal,400) !important;
        }
      `)

      if (hasSeparatedTweetsTimeline()) {
        cssRules.push(`
          body.HomeTimeline header[data-page-header] [role="tablist"]:has(> #cpftSeparatedTweetsTab) > :is([data-pinned-timeline-indicator], [data-cpft-timeline-indicator]) {
            left: var(--cpft-active-tab-left, var(--active-tab-left)) !important;
            width: var(--cpft-active-tab-width, var(--active-tab-width)) !important;
          }
          [role="tablist"] > [data-cpft-timeline-indicator] {
            position: absolute;
            bottom: 0;
            height: 3px;
            border-radius: 9999px;
            pointer-events: none;
            background-color: var(--x-fg-primary);
            transition: left 200ms cubic-bezier(.4,0,.2,1), width 200ms cubic-bezier(.4,0,.2,1);
          }
          [role="tablist"]:has(> [data-cpft-timeline-indicator]) > ${TAB_UNDERLINE_SELECTOR} {
            visibility: hidden !important;
          }
          @media (prefers-reduced-motion: reduce) {
            [role="tablist"] > [data-cpft-timeline-indicator] { transition: none; }
          }
          .cpft-separated-tweets-selected [data-pinned-timeline][data-active] {
            color: var(--x-fg-secondary) !important;
          }
        `)
      }

      let bottomNav = MOBILE_NAV_SELECTOR
      let bottomNavItems = `${bottomNav} > div`
      let navItems = ':is(nav:has(> a[href="/home"]), [role="dialog"]:has(nav a[href="/logout"]) nav, [data-slot="xds-menu-content"]) a'
      let sidebarContents = 'main + aside > div > div'
      let sidebarSections = `${sidebarContents} > section`
      // Promoted trends share a timeline row with ordinary trends
      hideCssSelectors.push(`${sidebarSections} [data-navigation-stop]:has([data-icon="icon-promoted-square-fill"])`)
      {
        let follow = getFollowButtonSelector(false)
        // Native hover/focus applies the destructive Unfollow state
        let following = `${getFollowButtonSelector(true)}:not(.bg-btn-destructive)`
        let colour = 'var(--x-fg-primary)'
        cssRules.push(`
          ${follow} {
            background-color: transparent !important;
            border-color: ${'var(--x-border-normal)'} !important;
            color: ${colour} !important;
          }
          ${follow}:hover {
            background-color: ${'var(--x-btn-ghost-hover)'} !important;
          }
          ${follow}:active {
            background-color: ${'var(--x-btn-ghost-pressed)'} !important;
          }
          ${following} {
            background-color: ${'var(--x-btn-primary)'} !important;
            border-color: ${'var(--x-btn-primary)'} !important;
            color: ${'var(--x-fg-inverted)'} !important;
          }
        `)
      }
      if (desktop) {
        let accountSwitcher = `${DESKTOP_NAV_CONTAINER_SELECTOR} [data-slot="xds-menu-trigger"]:has(.x-avatar)`
        hideCssSelectors.push(
          `${accountSwitcher} > :first-child`,
          `${accountSwitcher} > :last-child > :first-child`,
        )
        cssRules.push(`
          ${accountSwitcher} {
            width: max-content !important;
            margin-inline-start: auto !important;
          }
          ${accountSwitcher} > :last-child {
            flex: none !important;
            opacity: 1 !important;
            translate: none !important;
            overflow: visible !important;
          }
        `)
      }
      let relevantPeopleSection = 'section:has(> div > [data-href] .x-avatar):not(:has([data-who-to-follow]))'
      let relevantPeople = `${sidebarContents} > ${relevantPeopleSection}`

      hideCssSelectors.push(`${navItems}[href^="https://ads.x.com/"]`)
      hideCssSelectors.push(`${navItems}[href^="/i/premium-business"]`)
      hideCssSelectors.push(desktop ? '#sidebar-compose-post' : 'button[data-compose-fab="true"]')
      hideCssSelectors.push(`${navItems}[href="/i/connect_people"]`)
      hideCssSelectors.push(`${navItems}[href="/i/jf/creators/studio"]`)
      {
        let editProfile = '[role="dialog"][data-slot="xds-modal-surface"]:has([data-edit-profile-bar])'
        hideCssSelectors.push(
          // Imagine edit links on Tweet images, including media viewers
          'a[data-slot="xds-button"][href^="https://grok.com/imagine"]',
          // Profile banner edit action
          `${editProfile} button:has([data-icon="icon-photo-edit"])`,
          // Profile photo promotion
          `${editProfile} .bg-secondary:has(> button [data-icon="icon-photo-edit"])`,
        )
      }
      if (hasSeparatedTweetsTimeline()) {
        let following = '[data-pinned-timeline="following"]'
        following = `:is(.cpft-separated-tweets-selected ${following}, ${following}:not([data-active]))`
        hideCssSelectors.push(
          `${following} [class~="group-data-active/tab:w-4"]`,
          `${following} .w-4:has([data-icon="icon-chevron-down-md"])`,
          `${following} span:has(> [data-icon="icon-chevron-down-md"])`,
        )
        cssRules.push(`
          ${following} :is([class~="group-data-active/tab:pe-2"], .pe-2) {
            padding-inline-end: 0 !important;
          }
          ${following} [class~="transition-[translate]"] {
            translate: none !important;
          }
        `)
      }
      if (desktop) {
        hideCssSelectors.push('[data-slot="xds-dock-window"]:has(> [data-slot="xds-dock-launcher"] [data-icon="icon-chat"])')
      }
      hideCssSelectors.push('main [role="status"]:has(button[aria-keyshortcuts="."])')
      hideCssSelectors.push(
        'body.Explore main > div > :not(:first-child)',
        'body.Explore main > div > :first-child > :not(:has(form[role="search"]))',
        'body.Explore main > div > :first-child a[href="/settings/explore"]',
      )
      // Keep Explore's search row visible in both layouts
      cssRules.push('body.Explore main > div > :first-child > :has(form[role="search"]) { display: flex !important; }')
      hideCssSelectors.push(
        // Navigation/menu entry
        `${navItems}[href^="/i/premium_sign_up"]`,
        // Settings category
        `${SETTINGS_MODAL_SELECTOR} nav a[href^="/i/premium_sign_up"]`,
        // Page-header button
        'header[data-page-header] a[data-slot="xds-button"][href^="/i/premium_sign_up"]',
        // Sidebar module
        `${sidebarContents} > :is(section, [role="complementary"]):has(a[href^="/i/premium_sign_up"])`,
        // Inline upgrade callout
        '[data-slot="xds-callout"]:has(a[href^="/i/premium_sign_up"])',
        '.mx-4.my-3:has([data-slot="xds-callout"] a[href^="/i/premium_sign_up"])',
        // Own-Tweet analytics upsell
        'article .bg-secondary:has(a[href="/i/account_analytics"])',
        // Profile Get verified button
        'body.Profile main a[data-slot="xds-button"][href^="/i/premium_sign_up"]',
      )
      if (premium === false) {
        let ownTweetMenu = '[data-slot="xds-menu-content"]:has([data-icon="icon-trashcan"]):has([data-icon="icon-pin"])'
        hideCssSelectors.push(
          // Highlight action in an own-tweet menu
          `${ownTweetMenu} [data-slot="xds-menu-item"]:has([data-icon="icon-sparkles"])`,
          // Edit action in an own-tweet menu
          `${ownTweetMenu} [data-slot="xds-menu-item"]:has([data-icon="icon-edit-line"])`,
          // Add to Folder action in the bookmark confirmation toast
          '[data-sonner-toast]:has(use[href="#icon-bookmark"]) button[data-slot="xds-button"]',
        )
      }
      // Work experience is a premium upsell if you don't have acccess to it
      if (workExperience === false) {
        hideCssSelectors.push(
          // Own-profile entry point
          'body.Profile main span:has(> a[href="/settings/profile?work_role=new"])',
          // Profile editor
          '[role="dialog"][data-slot="xds-modal-surface"]:has([data-edit-profile-bar]) div:has(> .border-dashed > button [data-icon="icon-briefcase"])',
        )
      }
      hideCssSelectors.push('[data-engagement-action="share"]')
      hideCssSelectors.push(
        // Subscriber account badge
        'svg[data-icon="icon-superfollow-fill"]',
        // Subscribe link/button
        'a[href$="/creator-subscriptions/subscribe"]',
        // Subscriptions count in profiles and hovercards, and follow-list tab
        'a[href$="/creator-subscriptions/subscriptions"]',
        // Standalone profile action wrapper (wide or compact)
        '.cpft-subscribe-action',
        // Profile Subs tab
        'body.Profile main [role="tablist"] > a[role="tab"][href$="/subs"]',
        // Connect Creators for you tab
        '[role="tab"][href="/i/connect_people?is_creator_only=true"]',
        // Subscribe menu item
        '[data-slot="xds-menu-item"]:has([data-icon="icon-superfollow"])',
      )
      hideCssSelectors.push('body.FollowList main [role="tablist"] > a[role="tab"][href$="/verified_followers"]')
      if (desktop) {
        let keepRelevantPeople = ''
        let keepSearchFilters = ':not(body.Search section:has(a[href^="/search-advanced"]))'
        hideCssSelectors.push(`${sidebarContents} > :not(:has(form[role="search"]))${keepSearchFilters}${keepRelevantPeople}`)
      }
      if (desktop) {
        hideCssSelectors.push(`${navItems}[href="/i/spaces/start"]`)
      }
      hideCssSelectors.push(
        '[data-cpft-focused-timestamp] > a[href$="/analytics"]',
        '[data-cpft-focused-timestamp] > [aria-hidden="true"]:has(+ a[href$="/analytics"])',
        // Empty engagement bars omit role="group"
        'div:has(> a.x-engagement-button[href$="/analytics"])',
        '[role="group"] > div:has(> a[href$="/analytics"])',
      )
      hideCssSelectors.push(`${FOCUSED_TWEET_SELECTOR}:has(.cpft-interaction-links) > article a[href$="/quotes"]:has([data-icon="icon-chevron-right-sm"])`)
      {
        // Subgrid places the domain in the image footer without moving React-owned links
        let card = 'article div:has(> a[href^="https://t.co/"][target="_blank"]:first-child:nth-last-child(2) > div > img[src*="/card_img/"]):has(> a:first-child > div.absolute > div > div):has(> a[href^="https://t.co/"][target="_blank"]:last-child > div)'
        cssRules.push(`
          ${card} {
            display: grid !important;
            grid-template-columns: minmax(0, 1fr);
            grid-template-rows: auto auto auto;
            gap: 0 !important;
          }
          ${card} > a:first-child {
            display: grid !important;
            grid-column: 1;
            grid-row: 1 / 4;
            grid-template-rows: subgrid;
            background: var(--x-bg-primary) !important;
          }
          ${card} > a:first-child > div:first-child {
            grid-row: 1;
          }
          ${card} > a:first-child > div.absolute {
            grid-row: 3;
            position: static !important;
            padding: 0 14px 14px;
            min-width: 0;
          }
          ${card} > a:first-child > div.absolute > div {
            display: block !important;
            height: auto !important;
            max-width: none !important;
            background: transparent !important;
            padding: 0 !important;
            border-radius: 0 !important;
          }
          ${card} > a:first-child > div.absolute > div > div {
            display: block !important;
            font-size: inherit !important;
            line-height: inherit !important;
            color: var(--x-fg-primary) !important;
            -webkit-line-clamp: unset !important;
            white-space: normal;
          }
          ${card} > a:last-child {
            grid-column: 1;
            grid-row: 2;
            align-self: end;
            margin: 14px 14px 2px;
            z-index: 1;
          }
          ${card} > a:last-child > div {
            font-size: inherit !important;
            line-height: inherit !important;
          }
        `)
      }
      hideCssSelectors.push(
        // Hide the quoted Tweet
        'body.QuoteTweets main [data-slot="embedded-tweet-frame"]',
        // Hide the photo in "Post photo" QTs
        'body.QuoteTweets main [data-href] > article div:has(+ [class~="@container"]) > div:has(a[href*="/status/"]:not([data-engagement-action="media"]))',
      )

      if (hideCssSelectors.length > 0) {
        cssRules.push(`
          ${hideCssSelectors.join(',\n')} {
            display: none !important;
          }
        `)
      }

      let css = cssRules.map(dedent).join('\n')
      if (!css) {
        $style?.remove()
        $style = null
      } else if ($style == null) {
        $style = addStyle(css)
      } else {
        $style.textContent = css
      }
    }
    configureCss.refreshPremium = () => {
      if (premium !== viewerHasPremium() || workExperience !== viewerCanAddWorkExperience()) configureCss()
    }
    return configureCss
  })()
  //#endregion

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

  //#region Tweet functions
  /**
   * Owns grids for the Tweets currently mounted in one timeline or loading card.
   * @param {Element} $container
   * @param {string} timelineId
   * @param {{isCurrent?: () => boolean}} options
   */
  function createTweetMediaGrid($container, timelineId, {isCurrent = syncPageUrl} = {}) {
    let selector = CAROUSEL_SELECTOR
    let records = new Map()
    let rows = new Map()
    let expanded = new Set()
    let pending = new Set()
    let frame = null
    let scope = null

    function clear($carousel) {
      let record = records.get($carousel)
      if (!record) return
      record.button?.remove()
      for (let [$element, attribute] of record.tags) $element.removeAttribute(attribute)
      record.scroller.removeAttribute('data-cpft-media-grid-expanded')
      records.delete($carousel)
    }

    function update($carousel) {
      if (!$carousel.isConnected || !$carousel.matches(selector) || !$carousel.closest('article')) {
        clear($carousel)
        return
      }
      let $scroller = $carousel.querySelector('.overflow-x-auto')
      let $wrap = $scroller?.parentElement
      let $layer = $carousel.parentElement
      let $frame = $layer?.parentElement
      let $container = $frame?.parentElement
      let items = Array.from($scroller?.children || [])
      let links = items.map($item => $item.querySelector('a[href*="/photo/"]'))
      let paths = links.map($link => $link?.getAttribute('href') || '')
      let media = paths.map(path => /^(\/[a-zA-Z\d_]{1,20}\/status\/\d+)\/photo\/(\d+)(?:[?#]|$)/.exec(path))
      if (items.length < 2 || !$frame?.style.paddingBottom || $wrap?.parentElement != $carousel ||
          media.some((match, i) => !match || match[1] != media[0]?.[1] || Number(match[2]) != i + 1) ||
          items.some($item => $item.querySelector('video'))) {
        clear($carousel)
        return
      }
      // Use native dimensions: measuring overflow after applying the grid would make it toggle itself off
      let heightRatio = Number(/([\d.]+)%/.exec($frame.style.paddingBottom)?.[1]) / 100
      let totalAspectRatio = items.reduce((total, $item) => {
        let [width, height = 1] = $item.style.aspectRatio.split('/').map(Number)
        return total + width / height
      }, 0)
      // Allow for rounding in the native percentage and aspect ratios
      if (!(heightRatio * totalAspectRatio > 1.0001)) {
        clear($carousel)
        return
      }
      let signature = paths.join('\n')
      let record = records.get($carousel)
      if (record && (record.signature != signature || record.scroller != $scroller || record.container != $container)) {
        clear($carousel)
        record = null
      }
      if (!record) {
        let tags = [
          [$scroller, 'data-cpft-media-grid'],
          [$wrap, 'data-cpft-media-grid-wrap'],
          [$carousel, 'data-cpft-media-grid-carousel'],
          [$layer, 'data-cpft-media-grid-layer'],
          [$frame, 'data-cpft-media-grid-frame'],
          [$container, 'data-cpft-media-grid-container'],
        ]
        record = {signature, scroller: $scroller, container: $container, tags, expanded: expanded.has(signature), button: null}
        records.set($carousel, record)
        for (let [$element, attribute] of tags) $element.setAttribute(attribute, '')
        $scroller.setAttribute('data-cpft-media-grid', String(Math.min(items.length, 6)))
        if (record.expanded) $scroller.setAttribute('data-cpft-media-grid-expanded', '')
      }
      if (record.expanded || items.length <= 6) return
      if (record.button?.parentElement == items[5]) return
      record.button?.remove()
      let $button = document.createElement('button')
      $button.type = 'button'
      $button.setAttribute('data-cpft-media-grid-more', '')
      $button.setAttribute('aria-expanded', 'false')
      $button.textContent = `+${Intl.NumberFormat(lang).format(items.length - 6)}`
      $button.setAttribute('aria-label', `${getString('SHOW')} ${$button.textContent}`)
      items[5].appendChild($button)
      record.button = $button
    }

    function processItem($item) {
      let carousels = new Set($item.querySelectorAll(selector))
      for (let $carousel of rows.get($item) || []) if (!carousels.has($carousel)) clear($carousel)
      for (let $carousel of carousels) update($carousel)
      rows.set($item, carousels)
    }

    function observeItems() {
      for (let $item of rows.keys()) observer.observe($item, {childList: true, subtree: true})
    }

    function flush() {
      frame = null
      if (!isCurrent()) return
      observer.disconnect()
      for (let $item of pending) if (rows.has($item) && $container.contains($item)) processItem($item)
      pending.clear()
      observeItems()
    }

    function queueItems(mutations) {
      for (let mutation of mutations) {
        let $item = mutation.target
        while ($item && !rows.has($item)) $item = $item.parentElement
        if ($item) pending.add($item)
      }
    }
    let observer = new MutationObserver(mutations => {
      queueItems(mutations)
      if (pending.size && frame == null) frame = requestAnimationFrame(flush)
    })
    function onClick(event) {
      let $button = event.target?.closest?.('[data-cpft-media-grid-more]')
      if (!$button || event.button != 0) return
      let $carousel = $button.closest(selector)
      let record = records.get($carousel)
      if (!record || record.button != $button) return
      event.preventDefault()
      event.stopImmediatePropagation()
      record.expanded = true
      expanded.add(record.signature)
      record.scroller.setAttribute('data-cpft-media-grid-expanded', '')
      if (document.activeElement == $button) {
        let $nextPhoto = /** @type {HTMLElement} */ (record.scroller.children[6]?.querySelector('a[href*="/photo/"]'))
        $nextPhoto?.focus({preventScroll: true})
      }
      $button.remove()
      record.button = null
    }
    $container.addEventListener('click', onClick, true)
    return {
      update($items, changedItems) {
        queueItems(observer.takeRecords())
        observer.disconnect()
        let nextScope = timelineId.startsWith('urt:home:following:') ? separatedTweetsTimelineSelected : false
        let scopeChanged = scope != nextScope
        if (scopeChanged) {
          for (let $carousel of records.keys()) clear($carousel)
          expanded.clear()
          scope = nextScope
        }
        let mounted = new Set($items)
        for (let [$item, carousels] of rows) {
          if (mounted.has($item)) continue
          for (let $carousel of carousels) clear($carousel)
          rows.delete($item)
          pending.delete($item)
        }
        for (let $item of $items) {
          if (!scopeChanged && rows.has($item) && !changedItems.has($item) && !pending.has($item)) continue
          if (!rows.has($item) && !$item.querySelector('article')) continue
          processItem($item)
        }
        pending.clear()
        if (frame != null) cancelAnimationFrame(frame)
        frame = null
        observeItems()
      },
      disconnect() {
        observer.disconnect()
        $container.removeEventListener('click', onClick, true)
        if (frame != null) cancelAnimationFrame(frame)
        for (let $carousel of records.keys()) clear($carousel)
        rows.clear()
        pending.clear()
        expanded.clear()
      },
    }
  }

  /** @param {Element} $item */
  function clearUnavailableTweetContent($item) {
    $item.classList.remove('cpft-unavailable-tweet')
    for (let $content of $item.querySelectorAll('.cpft-unavailable-content, .cpft-unavailable-tweet')) {
      $content.classList.remove('cpft-unavailable-content', 'cpft-unavailable-tweet')
    }
  }

  /**
   * Reply groups follow their initial reply - focused tweets and ancestors stay visible.
   * @returns {import("./types").XwebTimelineProcessor}
   */
  function createIndividualTweetTimelineProcessor(tweetPath = currentPagePath) {
    let readState = createConversationStateReader()
    let focusedId = /\/status\/(\d+)/.exec(tweetPath)?.[1]
    // Keep the focus boundary while virtual scrolling unmounts its row
    /** @type {number | null} */
    let focusedIndex = null
    let $timeline = null
    let timelineId = ''
    let op = /^\/([a-zA-Z\d_]{1,20})\/status\//.exec(tweetPath)?.[1]?.toLowerCase()
    let classifications = new WeakMap()
    let $observedCard = null
    let focusedTargets = null
    let cleanupFocused = null
    let focusedObserver = null
    function cleanup() {
      focusedObserver?.disconnect()
      focusedObserver = null
      $observedCard = null
      cleanupFocused?.()
      cleanupFocused = null
      focusedTargets = null
    }

    function updateFocused() {
      let $article = $observedCard.querySelector(':scope > article')
      if ($article && !$observedCard.matches(FOCUSED_TWEET_SELECTOR)) return cleanup()
      let $time = getFocusedTweetTimestamp($observedCard, tweetPath)
      let $actions = getFocusedTweetActions($observedCard)
      if (focusedTargets && focusedTargets.$article == $article &&
          focusedTargets.$time == $time && focusedTargets.$actions == $actions) return
      cleanupFocused?.()
      focusedTargets = {$article, $time, $actions}
      cleanupFocused = $article ? tweakFocusedTweet($observedCard, tweetPath, readState) : null
    }

    /** @type {Record<string, import("./types").TimelineItemType>} */
    let replyTypes = {
      '#icon-verified-premium-color': 'BLUE_REPLY',
      '#icon-verified-business-color': 'BUSINESS_REPLY',
      '#icon-verified-government-color': 'GOVERNMENT_REPLY',
    }
    return function processIndividualTweetTimelineItems($items, id, changedItems) {
      let processed = 0
      let $nextTimeline = $items[0]?.closest(':is([id^="urt:conversation:"], [data-cpft-timeline^="urt:conversation:"])')
      let nextTimelineId = getTimelineId($nextTimeline)
      let matchesConversation = /^urt:conversation:(\d+)(?::|$)/.exec(nextTimelineId)?.[1] == focusedId
      if ($nextTimeline && ($nextTimeline != $timeline || nextTimelineId != timelineId)) {
        $timeline = $nextTimeline
        timelineId = nextTimelineId
        focusedIndex = null
      }
      let $focused = $items.map(getTimelineItemContent).find($item => $item.matches(FOCUSED_TWEET_SELECTOR))
      if ($focused) {
        let index = Number($focused.closest('li[data-index]').getAttribute('data-index'))
        focusedIndex = Number.isInteger(index) && index >= 0 ? index : null
      }
      let ids = new Set(focusedId ? [focusedId] : [])
      for (let $item of $items) {
        let $content = getTimelineItemContent($item)
        let path = $content.getAttribute('data-href') || $content.children[0]?.getAttribute('data-href') || ''
        let id = /\/status\/(\d+)/.exec(path)?.[1]
        if (id) ids.add(id)
      }
      let state = null
      let opId = state?.authors.get(focusedId)?.id
      for (let $item of $items) {
        let cached = classifications.get($item)
        let changed = !cached || changedItems.has($item)
        if (changed) {
          cached = {type: getTimelineItemType($item, true)}
          classifications.set($item, cached)
        }
        let type = cached.type
        if (type == 'DISCOVER_MORE' || type == 'WHO_TO_FOLLOW') {
          if (!changed) continue
          processed++
          $item.removeAttribute('data-item-type')
          $item.classList.remove('HiddenAd')
          $item.classList.toggle('HiddenTweet', type == 'DISCOVER_MORE' ? true : true)
          if (type == 'DISCOVER_MORE') {
            for (let $tweet of $item.querySelectorAll('[data-href]:has(> article)')) {
              $tweet.classList.toggle('cpft-unavailable-tweet', processUnavailableTweetContent($tweet))
            }
          }
          continue
        }
        // Continuations, including OP replies, share the initial reply's hide decision
        let $content = getTimelineItemContent($item)
        let $tweet = $content.hasAttribute('data-href') || type == 'FOCUSED_TWEET' ? $content :
          type == 'THREAD' || $content.children.length == 1 ? getTimelineItemContent($content.children[0]) : null
        if (changed) {
          cached.tweetType = type == 'THREAD' ? getTweetType($tweet) : type
          cached.unavailable = processUnavailableTweetContent($item, $tweet || $item)
          cached.isAi = false
        }
        processTweet($item, cached, $tweet, changed)
      }

      // Keep watching the same card if replies arrive while its article is being replaced
      if (!$focused && $observedCard && $items.some($item => $item.contains($observedCard))) {
        $focused = $observedCard
      }
      if ($focused != $observedCard) {
        cleanup()
        if ($focused) {
          $observedCard = $focused
          focusedObserver = observeElement($focused, () => {
            if ($observedCard == $focused && $focused.isConnected && syncPageUrl()) updateFocused()
          }, 'focused tweet content')
        }
      }
      if ($focused) updateFocused()
      return {processed, cleanup}

      function processTweet($item, cached, $tweet, changed) {
        let type = cached.tweetType
        let unavailable = cached.unavailable
        let match = /^\/([a-zA-Z\d_]{1,20})\/status\/(\d+)/.exec($tweet?.getAttribute('data-href') || '')
        let author = match?.[1]?.toLowerCase()
        let user = state?.authors.get(match?.[2])
        let isOp = author == op || (opId != null && user?.id == opId)
        let isUser = state && ((user?.id != null && user.id == state.viewer.id) ||
          (author && author == state.viewer.screenName?.toLowerCase()))
        let index = Number($item.closest('li[data-index]').getAttribute('data-index'))
        // VerticalConversation wraps replies - ancestors and the focus are individual cards
        let $content = getTimelineItemContent($item)
        let replyGroup = Boolean(matchesConversation && !$item.hasAttribute('data-href') &&
          ($content.hasAttribute('data-href') || $content.children[0]?.matches('[data-href]:has(> article)')))
        let reply = focusedIndex != null ? index > focusedIndex : replyGroup
        let context = JSON.stringify([reply, isOp, isUser, user])
        if (!changed && cached.context == context) return
        cached.context = context
        processed++
        let isAi = cached.isAi
        let own = isUser || (false)
        let hidden = unavailable && reply
        hidden ||= type == 'PREMIUM_UPSELL'
        hidden ||= false

        // Exempt ancestors/focus and groups whose initial reply is by OP/self
        if (reply && author && !isOp && !isUser && ['TWEET', 'QUOTE_TWEET'].includes(type)) {
          if (user?.verifiedType == 'Business') type = 'BUSINESS_REPLY'
          else if (user?.verifiedType == 'Government') type = 'GOVERNMENT_REPLY'
          else if (user?.blueVerified === true) type = 'BLUE_REPLY'
          else if (user?.blueVerified == null && user?.verifiedType == null) {
            if (cached.badgeType === undefined) {
              cached.badgeType = null
              let $article = $tweet?.querySelector(':scope > article')
              let $header = $article?.querySelector(':is([class~="@container/post"], [class~="@container/post-actions"])')
              for (let $badge of $header?.querySelectorAll('use[href^="#icon-verified-"]') || []) {
                // Match the reply author's badge in its own article
                if ($badge.closest('article') != $article) continue
                let verifiedType = replyTypes[$badge.getAttribute('href')]
                if (verifiedType) {
                  cached.badgeType = verifiedType
                  break
                }
              }
            }
            type = cached.badgeType || type
          }
          if (!hidden && state && user && ['BLUE_REPLY', 'BUSINESS_REPLY', 'GOVERNMENT_REPLY'].includes(type) &&
              shouldHidePremiumReply(type, user, state.viewer)) {
            hidden = true
          }
        }
        $item.removeAttribute('data-item-type');
        // Paid partnerships preserve focus/ancestor context - ad placements always hide
        let ad = type == 'PROMOTED_TWEET' || false
        $item.classList.toggle('HiddenAd', ad)
        $item.classList.toggle('HiddenTweet', hidden)
      }
    };
  }

  /** @param {Element} $item */
  function getTimelineItemContent($item) {
    // Skip single-child layout wrappers without descending into an article
    let $content = $item
    while (!$content.getAttribute('data-href') && $content.children.length == 1) {
      let $child = $content.children[0]
      if ($child.matches?.('article')) break
      if (typeof $child.getAttribute != 'function') break
      $content = $child
    }
    return $content.getAttribute('data-href') || Array.from($content.children).some(
      $child => $child.matches?.('article') || $child.getAttribute?.('data-href'),
    ) ? $content : $item
  }

  /**
   * @param {Element} $item
   * @returns {import("./types").TimelineItemType}
   */
  function getTimelineItemType($item, conversation = currentPageType == 'Tweet') {
    $item = getTimelineItemContent($item)
    if ($item.querySelector(':scope > [data-href]:not(:has(article)) .x-avatar') &&
        ($item.querySelector(':scope > a:is([href="/i/connect_people"], [href^="/i/connect_people?"])') ||
         $item.querySelector(':scope > div:not([data-href]) h2'))) return 'WHO_TO_FOLLOW'
    if (currentPageType == 'Notifications') {
      let $summary = $item.querySelector(':scope > article[aria-labelledby]')
      let $icon = $summary?.querySelector(':scope > div > div > [data-icon]')
      let icon = $icon?.getAttribute('data-icon')
      if (icon == 'icon-person-fill') return 'NOTIFICATION_FOLLOW'
      if (icon == 'icon-lists-fill') return 'NOTIFICATION_LIST'
      if (icon == 'icon-repost-fill') return 'NOTIFICATION_RETWEET'
      if (icon == 'icon-heart-fill') return 'NOTIFICATION_LIKE'
      if (icon == 'icon-notifications-recommendation-color') return 'NOTIFICATION_RECOMMENDATION'
      if ($summary) return 'UNKNOWN'
    }
    if (conversation && $item.matches(FOCUSED_TWEET_SELECTOR)) return 'FOCUSED_TWEET'
    if (conversation && $item.children.length > 1 &&
        $item.children[0].querySelector('h2') && !$item.children[0].querySelector('article') &&
        Array.from($item.children).slice(1).every($tweet => getTweetType($tweet) != null)) return 'DISCOVER_MORE'
    let type = getTweetType($item)
    if (type != null) return type
    // Conversation groups start with a reply, followed by continuations or controls
    if (conversation && !$item.hasAttribute('data-href') && $item.children.length > 0) {
      let replyType = getTweetType($item.children[0])
      if (replyType != null) return $item.children.length > 1 ? 'THREAD' : replyType
    }
    if ($item.children.length > 1 &&
        Array.from($item.children).every($tweet => ['TWEET', 'QUOTE_TWEET'].includes(getTweetType($tweet)))) {
      return 'THREAD'
    }
    if (!$item.querySelector('article')) {
      if ($item.querySelector('a:is([href^="/i/premium_sign_up"], [href^="https://x.com/i/premium_sign_up"])')) return 'PREMIUM_UPSELL'
      if ($item.querySelector('button [data-icon="icon-close-md"]')) return 'INLINE_PROMPT'
      if ($item.querySelector('h2')) return 'HEADING'
    }
    return 'UNKNOWN'
  }

  /**
   * @param {Element} $article
   * @param {string} id
   */
  function isPromotedTweet($article, id) {
    let relayId = btoa(`Tweet:${id}`)
    let key = Object.keys($article).find(key => key.startsWith('__reactFiber$'))
    for (let fiber = $article[key], depth = 0; fiber && depth < 50; fiber = fiber.return, depth++) {
      // The Tweet component owns the article inside the outer timeline entry
      if (fiber.stateNode?.matches?.('li[data-index]')) break
      for (let props of [fiber.memoizedProps, fiber.alternate?.memoizedProps]) {
        let tweet = props?.tweet
        if (tweet?.rest_id !== id && tweet?.__id !== relayId) continue
        if (props.promotion?.type == 'promoted') return true
      }
    }
    return false
  }

  /**
   * @param {Element} $tweet
   * @returns {import("./types").TweetType | null}
   */
  function getTweetType($tweet) {
    $tweet = getTimelineItemContent($tweet)
    let path = $tweet.getAttribute('data-href') || ''
    let match = /^\/([a-zA-Z\d_]{1,20})\/status\/(\d+)(?:[/?#]|$)/.exec(path)
    let $article = $tweet.querySelector(':scope > article')
    if (!match || !$article) return null
    let $body = $article.querySelector(':scope > article') || $article
    // "Ad" disclosures link to a profile beside More
    let $disclosure = $body.querySelector('a[href]:has(+ button use[href="#icon-more-dots-hor"])')
    if (/^\/[a-zA-Z\d_]{1,20}$/.test($disclosure?.getAttribute('href') || '')) return 'PROMOTED_TWEET'
    // Cards share a translated ad disclosure inside their destination link
    for (let $label of $body.querySelectorAll('a[href][target="_blank"] div:not(:has(div))')) {
      if ($label.closest('[data-slot="embedded-tweet-frame"]')) continue
      if (matchTemplate(getString('AD_FROM'), $label.textContent.trim())?.get('{url}')) return 'PROMOTED_TWEET'
    }
    // Boosted disclosures use a span or a button which opens the booster details
    if ($body.querySelector(':scope > :is(span, button) [data-icon="icon-rocket"]')) return 'PROMOTED_TWEET'
    if (isPromotedTweet($article, match[2])) return 'PROMOTED_TWEET'
    // Paid partnerships retain their policy link outside promoted placements
    if ($body.querySelector('a[href^="https://help.x.com/"][href$="/rules-and-policies/paid-partnerships-policy"]:has([data-icon="icon-promoted-square-fill"])')) return 'PAID_PARTNERSHIP'
    let $socialIcon = $article.children.length > 1 ? $article.children[0].querySelector('[data-icon]') : null
    let socialIcon = $socialIcon?.closest('article') == $article ? $socialIcon.getAttribute('data-icon') : null
    if (socialIcon == 'icon-pin-fill') return 'PINNED_TWEET'
    if (socialIcon == 'icon-communities-fill') return 'COMMUNITY_TWEET'
    let quote = Boolean($body.querySelector('[data-slot="embedded-tweet-frame"]'))
    if (socialIcon == 'icon-repost-fill') {
      return quote ? 'RETWEETED_QUOTE_TWEET' : 'RETWEET'
    }
    return quote ? 'QUOTE_TWEET' : 'TWEET'
  }

  /**
   * Filter ordinary feed items.
   * @param {Element[]} $items
   * @param {string} timelineId
   */
  function processTimelineItems($items, timelineId) {
    for (let $item of $items) {
      let type = getTimelineItemType($item)
      let $content = getTimelineItemContent($item)
      let $tweet = type == 'THREAD' ? $content.children[0] : $content
      $item.removeAttribute('data-item-type')
      let ad = type == 'PROMOTED_TWEET' || false
      // Grouped threads follow their initial tweet's shared-content setting
      let tweetType = type == 'THREAD' ? getTweetType($tweet) : type
      let hidden = shouldHideTimelineTweet(tweetType, timelineId)
      hidden ||= processUnavailableTweetContent($item)
      hidden ||= false
      if (type == 'NOTIFICATION_LIKE') hidden = false
      if (type == 'NOTIFICATION_RECOMMENDATION') hidden = false
      if (type == 'NOTIFICATION_RETWEET') hidden = false
      if (type == 'WHO_TO_FOLLOW') hidden = true
      if (type == 'INLINE_PROMPT') hidden = true
      if (type == 'PREMIUM_UPSELL') hidden = true
      $item.classList.toggle('HiddenAd', ad)
      $item.classList.toggle('HiddenTweet', hidden)
    }
  }

  /** @param {Element} $tweet */
  function isOwnTweet($tweet) {
    $tweet = getTimelineItemContent($tweet)
    let path = $tweet.getAttribute('data-href') ||
      $tweet.children[0]?.getAttribute('data-href') ||
      $tweet.querySelector('a[href*="/status/"][data-base-ui-tooltip-trigger]:not([data-slot="embedded-tweet-frame"] a)')?.getAttribute('href') || ''
    let author = /^\/([a-zA-Z\d_]{1,20})\/status\/\d+(?:[/?#]|$)/.exec(path)?.[1]
    if (!author) return false
    viewerRouter ||= findRouter()
    let viewer = viewerRouter?.options?.context?.viewerScreenName
    return Boolean(viewer && author.toLowerCase() == viewer.toLowerCase())
  }

  /**
   * @param {Element} $item
   * @param {Element} [$tweet]
   */
  function processUnavailableTweetContent($item, $tweet = $item) {
    $tweet = getTimelineItemContent($tweet)
    let unavailable = false
    for (let $frame of $item.querySelectorAll('[data-slot="embedded-tweet-frame"]')) {
      // Resolved quotes and loading skeletons must not be mistaken for warnings
      let warning = !$frame.querySelector('article') && (
        $frame.textContent.trim() == getString('POST_UNAVAILABLE') ||
        Array.from($frame.querySelectorAll('button')).some($button => $button.textContent.trim() == getString('VIEW'))
      )
      let hidden = warning
      if (hidden) {
        let $owner = $frame.closest('[data-href]:not([data-slot="embedded-tweet-frame"]), [data-cpft-focused-tweet], [data-navigation-stop][tabindex="-1"]') || $tweet
        hidden = !isOwnTweet($owner)
      }
      $frame.classList.toggle('cpft-unavailable-content', hidden)
      // Clean up all warnings, but let the initial tweet control a joined group
      unavailable ||= hidden && $tweet.contains($frame)
    }
    // Standalone generic unavailable placeholder
    let $article = $tweet.querySelector(':scope > article')
    unavailable ||= $article?.textContent?.trim() == getString('POST_UNAVAILABLE')
    return unavailable && !isOwnTweet($tweet);
  }

  function shouldHidePremiumReply(type, user, viewer) {
    return false
  }

  /** @param {import("./types").TimelineItemType | null} type */
  function shouldHideTimelineTweet(type, timelineId) {
    let retweet = type == 'RETWEET' || type == 'RETWEETED_QUOTE_TWEET'
    let quote = type == 'QUOTE_TWEET' || type == 'RETWEETED_QUOTE_TWEET'
    if (isOnSeparatedTweetsTimeline()) {
      if (!retweet && !quote && !['TWEET', 'PINNED_TWEET', 'COMMUNITY_TWEET'].includes(type)) return false
      // The virtual view belongs to Following - native tab switching is asynchronous
      // An explicit Hide takes precedence when a tweet belongs to both categories
      return !timelineId.startsWith('urt:home:following:') ||
        retweet && true || quote && false ||
        true;
    }
    if (retweet) {
      if (timelineId.startsWith('urt:reposts:')) return false
      if (timelineId.startsWith('urt:list-tweets:')) return settings.hideListRetweets
      if (currentPageType == 'Profile') return false;
    }
    return currentPageType == 'HomeTimeline' &&
      (retweet && true || quote && false);
  }
  //#endregion

  //#region Page observers
  function observeImmersiveVideoFeed() {
    let name = 'immersive video feed'
    pageObservers.get(name)?.disconnect()
    return;
  }

  async function observeProfileSubscriptions() {
    let $main = /** @type {HTMLElement} */ (document.querySelector('main'))
    if (!$main) return
    let selector = '[class*="--profile-avatar-size:"]'
    let $header = await getElement(selector, {context: $main, name: 'profile header', observers: pageObservers})
    if (!$header?.isConnected || currentPageType != 'Profile' || !syncPageUrl()) return
    let name = 'profile subscriptions'
    pageObservers.get(name)?.disconnect()
    let $container = $header.parentElement
    let tagged = new Set()
    let observer = observeElement($container, update, name)

    function update() {
      observer.disconnect()
      observer.observe($container, {childList: true})
      $header = /** @type {HTMLElement} */ ($container.querySelector(`:scope > ${selector}`))
      let next = new Set()
      if ($header) {
        observer.observe($header, {childList: true, subtree: true})
        for (let $link of $header.querySelectorAll('a[href$="/creator-subscriptions/subscribe"]')) {
          let $span = $link.parentElement
          let $wrapper = $span?.parentElement
          if (!$span?.matches('span.inline-grid:only-child')) continue
          // Wide column beside Message, or compact action beside More
          if ($wrapper?.matches('div:is(.flex-1, [class~="empty:hidden"])')) next.add($wrapper)
        }
      }
      for (let $wrapper of tagged) if (!next.has($wrapper)) $wrapper.classList.remove('cpft-subscribe-action')
      for (let $wrapper of next) $wrapper.classList.add('cpft-subscribe-action')
      tagged = next
    }

    pageObservers.set(name, {name, disconnect() {
      observer.disconnect()
      for (let $wrapper of tagged) $wrapper.classList.remove('cpft-subscribe-action')
      pageObservers.delete(name)
    }})
    update()
  }

  /**
   * Find the timeline root within the page content.
   * @param {Element} $container
   * @param {string | (() => string)} selector
   * @returns {HTMLDivElement | null}
   */
  function getTimelineElement($container, selector = ':is([id^="urt:"], [data-cpft-timeline^="urt:"])') {
    let query = typeof selector == 'function' ? selector() : selector
    let $timeline = /** @type {HTMLDivElement | null} */ ($container.querySelector(query))
    if ($timeline?.id?.startsWith('urt:')) return $timeline
    // Native timelines no longer render their URT identity as a DOM id
    for (let $root of $container.querySelectorAll('div[style*="overflow-anchor:"]:has(> ul)')) {
      let key = Object.keys($root).find(key => key.startsWith('__reactFiber$'))
      for (let fiber = $root[key], depth = 0; fiber && depth < 50; fiber = fiber.return, depth++) {
        let id = fiber.memoizedProps?.timelineId
        if (typeof id == 'string' && id.startsWith('urt:')) {
          $root.setAttribute('data-cpft-timeline', id)
          break
        }
      }
    }
    return $container.querySelector(query)
  }

  /** @param {Element | null} $timeline */
  function getTimelineId($timeline) {
    return $timeline?.getAttribute('data-cpft-timeline') || $timeline?.id || ''
  }

  /**
   * xweb keeps positioning the indicator under Following when our virtual tab
   * is selected. Use separate position variables so native updates don't move
   * it away from the selected tab.
   * @param {HTMLElement} $tabs
   * @param {Element} $tab
   */
  function updateHomeTimelineIndicator($tabs, $tab) {
    if (!$tab) return
    let tab = $tab.getBoundingClientRect()
    let list = $tabs.getBoundingClientRect()
    let left = tab.left - list.left + $tabs.scrollLeft - $tabs.clientLeft
    $tabs.style.setProperty('--cpft-active-tab-left', `${left}px`)
    $tabs.style.setProperty('--cpft-active-tab-width', `${tab.width}px`)
  }

  /**
   * @param {HTMLElement} $tabs
   * @param {() => Element | null} getSelectedTab
   */
  function observeHomeTimelineIndicator($tabs, getSelectedTab) {
    let $indicator = $tabs.querySelector(':scope > [data-cpft-timeline-indicator]')
    if (!$indicator && !$tabs.querySelector(':scope > [data-pinned-timeline-indicator]')) {
      if (!$tabs.querySelector(`:scope > ${TAB_UNDERLINE_SELECTOR}`)) return null
      // Native per-tab underlines animate through React's layout group. Our
      // virtual tab shares a DOM indicator instead.
      $indicator = document.createElement('span')
      $indicator.setAttribute('data-cpft-timeline-indicator', '')
      $indicator.setAttribute('aria-hidden', 'true')
      $tabs.appendChild($indicator)
    }
    let $observedTab = null
    let observer = new ResizeObserver(() => update())
    observer.observe($tabs)

    function update() {
      let $tab = getSelectedTab()
      if ($tab != $observedTab) {
        if ($observedTab) observer.unobserve($observedTab)
        if ($tab) observer.observe($tab)
        $observedTab = $tab
      }
      if ($indicator && $indicator.parentElement != $tabs) $tabs.appendChild($indicator)
      updateHomeTimelineIndicator($tabs, $tab)
    }

    return {
      update,
      disconnect() {
        observer.disconnect()
        $indicator?.remove()
        $tabs.style.removeProperty('--cpft-active-tab-left')
        $tabs.style.removeProperty('--cpft-active-tab-width')
      },
    }
  }

  /**
   * Refreshes X's cached row sizes after filtering. CSS can collapse a row before
   * the native ResizeObserver attaches, leaving its earlier size in the cache.
   * @param {Element} $list
   * @param {Set<Element>} previousHiddenRows
   * @returns {Set<Element>}
   */
  function syncTimelineRowSizes($list, previousHiddenRows) {
    let rows = Array.from($list.children)
    let hiddenRows = new Set(rows.filter($row => $row.matches('li[data-index]') &&
      $row.children.length > 0 && Array.from($row.children).every($item => $item.matches('.HiddenAd, .HiddenTweet'))))
    if (!hiddenRows.size && !previousHiddenRows.size) return hiddenRows
    // Pooled rows use X's own measurement path rather than the legacy virtualizer
    if (rows.some($row => $row.matches('li[data-key]'))) return hiddenRows
    let reactKey = Object.keys($list).find(key => key.startsWith('__reactFiber$'))
    let virtualizer = null
    // The Scroller component rendering this ul receives its virtualizer as a prop
    for (let fiber = $list[reactKey], depth = 0; fiber && depth < 50; fiber = fiber.return, depth++) {
      let candidate = fiber.memoizedProps?.virtualizer
      if (typeof candidate?.resizeItem == 'function' && typeof candidate?.options?.getItemKey == 'function' &&
          typeof candidate?.itemSizeCache?.get == 'function') {
        virtualizer = candidate
        break
      }
    }
    if (!virtualizer || virtualizer.options.horizontal || !$list.isConnected) return hiddenRows
    let updates = []
    // Read all heights before resizeItem can trigger a native render or scroll adjustment
    for (let $row of $list.children) {
      if (!$row.matches('li[data-index]')) continue
      if (!hiddenRows.has($row) && !previousHiddenRows.has($row)) continue
      let index = Number($row.getAttribute('data-index'))
      if (!Number.isInteger(index) || index < 0 || index >= virtualizer.options.count) continue
      let height = /** @type {HTMLElement} */ ($row).offsetHeight
      if (!(height > 0)) continue
      let key = virtualizer.options.getItemKey(index)
      if (virtualizer.itemSizeCache.get(key) != height) updates.push({$row, index, key, height})
    }
    for (let {$row, index, key, height} of updates) {
      if (!$list.isConnected) break
      if ($row.parentElement == $list && Number($row.getAttribute('data-index')) == index &&
          virtualizer.options.getItemKey(index) == key) virtualizer.resizeItem(index, height)
    }
    return hiddenRows
  }

  /**
   * Preserves filtering when live notification updates replace unread classes.
   * @param {Element} $list
   * @param {string} timelineId
   * @param {{isCurrent: () => boolean, onRestore: () => void}} options
   */
  function observeNotificationClasses($list, timelineId, {isCurrent, onRestore}) {
    let hiddenClasses = new Map()
    let observer = new MutationObserver(() => {
      if (!isCurrent()) return
      if (restore()) onRestore()
    })

    function restore() {
      let restored = false
      for (let [$item, classes] of hiddenClasses) {
        if ($item.parentElement?.parentElement != $list) continue
        for (let name of classes) {
          if ($item.classList.contains(name)) continue
          $item.classList.add(name)
          restored = true
        }
      }
      if (restored) log('notification filtering: restored hiding classes', {id: timelineId})
      return restored
    }

    return {
      pause() {
        observer.disconnect()
        restore()
      },
      update(items) {
        hiddenClasses.clear()
        for (let $item of items) {
          let classes = ['HiddenAd', 'HiddenTweet'].filter(name => $item.classList.contains(name))
          if (!classes.length) continue
          hiddenClasses.set($item, classes)
          observer.observe($item, {attributes: true, attributeFilter: ['class']})
        }
      },
      disconnect() {
        observer.disconnect()
        hiddenClasses.clear()
      },
    }
  }

  /**
   * Tracks mounted rows as they enter and leave the virtualized list.
   * @param {HTMLDivElement} $timeline
   * @param {string} timelineId
   * @param {import("./types").XwebTimelineProcessor} [onItemsChanged]
   * @returns {(() => void) & {refresh: () => void}}
   */
  function observeTimelineItems($timeline, timelineId, onItemsChanged, {
    observers = pageObservers,
    isCurrent = syncPageUrl,
  } = {}) {
    let $list = $timeline.querySelector(':scope > ul')
    if (!$list) {
      // Timeline roots can mount before their lists
      let waits = new Map()
      let cancelled = false
      let cleanupRows = null
      getElement(':scope > ul', {
        context: $timeline, name: 'timeline list', observers: waits,
        mutationObserverOptions: {childList: true},
      }).then($found => {
        if (!cancelled && $found && $timeline.isConnected && isCurrent()) {
          cleanupRows = observeTimelineItems($timeline, timelineId, onItemsChanged, {observers, isCurrent})
        }
      })
      return Object.assign(() => {
        cancelled = true
        disconnectObservers(waits, 'modal')
        cleanupRows?.()
      }, {refresh() { cleanupRows?.refresh() }})
    }
    /** @type {Set<Element>} */
    let processedItems = new Set()
    let hiddenRows = new Set()
    let cleanupProcessedItems = null
    let active = true
    let mediaGrid = createTweetMediaGrid($list, timelineId, {isCurrent})
    let notificationClasses = timelineId.startsWith('urt:notifications:')
      ? observeNotificationClasses($list, timelineId, {
        isCurrent,
        onRestore: () => {
          hiddenRows = syncTimelineRowSizes($list, hiddenRows)
        },
      }) : null

    let observer
    let rowContentObserver = Object.assign(new MutationObserver(mutations => {
      if (!active || !isCurrent()) return
      let changed = mutations.some(mutation =>
        mutation.target.parentElement == $list && (
          Array.from(mutation.addedNodes).some($node => $node.nodeType == 1 && /** @type {Element} */ (mutation.target).matches('li[data-index]') && $node.parentElement == mutation.target && !processedItems.has(/** @type {Element} */ ($node))) ||
          Array.from(mutation.removedNodes).some($node => $node.nodeType == 1 &&
            !($node.parentElement?.parentElement == $list && $node.parentElement.matches('li[data-index]')) && processedItems.has(/** @type {Element} */ ($node)))
        ))
      if (changed) processRows(mutations)
    }), {name: 'timeline row contents'})

    function clearItem($item) {
      clearUnavailableTweetContent($item)
      $item.classList.remove('HiddenAd', 'HiddenTweet')
      $item.removeAttribute('data-item-type')
    }

    function processRows(mutations = []) {
      if (!active || !isCurrent()) return
      let start = Date.now()
      // Both observers describe the same current DOM, so consume their pending records together
      observer?.takeRecords()
      rowContentObserver.disconnect()
      try {
        notificationClasses?.pause()
        let items = []
        for (let $row of $list.children) {
          if ($row.matches('li[data-index]')) items.push(...$row.children)
        }
        let changedItems = new Set(items.filter($item => !processedItems.has($item)))
        // Explicit refreshes re-evaluate the mounted content
        if (!mutations.length) for (let $item of items) changedItems.add($item)
        let result = onItemsChanged?.(items, timelineId, changedItems) || null
        if (!active) return
        if (!onItemsChanged) processTimelineItems(items.filter($item => changedItems.has($item)), timelineId)
        mediaGrid?.update(items, changedItems)
        let nextCleanup = result?.cleanup || null
        if (nextCleanup != cleanupProcessedItems) cleanupProcessedItems?.()
        cleanupProcessedItems = nextCleanup
        let nextItems = new Set(items)
        for (let $item of processedItems) {
          if (!nextItems.has($item)) clearItem($item)
        }
        processedItems = nextItems
        hiddenRows = syncTimelineRowSizes($list, hiddenRows)
      } finally {
        if (active && isCurrent()) {
          notificationClasses?.update(processedItems)
          // Empty pooled slots can gain Tweet content without changing the list
          for (let $row of $list.children) {
            if ($row.matches('li')) rowContentObserver.observe($row, {childList: true})
          }
        }
      }
    }
    observer = observeElement($list, processRows, {
      leading: true,
      name: 'timeline rows',
      observers,
      onDisconnect() {
        active = false
        rowContentObserver.disconnect()
        notificationClasses?.disconnect()
        mediaGrid?.disconnect()
        cleanupProcessedItems?.()
        cleanupProcessedItems = null
        for (let $item of processedItems) clearItem($item)
        processedItems.clear()
        syncTimelineRowSizes($list, hiddenRows)
        hiddenRows.clear()
      },
    })
    return Object.assign(() => observer.disconnect(), {refresh: () => processRows()})
  }

  /**
   * @param {Element} $container
   * @param {{
   *   timelineSelector?: string | (() => string)
   *   onItemsChanged?: import("./types").XwebTimelineProcessor
   *   onTimelineChanged?: ($timeline: HTMLDivElement | null, id: string) => void | (() => void)
   *   onContentChanged?: ($container: Element) => void
   *   onDisconnect?: () => void
   *   observers?: Map<string, import("./types").Disconnectable>
   *   isCurrent?: () => boolean
   * }} options
   */
  function observeTimeline($container, {timelineSelector, onItemsChanged, onTimelineChanged, onContentChanged, onDisconnect, observers = pageObservers, isCurrent = syncPageUrl} = {}) {
    /** @type {HTMLDivElement | null} */
    let $timeline = null
    let timelineId = ''
    let initialized = false
    /** @type {(() => void) | null} */
    let cleanupTimeline = null
    let timelineDiscoveryObservers = new Map()
    let name = 'timeline container'
    observers.get(name)?.disconnect()
    let active = true
    let refreshItems = () => {}
    let observer = Object.assign(observeElement($container, update, name), {
      refreshItems() {
        if (active) {
          update()
          refreshItems()
        }
      },
    })
    let disconnect = observer.disconnect.bind(observer)
    observer.disconnect = () => {
      if (!active) return
      active = false
      disconnect()
      disconnectObservers(timelineDiscoveryObservers, 'page')
      cleanupTimeline?.()
      cleanupTimeline = null
      $timeline = null
      observers.delete(name)
      onDisconnect?.()
    }
    observers.set(name, observer)
    update()
    return observer

    function update() {
      if (!active || !isCurrent()) return
      disconnect()
      let $nextTimeline = getTimelineElement($container, timelineSelector)
      let nextId = getTimelineId($nextTimeline)
      if (!initialized || $nextTimeline != $timeline || nextId != timelineId) {
        initialized = true
        cleanupTimeline?.()
        cleanupTimeline = null
        $timeline = $nextTimeline
        timelineId = nextId
        log('timeline changed', {id: timelineId || null})
        // A replacement timeline element can reuse the same urt id
        let cleanupItems = $timeline ? observeTimelineItems($timeline, timelineId, onItemsChanged, {observers, isCurrent}) : null
        refreshItems = () => cleanupItems?.refresh()
        let cleanupPage = onTimelineChanged?.($timeline, timelineId) || null
        cleanupTimeline = () => {
          cleanupItems?.()
          cleanupPage?.()
        }
      }
      onContentChanged?.($container)
      if (!active) return
      // Once discovered, follow the actual ancestry for replacement/removal.
      for (let $parent = /** @type {Element} */ ($nextTimeline); $parent && $parent != $container; $parent = $parent.parentElement) {
        observer.observe($parent, {childList: true})
      }
      observer.observe($container, {childList: true})
      if ($nextTimeline) disconnectObservers(timelineDiscoveryObservers, 'page')
      else if (!timelineDiscoveryObservers.size) {
        getElement(() => getTimelineElement($container, timelineSelector), {
          context: /** @type {HTMLElement} */ ($container), name: 'timeline root', observers: timelineDiscoveryObservers,
        }).then($found => { if ($found && active && isCurrent()) update() })
      }
    }
  }

  /**
   * @param {Parameters<typeof observeTimeline>[1] & {containerSelector?: string}} options
   */
  function observePageTimeline({containerSelector, ...options}) {
    let path = currentPagePath
    let timeline = null
    let isCurrent = () => currentPagePath == path && getPageLocation().pathname == path
    function attach($main) {
      if (!$main?.isConnected || !isCurrent()) return
      function observe($container) {
        if ($container?.isConnected && isCurrent()) timeline = observeTimeline($container, options)
      }
      let $container = containerSelector ? $main.querySelector(containerSelector) : $main
      if ($container) observe($container)
      else getElement(containerSelector, {
        name: 'page timeline container', context: $main, observers: pageObservers,
      }).then(observe)
    }
    let $main = document.querySelector('main')
    if ($main) attach($main)
    else getElement('main', {name: 'page main', observers: pageObservers}).then(attach)
    return {refreshItems() { timeline?.refreshItems() }}
  }
  //#endregion

  //#region Tweak functions
  async function tweakRoutedModalPage(type) {
    // Routes can precede their modal or background Home content
    let selector = ROUTED_MODAL_SELECTORS.get(type)?.()
    let name = type == 'Settings' ? 'Settings' : type == 'MediaViewer' ? 'Media viewer' : 'Compose'
    let isCurrent = () => currentPageType == type && getPageType(location.pathname, '') == type
    let $modal = await getElement(selector, {name: `${name} modal`, observers: pageObservers})
    if (!$modal || !isCurrent()) return
    let $tab = await getElement(HOME_TIMELINE_TAB_SELECTOR, {name: `${name} background Home`, observers: pageObservers})
    if ($tab?.isConnected && $modal.isConnected && isCurrent()) onTitleChange(document.title, {force: true})
  }

  function tweakTweetEngagementPage() {
    let name = 'engagement route'
    if (pageObservers.has(name)) return
    let router = findRouter()
    if (!router) return
    let unsubscribe = router.subscribe('onResolved', () => {
      if (TWEET_ENGAGEMENT_PATH_RE.test(location.pathname) &&
          location.pathname + location.search != currentPageUrl) {
        // Engagement tabs can share a title; listen to navigation rather than DOM changes
        onTitleChange(document.title, {force: true})
      }
    })
    pageObservers.set(name, {name, disconnect() {
      unsubscribe?.()
      pageObservers.delete(name)
    }})
  }

  /** @param {Element} $focused */
  function getFocusedTweetActions($focused) {
    let $article = $focused.querySelector(':scope > article')
    return Array.from($article?.querySelectorAll('[role="group"]') || []).find(
      $group => $group.closest('article') == $article && $group.querySelector('[data-engagement-action="like"]')
    )
  }

  /**
   * Restore legacy interaction links using the normalized Tweet.counts record.
   * @param {Element} $focused
   * @param {string} tweetPath
   * @param {ReturnType<typeof createConversationStateReader>} readState
   */
  function restoreFocusedTweetMetrics($focused, tweetPath, readState) {
    let signature = ''
    let id = /\/status\/(\d+)/.exec(tweetPath)?.[1]
    let $actions = getFocusedTweetActions($focused)
    if (!id || !$actions) return () => {}
    let $row = null
    function update() {
      if (!$focused.isConnected) return
      let state = readState(new Set([id]))
      let counts = state?.counts.get(id)
      if (!state || !counts || Object.values(counts).every(count => count == null)) return
      let author = state.authors.get(id)
      let own = author && ((author.id && author.id == state.viewer.id) ||
        (author.screenName && author.screenName.toLowerCase() == state.viewer.screenName?.toLowerCase()))
      let items = [
        {type: 'quote', count: counts.quotes, path: 'quotes', label: formatCountString('QUOTE_COUNT', counts.quotes).trim()},
        {type: 'retweet', count: counts.retweets, path: 'retweets', label: formatCountString('REPOST_COUNT', counts.retweets).trim()},
        own && {type: 'like', count: counts.likes, path: 'likes', label: formatCountString('LIKE_COUNT', counts.likes).trim()},
      ].filter(item => item && item.count > 0)
      if (!items.length) {
        $row?.remove()
        $row = null
        signature = ''
        return
      }
      let nextSignature = JSON.stringify(items)
      if ($row?.isConnected && nextSignature == signature) return
      signature = nextSignature
      $row?.remove()
      $row = document.createElement('div')
      $row.className = 'cpft-interaction-links text-subtext1 text-secondary'
      for (let item of items) {
        let $link = document.createElement('a')
        let href = `${tweetPath}/${item.path}`
        $link.setAttribute('href', href)
        $link.setAttribute('data-cpft-metric', item.type)
        $link.className = 'inline-flex items-center gap-1 hover:underline'
        let $count = document.createElement('span')
        $count.setAttribute('data-cpft-metric-count', '')
        $count.className = 'font-bold text-primary'
        $count.textContent = Intl.NumberFormat(lang, {notation: item.count < 10000 ? 'standard' : 'compact', compactDisplay: 'short'}).format(item.count)
        let $label = document.createElement('span')
        $label.textContent = item.label
        $link.appendChild($count)
        $link.appendChild($label)
        $link.addEventListener('click', event => {
          if (event.button != 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
          let router = findRouter()
          if (typeof router?.navigate != 'function') return
          event.preventDefault()
          router.navigate({to: href})
        })
        $row.appendChild($link)
      }
      let $target = $actions.parentElement?.children.length == 1 ? $actions.parentElement : $actions
      $target.insertAdjacentElement('beforebegin', $row)
    }
    let observer = observeElement($actions, () => update(), 'focused metrics')
    observer.disconnect()
    observer.observe($actions, {attributes: true, attributeFilter: ['aria-label']})
    for (let $button of $actions.querySelectorAll('[data-engagement-action] button[aria-label]')) {
      observer.observe($button, {attributes: true, attributeFilter: ['aria-label']})
    }
    let unsubscribe = readState.subscribeCounts(id, update)
    update()
    return () => {
      unsubscribe?.()
      observer.disconnect()
      $row?.remove()
    }
  }

  /** @param {string} [tweetPath] */
  function focusedTweetTimestampSelector(tweetPath) {
    let href = tweetPath
      ? `:is([href=${JSON.stringify(tweetPath)}], [href=${JSON.stringify(tweetPath + '/history')}])`
      : '[href*="/status/"]'
    return `a${href}:not([aria-hidden="true"])`
  }

  /**
   * @param {Element} $focused
   * @param {string} tweetPath
   */
  function getFocusedTweetTimestamp($focused, tweetPath) {
    let $article = $focused.querySelector(':scope > article')
    return Array.from($focused.querySelectorAll(focusedTweetTimestampSelector(tweetPath)))
      .find($link => $link.closest('article') == $article) || null
  }

  /**
   * The focused Tweet can render before the virtualized timeline, so its changes
   * need to apply to both the initial standalone card and its later timeline row.
   * @param {Element} $focused
   * @param {string} tweetPath
   * @param {ReturnType<typeof createConversationStateReader>} readState
   */
  function tweakFocusedTweet($focused, tweetPath, readState) {
    configureReplySort(tweetPath)
    processUnavailableTweetContent($focused)
    let $time = getFocusedTweetTimestamp($focused, tweetPath)
    let $row = $time?.closest('div')
    // Tag the confirmed timestamp row so later Views hydration is covered by CSS
    $row?.setAttribute('data-cpft-focused-timestamp', '')
    let cleanupLocation = null
    {
      let author = /^\/([a-zA-Z\d_]{1,20})\/status\//.exec(tweetPath)?.[1]
      if ($row && author) cleanupLocation = addXwebAccountLocation($row, author, {focused: true,
        isCurrent: () => $time.isConnected && getFocusedTweetTimestamp($focused, tweetPath) == $time && $focused.contains($time)})
    }
    let cleanupMetrics = restoreFocusedTweetMetrics($focused, tweetPath, readState)
    return () => {
      clearUnavailableTweetContent($focused)
      $row?.removeAttribute('data-cpft-focused-timestamp')
      cleanupLocation?.()
      cleanupMetrics?.()
    }
  }

  /** @param {string} tweetPath */
  function configureReplySort(tweetPath) {
    let id = /\/status\/(\d+)/.exec(tweetPath)?.[1]
    if (!id) return
    if (replySortTweetId != id) {
      replySortTweetId = id
    }
    return
    let sort = 'recency'
    let key = `${id}:${sort}`
    let router = findRouter()
  }

  /**
   * Apply focused Tweet tweaks until the timeline takes ownership of the card.
   * @param {Element} $container
   * @param {{tweetPath?: string, isCurrent: () => boolean}} options
   */
  function observeInitialFocusedTweet($container, {tweetPath, isCurrent}) {
    let waits = new Map()
    let $focused = null
    let $timestamp = null
    let cleanup = () => {}
    let observer = observeElement($container, update, 'initial focused content')
    let binding = 0
    let selector = focusedTweetTimestampSelector(tweetPath)
    let permalink = /^(\/[a-zA-Z\d_]{1,20}\/status\/\d+)(?:\/history)?\/?$/
    let managedTimeline = ':is([id^="urt:"], [data-cpft-timeline])'

    function isInitialTimestamp($time) {
      if (!tweetPath && !permalink.test($time.getAttribute('href'))) return false
      let $article = $time.closest('article')
      if (!$article || $article.parentElement?.closest('article')) return false
      if ($time.closest('[data-slot="embedded-tweet-frame"]')) return false
      if (!$time.closest('li[data-index]')) return true
      return !$time.closest(managedTimeline) && $article.parentElement?.matches(FOCUSED_TWEET_SELECTOR)
    }

    function findTimestamp() {
      return Array.from($container.querySelectorAll(selector)).find(isInitialTimestamp) || null
    }

    function disconnect() {
      binding++
      observer.disconnect()
      disconnectObservers(waits, 'modal')
      cleanup()
      cleanup = () => {}
      $focused?.removeAttribute('data-cpft-focused-tweet')
      $focused = null
      $timestamp = null
    }
    function update() {
      if (!$container.isConnected || !isCurrent()) {
        disconnect()
        return
      }
      if ($timestamp?.isConnected && $focused.contains($timestamp) && $container.contains($focused) &&
          (!$focused.closest('li[data-index]') || !$focused.closest(managedTimeline))) {
        return
      }
      disconnect()
      let generation = binding
      function apply($time) {
        if (!$time?.isConnected || generation != binding || !isCurrent() || !$container.contains($time) ||
            !$time.matches(selector) || !isInitialTimestamp($time)) return
        let path = permalink.exec($time.getAttribute('href'))?.[1]
        let $card = $time.closest('article')?.parentElement
        if (!path || !$card) return
        $focused = $card
        $timestamp = $time
        $focused.setAttribute('data-cpft-focused-tweet', '')
        // Temporary observation ends when the timeline takes over
        observer.observe($container, {childList: true, subtree: true})
        let cleanupFocused = tweakFocusedTweet($focused, path, createConversationStateReader())
        let mediaGrid = createTweetMediaGrid($focused, path, {isCurrent})
        mediaGrid?.update([$focused], new Set([$focused]))
        cleanup = () => {
          $card.classList.remove('HiddenTweet')
          mediaGrid?.disconnect()
          cleanupFocused()
        }
      }
      let $time = findTimestamp()
      if ($time) apply($time)
      else {
        if ($container.querySelector(`${managedTimeline} li[data-index] ${FOCUSED_TWEET_SELECTOR}`)) return
        getElement(findTimestamp, {context: /** @type {HTMLElement} */ ($container), name: 'initial focused timestamp', observers: waits}).then(apply)
      }
    }
    update()
    return {update, disconnect}
  }

  function tweakIndividualTweetPage() {
    let tweetPath = currentPagePath
    let processItems = createIndividualTweetTimelineProcessor(tweetPath)
    let initialFocused = null
    observePageTimeline({
      timelineSelector: ':is([id^="urt:conversation:"], [data-cpft-timeline^="urt:conversation:"])',
      onItemsChanged($items, id, changedItems) {
        // Row processing precedes onContentChanged, even when React reuses the focused card
        if ($items.some($item => getTimelineItemContent($item).matches(FOCUSED_TWEET_SELECTOR))) initialFocused?.disconnect()
        return processItems($items, id, changedItems)
      },
      onContentChanged($content) {
        if (!initialFocused) {
          initialFocused = observeInitialFocusedTweet($content, {tweetPath, isCurrent: syncPageUrl})
        } else initialFocused.update()
      },
      onDisconnect() {
        initialFocused?.disconnect()
      },
    })
  }

  function tweakHomeTimelinePage() {
    let $content = null
    let timeline = null
    refreshHomeTimeline = () => {
      if ($content) tweakTimelineTabs($content)
      timeline?.refreshItems()
    }
    let $nativeSelectedTab = null
    let $newTab = null
    let $tabs = null
    let indicator = null
    let nativeTabIndex = null
    let switchingToFollowing = false
    let $waitingHeader = null
    let tabWait = 0
    let tabObserver = Object.assign(new MutationObserver(() => {
      if ($content) tweakTimelineTabs($content)
    }), {name: 'Home tabs'})

    function cancelTabWait() {
      tabWait++
      $waitingHeader = null
      pageObservers.get('getElement: Home Following tab')?.disconnect()
    }

    function waitForFollowing($header, $content) {
      if ($waitingHeader == $header) return
      cancelTabWait()
      $waitingHeader = $header
      let generation = tabWait
      getElement('[role="tablist"] [role="tab"][data-pinned-timeline="following"]', {
        context: $header, name: 'Home Following tab', observers: pageObservers,
        mutationObserverOptions: {childList: true, subtree: true, attributes: true, attributeFilter: ['role', 'data-pinned-timeline']},
      }).then($following => {
        if (generation != tabWait) return
        $waitingHeader = null
        if ($following?.isConnected && $content.isConnected && currentPageType == 'HomeTimeline' &&
            syncPageUrl() && $content.querySelector(':scope > header[data-page-header]') == $header) {
          tweakTimelineTabs($content)
        }
      })
    }

    log('Home tabs setup', {
      path: location.pathname, pagePath: currentPagePath, retweets: 'hide', quoteTweets: 'ignore',
      disableHomeTimeline: false,
      mainFound: Boolean(document.querySelector('main')),
    })

    function restoreNativeSelection() {
      if (!$nativeSelectedTab) return
      if ($nativeSelectedTab.hasAttribute('data-active')) {
        $nativeSelectedTab.setAttribute('aria-selected', 'true')
        if (nativeTabIndex == null) $nativeSelectedTab.removeAttribute('tabindex')
        else $nativeSelectedTab.setAttribute('tabindex', nativeTabIndex)
      }
      $nativeSelectedTab = null
    }

    function removeTab() {
      indicator?.disconnect()
      indicator = null
      restoreNativeSelection()
      $newTab?.remove()
      $newTab = null
      $tabs?.classList.remove('cpft-separated-tweets-selected')
    }

    function clickFollowing($following) {
      if (!$following || $following.disabled || $following.getAttribute('aria-disabled') == 'true' || requestedFollowing == $following) return
      requestedFollowing = $following
      switchingToFollowing = true
      try {
        $following.click()
      } finally {
        switchingToFollowing = false
      }
    }

    function onTabPointerDown(event) {
      if (event.button != 0 || switchingToFollowing) return
      let $tab = event.target?.closest?.('[data-pinned-timeline="following"]')
      if (!$tab || !$tabs.contains($tab) || selectedHomeTab != 'following' ||
          !separatedTweetsTimelineSelected) return
      // Returning from Retweets or refreshing via Home bypasses the native
      // menu/composite pointer handler, while preserving keyboard focus.
      event.preventDefault()
      event.stopPropagation()
    }

    function onTabClick(event) {
      let $tab = /** @type {Element} */ (event.target)?.closest?.('[role="tab"]')
      if (!$tab || !$tabs.contains($tab)) return
      if ($tab == $newTab) {
        event.preventDefault()
        event.stopPropagation()
        if (!separatedTweetsTimelineSelected) {
          restoreNativeSelection()
          selectHomeTimeline(true)
        }
        window.scrollTo({top: 0})
        return
      }
      if (switchingToFollowing) return
      restoreNativeSelection()
      let tab = $tab.getAttribute('data-pinned-timeline')
      wasForYouTabSelected = tab == 'for-you'
      if (wasForYouTabSelected) requestedFollowing = null
      if (separatedTweetsTimelineSelected) {
        if (tab == 'following') {
          event.preventDefault()
          event.stopPropagation()
        }
        selectHomeTimeline(false)
        if (tab == 'following') window.scrollTo({top: 0})
      }
      if (indicator && $tab.getAttribute('aria-disabled') != 'true') updateHomeTimelineIndicator($tabs, $tab)
    }

    function onTabKeyDown(event) {
      let $target = event.target?.closest?.('[data-pinned-timeline="following"]')
      if (!$newTab || event.altKey || event.ctrlKey || event.metaKey) return
      let $tab = event.target?.closest?.('[role="tab"]')
      if (!$tab || !$tabs.contains($tab) || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
      let tabs = Array.from($tabs.querySelectorAll(':scope > [role="tab"]')).filter(($tab) =>
        $tab.getClientRects().length && $tab.getAttribute('aria-disabled') != 'true')
      let index = tabs.indexOf($tab)
      if (index < 0 || !tabs.length) return
      let direction = (event.key == 'ArrowRight' ? 1 : -1) * (ltr ? 1 : -1)
      let nextIndex = event.key == 'Home' ? 0 : event.key == 'End' ? tabs.length - 1 : (index + direction + tabs.length) % tabs.length
      event.preventDefault()
      event.stopPropagation()
      tabs[nextIndex].focus()
      if (tabs[nextIndex] != $tab) tabs[nextIndex].click()
    }

    timeline = observePageTimeline({
      containerSelector: ':scope > div:has(> header[data-page-header])',
      onContentChanged($nextContent) {
        $content = $nextContent
        tweakTimelineTabs($content)
      },
      onDisconnect() {
        refreshHomeTimeline = null
        $content = null
        cancelTabWait()
        tabObserver.disconnect()
        $tabs?.removeEventListener('click', onTabClick, true)
        $tabs?.removeEventListener('keydown', onTabKeyDown, true)
        $tabs?.removeEventListener('pointerdown', onTabPointerDown, true)
        $tabs?.removeEventListener('mousedown', onTabPointerDown, true)
        removeTab()
        $tabs = null
        selectedHomeTab = ''
      },
    })

    function tweakTimelineTabs($content) {
      tabObserver.disconnect()
      try {
        updateTimelineTabs($content)
      } finally {
        if ($content.isConnected && currentPagePath == '/home' && getPageLocation().pathname == '/home') {
          let $header = $content.querySelector(':scope > header[data-page-header]')
          if ($header) {
            tabObserver.observe($header, {childList: true})
            // Catch tablist replacements within this section without observing the Live bar
            let $tabSection = Array.from($header.children).find($child => $child.contains($tabs))
            if ($tabSection) tabObserver.observe($tabSection, {childList: true, subtree: true})
          }
        }
      }
    }

    function updateTimelineTabs($content) {
      if (currentPagePath != '/home' || getPageLocation().pathname != '/home') return
      let $header = $content.querySelector(':scope > header[data-page-header]')
      if ($waitingHeader && $waitingHeader != $header) cancelTabWait()
      if ($header && !$header.querySelector('[role="tablist"] [role="tab"][data-pinned-timeline="following"]')) {
        waitForFollowing($header, $content)
      } else if ($waitingHeader) cancelTabWait()
      let $nextTabs = $header?.querySelector('[role="tablist"]') || null
      if ($nextTabs != $tabs) {
        $tabs?.removeEventListener('click', onTabClick, true)
        $tabs?.removeEventListener('keydown', onTabKeyDown, true)
        $tabs?.removeEventListener('pointerdown', onTabPointerDown, true)
        $tabs?.removeEventListener('mousedown', onTabPointerDown, true)
        removeTab()
        $tabs = $nextTabs
        $tabs?.addEventListener('click', onTabClick, true)
        $tabs?.addEventListener('keydown', onTabKeyDown, true)
        $tabs?.addEventListener('pointerdown', onTabPointerDown, true)
        $tabs?.addEventListener('mousedown', onTabPointerDown, true)
      }
      if (!$tabs) return
      if ($newTab && $newTab.parentElement != $tabs) removeTab()
      restoreNativeSelection()
      let $selected = $tabs.querySelector('[role="tab"][aria-selected="true"]:not(#cpftSeparatedTweetsTab)')
      // Only For you and Following have native timeline identifiers
      let nextTab = $selected?.getAttribute('data-pinned-timeline') || ($selected ? 'pinned' : '')
      if (separatedTweetsTimelineSelected && selectedHomeTab == 'following' && nextTab && nextTab != 'following') {
        selectHomeTimeline(false)
        return
      }
      if (nextTab != selectedHomeTab) {
        if (nextTab == 'for-you' && selectedHomeTab) wasForYouTabSelected = true
        else if (nextTab && nextTab != 'for-you') wasForYouTabSelected = false
        selectedHomeTab = nextTab
        log('Home tab selected', {tab: selectedHomeTab || null})
      }
      if (selectedHomeTab == 'following') requestedFollowing = null

      let $following = /** @type {HTMLButtonElement} */ ($tabs.querySelector('[role="tab"][data-pinned-timeline="following"]'))
      if (hasSeparatedTweetsTimeline() && $following && !$newTab) {
        $newTab = document.createElement('button')
        $newTab.id = 'cpftSeparatedTweetsTab'
        $newTab.type = 'button'
        $newTab.className = $following.className
        $newTab.setAttribute('role', 'tab')
        let $label = document.createElement('span')
        $label.className = 'relative inline-flex h-5 items-center justify-center'
        $newTab.appendChild($label)
        $following.insertAdjacentElement('afterend', $newTab)
        log('Home tabs created', {title: getSeparatedTweetsTimelineTitle()})
      }
      if ($newTab) {
        $newTab.querySelector(':scope > span').textContent = getSeparatedTweetsTimelineTitle()
        $newTab.setAttribute('aria-selected', String(separatedTweetsTimelineSelected))
        $newTab.setAttribute('tabindex', separatedTweetsTimelineSelected ? '0' : '-1')
        $newTab.toggleAttribute('data-active', separatedTweetsTimelineSelected)
        $tabs.classList.toggle('cpft-separated-tweets-selected', separatedTweetsTimelineSelected)
        if (separatedTweetsTimelineSelected && $selected) {
          $nativeSelectedTab = $selected
          nativeTabIndex = $selected.getAttribute('tabindex')
          $selected.setAttribute('aria-selected', 'false')
          $selected.setAttribute('tabindex', '-1')
        }
      }
      if ($newTab) {
        indicator ||= observeHomeTimelineIndicator($tabs, () => separatedTweetsTimelineSelected
          ? $newTab
          : $tabs.querySelector('[role="tab"][data-active]:not(#cpftSeparatedTweetsTab)'))
        indicator?.update()
      }
      if (separatedTweetsTimelineSelected && selectedHomeTab != 'following') {
        clickFollowing($following)
      }
      else if (selectedHomeTab == 'for-you' && (!wasForYouTabSelected)) {
        clickFollowing($following)
      }
    }
  }
  //#endregion

  //#region Main
  /** @param {string} url */
  function patchReplySortUrl(url) {
    return url
  }

  /**
   * @param {Response} response
   * @param {string} url
   * @param {HeadersInit} [requestHeaders]
   */
  async function patchXwebResponse(response, url, requestHeaders) {
    if (!response.ok) return response
    let brand = false
    let unblur = /^https:\/\/api\.x\.com\/graphql\/[^/?]+\/[^/?]+(?:\?|$)/.test(url) &&
      /\bapplication\/json\b/i.test(response.headers.get('content-type') || '')
    if (!brand && !unblur) return response
    try {
      let language = (new Headers(requestHeaders).get('x-twitter-client-language') || lang || 'en').toLowerCase()
      if (language == 'en-ss' || language == 'en-xx') brand = false
      if (!brand && !unblur) return response

      let text = await response.clone().text()

      unblur = unblur && true
      brand = brand && false
      if (!brand && !unblur) return response

      let changed = false
      // Unblur sensitive content
      let data = JSON.parse(text, (key, value) => {
        if (!unblur) return value
        // Show profiles flagged as sensitve
        if (value?.__typename == 'User' &&
            (value.profile_metadata?.profile_interstitial_type == 'sensitive_media' ||
             value.profile_metadata?.profile_interstitial_type == 'offensive_profile_content')) {
          value.profile_metadata.profile_interstitial_type = null
          changed = true
        }
        // Remove blur overlays
        if (value?.__typename == 'TweetWithVisibilityResults' &&
            value.media_visibility_results?.blurred_image_interstitial != null) {
          value.media_visibility_results.blurred_image_interstitial = null
          changed = true
        }
        // Show sensitive Tweets
        let tweet = value?.__typename == 'TweetWithVisibilityResults' ? value.tweet :
          value?.__typename == 'Tweet' ? value : null
        if (tweet?.legacy?.possibly_sensitive === true) {
          tweet.legacy.possibly_sensitive = false
          changed = true
        }
        if (Array.isArray(tweet?.media_entities2)) {
          for (let media of tweet.media_entities2) {
            if (media?.sensitive_media_warning != null) {
              media.sensitive_media_warning = null
              changed = true
            }
          }
        }
        return value
      })
      // Replace "Posted" with "Tweeted" in Home timeline
      if (brand) {
        let timeline = data?.data?.home_timeline || data?.data?.home
        let instructions = timeline?.home_timeline_urt?.instructions
        if (Array.isArray(instructions)) {
          for (let instruction of instructions) {
            if (instruction?.__typename != 'TimelineShowAlert' || instruction.alert_type != 'NewTweets') continue
            let tweeted = locales[language]?.TWEETED || locales.en.TWEETED
            if (typeof instruction.rich_text?.text != 'string' || !instruction.rich_text.text || instruction.rich_text.text == tweeted) continue
            instruction.rich_text.text = tweeted
            changed = true
          }
        }
      }
      if (!changed) return response

      let headers = new Headers(response.headers)
      headers.delete('content-length')
      headers.delete('content-encoding')
      let replacement = new Response(JSON.stringify(data), {status: response.status, statusText: response.statusText, headers})
      for (let key of ['url', 'redirected', 'type']) {
        Object.defineProperty(replacement, key, {value: response[key]})
      }
      return replacement
    } catch {
      return response
    }
  }

  function main() {
    lang = $html?.dataset?.appLanguage || $html?.lang || 'en'
    dir = $html?.dir || 'ltr'
    ltr = dir == 'ltr'
    resetPage()

    configureRedirects()
    configureFastBlock()
    listRetweetsChanged = refreshListRetweets

    // Sets mobile/desktop and generates feature CSS
    observeLayout()
    observeTheme()
    configureBlueChecks()

    // Process the initial title before portals use the current page type
    observePageChanges()
    observeOverlays()
  }
  //#endregion

  return function init() {
    patchRequests({
      patchUrl(method, url) {
        if (method == 'GET') {
          url = patchReplySortUrl(url)
          if (!userSortedFollowing) url = patchFollowingUrl(url)
        }
        return url
      },
      shouldPatchBody(method, url) {
        return method == 'POST' && true && (!userSortedFollowing) && isFollowingTimelineRequest(url);
      },
      patchBody: patchFollowingBody,
      patchResponse: patchXwebResponse,
    })
    main()
  };
}()
//#endregion

//#region Main
function main() {
  // Don't run on non-app URLs served from x.com
  if (location.pathname.startsWith('/account/access') ||
      location.pathname.startsWith('/i/oauth2/authorize') ||
      location.pathname.startsWith('/oauth/authorize') ||
      /^\/([^/]+\/)?(tos|privacy)(\/previous(\/version_\d+)?)?/.test(location.pathname)) {
    return
  }

  observeElement(document, (_, observer) => {
    let hasXwebEntry = false
    for (let $script of document.querySelectorAll('script[src]')) {
      try {
        let url = new URL($script.getAttribute('src'), document.baseURI)
        if (url.hostname != 'abs.twimg.com') continue
        if (/^\/x-web\/x-web\/entry-client[^/]*\.js$/.test(url.pathname)) hasXwebEntry = true
      } catch { }
    }
    if (!hasXwebEntry) return
    observer.disconnect()
    xweb()
  }, {
    leading: true,
    name: 'site version detection',
    observers: globalObservers,
  }, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['src'],
  })
}

main()
//#endregion

}()
