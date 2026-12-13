#!/usr/bin/env python3
"""
build-reader-notes.py — ADDITIVE reader-friendly siblings for hard-to-read extracts.

The PDF->text extractions in courses/*/lecture-notes/ preserve the source but are
often unpleasant to read: slide decks come out as fragmented word-salad, and the
MIT phonology/phonetics notes are hard-wrapped mid-sentence.

This script writes NEW files next to them and never modifies or deletes anything:

  * LING-101: for each lecture-NN, pair it with the matching lecture *video
    transcript* (materials/*_transcript.md, matched by the "ocw_24900_lectureNN"
    id) and write  lecture-notes/lecture-NN-*.reader.md  = the transcript, lightly
    cleaned, with a header pointing back to the slide file.

  * LING-201, LING-202: write  lecture-notes/<name>.reader.md  = the same content
    with mid-sentence line wrapping undone (paragraphs reflowed).

Re-runnable; existing .reader.md files are overwritten, originals are untouched.

Usage:  python3 scripts/build-reader-notes.py [module ...]
        (no args = all supported modules)
"""

import os
import re
import sys
import glob

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

HEADER_NOTE = (
    "> **Reader-friendly rendering (generated, additive).** Produced by "
    "`scripts/build-reader-notes.py` from the source extract in the same folder. "
    "The original extract is authoritative; this file only reflows it for reading. "
    "Diagrams/trees are still best seen in the source PDF under `.sources/`.\n"
)


def _dewrap(text):
    """Undo mid-sentence hard wrapping: join a line to the next when it looks like
    the same sentence continues (no terminal punctuation, next line lowercase)."""
    lines = text.split("\n")
    out = []
    buf = ""
    for ln in lines:
        s = ln.rstrip()
        if not s.strip():
            if buf:
                out.append(buf)
                buf = ""
            out.append("")
            continue
        if re.match(r'^\s*(#|\*|-|\d+[.)]|\|)', s):  # heading / list / table row
            if buf:
                out.append(buf)
                buf = ""
            out.append(s)
            continue
        if not buf:
            buf = s
        else:
            joiner = "" if buf.endswith("-") else " "
            buf = buf.rstrip("-") + joiner + s.lstrip()
        # flush if this line ends a sentence
        if re.search(r'[.!?:;”"\)]\s*$', buf):
            out.append(buf)
            buf = ""
    if buf:
        out.append(buf)
    return re.sub(r"\n{3,}", "\n\n", "\n".join(out)).strip() + "\n"


def _clean_transcript(text):
    # drop the extractor's own "# <id>_transcript" title + "*Source: ...*" line
    text = re.sub(r'^#\s+\S+_transcript\s*$', '', text, flags=re.M)
    text = re.sub(r'^\*Source:.*$', '', text, flags=re.M)
    text = re.sub(r'^\s*\[(SQUEAKING|RUSTLING|CLICKING|LAUGHTER|INAUDIBLE|SIDE CONVERSATION)\]\s*$',
                  '', text, flags=re.M)
    text = re.sub(r'^MITOCW \|.*$', '', text, flags=re.M)
    # "NORVIN\n\nRICHARDS:" style speaker tags -> one line
    text = re.sub(r'\n{2,}([A-Z]{2,})\n{2,}([A-Z]{2,}):', r'\n\n\1 \2:', text)
    return _dewrap(text)


def build_ling101():
    course = os.path.join(REPO, "courses", "LING-101-foundations")
    lec_dir = os.path.join(course, "lecture-notes")
    mat = glob.glob(os.path.join(course, "materials", "*_transcript.md"))
    by_num = {}
    for f in mat:
        t = open(f).read()
        m = re.search(r'ocw_24900_lecture(\d+)', t)
        if m:
            by_num[int(m.group(1))] = (f, t)
    n = 0
    for lec in sorted(glob.glob(os.path.join(lec_dir, "lecture-*.md"))):
        base = os.path.basename(lec)
        if base.endswith(".reader.md"):
            continue
        m = re.match(r'lecture-(\d+)', base)
        if not m:
            continue
        num = int(m.group(1))
        if num not in by_num:
            continue
        src_f, src_t = by_num[num]
        title = base[:-3].replace("-", " ").title()
        body = _clean_transcript(src_t)
        out = os.path.join(lec_dir, base[:-3] + ".reader.md")
        with open(out, "w") as fh:
            fh.write(f"# {title} — lecture transcript (reader view)\n\n")
            fh.write(HEADER_NOTE)
            fh.write(f"\n*Spoken transcript of the MIT 24.900 video lecture "
                     f"(`{os.path.basename(src_f)}`). Slide deck: "
                     f"[`{base}`]({base}).*\n\n---\n\n")
            fh.write(body)
        print("  wrote", os.path.relpath(out, REPO))
        n += 1
    return n


def build_dewrap(module):
    lec_dir = os.path.join(REPO, "courses", module, "lecture-notes")
    if not os.path.isdir(lec_dir):
        return 0
    n = 0
    for lec in sorted(glob.glob(os.path.join(lec_dir, "*.md"))):
        base = os.path.basename(lec)
        if base.endswith(".reader.md") or base == "README.md":
            continue
        text = open(lec).read()
        out = os.path.join(lec_dir, base[:-3] + ".reader.md")
        with open(out, "w") as fh:
            fh.write(HEADER_NOTE + "\n---\n\n")
            fh.write(_dewrap(text))
        print("  wrote", os.path.relpath(out, REPO))
        n += 1
    return n


SUPPORTED = {
    "LING-101-foundations": build_ling101,
    "LING-201-acoustic-experimental-phonetics": lambda: build_dewrap("LING-201-acoustic-experimental-phonetics"),
    "LING-202-phonology-ii": lambda: build_dewrap("LING-202-phonology-ii"),
}


def main():
    mods = sys.argv[1:] or list(SUPPORTED)
    total = 0
    for m in mods:
        if m not in SUPPORTED:
            print(f"skip (unsupported): {m}")
            continue
        print(f"{m}:")
        total += SUPPORTED[m]()
    print(f"\n{total} reader file(s) written.")


if __name__ == "__main__":
    main()
