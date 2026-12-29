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
    XMLHttpRequest, URL, location: {origin: host}, settings: {}, error: assert.fail,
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
    section('function getElement(', '//#region Requests'), context);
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

test('sensitive media is shown without touching other responses', async () => {
  const context = vm.createContext({Headers, Response, lang: 'en'});
  vm.runInContext(section('  async function patchXwebResponse(', '\n  function main()'), context);
  const url = 'https://api.x.com/graphql/example/TweetDetail?variables=1';
  const respond = data => new Response(JSON.stringify(data), {headers: {'content-type': 'application/json'}});
  const sensitive = {tweet: {__typename: 'Tweet', legacy: {possibly_sensitive: true}, media_entities2: [{sensitive_media_warning: {}}]}};
  const patched = await (await context.patchXwebResponse(respond(sensitive), url)).json();
  assert.equal(patched.tweet.legacy.possibly_sensitive, false);
  assert.equal(patched.tweet.media_entities2[0].sensitive_media_warning, null);
  const untouched = respond({tweet: {__typename: 'Tweet', legacy: {}}});
  assert.equal(await context.patchXwebResponse(untouched, url), untouched);
  const elsewhere = respond(sensitive);
  assert.equal(await context.patchXwebResponse(elsewhere, 'https://example.org/graphql/a/b'), elsewhere);
});

test('script.js and styles.css agree on which pages keep their own layout', () => {
  const styles = readFileSync(join(__dirname, '..', 'styles.css'), 'utf8');
  const [, pages] = /fullWidthPages = '(:not\(:is\([^']+\)\))'/.exec(script);
  assert.equal(styles.split(`body${pages} `).length - 1, styles.split(':not(:is(').length - 1);
});

test('pruning preserves hoisted declarations and effectful initializers', () => {
  const dir = mkdtempSync(join(tmpdir(), 'truiter-prune-'));
  try {
    const input = join(dir, 'input.js');
    const output = join(dir, 'output.js');
    writeFileSync(input, `void function() {
      function read() { return flag; var flag = true; }
      let unused = {value: console.log("object")};
      let alsoUnused = (() => console.log("initializer"))();
      console.log(read())
}()
`);
    execFileSync(process.execPath, [join(__dirname, '../tools/prune.mjs'), input, output]);
    assert.equal(execFileSync(process.execPath, [output], {encoding: 'utf8'}), 'object\ninitializer\nundefined\n');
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
