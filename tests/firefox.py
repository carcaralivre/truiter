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


def fixture_package(path):
    version = json.loads((ROOT / "manifest.json").read_text())["version"]
    with ZipFile(ROOT / "web-ext-artifacts" / f"truiter-{version}.zip") as source, ZipFile(path, "w") as target:
        for name in source.namelist():
            data = source.read(name)
            if name == "manifest.json":
                manifest = json.loads(data)
                for entry in manifest["content_scripts"]:
                    entry["matches"] = ["http://127.0.0.1/*"]
                manifest["host_permissions"] = ["http://127.0.0.1/*"]
                data = json.dumps(manifest)
            target.writestr(name, data)


def check(client, origin):
    def execute(script):
        return client.execute_script(script)

    def wait(script):
        end = time.monotonic() + 5
        while time.monotonic() < end:
            result = execute(script)
            if result:
                return result
            time.sleep(0.05)
        raise AssertionError(script)

    def resize(width):
        client._send_message("WebDriver:SetWindowRect", {"width": width, "height": 800})
        wait(f"return innerWidth === {width}")

    def nav_is_aligned(wide):
        wait(f"""const nav = document.querySelector('header nav');
          const icons = [...nav.querySelectorAll('svg')];
          const links = [...nav.querySelectorAll('.truiter-nav')];
          return icons.length === 4 && links.length === 2 &&
            new Set(icons.map(icon => icon.getBoundingClientRect().left)).size === 1 &&
            links.every(link => Boolean(link.textContent.trim()) === {str(wide).lower()}) &&
            getComputedStyle(nav.querySelector('[data-testid="AppTabBar_More_Menu"]')).display === 'none';""")

    client.navigate(origin + "/home")
    resize(1440)
    nav_is_aligned(True)
    resize(900)
    nav_is_aligned(False)
    execute("window.wrappedJSObject.replaceNavigation()")
    nav_is_aligned(False)

    execute("window.wrappedJSObject.navigate('/explore')")
    wait("return document.body.classList.contains('Explore')")
    assert execute("return document.activeElement.tagName") == "BODY"
    assert not execute("return document.querySelector('[id^=typeaheadDropdown]') !== null")
    execute("document.querySelector('#react-root').dataset.loaded = 'yes'")
    field = client.find_element("css selector", "input")
    field.click()
    field.send_keys("firefox")
    wait("return document.querySelector('[id^=typeaheadDropdown]')?.textContent === 'Suggestion for firefox'")
    field.send_keys(Keys.ENTER)
    wait("""return location.pathname === '/search' && document.querySelector('input').value === 'firefox' &&
                   document.querySelector('#react-root').dataset.loaded === 'yes'""")
    resize(1280)
    nav_is_aligned(True)
    execute("history.back()")
    wait("return location.pathname === '/explore' && document.activeElement.tagName === 'BODY'")
    resize(760)
    client.navigate(origin + "/explore")
    nav_is_aligned(False)
    client.find_element("css selector", "#truiter-nav-settings").click()
    wait("return location.pathname === '/settings'")

    execute("window.wrappedJSObject.showBlockMenu('tester', 'different')")
    client.find_element("css selector", '[data-testid="block"]').click()
    wait("return document.querySelector('[data-testid=confirmationSheetConfirm]') !== null")
    assert not execute("return Boolean(document.body.dataset.blocked)")
    execute("document.querySelector('[role=dialog]').remove(); window.wrappedJSObject.showBlockMenu('tester', 'tester')")
    client.find_element("css selector", '[data-testid="block"]').click()
    wait("return document.body.dataset.blocked === 'tester'")

    execute("window.wrappedJSObject.navigate('/i/lists/123')")
    wait("return document.body.classList.contains('List')")
    execute("window.wrappedJSObject.showListMenu()")
    wait("return document.querySelector('[data-truiter-list-retweets]') !== null")
    execute("window.wrappedJSObject.document.querySelector('[data-truiter-list-retweets]').click()")
    assert execute("return JSON.parse(document.getElementById('cpftSettings').textContent).listRetweets") == "ignore"
    original = client.current_window_handle
    other = client.open(type="tab")["handle"]
    client.switch_to_window(other)
    client.navigate(origin + "/home")
    client.switch_to_window(original)
    client.find_element("css selector", "[data-truiter-list-retweets]").click()
    wait("return JSON.parse(document.getElementById('cpftSettings').textContent).listRetweets === 'hide'")
    client.switch_to_window(other)
    wait("return JSON.parse(document.getElementById('cpftSettings').textContent).listRetweets === 'hide'")
    assert not execute("return document.documentElement.dataset.truiterError || ''")
    print("Firefox: navigation, search, block confirmation, and cross-tab preference passed")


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
            check(client, f"http://127.0.0.1:{server.server_port}")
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
