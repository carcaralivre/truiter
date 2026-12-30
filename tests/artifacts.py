"""Check runtime and AMO source ZIPs against their intended inventories."""
import json
from pathlib import Path
from zipfile import ZipFile

root = Path(__file__).resolve().parents[1]
version = json.loads((root / "manifest.json").read_text())["version"]
runtime = {
    "manifest.json", "script.js", "content.js", "nav.js", "timeline.js", "styles.css",
    "README.md", "LICENSE", "NOTICE", "icons/truiter.png",
}
source = runtime | {"BUILD.md"} | {
    f"tools/{name}" for name in (
        "package.json", "package-lock.json", "pre.py", "prune.mjs", "truiter.js",
        "tsconfig.json", "upstream.js", "upstream-commit", "update.sh", "release.sh", "sources.sh",
    )
} | {
    f"tests/{name}" for name in ("artifacts.py", "runtime.test.cjs", "firefox.py", "fixture.html", "requirements.txt")
}

for suffix, expected in (("", runtime), ("-sources", source)):
    with ZipFile(root / "web-ext-artifacts" / f"truiter-{version}{suffix}.zip") as archive:
        assert archive.testzip() is None
        files = [entry.filename for entry in archive.infolist() if not entry.is_dir()]
        assert len(files) == len(expected) and set(files) == expected, (suffix, files)
        for name in expected:
            assert archive.read(name) == (root / name).read_bytes(), name

print("Extension and source ZIP inventories and contents verified")
