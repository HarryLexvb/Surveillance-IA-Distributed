"""Impide que reaparezcan los cargadores maliciosos retirados."""
import hashlib
import json
import os
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SKIP = {".git", "node_modules", ".venv", "venv", "build", "__pycache__", ".pytest_cache"}
BANNED_HASHES = {
    "70d455ff8fdecf2265c4251f7ccc50b46d6387c5547eb16cdd1e36a70275d12d",
    "31d1661d9633c9bc825c6739814dc568b761e2426e5c5c4154d95bffc28ee6b1",
    "da9f38cd6f007e86c549c175cb078a003f20df4e0cd1063be926524680433a44",
}
BANNED_PATHS = ("utils/session.py", "utils/transport.py", "web_platform/init", "core/zeroday.py")
MARKERS = re.compile(
    r"_0x[0-9a-f]{4}|ethplorer|blockscout|eth_getTransaction|^\s*import utils\.(session|transport)",
    re.IGNORECASE | re.MULTILINE,
)
HIDDEN_CODE = re.compile(r"[ \t]{60,}\S")
CODE = {".py", ".js", ".jsx", ".mjs", ".json", ".sh", ".sql", ".html", ".svg"}


def files():
    for directory, names, filenames in os.walk(ROOT):
        names[:] = [n for n in names if n not in SKIP]
        for filename in filenames:
            yield Path(directory, filename)


def test_no_known_loaders():
    for path in files():
        relative = path.relative_to(ROOT).as_posix()
        assert hashlib.sha256(path.read_bytes()).hexdigest() not in BANNED_HASHES, relative
        assert not relative.endswith(BANNED_PATHS), relative


def test_no_loader_patterns_or_hidden_code():
    for path in files():
        if path.suffix not in CODE or path.name in ("package-lock.json", Path(__file__).name):
            continue
        text = path.read_text(encoding="utf-8", errors="replace")
        assert not MARKERS.search(text), path
        assert not HIDDEN_CODE.search(text), path


def test_npm_scripts_only_run_project_tools():
    scripts = json.loads((ROOT / "web_platform" / "package.json").read_text(encoding="utf-8"))["scripts"]
    assert scripts["start"] == "vite"
    assert scripts["build"] == "vite build"
    assert not {"preinstall", "install", "postinstall", "prepare", "prestart", "prebuild"} & set(scripts)


def test_no_editor_tasks():
    assert not (ROOT / ".vscode").exists()
