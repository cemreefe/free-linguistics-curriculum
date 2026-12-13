"""
Turn fetched sources into readable text under ``library/``.

``.sources/`` holds what the university published: zips, PDFs, HTML mirrors.
``library/`` holds the same material as Markdown a person can actually read in a
terminal or an editor. Both are gitignored, and both are rebuilt from the recipe
in ``sources/*.yml``, so the pipeline from "upstream URL" to "text I can study"
is reproducible on any machine rather than living in one person's shell history.

PDF text extraction is imperfect on slide decks and on anything with trees or
tableaux; the extractor says so in the header of each file and points back at the
original PDF, which stays on disk.
"""

from __future__ import annotations

import re
import unicodedata
from dataclasses import dataclass, field
from pathlib import Path

from .sources import CACHE_DIR, REPO, Source

LIBRARY = REPO / "library"

TEXT_SUFFIXES = {".txt", ".md", ".csv", ".tsv"}
HTML_SUFFIXES = {".html", ".htm"}

#: MIT OCW and others stamp third-party figures with a rights notice. The figure
#: itself does not survive text extraction, but the notice does — and it is a
#: useful signal, so the extractor counts them and the header says how many.
RIGHTS_MARKERS = (
    "excluded from our creative commons",
    "all rights reserved",
    "used with permission",
    "© ",
)


@dataclass
class ExtractResult:
    source: str
    written: list[Path] = field(default_factory=list)
    skipped: list[tuple[Path, str]] = field(default_factory=list)
    rights_notices: int = 0

    @property
    def ok(self) -> bool:
        return bool(self.written)


def _slug(text: str) -> str:
    text = unicodedata.normalize("NFKD", text)
    text = re.sub(r"[^\w\s-]", "", text).strip().lower()
    return re.sub(r"[-\s]+", "-", text) or "untitled"


# --------------------------------------------------------------------------
# Converters
# --------------------------------------------------------------------------

def pdf_to_text(path: Path) -> str:
    from pypdf import PdfReader
    reader = PdfReader(str(path))
    pages = []
    for number, page in enumerate(reader.pages, start=1):
        try:
            text = page.extract_text() or ""
        except Exception:                                        # noqa: BLE001
            text = ""
        text = text.strip()
        if text:
            pages.append(f"\n\n<!-- page {number} -->\n\n{text}")
    return "".join(pages).strip()


def html_to_text(path: Path) -> str:
    from bs4 import BeautifulSoup
    soup = BeautifulSoup(path.read_text(encoding="utf-8", errors="ignore"),
                         "lxml")
    for tag in soup(["script", "style", "nav", "header", "footer", "form"]):
        tag.decompose()
    main = soup.find("main") or soup.find(id="main-content") or soup.body or soup

    lines: list[str] = []
    for element in main.find_all(
            ["h1", "h2", "h3", "h4", "p", "li", "pre", "td", "th", "caption"]):
        text = " ".join(element.get_text(" ", strip=True).split())
        if not text:
            continue
        name = element.name
        if name.startswith("h"):
            lines.append("\n" + "#" * int(name[1]) + " " + text + "\n")
        elif name == "li":
            lines.append("- " + text)
        elif name == "pre":
            lines.append("\n```\n" + element.get_text() + "\n```\n")
        elif name in ("td", "th", "caption"):
            lines.append("| " + text)
        else:
            lines.append(text + "\n")
    return "\n".join(lines).strip()


def dewrap(text: str) -> str:
    """Undo mid-sentence hard wrapping so paragraphs read as paragraphs."""
    out: list[str] = []
    buf = ""
    for raw in text.split("\n"):
        line = raw.rstrip()
        if not line.strip():
            if buf:
                out.append(buf)
                buf = ""
            out.append("")
            continue
        if re.match(r"^\s*(#|\*|-|\d+[.)]|\||<!--|```)", line):
            if buf:
                out.append(buf)
                buf = ""
            out.append(line)
            continue
        if not buf:
            buf = line
        else:
            joiner = "" if buf.endswith("-") else " "
            buf = buf.rstrip("-") + joiner + line.lstrip()
        if re.search(r'[.!?:;”")]\s*$', buf):
            out.append(buf)
            buf = ""
    if buf:
        out.append(buf)
    return re.sub(r"\n{3,}", "\n\n", "\n".join(out)).strip() + "\n"


# --------------------------------------------------------------------------
# Extraction
# --------------------------------------------------------------------------

def _header(source: Source, origin: Path, notices: int, kind: str) -> str:
    lic = source.licence.get("name", "see the source")
    rel = origin.relative_to(REPO) if origin.is_relative_to(REPO) else origin
    lines = [
        f"# {origin.stem}",
        "",
        f"> Extracted from `{rel}` by `flc extract`.",
        f"> **Source:** {source.title}"
        + (f" — {source.institution}" if source.institution else ""),
        f"> **Licence:** {lic}. {source.url}",
    ]
    if kind == "pdf":
        lines.append("> Text extraction loses trees, tableaux, and figures. "
                     "Read the original PDF alongside this for anything "
                     "structural.")
    if notices:
        lines.append(f"> This file contains {notices} third-party rights "
                     f"notice(s): the figures they mark are not in the text, "
                     f"and are in the original PDF only.")
    lines.append("")
    lines.append("---")
    lines.append("")
    return "\n".join(lines)


def _count_notices(text: str) -> int:
    low = text.lower()
    return sum(low.count(marker) for marker in RIGHTS_MARKERS[:3])


def extract(source: Source, into: Path | None = None,
            quiet: bool = False) -> ExtractResult:
    """Convert one fetched source into Markdown under ``library/``."""
    result = ExtractResult(source.id)
    root = source.target
    if not root.exists():
        result.skipped.append((root, "not fetched yet — run `flc fetch` first"))
        return result

    spec = source.data.get("extract") or {}
    include = spec.get("include") or ["**/*.pdf", "**/*.html", "**/*.txt", "**/*.md"]
    exclude = spec.get("exclude") or []
    subdir = spec.get("into") or ""
    flatten = spec.get("flatten", True)

    destination = into or (LIBRARY / (source.data.get("library")
                                      or source.modules[0] if source.modules
                                      else source.id))
    destination = Path(destination) / subdir if subdir else Path(destination)

    candidates: list[Path] = []
    for pattern in include:
        candidates.extend(p for p in root.glob(pattern) if p.is_file())
    seen: set[Path] = set()
    ordered: list[Path] = []
    for path in sorted(candidates):
        if path in seen:
            continue
        if any(path.match(pattern) or pattern in str(path) for pattern in exclude):
            continue
        seen.add(path)
        ordered.append(path)

    for path in ordered:
        suffix = path.suffix.lower()
        try:
            if suffix == ".pdf":
                body, kind = pdf_to_text(path), "pdf"
            elif suffix in HTML_SUFFIXES:
                body, kind = html_to_text(path), "html"
            elif suffix in TEXT_SUFFIXES:
                body, kind = path.read_text(encoding="utf-8", errors="ignore"), "text"
            else:
                continue
        except Exception as exc:                                 # noqa: BLE001
            result.skipped.append((path, f"{type(exc).__name__}: {exc}"))
            continue

        if len(body.strip()) < 200:
            result.skipped.append((path, "produced almost no text"))
            continue

        notices = _count_notices(body)
        result.rights_notices += notices
        if spec.get("dewrap", True) and kind != "text":
            body = dewrap(body)

        rel = path.relative_to(root)
        name = _slug(path.stem) if flatten else _slug(str(rel.with_suffix("")))
        out = destination / f"{name}.md"
        if out in result.written:
            # Two files share a stem (several "index.html", say). Disambiguate
            # with the parent directory rather than silently overwriting.
            parent = _slug(rel.parent.name) if rel.parent.name else "root"
            out = destination / f"{parent}-{name}.md"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(_header(source, path, notices, kind) + body + "\n",
                       encoding="utf-8")
        result.written.append(out)
        if not quiet:
            print(f"    {out.relative_to(REPO)}")

    return result
