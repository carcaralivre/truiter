const {readFileSync, mkdtempSync, rmSync, writeFileSync} = require('node:fs');
const {execFileSync} = require('node:child_process');
const {join} = require('node:path');
const {tmpdir} = require('node:os');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const test = require('node:test');
const script = readFileSync(join(__dirname, '..', 'script.js'), 'utf8');

function section(start, end) {
  const offset = script.indexOf(start);
  const boundary = script.indexOf(end, offset);
  assert.ok(offset >= 0 && boundary > offset, `Missing section: ${start}`);
  return script.slice(offset, boundary);
}

test('Following requests are sorted by Recent and native XHR arguments survive', () => {
  const host = 'https://x.com';
  const XMLHttpRequest = class {
    open(...args) { this.args = args; }
    send(...args) { this.body = args; }
  };
  const context = vm.createContext({
    XMLHttpRequest, URL, location: {origin: host}, settings: {}, enabled: true, error: assert.fail,
  });
  vm.runInContext(section('/** @param {string} url */\nfunction isFollowingTimelineRequest', '//#endregion'), context);
  vm.runInContext(`patchRequests({
    patchUrl: (method, url) => method == 'GET' ? patchFollowingUrl(url) : url,
    shouldPatchBody: (method, url) => method == 'POST' && isFollowingTimelineRequest(url),
    patchBody: patchFollowingBody,
  })`, context);

  const xhr = new XMLHttpRequest();
  const endpoint = 'https://api.x.com/graphql/example/HomeLatestTimelineQuery';
  const url = new URL(endpoint);
  url.searchParams.set('variables', JSON.stringify({enableRanking: true, label: '100%'}));
  xhr.open('GET', url, true, 'name', 'pass');
  assert.deepEqual(xhr.args.slice(2), [true, 'name', 'pass']);
  assert.deepEqual(JSON.parse(new URL(xhr.args[1]).searchParams.get('variables')), {
    enableRanking: false, label: '100%',
  });

  const body = JSON.stringify({variables: {enableRanking: true}});
  xhr.open('POST', endpoint);
  xhr.send(body);
  assert.equal(JSON.parse(xhr.body[0]).variables.enableRanking, false);
  xhr.open('POST', 'https://api.x.com/graphql/example/AnotherOperation');
  xhr.send(body);
  assert.deepEqual(xhr.body, [body]);
  xhr.open('POST', new URL('/graphql/example/HomeLatestTimelineQuery', 'https://example.org'));
  xhr.send(body);
  assert.deepEqual(xhr.body, [body]);
  const otherUrl = new URL('/graphql/example/HomeLatestTimelineQuery', 'https://example.org');
  otherUrl.search = url.search;
  xhr.open('GET', otherUrl);
  assert.equal(String(xhr.args[1]), String(otherUrl));
  // A newer version took over
  context.enabled = false;
  xhr.open('GET', url);
  assert.equal(xhr.args[1], url);
  xhr.open('POST', endpoint);
  xhr.send(body);
  assert.deepEqual(xhr.body, [body]);
});

test('account location shares in-flight work and tolerates network failure', async () => {
  let requests = 0;
  let complete;
  const context = vm.createContext({
    document: {cookie: 'ct0=token'}, lang: 'en', warn() {},
    fetch: () => {
      requests++;
      return new Promise((resolve, reject) => { complete = {resolve, reject}; });
    },
  });
  vm.runInContext(section('const getAccountLocation = ', '\n})()\n') + '\n})()\nthis.lookup = getAccountLocation', context);
  const first = context.lookup('tester', 'xweb');
  const second = context.lookup('Tester', 'xweb');
  assert.equal(first, second);
  assert.equal(requests, 1);
  complete.reject(new Error('unavailable'));
  assert.equal(await first, null);
  assert.equal(await context.lookup('tester', 'xweb'), null);
  assert.equal(requests, 1);
});

test('disconnecting the page observers cancels a pending DOM lookup', async () => {
  let disconnects = 0;
  const pageObservers = new Map();
  const context = vm.createContext({
    setTimeout, clearTimeout, pageObservers, log() {}, warn() {},
    document: {body: {querySelector: () => null}},
    MutationObserver: class { observe() {} disconnect() { disconnects++; } },
  });
  vm.runInContext(section('let logObserverDisconnects', '/**') +
    section('function getElement(', '/** @param {string} url */\nfunction isFollowingTimelineRequest'), context);
  const result = context.getElement('.missing', {name: 'missing'});
  pageObservers.get('getElement: missing').disconnect();
  assert.equal(await result, null);
  assert.equal(disconnects, 1);
  assert.equal(pageObservers.size, 0);
});

test('Retweets are hidden in Home, and in Lists only when asked to', () => {
  const context = vm.createContext({
    currentPageType: 'HomeTimeline', settings: {hideListRetweets: false}, isOnSeparatedTweetsTimeline: () => false,
  });
  vm.runInContext(section('function shouldHideTimelineTweet(', '//#endregion'), context);
  const hidden = (type, id) => Boolean(context.shouldHideTimelineTweet(type, id));
  assert.equal(hidden('RETWEET', 'urt:home:following:1'), true);
  assert.equal(hidden('RETWEETED_QUOTE_TWEET', 'urt:home:following:1'), true);
  assert.equal(hidden('TWEET', 'urt:home:following:1'), false);
  assert.equal(hidden('QUOTE_TWEET', 'urt:home:following:1'), false);
  assert.equal(hidden('RETWEET', 'urt:list-tweets:1'), false);
  context.settings.hideListRetweets = true;
  assert.equal(hidden('RETWEET', 'urt:list-tweets:1'), true);
  context.currentPageType = 'Profile';
  assert.equal(hidden('RETWEET', 'urt:reposts:1'), false);
  assert.equal(hidden('RETWEET', 'urt:profile:1'), false);
});

const API = 'https://api.x.com/graphql/example/TweetDetail?variables=1';
const respond = data => new Response(JSON.stringify(data), {headers: {'content-type': 'application/json'}});
function patcher(globals) {
  const context = vm.createContext({Response, ...globals});
  vm.runInContext(section('  function patchXwebResponse(', '  /**\n   * Adds "Turn off') +
    section('  const SENSITIVE_RE', '\n  function onDisabled()'), context);
  return context.patchXwebResponse;
}

test('sensitive media is shown however X reads the response, without touching others', async () => {
  const patch = patcher();
  const sensitive = {tweet: {__typename: 'Tweet', legacy: {possibly_sensitive: true}, media_entities2: [{sensitive_media_warning: {}}]}};
  const expected = {tweet: {__typename: 'Tweet', legacy: {possibly_sensitive: false}, media_entities2: [{sensitive_media_warning: null}]}};
  const plain = value => JSON.parse(JSON.stringify(value));
  assert.deepEqual(plain(await patch(respond(sensitive), API).json()), expected);
  assert.deepEqual(JSON.parse(await patch(respond(sensitive), API).text()), expected);
  const response = patch(respond(sensitive), API);
  assert.deepEqual(plain(await response.clone().clone().json()), expected);
  assert.deepEqual(plain(await response.json()), expected);
  const other = {tweet: {__typename: 'Tweet', legacy: {possibly_sensitive: false}}};
  assert.equal(await patch(respond(other), API).text(), JSON.stringify(other));
  assert.deepEqual(plain(await patch(respond(other), API).json()), other);
  assert.deepEqual(await patch(respond(sensitive), 'https://example.org/graphql/a/b').json(), sensitive);
  await assert.rejects(patch(new Response('<html>', {headers: {'content-type': 'application/json'}}), API).json(), {name: 'SyntaxError'});
});

test('X gets a response before its body has arrived', async () => {
  let finish;
  const body = new ReadableStream({start(controller) {
    finish = () => { controller.enqueue(new TextEncoder().encode('{"a":1}')); controller.close(); };
  }});
  const response = patcher()(new Response(body, {headers: {'content-type': 'application/json'}}), API);
  assert.equal(response.status, 200);
  const data = response.json();
  finish();
  assert.equal((await data).a, 1);
});

test('the blur is removed, but not the age check', async () => {
  const read = async interstitial => (await patcher()(respond({
    __typename: 'TweetWithVisibilityResults', media_visibility_results: {blurred_image_interstitial: interstitial},
  }), API).json()).media_visibility_results.blurred_image_interstitial;
  assert.equal(await read({opacity: 1}), null);
  assert.equal(await read({opacity: 1, interstitial_action: null}), null);
  const ageCheck = {opacity: 1, interstitial_action: {__typename: 'AgeVerificationPrompt'}};
  assert.deepEqual({...await read(ageCheck)}.interstitial_action.__typename, 'AgeVerificationPrompt');
});

test('only responses with something to change go through the slower parsing', async () => {
  let revived;
  const patch = patcher({JSON: {stringify: JSON.stringify, parse(text, reviver) { revived = Boolean(reviver); return JSON.parse(text, reviver); }}});
  const slow = async data => { await patch(respond(data), API).json(); return revived; };
  assert.equal(await slow({tweet: {__typename: 'Tweet', legacy: {possibly_sensitive: false}, media_entities2: [{sensitive_media_warning: null}]}}), false);
  for (const data of [
    {__typename: 'Tweet', legacy: {possibly_sensitive: true}},
    {__typename: 'Tweet', media_entities2: [{sensitive_media_warning: {adult_content: true}}]},
    {__typename: 'TweetWithVisibilityResults', media_visibility_results: {blurred_image_interstitial: {opacity: 1}}},
    {__typename: 'User', profile_metadata: {profile_interstitial_type: 'sensitive_media'}},
    {__typename: 'User', profile_metadata: {profile_interstitial_type: 'offensive_profile_content'}},
  ]) assert.equal(await slow(data), true, JSON.stringify(data));
});

test('other languages use the texts which X itself has', () => {
  const texts = {'View': 'Ver', 'This post is unavailable.': 'Este post no está disponible.'};
  const i18n = {language: 'es', options: {defaultNS: ['translation']},
    getResource: (language, namespace, key) => language == 'es' && namespace == 'translation' ? texts[key] : undefined};
  let router = null;
  const context = vm.createContext({lang: 'es', findRouter: () => router});
  vm.runInContext(section('const locales = {', '//#region Locale functions') + section('function getString(', '\n}\n') + '\n}\n' +
    section('let xCatalog', '//#endregion') + '\nglobalThis.getString = getString', context);
  assert.equal(context.getString('VIEW'), 'View');
  router = {options: {context: {i18n}}};
  assert.equal(context.getString('VIEW'), 'Ver');
  assert.equal(context.getString('POST_UNAVAILABLE'), 'Este post no está disponible.');
  // Not one of X's texts
  assert.equal(context.getString('SHOW'), 'Show');
  context.lang = 'pt';
  assert.equal(context.getString('SHOW'), 'Mostrar');
});

test('country lookups pause when X asks for fewer requests', async () => {
  let now = 1_000_000_000_000;
  let requests = [];
  let respond;
  const context = vm.createContext({
    lang: 'pt', document: {cookie: 'a=b; ct0=token'}, encodeURIComponent,
    Date: {now: () => now},
    fetch: async url => { requests.push(url); return respond(url); },
  });
  vm.runInContext(section('const getAccountLocation = (() => {', '\n//#endregion') + '\nglobalThis.lookup = getAccountLocation', context);
  const found = {data: {user_result_by_screen_name: {result: {about_profile: {account_based_in: 'Brazil'}}}}};
  // An id X no longer knows falls back to the other one, which is then remembered
  respond = url => url.includes('ysRHzREnu4E91WyHK0TzZw') ? new Response('', {status: 404}) : Response.json(found);
  assert.equal((await context.lookup('one')).account_based_in, 'Brazil');
  assert.equal(requests.length, 2);
  await context.lookup('ONE');
  assert.equal(requests.length, 2);
  await context.lookup('two');
  assert.equal(requests.length, 3);
  respond = () => new Response('', {status: 429, headers: {'x-rate-limit-reset': String(now / 1000 + 60)}});
  assert.equal(await context.lookup('three'), null);
  assert.equal(await context.lookup('four'), null);
  assert.equal(requests.length, 4);
  now += 61_000;
  respond = () => Response.json(found);
  assert.equal((await context.lookup('four')).account_based_in, 'Brazil');
  assert.equal(await context.lookup('../bad'), null);
  assert.equal(requests.length, 5);
  // The other id is still there for when the current one stops working
  respond = url => url.includes('bRnrA7UOXQ6H9sQwe9202Q') ? new Response('', {status: 404}) : Response.json(found);
  assert.equal((await context.lookup('five')).account_based_in, 'Brazil');
  assert.equal(requests.length, 7);
  // X's own requests tell which id is current
  context.lookup.learn('https://api.x.com/graphql/newer-id/AboutAccountQuery?variables=1');
  context.lookup.learn('https://api.x.com/graphql/other/HomeTimeline');
  context.lookup.learn('https://example.org/graphql/bad/AboutAccountQuery');
  respond = () => Response.json(found);
  await context.lookup('six');
  assert.ok(requests.at(-1).includes('/newer-id/'));
  assert.equal(requests.length, 8);
});

test('only the terms and privacy pages are left alone, not similar usernames', () => {
  const run = pathname => {
    let started = false;
    const context = vm.createContext({location: {pathname}, document: {}, globalObservers: new Map(), observeElement() { started = true; }});
    vm.runInContext(script.slice(script.lastIndexOf('function main() {'), script.lastIndexOf('//#endregion')) + '\nmain()', context);
    return started;
  };
  for (const path of ['/tos', '/privacy', '/en/tos', '/pt/privacy/', '/en/tos/previous', '/en/privacy/previous/version_12',
                      '/i/oauth2/authorize', '/oauth/authorize', '/account/access']) assert.equal(run(path), false, path);
  for (const path of ['/home', '/toshiba', '/privacyint', '/tosca/status/1', '/i/lists/1']) assert.equal(run(path), true, path);
});

test('hidden items are skipped by the J and K shortcuts until shown again', () => {
  const context = vm.createContext({});
  vm.runInContext(section('  function syncNavigationStops(', '\n  }\n') + '\n}', context);
  const element = attributes => {
    const map = new Map(Object.entries(attributes));
    return {
      map, hidden: false, inner: [], matches() { return this.hidden; },
      hasAttribute: name => map.has(name), getAttribute: name => map.get(name),
      setAttribute: (name, value) => map.set(name, value), removeAttribute: name => map.delete(name),
      querySelectorAll(selector) { return this.inner.filter($el => $el.map.has(selector.slice(1, -1))); },
    };
  };
  const $item = element({});
  const $stop = element({'data-navigation-stop': ''});
  $item.inner = [$stop];
  const names = () => [...$stop.map.keys()];
  context.syncNavigationStops($item);
  assert.deepEqual(names(), ['data-navigation-stop']);
  $item.hidden = true;
  context.syncNavigationStops($item);
  context.syncNavigationStops($item);
  assert.deepEqual(names(), ['data-truiter-navigation-stop']);
  $item.hidden = false;
  context.syncNavigationStops($item);
  assert.deepEqual(names(), ['data-navigation-stop']);
});

test('dialogs with their own URL keep the page behind them', () => {
  const $main = {isConnected: true};
  const context = vm.createContext({
    location: {pathname: '/i/keyboard_shortcuts'}, currentPagePath: '/someone', currentPageUrl: '/someone?a=1', currentPageType: 'Profile',
    $pageMain: $main, HOME_TIMELINE_TAB_SELECTOR: 'tabs', ROUTED_MODAL_SELECTORS: new Map(), viewerRouter: null,
    getPageType: () => '', document: {querySelector: selector => selector == 'main' ? $main : null},
    findRouter: () => ({state: {location: {search: context.search}}}), search: {'@modal': '/i/keyboard_shortcuts'},
  });
  vm.runInContext(section('  function isRoutedModalOpen(', '\n  }\n') + '\n}\n' +
    section('  function getModalBackgroundLocation(', '\n  }\n') + '\n}', context);
  assert.deepEqual({...context.getModalBackgroundLocation()}, {pathname: '/someone', search: '?a=1'});
  context.search = {};
  context.viewerRouter = null;
  assert.equal(context.getModalBackgroundLocation(), null);
});

test('script.js and styles.css agree on which pages keep their own layout', () => {
  const styles = readFileSync(join(__dirname, '..', 'styles.css'), 'utf8');
  const list = text => text.split(', ').sort();
  const [, own] = /fullWidthPages = ':not\(:is\(([^']+)\)\)'/.exec(script);
  const frames = [...styles.matchAll(/body:not\(:is\(([^)]+)\)\)/g)].map(match => match[1]);
  const widened = [...styles.matchAll(/body:is\(([^)]+)\)/g)].map(match => match[1]);
  assert.equal(new Set(frames).size, 1);
  assert.equal(new Set(widened).size, 1);
  assert.deepEqual([...list(frames[0]), ...list(widened[0])].sort(), list(own));
});

test('pruning preserves hoisted declarations and effectful initializers', () => {
  const dir = mkdtempSync(join(tmpdir(), 'truiter-prune-'));
  try {
    const input = join(dir, 'input.js');
    const output = join(dir, 'output.js');
    writeFileSync(input, `void function() {
      function read() { return flag; var flag = true; }
      let settled = read() === undefined || false;
      console.log(settled && true, read() || false);
      let unused = {value: console.log("object")};
      let alsoUnused = (() => console.log("initializer"))();
      console.log(read())
}()
`);
    execFileSync(process.execPath, [join(__dirname, '../tools/prune.mjs'), input, output]);
    assert.equal(execFileSync(process.execPath, [output], {encoding: 'utf8'}), 'true false\nobject\ninitializer\nundefined\n');
  } finally {
    rmSync(dir, {recursive: true, force: true});
  }
});

test('a setting without a decision fails the build', () => {
  const dir = mkdtempSync(join(tmpdir(), 'truiter-prune-'));
  try {
    const input = join(dir, 'input.js');
    writeFileSync(input, 'void function() {\nif (settings.somethingNew) console.log(1)\n}()\n');
    assert.throws(() => execFileSync(process.execPath, [join(__dirname, '../tools/prune.mjs'), input, join(dir, 'out.js')], {stdio: 'pipe'}),
      /settings missing from FOLD: somethingNew/);
  } finally {
    rmSync(dir, {recursive: true, force: true});
  }
});
