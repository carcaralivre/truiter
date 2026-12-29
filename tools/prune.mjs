// Folds the fixed Truiter config into CPFT's script.js and removes dead code.
// Usage: node prune.mjs <in> <out>
import fs from 'node:fs'
import recast from 'recast'
import * as babelParser from '@babel/parser'
import _traverse from '@babel/traverse'
import * as t from '@babel/types'
const traverse = _traverse.default ?? _traverse

// Names as in CPFT's default-settings.js.
const FOLD = {
  // Home timeline
  defaultToFollowing: true,
  defaultFollowingToRecent: true,
  hideFollowingMenu: false,
  hideForYouTimeline: false,
  hideManageTimelines: false,
  disableHomeTimeline: false,
  disabledHomeTimelineRedirect: 'notifications',
  retweets: 'hide',
  quoteTweets: 'ignore',
  hideSeeNewTweets: true,
  hideSuggestedContentTimeline: true,
  hideInlinePrompts: true,
  hideTimelineTweetBox: false,
  fullWidthContent: true,
  fullWidthMedia: true,
  // Tweets
  hideUnavailableQuoteTweets: true,
  hideProfileRetweets: false,
  hideAiTweets: false,
  hidePaidPartnerships: false,
  hidePremiumReplies: false,
  showPremiumReplyBusiness: true,
  showPremiumReplyFollowedBy: true,
  showPremiumReplyFollowersCount: false,
  showPremiumReplyFollowersCountAmount: '1000000',
  showPremiumReplyFollowing: true,
  showPremiumReplyGovernment: true,
  hideDiscoverSuggestions: true,
  tweakQuoteTweetsPage: true,
  restoreLinkHeadlines: true,
  restoreQuoteTweetsLink: true,
  restoreOtherInteractionLinks: true,
  addFocusedTweetAccountLocation: true,
  addUserHoverCardAccountLocation: true,
  sortReplies: 'relevant',
  hideSortRepliesMenu: false,
  // The old grid of photos instead of the carousel (was revertMediaCarousel)
  tweetMediaGrid: true,
  disableVideoScrolling: false,
  disableVideoLooping: false,
  bypassMediaContextMenu: false,
  cleanTweetLinks: false,
  hideBookmarkButton: false,
  showBookmarkButtonUnderFocusedTweets: true,
  hideShareTweetButton: true,
  hideViews: true,
  hideMetrics: false,
  hideBookmarkMetrics: true,
  hideFollowingMetrics: true,
  hideLikeMetrics: true,
  hideProfileHeaderMetrics: true,
  hideQuoteTweetMetrics: true,
  hideReplyMetrics: true,
  hideRetweetMetrics: true,
  reducedInteractionMode: false,
  // Notifications
  hideNotifications: 'ignore',
  hideNotificationLikes: false,
  hideNotificationRecommendations: false,
  hideNotificationRetweets: false,
  // Premium and other X products
  premiumBlueChecks: 'replace',
  hidePremiumUpsells: true,
  hideVerifiedTabs: true,
  hideSubscriptions: true,
  hideEditImage: true,
  hideGrok: false,
  hideMoney: false,
  fastBlock: true,
  // Appearance
  revertXBranding: false,
  darkModeTheme: 'lightsOut',
  lightModeTheme: 'light',
  dontUseChirpFont: false,
  fontSize: 'default',
  navBaseFontSize: false,
  dropdownMenuFontWeight: true,
  uninvertFollowButtons: true,
  themeFollowButtons: false,
  removeSidebarPanelGradients: false,
  // Navigation
  hideComposeTweet: true,
  hideAccountSwitcher: true,
  hideChatDrawer: true,
  hideExploreNav: false,
  hideExploreNavWithSidebar: true,
  hideExplorePageContents: true,
  hideConnectNav: true,
  hideCreatorStudioNav: true,
  hideBusinessNav: true,
  hideAdsNav: true,
  hideSpacesNav: true,
  hideArticlesNav: false,
  hideCalls: false,
  hideChatNav: false,
  hideCommunitiesNav: false,
  hideHistoryNav: false,
  hideListsNav: false,
  // Sidebar
  hideSidebarContent: true,
  showRelevantPeople: false,
  hideLiveBroadcasts: false,
  hideSuggestedFollows: false,
  hideTodaysNews: false,
  hideWhatsHappening: false,
  hideLiveBroadcastBar: false,
}

// Changed at runtime by the List menu.
const DYNAMIC = new Set(['hideListRetweets'])

const KEEP_LOCALES = new Set(['en', 'pt'])

const [input, output] = process.argv.slice(2)
const WRAP_START = 'void function() {\n'
const WRAP_END = '\n}()\n'
let code = fs.readFileSync(input, 'utf8')
if (!code.startsWith(WRAP_START) || !code.endsWith(WRAP_END)) throw new Error('unexpected wrapper')
code = code.slice(WRAP_START.length, -WRAP_END.length)
const ast = recast.parse(code, {
  parser: {parse: src => babelParser.parse(src, {sourceType: 'script', tokens: true, allowReturnOutsideFunction: true, errorRecovery: false})},
})

const unknown = new Set()
const used = new Set()

function isConst(node) {
  if (!node) return false
  if (t.isStringLiteral(node) || t.isNumericLiteral(node) || t.isBooleanLiteral(node) || t.isNullLiteral(node)) return true
  if (t.isIdentifier(node, {name: 'undefined'})) return true
  if (t.isTemplateLiteral(node)) return node.expressions.every(isConst)
  if (t.isUnaryExpression(node)) return ['!', '-', '+', 'void'].includes(node.operator) && isConst(node.argument)
  if (t.isBinaryExpression(node)) return isConst(node.left) && isConst(node.right)
  if (t.isLogicalExpression(node)) return isConst(node.left) && isConst(node.right)
  if (t.isParenthesizedExpression(node)) return isConst(node.expression)
  return false
}

function value(path) {
  let r = path.evaluate()
  if (!r.confident) throw new Error('not confident: ' + recast.print(path.node).code)
  return r.value
}

function hasLexical(block) {
  return block.body.some(s => t.isVariableDeclaration(s) && s.kind != 'var' || t.isFunctionDeclaration(s) || t.isClassDeclaration(s))
}

// Whether a statement declares anything visible outside itself.
function hoists(path) {
  let found = false
  path.traverse({
    FunctionDeclaration(p) { found = true; p.stop() },
    VariableDeclaration(p) { if (p.node.kind == 'var') { found = true; p.stop() } },
    Function(p) { p.skip() },
  })
  return found
}

function replaceStatement(path, stmt) {
  if (!stmt) {
    if (path.parentPath.isIfStatement() && path.key == 'alternate') path.parentPath.node.alternate = null
    else path.remove()
    return
  }
  if (t.isBlockStatement(stmt) && (path.parentPath.isBlockStatement() || path.parentPath.isProgram()) && !hasLexical(stmt)) {
    if (stmt.body.length) path.replaceWithMultiple(stmt.body)
    else path.remove()
  } else {
    path.replaceWith(stmt)
  }
}

// 1. Fold config reads and drop unused locales.
traverse(ast, {
  MemberExpression(path) {
    let {node} = path
    if (!t.isIdentifier(node.object, {name: 'settings'})) return
    if (node.computed) throw new Error('computed setting: ' + recast.print(node).code)
    let key = node.property.name
    if (DYNAMIC.has(key)) return
    if (!Object.hasOwn(FOLD, key)) { unknown.add(key); return }
    used.add(key)
    if (path.parentPath.isAssignmentExpression({left: node}) || path.parentPath.isUpdateExpression()) {
      throw new Error('assignment to folded key ' + key)
    }
    path.replaceWith(t.valueToNode(FOLD[key]))
  },
  VariableDeclarator(path) {
    let {node} = path
    if (t.isIdentifier(node.id, {name: 'locales'}) && t.isObjectExpression(node.init)) {
      node.init.properties = node.init.properties.filter(p => KEEP_LOCALES.has(p.key.name ?? p.key.value))
    }
  },
})

// A setting which hasn't been decided on needs a look.
if (unknown.size) throw new Error('settings missing from FOLD: ' + [...unknown].join(', '))
const unused = Object.keys(FOLD).filter(key => !used.has(key))
if (unused.length) console.error('settings not used upstream:', unused.join(', '))

// 2. Simplify constant expressions and dead branches until nothing changes.
let changed = true
let rounds = 0
while (changed) {
  changed = false
  rounds++
  traverse.cache.clear()
  traverse(ast, {
    'UnaryExpression|BinaryExpression': {
      exit(path) {
        let {node} = path
        let foldable = t.isUnaryExpression(node, {operator: '!'}) || (t.isBinaryExpression(node) && ['==', '!=', '===', '!=='].includes(node.operator))
        if (foldable && isConst(node)) {
          let v = value(path)
          if (['string', 'number', 'boolean'].includes(typeof v) || v === null) {
            if (t.isStringLiteral(path.node) || (t.isBooleanLiteral(path.node))) return
            path.replaceWith(t.valueToNode(v)); changed = true
          }
        }
      },
    },
    LogicalExpression: {
      exit(path) {
        let {left, right, operator} = path.node
        if (!isConst(left)) {
          // x && true / x || false in a test position keep their meaning as x's truthiness
          // x && true / x || false for a boolean x, or x && true && y, are x or x && y
          if (isConst(right) && (operator == '&&' && value(path.get('right')) === true || operator == '||' && value(path.get('right')) === false) &&
              (isBoolean(left, path.scope) || path.parentPath.isLogicalExpression({operator: '&&', left: path.node}) && operator == '&&')) {
            path.replaceWith(left); changed = true
            return
          }
          // x && false for a boolean x
          if (operator == '&&' && t.isBooleanLiteral(right, {value: false}) && isPure(left) && isBoolean(left, path.scope)) {
            path.replaceWith(right); changed = true
            return
          }
          if (isConst(right) && (path.parentPath.isIfStatement({test: path.node}) || path.parentPath.isConditionalExpression({test: path.node}) || path.parentPath.isUnaryExpression({operator: '!'}) || path.parentPath.isLogicalExpression())) {
            let rv = value(path.get('right'))
            if (operator == '&&' && rv && isTestContext(path)) { path.replaceWith(left); changed = true }
            else if (operator == '||' && !rv && isTestContext(path)) { path.replaceWith(left); changed = true }
            else if (operator == '&&' && !rv && isTestContext(path) && isPure(left)) { path.replaceWith(t.booleanLiteral(false)); changed = true }
            else if (operator == '||' && rv && isTestContext(path) && isPure(left)) { path.replaceWith(t.booleanLiteral(true)); changed = true }
          }
          return
        }
        let lv = value(path.get('left'))
        let pick
        if (operator == '&&') pick = lv ? right : left
        else if (operator == '||') pick = lv ? left : right
        else pick = lv == null ? right : left
        path.replaceWith(pick); changed = true
      },
    },
    ConditionalExpression: {
      exit(path) {
        // x ? y : y
        if (isPure(path.node.test) && isConst(path.node.consequent) && t.isNodesEquivalent(path.node.consequent, path.node.alternate)) {
          path.replaceWith(path.node.consequent); changed = true
          return
        }
        if (!isConst(path.node.test)) return
        path.replaceWith(value(path.get('test')) ? path.node.consequent : path.node.alternate); changed = true
      },
    },
    IfStatement: {
      exit(path) {
        if (isConst(path.node.test)) {
          let v = value(path.get('test'))
          replaceStatement(path, v ? path.node.consequent : path.node.alternate); changed = true
          return
        }
        let {node} = path
        if (node.alternate && t.isBlockStatement(node.alternate) && node.alternate.body.length == 0) { node.alternate = null; changed = true }
        if (!node.alternate && t.isBlockStatement(node.consequent) && node.consequent.body.length == 0 && isPure(node.test)) { path.remove(); changed = true }
      },
    },
    ReturnStatement(path) {
      if (t.isIdentifier(path.node.argument, {name: 'undefined'})) { path.node.argument = null; changed = true }
      // Nothing to do at the end of a function
      let block = path.parentPath
      if (!path.node.argument && block.isBlockStatement() && block.parentPath.isFunction() && path.key == block.node.body.length - 1) {
        path.remove(); changed = true
      }
    },
    BlockStatement(path) {
      let body = path.node.body
      let i = body.findIndex(s => t.isReturnStatement(s) || t.isThrowStatement(s))
      if (i === -1) return
      const unreachable = path.get('body').slice(i + 1)
      // Even unreachable statements can introduce hoisted or lexical bindings.
      const declares = unreachable.some(statement => statement.isDeclaration() && !['let', 'const'].includes(statement.node.kind) || hoists(statement))
      for (const statement of unreachable) {
        // Constants can only be used by the code going away with them.
        if (!declares || statement.isExpressionStatement() || statement.isReturnStatement() || statement.isThrowStatement() ||
            (statement.isTryStatement() || statement.isIfStatement() || statement.isLoop()) && !hoists(statement)) {
          statement.remove()
          changed = true
        }
      }
    },
    'OptionalMemberExpression|OptionalCallExpression': {
      exit(path) {
        // null?.anything
        let {node, parentPath} = path
        let isChained = parentPath.isOptionalMemberExpression({object: node}) || parentPath.isOptionalCallExpression({callee: node})
        if (isChained) return
        while (t.isOptionalMemberExpression(node) || t.isOptionalCallExpression(node)) {
          let inner = node.object || node.callee
          if (node.optional && t.isNullLiteral(inner)) {
            path.replaceWith(t.identifier('undefined')); changed = true
            return
          }
          node = inner
        }
      },
    },
    EmptyStatement(path) {
      if (path.parentPath.isBlockStatement() || path.parentPath.isProgram()) { path.remove(); changed = true }
    },
    ExpressionStatement(path) {
      if (isConst(path.node.expression) && !t.isStringLiteral(path.node.expression)) { path.remove(); changed = true }
    },
    // `cond ? [...] : []` folded into spreads leaves `...[]`
    SpreadElement(path) {
      if (t.isArrayExpression(path.node.argument) && path.parentPath.isArrayExpression()) {
        path.replaceWithMultiple(path.node.argument.elements); changed = true
      }
    },
  })

  // Fold never-reassigned boolean variables and calls to empty functions.
  traverse.cache.clear()
  traverse(ast, {
    Scope(path) {
      for (let binding of Object.values(path.scope.bindings)) {
        let decl = binding.path
        if (!binding.referenced) continue
        // Variables which are only ever set to the value they start with
        if (decl.isVariableDeclarator() && (t.isBooleanLiteral(decl.node.init) || t.isNullLiteral(decl.node.init)) && binding.constantViolations.length &&
            binding.constantViolations.every(v => v.isAssignmentExpression({operator: '='}) && v.parentPath.isExpressionStatement() &&
              t.isNodesEquivalent(v.node.right, decl.node.init))) {
          for (let v of binding.constantViolations) v.parentPath.remove()
          for (let ref of binding.referencePaths) ref.replaceWith(t.cloneNode(decl.node.init))
          changed = true
          continue
        }
        if (binding.constantViolations.length) continue
        if (decl.isVariableDeclarator() && t.isBooleanLiteral(decl.node.init) && decl.parentPath.node.kind != 'var') {
          for (let ref of binding.referencePaths) { ref.replaceWith(t.booleanLiteral(decl.node.init.value)); changed = true }
        } else if (decl.isFunctionDeclaration() && !decl.node.async && !decl.node.generator && constantReturn(decl.node)) {
          let result = constantReturn(decl.node)
          for (let ref of binding.referencePaths) {
            let call = ref.parentPath
            let isRead = node => isPure(node) || t.isMemberExpression(node, {computed: false}) && isRead(node.object)
            if (!call.isCallExpression({callee: ref.node}) || !call.node.arguments.every(isRead)) continue
            call.replaceWith(t.cloneNode(result)); changed = true
          }
        } else if (decl.isFunctionDeclaration() && !decl.node.async && decl.node.body.body.length == 0) {
          for (let ref of binding.referencePaths) {
            let call = ref.parentPath
            if (!call.isCallExpression({callee: ref.node}) || !call.node.arguments.every(isPure)) continue
            if (call.parentPath.isExpressionStatement()) call.parentPath.remove()
            else call.replaceWith(t.identifier('undefined'))
            changed = true
          }
        }
      }
    },
  })

  // Remove unreferenced declarations.
  traverse.cache.clear()
  traverse(ast, {
    Scope(path) {
      for (let [name, binding] of Object.entries(path.scope.bindings)) {
        if (binding.referenced || binding.kind == 'param' || binding.kind == 'module') continue
        let decl = binding.path
        if (decl.isFunctionDeclaration()) {
          if (binding.constantViolations.length) continue
          decl.remove(); changed = true
        } else if (decl.isVariableDeclarator() && t.isIdentifier(decl.node.id) && !decl.parentPath.parentPath.isFor()) {
          let init = decl.node.init
          if (init && !isRemovableInit(init)) continue
          if (!binding.constantViolations.every(v => v.isAssignmentExpression() && v.parentPath.isExpressionStatement() && isPure(v.node.right))) continue
          for (let v of binding.constantViolations) { v.parentPath.remove() }
          decl.remove(); changed = true
        }
      }
    },
  })
  // Drop texts and icons which nothing mentions any more.
  if (!changed) changed = pruneTables()
  if (rounds > 30) throw new Error('no fixpoint')
}

// The literal returned by a function which does nothing else.
function constantReturn(fn) {
  let [statement, ...rest] = fn.body.body
  if (rest.length || !t.isReturnStatement(statement)) return null
  let {argument} = statement
  return t.isBooleanLiteral(argument) || t.isNullLiteral(argument) ? argument : null
}

function pruneTables() {
  let tables = []
  let mentioned = new Set()
  traverse.cache.clear()
  traverse(ast, {
    VariableDeclarator(path) {
      let {id, init} = path.node
      if (!t.isObjectExpression(init) || !['locales', 'Svgs'].includes(id.name)) return
      tables.push(...(id.name == 'locales' ? init.properties.map(p => p.value) : [init]))
      path.skip()
    },
    StringLiteral(path) { mentioned.add(path.node.value) },
    MemberExpression(path) { if (!path.node.computed) mentioned.add(path.node.property.name) },
  })
  let removed = false
  for (let table of tables) {
    let kept = table.properties.filter(p => mentioned.has(p.key.name ?? p.key.value))
    removed ||= kept.length < table.properties.length
    table.properties = kept
  }
  return removed
}

function isTestContext(path) {
  let p = path.parentPath
  return p.isIfStatement({test: path.node}) || p.isConditionalExpression({test: path.node}) || p.isUnaryExpression({operator: '!'}) || (p.isLogicalExpression() && isTestContext(p))
}

// Has true or false as its value, whatever its operands are.
function isBoolean(node, scope) {
  if (t.isIdentifier(node)) {
    let binding = scope.getBinding(node.name)
    return Boolean(binding?.constant && binding.path.isVariableDeclarator() && binding.path.node.init && isBoolean(binding.path.node.init, binding.path.scope))
  }
  return t.isBooleanLiteral(node) || t.isUnaryExpression(node, {operator: '!'}) ||
    (t.isBinaryExpression(node) && ['==', '!=', '===', '!==', '<', '>', '<=', '>='].includes(node.operator)) ||
    (t.isLogicalExpression(node) && isBoolean(node.left, scope) && isBoolean(node.right, scope))
}

function isPure(node) {
  return isConst(node) || t.isIdentifier(node) || t.isArrowFunctionExpression(node) || t.isFunctionExpression(node) ||
    (t.isUnaryExpression(node, {operator: '!'}) && isPure(node.argument)) ||
    (t.isLogicalExpression(node) && isPure(node.left) && isPure(node.right)) ||
    (t.isBinaryExpression(node) && isPure(node.left) && isPure(node.right))
}

function isRemovableInit(init) {
  if (t.isTemplateLiteral(init)) return init.expressions.every(isRemovableInit)
  if (isPure(init) || t.isFunctionExpression(init) || t.isArrowFunctionExpression(init) || t.isRegExpLiteral(init) ||
      t.isIdentifier(init)) return true
  if (t.isObjectExpression(init)) {
    return init.properties.every(property =>
      (t.isObjectProperty(property) && !property.computed && isRemovableInit(property.value)) ||
      (t.isObjectMethod(property) && !property.computed))
  }
  if (t.isArrayExpression(init)) return init.elements.every(element => !element || isRemovableInit(element))
  if (t.isNewExpression(init) && t.isIdentifier(init.callee) && ['Map', 'Set', 'WeakMap', 'WeakSet'].includes(init.callee.name)) return true
  return false
}

fs.writeFileSync(output, WRAP_START + recast.print(ast, {quote: 'single', reuseWhitespace: true}).code + WRAP_END)
console.error('rounds', rounds)
