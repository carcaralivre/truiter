"""Run the packaged extension in Firefox against a local X-like document."""
import json
import os
import shutil
import socket
import subprocess
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile

from marionette_driver.addons import Addons
from marionette_driver.keys import Keys
from marionette_driver.marionette import Marionette

ROOT = Path(__file__).resolve().parents[1]
FIXTURE = Path(__file__).with_name("fixture.html").read_bytes()


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.end_headers()
        self.wfile.write(FIXTURE)

    def log_message(self, *_):
        pass


def fixture_package(path, update=False):
    """The built package, for the local page. An update has a different nav item."""
    version = json.loads((ROOT / "manifest.json").read_text())["version"]
    with ZipFile(ROOT / "web-ext-artifacts" / f"truiter-{version}.zip") as source, ZipFile(path, "w") as target:
        for name in source.namelist():
            data = source.read(name)
            if name == "manifest.json":
                manifest = json.loads(data)
                for entry in manifest["content_scripts"]:
                    entry["matches"] = ["http://127.0.0.1/*"]
                manifest["host_permissions"] = ["http://127.0.0.1/*"]
                if update:
                    manifest["version"] += ".1"
                data = json.dumps(manifest)
            if name == "nav.js" and update:
                old = b'a.classList.add("truiter-nav");'
                assert data.count(old) == 1
                data = data.replace(old, old + b' a.dataset.update = "";')
            target.writestr(name, data)


def check(client, origin, update):
    def execute(script):
        return client.execute_script(script)

    def wait(script):
        end = time.monotonic() + 5
        while time.monotonic() < end:
            result = execute(script)
            if result:
                return result
            time.sleep(0.05)
        raise AssertionError(script + "\n" + execute("return (document.documentElement.dataset.truiterError || '') + document.body.className + document.querySelector('main').innerHTML"))

    def resize(width, height=800):
        client._send_message("WebDriver:SetWindowRect", {"width": width, "height": height})
        wait(f"return innerWidth === {width}")

    def shown(selector):
        return f"(() => {{ const e = document.querySelector({json.dumps(selector)}); return Boolean(e && e.getClientRects().length); }})()"

    def nav_is_aligned(wide):
        wait(f"""const nav = document.querySelector('nav');
          const icons = [...nav.querySelectorAll('a')].map(link => link.querySelector('svg'));
          const links = [...nav.querySelectorAll('.truiter-nav')];
          return icons.length === 6 && links.length === 3 &&
            links.map(link => link.getAttribute('href')).join() === '/tester/lists,/tester/communities,/settings' &&
            links.every(link => !link.querySelector('.bg-btn-brand')) &&
            links[2].nextElementSibling.id === 'more' &&
            new Set(icons.map(icon => icon.getBoundingClientRect().left)).size === 1 &&
            links.map(link => link.textContent).join() === 'Lists,Communities,Settings' &&
            links.every(link => link.querySelectorAll('svg').length === 1 &&
              link.querySelector('.text-headline2').dataset.label === link.textContent &&
              Boolean(link.querySelector('.label').getBoundingClientRect().width) === {str(wide).lower()}) &&
            !{shown('#more')} && !{shown('#sidebar-compose-post')};""")

    def wait_menu(menu, item):
        execute(f"document.querySelector('{menu}').click()")
        wait(f"return {shown(item)}")

    # Home opens on Following, without Retweets, ads or suggestions.
    client.navigate(origin + "/home")
    resize(1440)
    wait("return document.body.classList.contains('HomeTimeline')")
    wait("return document.querySelector('[data-pinned-timeline=following]').getAttribute('aria-selected') === 'true'")
    wait("""return [...document.querySelectorAll('main li')].slice(0, 4).map(row => Boolean(row.firstElementChild.getClientRects().length)).join()
            === 'true,false,false,false'""")
    assert not execute(f"return {shown('aside')} || {shown('#grok-dock')} || {shown('#chat-dock')} || {shown('[data-engagement-action=share]')}")
    # The content fills the window, past X's 1280px and 600px limits. Text doesn't.
    for width, margin in ((1399, 70), (1440, 70), (1920, 70), (900, 70), (600, 0)):
        resize(width)
        wait(f"return document.querySelectorAll('main .feed').length === {2 if width >= 1400 else 1}")
        left, right = execute("""const main = document.querySelector('main').getBoundingClientRect();
            return [main.left - document.querySelector('[data-app-frame-nav]').getBoundingClientRect().right,
                    document.documentElement.clientWidth - main.right]""")
        assert abs(left) < 1 and abs(right - margin) < 1, (width, left, right)
        text, media = execute("return ['.wrap-anywhere', '.media'].map(name => document.querySelector(`main article ${name}`).getBoundingClientRect().width)")
        assert text == min(media, 900) and (media > 900) == (width == 1399), (width, text, media)
    resize(1440)
    # So do Calls and Grok, and Chat along with the column next to it.
    for path, body, last in (("/i/calls", "Calls", "main"), ("/i/grok", "Grok", "main"), ("/i/chat", "Chat", ".content")):
        execute(f"window.wrappedJSObject.navigate('{path}')")
        wait(f"return document.body.classList.contains('{body}')")
        for width, margin in ((1920, 70), (900, 70), (600, 0)):
            resize(width)
            # Where the content ends, leaving out the box's own margin.
            right = execute(f"""const box = document.querySelector('{last}');
                return document.documentElement.clientWidth - box.getBoundingClientRect().right + parseFloat(getComputedStyle(box).paddingRight)""")
            assert abs(right - margin) < 1, (path, width, right)
            # X hides the names in the nav on Grok and Chat.
            assert execute("return Boolean(document.querySelector('nav .label').getBoundingClientRect().width)") == (width > 1100), (path, width)
    resize(1440)
    assert execute(f"return {shown('aside')}")
    execute("window.wrappedJSObject.navigate('/home')")
    wait("return document.body.classList.contains('HomeTimeline')")
    wait("return document.querySelector('[data-pinned-timeline=following]').getAttribute('aria-selected') === 'true'")
    # A wide window has two timelines, filtered alike, each with its title over it.
    columns = """[...document.querySelectorAll('main .feed')].map(feed => {
        const rows = [...feed.querySelectorAll('li')].map(row => row.firstElementChild.getClientRects().length ? 'shown' : 'hidden');
        return [feed.querySelector('[id^="urt:"]').id.split(':')[2], Math.round(feed.getBoundingClientRect().width), ...rows].join();
      })"""
    titles = "[...document.querySelectorAll('#truiter-columns > div > button')]"
    names = {"for-you": "For you", "following": "Following", "tag": "Soccer"}
    def feeds(*ids):
        width = execute("return document.querySelector('main').getBoundingClientRect().width") / len(ids)
        want = [f"{id},{round(width)},shown,hidden,hidden,hidden" for id in ids]
        wait(f"return JSON.stringify({columns}) === {json.dumps(json.dumps(want, separators=(',', ':')))}")
        # One column has X's own tabs.
        want = [names[id] for id in ids] if len(ids) > 1 else []
        wait(f"return JSON.stringify({titles}.map(title => title.textContent)) === {json.dumps(json.dumps(want, separators=(',', ':')))} && {shown('main [role=tablist]')} === {str(len(ids) == 1).lower()}")
    menu = "[...document.querySelectorAll('#truiter-columns [role=menu] button')]"
    def open_list(column):
        client.find_elements("css selector", "#truiter-columns > div > button")[column].click()
        wait(f"return {menu}.length > 0")
    def pick(column, name):
        open_list(column)
        client.execute_script(f"{menu}.find(item => item.textContent === arguments[0]).click()", [name])
        wait(f"return {menu}.length === 0")
    page = "window.wrappedJSObject"
    def revisit(change=""):
        """Leaves Home and comes back, with a change to the page in between."""
        execute(f"{page}.navigate('/settings'); {page}.eval({json.dumps(change)})")
        wait("return !document.body.classList.contains('HomeTimeline')")
        execute(f"{page}.navigate('/home')")
    feeds("following", "for-you")
    # Short timelines, like the gray lines while they load, don't push each other down.
    assert execute("""const page = document.querySelector('main > div');
        page.style.minHeight = '3000px';
        const gap = document.querySelector('main .feed').getBoundingClientRect().top - document.querySelector('main header').getBoundingClientRect().bottom;
        page.style.minHeight = '';
        return Math.round(gap)""") == 0
    # X refreshes the open timeline, and the other one goes along.
    assert execute(f"{page}.eval('refreshed.length = 0; feedApi.current.fetchTop()'); return {page}.eval('refreshed.join()')") == "for-you,following"
    # Going to the top is up to the first one: two at once would leave the page displaced.
    go_top = f"{page}.eval('refreshed.length = 0; feedApi.current.refreshOrGoTop()'); return {page}.eval('refreshed.join()')"
    assert execute(go_top) == "for-you,following top"
    execute("document.body.style.minHeight = '5000px'; scrollTo(0, 1000)")
    wait("return scrollY === 1000")
    assert execute(go_top) == "following top"
    execute("document.body.style.minHeight = ''; scrollTo(0, 0)")
    # The name and its arrow are in the middle of the title, and it's under the middle of the column.
    left, right, middle = execute(f"""const [name, arrow, title, cell] = ['span', 'svg', null, null].map((part, index) =>
          (part ? {titles}[1].querySelector(part) : index === 2 ? {titles}[1] : {titles}[1].parentElement).getBoundingClientRect());
        return [name.left - title.left, title.right - arrow.right + arrow.width / 4, title.left + title.width / 2 - cell.left - cell.width / 2]""")
    assert abs(left - right) < 1 and abs(middle) < 1, (left, right, middle)
    # The list has X's order, what's in each column, and the way to pin others.
    open_list(1)
    assert execute(f"return {menu}.map(item => [item.textContent, item.getAttribute('aria-checked'), item.getAttribute('aria-label')].join())") == [
        "For you,true,", "Following,false,Following, swap columns", "Soccer,false,", "Manage timelines,,"]
    for box, title in execute(f"""return [[document.querySelector('#truiter-columns [role=menu]'), {titles}[1]].map(e => {{
            const box = e.getBoundingClientRect(); return Math.round(box.left + box.width / 2); }})]"""):
        assert abs(box - title) <= 1, (box, title)
    # Keyboard: the current one has the focus, and Escape goes back to the title.
    active = "document.activeElement.textContent"
    assert execute(f"return {active}") == "For you"
    for key, name in ((Keys.ARROW_DOWN, "Following"), (Keys.ARROW_UP, "For you"), (Keys.ARROW_UP, "Manage timelines"), (Keys.HOME, "For you")):
        client.get_active_element().send_keys(key)
        assert execute(f"return {active}") == name, (name, execute(f"return {active}"))
    client.get_active_element().send_keys(Keys.ESCAPE)
    assert execute(f"return {menu}.length === 0 && document.activeElement === {titles}[1]")
    # A click outside closes it, and the rest of the bar doesn't open it.
    open_list(0)
    client.find_element("css selector", "main .feed + .feed").click()
    wait(f"return {menu}.length === 0")
    # Only the column of the title changes; the timeline of the other one swaps them.
    pick(1, "Soccer")
    feeds("following", "tag")
    pick(0, "Soccer")
    feeds("tag", "following")
    pick(1, "For you")
    feeds("tag", "for-you")
    # The current one refreshes, alone.
    execute(f"{page}.eval('refreshed.length = 0')")
    pick(0, "Soccer")
    assert execute(f"return {page}.eval('refreshed.join()')") == "tag:9"
    pick(0, "Manage timelines")
    assert execute("return document.body.dataset.managed") == "yes"
    # Narrow windows have X's tabs, on X's own choice.
    resize(1399)
    feeds("following")
    resize(1400)
    feeds("tag", "for-you")
    # A new page has the same choice, and so does a pinned timeline which comes back.
    client.navigate(origin + "/home")
    feeds("tag", "for-you")
    # While X loads it, Home already has the names of the last visit and two columns,
    # with nothing added to X's markup.
    row = "document.querySelector('main .tabs')"
    loading = f"""const title = part => getComputedStyle({row}, part).content;
        return [title('::before'), title('::after'), {shown('main [role=tab]')}, {shown('#manage')},
          document.querySelectorAll('#truiter-columns').length].join('|')"""
    state = "document.documentElement.getAttribute('data-truiter-loading')"
    # Where the gray lines are, what X has in their place, and what else would change later.
    shape = f"""const composer = document.querySelector('main .composer'), {{width}} = document.querySelector('main').getBoundingClientRect();
        const lines = ['::before', '::after'].map(part => {{ const style = getComputedStyle(composer, part);
          return [style.display, style.opacity, Math.round(parseFloat(style.width) / width * 100)].join(); }});
        return [...lines, getComputedStyle(composer.nextElementSibling).opacity, {shown('main + aside')}, {shown('#more')},
          {shown('#sidebar-compose-post')}, width > 700].join('|')"""
    client.navigate(origin + "/home?asleep")
    wait(f"return (() => {{ {loading} }})() === '\"Soccer\"|\"For you\"|false|false|0'")
    assert execute(f"return {state}") == "first second"
    wait(f"return (() => {{ {shape} }})() === 'block,1,50|block,1,50|0|false|false|false|true'")
    assert execute("return ['#post-icons', '#post-icons button', '#post-icons + div'].map(part => getComputedStyle(document.querySelector(part)).top).join()") == "9px,auto,auto"
    # The items of the nav are drawn until they can be added.
    items = "[document.querySelectorAll('.truiter-nav').length, getComputedStyle(document.querySelector('nav'), '::after').content, document.documentElement.hasAttribute('data-truiter-nav-loading')].join('|')"
    assert execute(f"return {items}") == '0|"Lists\\a Communities\\a Settings"|true', execute(f"return {items}")
    # From here on, every frame: how much of each column there is.
    execute(f"""{page}.eval(`window.frames = []; (function record() {{
        window.frames.push([...document.querySelectorAll('main .feed')].map(feed => Number(getComputedStyle(feed.closest('[data-truiter-column]') ?? feed).opacity)));
        requestAnimationFrame(record); }})()`)""")
    execute(f"{page}.wake()")
    # The timelines are already the ones of the last visit, and the names stay until the titles can take over.
    wait(f"return {columns}.map(column => column.split(',')[0]).join() === 'tag,for-you'")
    assert execute(f"return (() => {{ {loading} }})()").startswith('"Soccer"|"For you"|false|false|')
    execute(f"{page}.wakeTabs()")
    feeds("tag", "for-you")
    assert execute(f"return {items}") == "3|none|false"
    # The gray lines go once, for both columns together.
    wait(f"return {state} === null")
    seen = execute(f"return JSON.parse({page}.eval('JSON.stringify(window.frames.filter(frame => frame.length))'))")
    assert [0, 0] in seen and seen[-1] == [1, 1] and all(len(set(frame)) == 1 for frame in seen), seen
    # Following is what X opens by itself.
    assert execute(f"return {page}.eval('drawnFeeds.slice(1).filter(id => id === \\'following\\').length')") == 0
    # A column which takes too long doesn't hold the other one.
    client.navigate(origin + "/home?asleep")
    execute(f"{page}.eval('slowFeed = \"for-you\"'); {page}.wake(); {page}.wakeTabs()")
    second = "document.querySelector('[data-truiter-column=second]')"
    wait(f"return {state} === 'second' && getComputedStyle({second}.previousElementSibling).opacity === '1' && getComputedStyle({second}).opacity === '0'")
    execute(f"{second}.innerHTML = '<ul><li>Late</li></ul>'")
    wait(f"return {state} === null && getComputedStyle({second}).opacity === '1'")
    # Whoever scrolls doesn't wait.
    client.navigate(origin + "/home?asleep")
    assert execute(f"return {state}") == "first second"
    execute("document.body.style.minHeight = '5000px'; scrollTo(0, 500)")
    wait(f"return {state} === null")
    # One column has one set of lines, and it's only for a new page.
    client.navigate(origin + "/home?asleep")
    resize(1399)
    wait(f"return (() => {{ {shape} }})().startsWith('block,1,100|none,')")
    execute(f"{page}.wake(); {page}.wakeTabs()")
    wait(f"return {state} === null")
    resize(1440)
    feeds("tag", "for-you")
    revisit()
    assert execute(f"return {state}") is None
    # Narrow windows have X's tabs from the start, and so do all if X never finishes.
    client.navigate(origin + "/home?asleep")
    resize(1399)
    wait(f"return {shown('main [role=tab]')} && getComputedStyle({row}, '::before').content === 'none'")
    resize(1440)
    wait(f"return !{shown('main [role=tab]')}")
    execute(f"{page}.eval('const now = performance.now.bind(performance); performance.now = () => now() + 11000')")
    wait(f"return {shown('main [role=tab]')} && getComputedStyle({row}, '::before').content === 'none'")
    # If it does finish, the titles are back.
    execute(f"{page}.wake(); {page}.wakeTabs()")
    feeds("tag", "for-you")
    client.navigate(origin + "/home")
    feeds("tag", "for-you")
    revisit("pinned = []")
    feeds("following", "for-you")
    revisit("pinned = ['tag:9']")
    feeds("tag", "for-you")
    # Another account has its own.
    revisit("document.cookie = 'twid=u%3D8'")
    feeds("following", "for-you")
    revisit("document.cookie = 'twid=u%3D7'")
    feeds("tag", "for-you")
    pick(0, "Following")
    feeds("following", "for-you")
    # An error in the second column leaves Home as X made it.
    revisit("feedError = true")
    feeds("following")
    revisit("feedError = false")
    feeds("following", "for-you")
    # X's own tabs still work.
    resize(1399)
    feeds("following")
    client.find_element("css selector", "[data-pinned-timeline=for-you]").click()
    wait("return document.querySelector('[data-pinned-timeline=for-you]').getAttribute('aria-selected') === 'true'")
    resize(1440)

    # The account button is a circle around its dots.
    def account_is_round():
        box = execute("""const [button, dots] = ['.account', '.account svg'].map(selector => document.querySelector(selector).getBoundingClientRect());
            return [button.width, button.height, dots.left - button.left, dots.top - button.top].map(Math.round).join()""")
        assert box == "48,48,14,14", box
    nav_is_aligned(True)
    account_is_round()
    resize(900)
    nav_is_aligned(False)
    account_is_round()
    named = "document.querySelector('#truiter-nav-lists').dispatchEvent(new PointerEvent('pointerenter')); return document.querySelector('#truiter-nav-lists').title"
    assert execute(named) == "Lists"
    # Short windows keep the items X would move to "More".
    resize(1440, 420)
    nav_is_aligned(True)
    assert execute(named) == ""
    profile = shown("nav > a[href='/tester']")
    assert execute(f"return {profile} && {shown('#truiter-nav-lists')} && {shown('#truiter-nav-settings')}")
    resize(1440)

    # Explore waits for the user, and hides its feed and empty suggestions.
    execute("window.wrappedJSObject.navigate('/explore')")
    wait("return document.body.classList.contains('Explore')")
    assert execute("return document.activeElement.tagName") == "BODY"
    assert not execute(f"return {shown('#explore-feed')}")
    execute("document.querySelector('main').dataset.loaded = 'yes'")
    field = client.find_element("css selector", "input")
    field.click()
    wait("return document.querySelector('[role=listbox]') !== null")
    assert not execute(f"return {shown('[role=listbox]')}")
    field.send_keys("firefox")
    wait(f"return {shown('[role=listbox]')} && document.querySelector('[role=listbox]').textContent === 'Suggestion for firefox'")
    field.send_keys(Keys.ENTER)
    wait("return location.pathname === '/search' && document.body.classList.contains('Search')")
    # Search results keep the sidebar column.
    resize(1280)
    wait(f"return {shown('aside')}")
    nav_is_aligned(True)
    execute("history.back()")
    wait("return location.pathname === '/explore' && document.activeElement.tagName === 'BODY'")

    # Settings and Lists navigate without a reload.
    client.find_element("css selector", "#truiter-nav-settings").click()
    wait("return location.pathname === '/settings' && document.querySelector('main').dataset.loaded === 'yes'")
    wait("return document.querySelector('#truiter-nav-settings').getAttribute('aria-current') === 'page'")
    client.find_element("css selector", "#truiter-nav-lists").click()
    wait("""return document.querySelector('#truiter-nav-lists').getAttribute('aria-current') === 'page' &&
            !document.querySelector('#truiter-nav-settings').hasAttribute('aria-current')""")
    wait("return location.pathname === '/tester/lists' && document.querySelector('main').dataset.loaded === 'yes'")
    client.find_element("css selector", "#truiter-nav-communities").click()
    wait("return location.pathname === '/tester/communities' && document.querySelector('#truiter-nav-communities').getAttribute('aria-current') === 'page'")

    # The focused Tweet gets its interaction links back and loses its views.
    execute("window.wrappedJSObject.navigate('/someone/status/1')")
    wait("return document.querySelector('.cpft-interaction-links')?.textContent.replace(/\\s/g, '') === '3quotes1,500reposts'")
    assert not execute(f"return {shown('a[href$=analytics]')}")

    # Fast block only confirms the account whose menu was used.
    execute("window.wrappedJSObject.showBlockMenu('tester', 'different')")
    client.find_element("css selector", "#item-icon-block").click()
    wait("return document.querySelector('[role=dialog]') !== null")
    time.sleep(0.2)
    assert not execute("return Boolean(document.body.dataset.blocked)")
    execute("document.querySelector('[data-base-ui-portal]').remove(); window.wrappedJSObject.showBlockMenu('tester', 'tester')")
    client.find_element("css selector", "#item-icon-block").click()
    wait("return document.body.dataset.blocked === 'tester'")

    # The List menu toggles Retweets, in every tab, and only for real clicks.
    item = "[data-truiter-list-retweets]"
    stored = "JSON.parse(document.getElementById('cpftSettings').textContent).listRetweets"
    retweet = shown("[data-href='/someone/status/31']")
    execute("window.wrappedJSObject.navigate('/i/lists/123')")
    wait("return document.body.classList.contains('List')")
    assert execute(f"return {retweet}")
    # Only the last of the header's menus gets the item.
    wait_menu("#list-share", "#item-icon-share")
    time.sleep(0.2)
    assert not execute(f"return Boolean(document.querySelector('{item}'))")
    execute("document.querySelector('[data-base-ui-portal]').remove()")
    wait_menu("#list-menu", item)
    assert execute(f"return document.querySelector('{item}').textContent") == "Turn off Retweets"
    execute(f"window.wrappedJSObject.document.querySelector('{item}').click()")
    assert execute(f"return {stored}") == "ignore"
    original = client.current_window_handle
    other = client.open(type="tab")["handle"]
    client.switch_to_window(other)
    client.navigate(origin + "/i/lists/123")
    wait(f"return document.body.classList.contains('List') && {retweet}")
    client.switch_to_window(original)
    client.find_element("css selector", item).click()
    wait(f"return {stored} === 'hide' && !{retweet} && document.querySelector('[role=menu]') === null")
    wait_menu("#list-menu", item)
    assert execute(f"return document.querySelector('{item}').textContent") == "Turn on Retweets"
    client.switch_to_window(other)
    wait(f"return {stored} === 'hide' && !{retweet}")
    # The preference is there from the start on the next load.
    client.navigate(origin + "/i/lists/123")
    wait(f"return document.body.classList.contains('List') && {stored} === 'hide' && !{retweet}")

    # The keyboard reaches the item in both directions, and goes on from it.
    client.switch_to_window(original)

    def press(key, focused):
        client.find_element("css selector", ":focus").send_keys(key)
        wait(f"return document.activeElement.matches('{focused}')")

    # X's menu opens on its own first item, which is after Truiter's.
    press(Keys.ARROW_UP, item)
    press(Keys.ARROW_DOWN, "#item-icon-flag")
    press(Keys.ARROW_DOWN, "#item-icon-block")
    press(Keys.ARROW_DOWN, item)
    press(Keys.ARROW_UP, "#item-icon-block")
    press(Keys.HOME, item)
    execute(f"""const page = window.wrappedJSObject.document.querySelector('{item}');
        page.dispatchEvent(new window.wrappedJSObject.KeyboardEvent('keydown', window.wrappedJSObject.JSON.parse('{{"key":"Enter","bubbles":true}}')))""")
    time.sleep(0.2)
    assert execute(f"return {stored}") == "hide"
    client.find_element("css selector", ":focus").send_keys(Keys.ENTER)
    wait(f"return {stored} === 'ignore' && {retweet} && document.querySelector('[role=menu]') === null")
    wait_menu("#list-menu", item)
    press(Keys.HOME, item)
    client.find_element("css selector", ":focus").send_keys(" ")
    wait(f"return {stored} === 'hide' && !{retweet} && document.querySelector('[role=menu]') === null")
    client.switch_to_window(other)
    wait(f"return {stored} === 'hide' && !{retweet}")

    # X's J and K shortcuts skip the hidden Retweet and still reach other Tweets.
    stops = "[...document.querySelectorAll('main [data-navigation-stop]')].map(stop => stop.dataset.href)"
    wait(f"return JSON.stringify({stops}) === JSON.stringify(['/someone/status/30'])")

    # A dialog with its own URL, and a new count in the title, leave the page behind it working.
    execute("window.wrappedJSObject.openRoutedDialog('/i/keyboard_shortcuts')")
    wait("return location.pathname === '/i/keyboard_shortcuts' && document.title.startsWith('(3) ')")
    time.sleep(0.2)
    assert execute("return document.body.classList.contains('List')")
    execute("window.wrappedJSObject.addRetweet(32)")
    wait("""return document.querySelector("[data-href='/someone/status/32']") !== null""")
    time.sleep(0.2)
    assert not execute(f"""return {shown("[data-href='/someone/status/32']")}""")

    # An update takes over the open tabs from the previous version, which stops.
    execute("window.wrappedJSObject.navigate('/someone/status/1')")
    wait("return document.querySelectorAll('.cpft-interaction-links').length === 1")
    client.switch_to_window(original)
    update()
    for tab in (original, other):
        client.switch_to_window(tab)
        wait("return document.querySelectorAll('.truiter-nav[data-update]').length === 3 && document.querySelectorAll('.truiter-nav').length === 3")
        assert execute("return document.querySelectorAll('#cpftSettings').length") == 1
        assert execute("return [...document.querySelectorAll('head style')].filter(style => style.textContent.includes('cpft-unavailable')).length") == 1
    wait("return document.querySelectorAll('.cpft-interaction-links').length === 1")
    # Neither keeps undoing the other's changes.
    assert client.execute_async_script("""const done = arguments[arguments.length - 1];
        let changes = 0;
        const observer = new MutationObserver(records => changes += records.length);
        observer.observe(document.documentElement, {childList: true, subtree: true, attributes: true});
        setTimeout(() => { observer.disconnect(); done(changes); }, 500);""") < 20
    client.switch_to_window(original)
    wait(f"return {stored} === 'hide' && !{retweet}")
    wait_menu("#list-menu", item)
    assert execute(f"return document.querySelectorAll('{item}').length") == 1
    client.find_element("css selector", item).click()
    wait(f"return {stored} === 'ignore' && {retweet}")
    time.sleep(0.2)
    assert execute(f"return {stored}") == "ignore"
    execute("window.wrappedJSObject.navigate('/home')")
    wait("return document.body.classList.contains('HomeTimeline')")
    wait("""return [...document.querySelectorAll('main li')].slice(0, 4).map(row => Boolean(row.firstElementChild.getClientRects().length)).join()
            === 'true,false,false,false'""")

    for tab in (original, other):
        client.switch_to_window(tab)
        assert not execute("return document.documentElement.dataset.truiterError || ''")
    print("Firefox: timelines, the two columns and their lists, navigation, search, focused Tweet, block confirmation, List Retweets, and updating with open tabs passed")


def main():
    with TemporaryDirectory(prefix="truiter-firefox-") as temp, ThreadingHTTPServer(("127.0.0.1", 0), Handler) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        work = Path(temp)
        archive = work / "fixture.xpi"
        fixture_package(archive)
        process = None
        port = int(os.environ.get("TRUITER_MARIONETTE_PORT", "0"))
        if not port:
            with socket.socket() as sock:
                sock.bind(("127.0.0.1", 0))
                port = sock.getsockname()[1]
            profile = work / "profile"
            profile.mkdir()
            (profile / "user.js").write_text(f'user_pref("marionette.port", {port});\n')
            binary = os.environ.get("TRUITER_FIREFOX") or shutil.which("firefox")
            if not binary:
                raise RuntimeError("Firefox 142 or newer is required")
            process = subprocess.Popen([
                binary, "--headless", "--no-remote", "--profile", str(profile),
                "--marionette", "--remote-allow-system-access", "about:blank",
            ])
        client = Marionette("127.0.0.1", port=port)
        key = None
        try:
            client.start_session()
            key = Addons(client).install(str(archive), temp=True)
            newer = work / "update.xpi"
            fixture_package(newer, update=True)
            check(client, f"http://127.0.0.1:{server.server_port}",
                  lambda: Addons(client).install(str(newer), temp=True))
        finally:
            try:
                if key:
                    Addons(client).uninstall(key)
                if client.session:
                    client.delete_session()
            finally:
                if process:
                    process.terminate()
                    process.wait(timeout=15)
                server.shutdown()


if __name__ == "__main__":
    main()
