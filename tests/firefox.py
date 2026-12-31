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
    # A wide window has a second timeline, filtered like the first.
    columns = """[...document.querySelectorAll('main .feed')].map(feed => {
        const box = feed.getBoundingClientRect();
        const rows = [...feed.querySelectorAll('li')].map(row => row.firstElementChild.getClientRects().length ? 'shown' : 'hidden');
        return [feed.querySelector('[id^="urt:"]').id.split(':')[2], Math.round(box.width), ...rows].join();
      })"""
    first = "document.querySelector('main [role=tablist]').getBoundingClientRect().left === document.querySelector('main [role=tab][aria-selected=true]').getBoundingClientRect().left"
    def feeds(*names):
        width = execute("return document.querySelector('main').getBoundingClientRect().width") / max(1, len(names))
        want = [f"{name},{round(width)},shown,hidden,hidden,hidden" for name in names]
        wait(f"return JSON.stringify({columns}) === {json.dumps(json.dumps(want, separators=(',', ':')))} && {first if len(names) > 1 else 'true'}")
    feeds("following", "for-you")
    # They refresh together.
    assert execute("const page = window.wrappedJSObject; page.eval('refreshed.length = 0; feedApi.current.fetchTop()'); return page.eval('refreshed.join()')") == "for-you,following"
    # The open tab goes first, and narrow windows only have that one.
    client.find_element("css selector", "[data-pinned-timeline=for-you]").click()
    feeds("for-you", "following")
    resize(1399)
    feeds("for-you")
    resize(1400)
    feeds("for-you", "following")
    client.find_element("css selector", "[data-pinned-timeline=following]").click()
    feeds("following", "for-you")
    # Each visit to Home gets it, and an error in it leaves the first alone.
    execute("window.wrappedJSObject.navigate('/settings'); window.wrappedJSObject.eval('feedError = true')")
    execute("window.wrappedJSObject.navigate('/home')")
    feeds("following")
    execute("window.wrappedJSObject.navigate('/settings'); window.wrappedJSObject.eval('feedError = false')")
    execute("window.wrappedJSObject.navigate('/home')")
    feeds("following", "for-you")
    # X's own tabs still work.
    client.find_element("css selector", "[data-pinned-timeline=for-you]").click()
    wait("return document.querySelector('[data-pinned-timeline=for-you]').getAttribute('aria-selected') === 'true'")

    nav_is_aligned(True)
    resize(900)
    nav_is_aligned(False)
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
    print("Firefox: timelines, both columns, navigation, search, focused Tweet, block confirmation, List Retweets, and updating with open tabs passed")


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
