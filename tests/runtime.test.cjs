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

test('only same-origin Following requests are changed and native XHR arguments survive', () => {
  const host = 'https://x.com';
  const XMLHttpRequest = class {
    open(...args) { this.args = args; }
    send(...args) { this.body = args; }
  };
  const context = vm.createContext({
    XMLHttpRequest, URL, document: {baseURI: host}, location: {origin: host},
    userSortedFollowing: false,
  });
  vm.runInContext(section('const nativeXhrOpen', '/** @type {boolean} */'), context);
  const xhr = new XMLHttpRequest();
  const endpoint = '/i/api/graphql/example/HomeLatestTimeline';
  const url = new URL(endpoint, host);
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
  xhr.open('POST', '/i/api/graphql/example/AnotherOperation');
  xhr.send(body);
  assert.deepEqual(xhr.body, [body]);
  xhr.open('POST', new URL(endpoint, 'https://example.org'));
  xhr.send(body);
  assert.deepEqual(xhr.body, [body]);
  context.userSortedFollowing = true;
  xhr.open('GET', url);
  assert.equal(xhr.args[1], url);
});

test('account location shares in-flight work and tolerates network failure', async () => {
  let requests = 0;
  let complete;
  const context = vm.createContext({
    AbortSignal, document: {cookie: ''}, lang: 'en',
    fetch: () => {
      requests++;
      return new Promise((resolve, reject) => { complete = {resolve, reject}; });
    },
  });
  vm.runInContext(section('const accountLocationCache', '\nfunction getStateEntities'), context);
  const first = context.getAccountLocation('tester');
  const second = context.getAccountLocation('Tester');
  assert.equal(first, second);
  assert.equal(requests, 1);
  complete.reject(new Error('unavailable'));
  assert.equal(await first, null);
  assert.equal(await context.getAccountLocation('tester'), null);
  assert.equal(requests, 1);
});

test('cancelled DOM lookup disconnects immediately', async () => {
  let queries = 0;
  let disconnects = 0;
  const context = vm.createContext({
    setTimeout, clearTimeout,
    document: {querySelector() { queries++; return null; }},
    MutationObserver: class { observe() {} disconnect() { disconnects++; } },
  });
  vm.runInContext(section('function getElement(', '\nfunction getTopLevelProps'), context);
  const controller = new AbortController();
  const result = context.getElement('.missing', {signal: controller.signal});
  controller.abort();
  assert.equal(await result, null);
  assert.equal(disconnects, 1);
  assert.equal(queries, 1);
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

test('a tabbed timeline only follows replacement nodes that match its selector', async () => {
  const observers = new Map();
  let changes = 0;
  let scans = 0;
  const frames = [];
  class Element {
    constructor(timeline) { this.timeline = timeline; this.isConnected = true; }
    matches() { return this.timeline; }
    hasAttribute() { return true; }
  }
  const timeline = new Element(true);
  timeline.parentElement = {};
  const context = vm.createContext({
    HTMLElement: Element,
    Selectors: {TIMELINE: '.timeline'},
    pageSetup: new AbortController(),
    pageObservers: new Map(),
    pageIsNot: () => () => false,
    getElement: async () => timeline,
    observeElement: (_target, callback, options) => observers.set(options.name, callback),
    requestAnimationFrame: callback => frames.push(callback),
    onTimelineChange: () => scans++,
  });
  vm.runInContext(section('async function observeTimeline(', 'async function observeIndividualTweetTimeline('), context);
  await context.observeTimeline('Search', {isTabbed: true, onTabChanged: () => changes++});
  observers.get('timeline parent')([{addedNodes: [new Element(false)]}]);
  assert.equal(changes, 0);
  observers.get('timeline parent')([{addedNodes: [new Element(true)]}]);
  assert.equal(changes, 1);
  observers.get('timeline')([{}]);
  observers.get('timeline')([{}]);
  assert.equal(frames.length, 1);
  frames.shift()();
  assert.equal(scans, 1);
});

test('link headlines remain literal text', () => {
  class Element {
    children = [];
    style = {};
    dataset = {};
    append(...children) { this.children.push(...children); }
    getAttribute() { return 'example.org News <update> & notes'; }
  }
  const link = new Element();
  const context = vm.createContext({
    document: {createElement: () => new Element()},
    fontFamilyRule: null,
  });
  vm.runInContext(section('function restoreLinkHeadline(', '/**\n * @param {{'), context);
  const tweet = {querySelector: () => link};
  context.restoreLinkHeadline(tweet);
  context.restoreLinkHeadline(tweet);
  assert.equal(link.children.length, 1);
  assert.equal(link.children[0].children[1].textContent, 'News <update> & notes');
});
