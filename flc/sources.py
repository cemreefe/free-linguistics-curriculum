"""
The source registry: what the curriculum is built from, and how to get it.

Every source is one YAML file in ``sources/``. The registry records provenance
and licence, and — the part that matters operationally — how to *fetch* it.

The repository never redistributes upstream teaching material. It ships the
recipe, and ``flc fetch`` runs it on the learner's own machine into ``.sources/``,
which is gitignored. That is what lets the curriculum draw on courses whose
licence forbids redistribution: a licence decides whether we may ship bytes, not
whether a learner may read the page the university has already published.

A source declares one of four acquisition methods:

  ``files``    a list of direct URLs (PDFs, zips, CSVs)
  ``archive``  a single zip/tar to unpack
  ``git``      a repository to clone
  ``manual``   no automatic fetch — a page to open, a login to complete, a
               dataset with a click-through. The registry still records it, and
               ``flc fetch`` prints the instructions.
"""

from __future__ import annotations

import hashlib
import json
import os
import shutil
import subprocess
import tarfile
import urllib.error
import urllib.request
import zipfile
from dataclasses import dataclass, field
from pathlib import Path

import yaml

REPO = Path(__file__).resolve().parent.parent
SOURCES_DIR = REPO / "sources"
CACHE_DIR = REPO / ".sources"
LOCKFILE = SOURCES_DIR / "checksums.lock.json"

USER_AGENT = ("free-linguistics-curriculum/1.0 (educational fetcher; "
              "https://github.com/cemreefe/free-linguistics-curriculum)")


class FetchError(RuntimeError):
    pass


@dataclass
class Source:
    id: str
    path: Path
    data: dict

    # ---- descriptive ----------------------------------------------------
    @property
    def title(self) -> str:
        return self.data.get("title", self.id)

    @property
    def kind(self) -> str:
        return self.data.get("kind", "course")

    @property
    def language(self) -> str:
        return self.data.get("language", "en")

    @property
    def institution(self) -> str:
        return self.data.get("institution") or self.data.get("publisher", "")

    @property
    def modules(self) -> list[str]:
        return list(self.data.get("modules", []))

    @property
    def licence(self) -> dict:
        return self.data.get("licence", {})

    @property
    def redistributable(self) -> bool:
        return bool(self.licence.get("redistributable", False))

    @property
    def url(self) -> str:
        return self.data.get("url", "")

    @property
    def acquisition(self) -> dict:
        return self.data.get("acquisition", {}) or {}

    @property
    def method(self) -> str:
        return self.acquisition.get("method", "manual")

    @property
    def target(self) -> Path:
        return CACHE_DIR / self.id

    @property
    def fetched(self) -> bool:
        return self.target.exists() and any(self.target.iterdir())

    def __str__(self) -> str:
        return f"{self.id} — {self.title}"


def load_sources(directory: Path | None = None) -> dict[str, Source]:
    directory = directory or SOURCES_DIR
    out: dict[str, Source] = {}
    if not directory.exists():
        return out
    for path in sorted(directory.glob("*.yml")):
        if path.name.startswith("_"):
            continue
        data = yaml.safe_load(path.read_text(encoding="utf-8")) or {}
        sid = data.get("id") or path.stem
        if sid in out:
            raise ValueError(f"duplicate source id {sid!r} in {path}")
        out[sid] = Source(sid, path, data)
    return out


def sources_for_module(module: str, sources: dict[str, Source] | None = None
                       ) -> list[Source]:
    sources = sources if sources is not None else load_sources()
    prefix = module.split("-")[0] if module.startswith(("DEPTH", "BREADTH")) else module
    code = "-".join(module.split("-")[:2]) if module.startswith(
        ("DEPTH", "BREADTH")) else module.split("-")[0] + "-" + \
        (module.split("-")[1] if "-" in module else "")
    keys = {module, module.split("-")[0], code.rstrip("-")}
    return [s for s in sources.values() if keys & set(s.modules)]


# --------------------------------------------------------------------------
# Checksums
# --------------------------------------------------------------------------

def _load_lock() -> dict:
    if LOCKFILE.exists():
        return json.loads(LOCKFILE.read_text(encoding="utf-8"))
    return {}


def _save_lock(lock: dict) -> None:
    LOCKFILE.parent.mkdir(parents=True, exist_ok=True)
    LOCKFILE.write_text(json.dumps(lock, indent=2, sort_keys=True) + "\n",
                        encoding="utf-8")


def sha256_of(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            digest.update(chunk)
    return digest.hexdigest()


# --------------------------------------------------------------------------
# Fetching
# --------------------------------------------------------------------------

def _download(url: str, dest: Path, quiet: bool = False) -> Path:
    dest.parent.mkdir(parents=True, exist_ok=True)
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(request, timeout=120) as response:
            total = int(response.headers.get("Content-Length") or 0)
            written = 0
            with dest.open("wb") as fh:
                while True:
                    chunk = response.read(1 << 16)
                    if not chunk:
                        break
                    fh.write(chunk)
                    written += len(chunk)
                    if not quiet and total:
                        pct = 100 * written // total
                        print(f"\r    {dest.name}: {pct}%", end="", flush=True)
            if not quiet:
                print(f"\r    {dest.name}: {written // 1024} KiB", flush=True)
    except urllib.error.HTTPError as exc:
        raise FetchError(f"{url} returned HTTP {exc.code}") from exc
    except urllib.error.URLError as exc:
        raise FetchError(f"could not reach {url}: {exc.reason}") from exc
    return dest


def _unpack(archive: Path, into: Path) -> None:
    into.mkdir(parents=True, exist_ok=True)
    if zipfile.is_zipfile(archive):
        with zipfile.ZipFile(archive) as zf:
            for member in zf.namelist():
                resolved = (into / member).resolve()
                if not str(resolved).startswith(str(into.resolve())):
                    raise FetchError(f"archive member escapes target: {member}")
            zf.extractall(into)
    elif tarfile.is_tarfile(archive):
        with tarfile.open(archive) as tf:
            tf.extractall(into, filter="data")
    else:
        raise FetchError(f"{archive.name} is not a zip or tar archive")


@dataclass
class FetchResult:
    source: Source
    ok: bool
    message: str
    files: list[Path] = field(default_factory=list)


def fetch(source: Source, force: bool = False, quiet: bool = False) -> FetchResult:
    """Acquire one source into ``.sources/<id>/``."""
    if source.fetched and not force:
        return FetchResult(source, True, "already fetched (use --force to redo)")

    method = source.method
    if method == "manual":
        steps = source.acquisition.get("instructions", "")
        return FetchResult(source, False,
                           "manual acquisition:\n      " +
                           steps.strip().replace("\n", "\n      "))

    target = source.target
    if force and target.exists():
        shutil.rmtree(target)
    target.mkdir(parents=True, exist_ok=True)
    lock = _load_lock()
    written: list[Path] = []

    try:
        if method == "files":
            for entry in source.acquisition.get("files", []):
                url = entry["url"] if isinstance(entry, dict) else entry
                name = entry.get("as") if isinstance(entry, dict) else None
                name = name or url.split("/")[-1].split("?")[0] or "download"
                path = _download(url, target / name, quiet)
                written.append(path)
                _verify_or_record(source, entry, path, lock)

        elif method == "archive":
            url = source.acquisition["url"]
            name = url.split("/")[-1].split("?")[0] or "archive.zip"
            tmp = target / name
            _download(url, tmp, quiet)
            _verify_or_record(source, source.acquisition, tmp, lock)
            _unpack(tmp, target)
            tmp.unlink()
            written = [p for p in target.rglob("*") if p.is_file()]

        elif method == "git":
            url = source.acquisition["url"]
            depth = str(source.acquisition.get("depth", 1))
            result = subprocess.run(
                ["git", "clone", "--depth", depth, url, str(target)],
                capture_output=True, text=True)
            if result.returncode != 0:
                raise FetchError(result.stderr.strip().splitlines()[-1]
                                 if result.stderr.strip() else "git clone failed")
            written = [p for p in target.rglob("*") if p.is_file()]

        else:
            raise FetchError(f"unknown acquisition method {method!r}")

    except Exception as exc:                                    # noqa: BLE001
        if target.exists() and not any(target.iterdir()):
            target.rmdir()
        return FetchResult(source, False, str(exc))

    _save_lock(lock)
    return FetchResult(source, True, f"{len(written)} file(s)", written)


def _verify_or_record(source: Source, entry, path: Path, lock: dict) -> None:
    """Verify a declared checksum, or record one on the first fetch.

    A source that declares a checksum is pinned: a mismatch is an error, because
    upstream changed under us and the study path may no longer line up. A source
    with no declared checksum gets one recorded, so a later fetch can tell.
    """
    declared = entry.get("sha256") if isinstance(entry, dict) else None
    actual = sha256_of(path)
    key = f"{source.id}/{path.name}"
    if declared:
        if actual != declared:
            raise FetchError(
                f"{path.name}: checksum mismatch\n"
                f"      declared {declared}\n"
                f"      actual   {actual}\n"
                f"      Upstream has changed. Check the source before trusting it.")
    previous = lock.get(key)
    if previous and previous != actual:
        print(f"    note: {path.name} differs from the last fetch "
              f"({previous[:12]}… -> {actual[:12]}…)")
    lock[key] = actual
