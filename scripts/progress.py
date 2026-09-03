#!/usr/bin/env python3
"""
Progress tracker for Free Linguistics Curriculum
Usage: progress.py [list|status <module>|read <module> <lecture>|problem <module> <problem>|start <module>|avail|map]
"""

import yaml
import sys
import os
import subprocess
import shutil
import re
from pathlib import Path

REPO_ROOT = "/Users/cemre/Documents/code/free-linguistics-curriculum"
PROGRESS_FILE = os.path.join(REPO_ROOT, ".progress.yml")

# Colors
GREEN = '\033[0;32m'
RED = '\033[0;31m'
YELLOW = '\033[1;33m'
BLUE = '\033[0;34m'
CYAN = '\033[0;36m'
NC = '\033[0m'

MODULES = [
    "LING-101-foundations", "LING-102-phonetics-transcription", "LING-103-phonology-i",
    "LING-104-morphology-i", "LING-105-syntax-i", "LING-106-semantics-pragmatics-i",
    "LING-107-language-society-discourse-power", "LING-108-core-issues-academic-practice",
    "LING-201-acoustic-experimental-phonetics", "LING-202-phonology-ii", "LING-203-morphosyntactic-analysis",
    "LING-204-syntax-ii", "LING-205-formal-semantics", "LING-206-historical-linguistics-language-change",
    "LING-207-psycholinguistics-acquisition-processing", "LING-208-research-methods-statistics",
    "LING-301-linguistic-typology-diversity", "LING-302-corpus-linguistics",
    "DEPTH-1-advanced-syntactic-theory-i", "DEPTH-2-advanced-syntactic-theory-ii",
    "BREADTH-1-linguistics-of-sign-languages", "BREADTH-2-language-documentation-field-methods",
    "LING-399-honours-research-project"
]

DEFAULT_STATUS = {
    "LING-101-foundations": "available",
    "LING-102-phonetics-transcription": "unavailable",
    "LING-103-phonology-i": "unavailable",
    "LING-104-morphology-i": "available",
    "LING-105-syntax-i": "partial",
    "LING-106-semantics-pragmatics-i": "available",
    "LING-107-language-society-discourse-power": "unavailable",
    "LING-108-core-issues-academic-practice": "unavailable",
    "LING-201-acoustic-experimental-phonetics": "available",
    "LING-202-phonology-ii": "supplementary",
    "LING-203-morphosyntactic-analysis": "unavailable",
    "LING-204-syntax-ii": "supplementary",
    "LING-205-formal-semantics": "supplementary",
    "LING-206-historical-linguistics-language-change": "unavailable",
    "LING-207-psycholinguistics-acquisition-processing": "unavailable",
    "LING-208-research-methods-statistics": "unavailable",
    "LING-301-linguistic-typology-diversity": "unavailable",
    "LING-302-corpus-linguistics": "unavailable",
    "DEPTH-1-advanced-syntactic-theory-i": "available",
    "DEPTH-2-advanced-syntactic-theory-ii": "available",
    "BREADTH-1-linguistics-of-sign-languages": "unavailable",
    "BREADTH-2-language-documentation-field-methods": "supplementary",
    "LING-399-honours-research-project": "unavailable",
}

STATUS_COLOR = {
    "available": GREEN,
    "partial": YELLOW,
    "supplementary": BLUE,
    "unavailable": RED,
    "in_progress": YELLOW,
}

# Module preparation mapping: module -> fetch/extract config
MODULE_PREP = {
    "LING-101-foundations": {
        "fetch": "scripts/fetch-mit-24-900.sh",
        "source_dir": ".sources/mit-24-900-spring-2022",
        "target_dir": "courses/LING-101-foundations",
        "needs_license_warning": False,
    },
    "LING-104-morphology-i": {
        "fetch": "scripts/fetch-ucsc-ling105.sh",
        "source_dir": ".sources/ucsc-ling105-spring-2021",
        "target_dir": "courses/LING-104-morphology-i",
        "needs_license_warning": True,
        "license_warning": "UCSC materials are publicly accessible but NOT openly licensed. Personal study only. Do not redistribute.",
    },
    "LING-105-syntax-i": {
        "fetch": "scripts/fetch-mit-24-902.sh",  # supplementary
        "source_dir": ".sources/mit-24-902-fall-2015",
        "target_dir": "courses/LING-105-syntax-i",
        "needs_license_warning": False,
    },
    "LING-106-semantics-pragmatics-i": {
        "fetch": "scripts/fetch-stanford-ling130a.sh",
        "source_dir": ".sources/stanford-ling130a-winter-2025",
        "target_dir": "courses/LING-106-semantics-pragmatics-i",
        "needs_license_warning": False,
    },
    "LING-201-acoustic-experimental-phonetics": {
        "fetch": "scripts/fetch-mit-24-915.sh",
        "source_dir": ".sources/mit-24-915-fall-2015",
        "target_dir": "courses/LING-201-acoustic-experimental-phonetics",
        "needs_license_warning": False,
    },
    "LING-202-phonology-ii": {
        "fetch": "scripts/fetch-mit-24-901.sh",
        "source_dir": ".sources/mit-24-901-fall-2010",
        "target_dir": "courses/LING-202-phonology-ii",
        "needs_license_warning": False,
    },
    "LING-204-syntax-ii": {
        "fetch": "scripts/fetch-mit-24-902.sh",
        "source_dir": ".sources/mit-24-902-fall-2015",
        "target_dir": "courses/LING-204-syntax-ii",
        "needs_license_warning": False,
    },
    "LING-205-formal-semantics": {
        "fetch": "scripts/fetch-mit-24-903.sh",
        "source_dir": ".sources/mit-24-903-spring-2005",
        "target_dir": "courses/LING-205-formal-semantics",
        "needs_license_warning": False,
    },
    "DEPTH-1-advanced-syntactic-theory-i": {
        "fetch": "scripts/fetch-mit-24-951.sh",
        "source_dir": ".sources/mit-24-951-fall-2003",
        "target_dir": "courses/DEPTH-1-advanced-syntactic-theory-i",
        "needs_license_warning": False,
    },
    "DEPTH-2-advanced-syntactic-theory-ii": {
        "fetch": "scripts/fetch-mit-24-952.sh",
        "source_dir": ".sources/mit-24-952-spring-2007",
        "target_dir": "courses/DEPTH-2-advanced-syntactic-theory-ii",
        "needs_license_warning": False,
    },
    "BREADTH-2-language-documentation-field-methods": {
        "fetch": "scripts/fetch-mit-24-942.sh",
        "source_dir": ".sources/mit-24-942-spring-2003",
        "target_dir": "courses/BREADTH-2-language-documentation-field-methods",
        "needs_license_warning": False,
    },
}


def load_progress():
    if not os.path.exists(PROGRESS_FILE):
        data = {"modules": {}}
        for m in MODULES:
            data["modules"][m] = {
                "status": DEFAULT_STATUS.get(m, "unavailable"),
                "lectures_read": [],
                "problems_done": []
            }
        with open(PROGRESS_FILE, 'w') as f:
            yaml.dump(data, f, default_flow_style=False)
        print(f"Created {PROGRESS_FILE}")
    else:
        with open(PROGRESS_FILE) as f:
            data = yaml.safe_load(f)
    return data


def save_progress(data):
    with open(PROGRESS_FILE, 'w') as f:
        yaml.dump(data, f, default_flow_style=False)


def cmd_list(data):
    print(f"{CYAN}=== Curriculum Status ==={NC}\n")
    print(f"{'Module':<42} {'Status':<14} {'Progress'}")
    print(f"{'------':<42} {'------':<14} {'--------'}")

    for module in MODULES:
        info = data["modules"].get(module, {})
        status = info.get("status", "unknown")
        lectures_read = len(info.get("lectures_read", []))
        problems_done = len(info.get("problems_done", []))

        lecture_dir = os.path.join(REPO_ROOT, "courses", module, "lecture-notes")
        if os.path.exists(lecture_dir):
            total = len([f for f in os.listdir(lecture_dir) if f.endswith(".md")])
        else:
            total = 0

        color = STATUS_COLOR.get(status, NC)

        if total > 0:
            prog = f"lectures: {lectures_read}/{total}, problems: {problems_done}"
        else:
            prog = "no local materials"

        print(f"{module:<42} {color}{status:<12}{NC} {prog}")


def cmd_status(data, module):
    if module not in data["modules"]:
        print(f"Unknown module: {module}")
        return

    info = data["modules"][module]
    status = info.get("status", "unknown")
    lectures_read = info.get("lectures_read", [])
    problems_done = info.get("problems_done", [])

    color = STATUS_COLOR.get(status, NC)

    print(f"{CYAN}=== {module} ==={NC}")
    print(f"Status: {color}{status}{NC}")
    print(f"Lectures read: {len(lectures_read)}")
    print(f"Problems done: {len(problems_done)}")
    print()

    lecture_dir = os.path.join(REPO_ROOT, "courses", module, "lecture-notes")
    if os.path.exists(lecture_dir):
        print("Available lectures:")
        for f in sorted(os.listdir(lecture_dir)):
            if not f.endswith(".md"):
                continue
            base = f[:-3]
            if base in lectures_read:
                print(f"  {GREEN}✓{NC} {base}")
            else:
                print(f"  {RED}○{NC} {base}")
    else:
        print("No local lectures available.")

    problem_dir = os.path.join(REPO_ROOT, "courses", module, "problem-sets")
    if os.path.exists(problem_dir):
        print("\nAvailable problem sets:")
        for f in sorted(os.listdir(problem_dir)):
            if not f.endswith(".md"):
                continue
            base = f[:-3]
            if base in problems_done:
                print(f"  {GREEN}✓{NC} {base}")
            else:
                print(f"  {RED}○{NC} {base}")


def cmd_read(data, module, lecture):
    if module not in data["modules"]:
        print(f"Unknown module: {module}")
        return

    if lecture not in data["modules"][module]["lectures_read"]:
        data["modules"][module]["lectures_read"].append(lecture)
        save_progress(data)
        print(f"Marked {module}: {lecture} as read")
    else:
        print(f"Already marked: {lecture}")


def cmd_problem(data, module, problem):
    if module not in data["modules"]:
        print(f"Unknown module: {module}")
        return

    if problem not in data["modules"][module]["problems_done"]:
        data["modules"][module]["problems_done"].append(problem)
        save_progress(data)
        print(f"Marked {module}: {problem} as done")
    else:
        print(f"Already marked: {problem}")


def cmd_start(data, module):
    if module not in data["modules"]:
        print(f"Unknown module: {module}")
        return

    data["modules"][module]["status"] = "in_progress"
    save_progress(data)
    print(f"Started {module}")


def cmd_avail(data):
    print(f"{CYAN}=== Modules with Local Materials ==={NC}\n")
    for module in MODULES:
        lecture_dir = os.path.join(REPO_ROOT, "courses", module, "lecture-notes")
        if os.path.exists(lecture_dir):
            count = len([f for f in os.listdir(lecture_dir) if f.endswith(".md")])
            if count > 0:
                print(f"{GREEN}{module}{NC} — {count} lectures")


def cmd_map(data):
    print(f"{CYAN}=== Curriculum Dependency Map ==={NC}\n")
    print("""LEVEL 4 - FOUNDATION
LING-101 (✅ available)
  ├─→ LING-102 (❌ unavailable) ─→ LING-201 (✅ available)
  ├─→ LING-103 (❌ unavailable) ─→ LING-202 (🔵 supplementary)
  ├─→ LING-104 (✅ available) ─→ LING-203 (❌ unavailable)
  ├─→ LING-105 (🟡 partial) ─→ LING-204 (🔵 supplementary) ─→ DEPTH-1 (✅ available) ─→ DEPTH-2 (✅ available)
  ├─→ LING-106 (✅ available) ─→ LING-205 (🔵 supplementary)
  ├─→ LING-107 (❌ unavailable) ─→ LING-206 (❌ unavailable)
  └─→ LING-108 (❌ unavailable) ─→ LING-208 (❌ unavailable)
                                   ├─→ LING-301 (❌ unavailable)
                                   └─→ LING-302 (❌ unavailable)

LEVEL 5 - DEVELOPMENT
LING-201 (Acoustic Phonetics)     ← LING-102, LING-103
LING-202 (Phonology II)           ← LING-103
LING-203 (Morphosyntax)           ← LING-104, LING-105
LING-204 (Syntax II)              ← LING-105
LING-205 (Formal Semantics)       ← LING-106
LING-206 (Historical Ling)        ← LING-103, LING-107
LING-207 (Psycholinguistics)      ← LING-101
LING-208 (Research Methods)       ← LING-108

LEVEL 6 - ADVANCED
LING-301 (Typology)               ← LING-203
LING-302 (Corpus)                 ← LING-208
DEPTH-1 (Adv Syntax I)            ← LING-204
DEPTH-2 (Adv Syntax II)           ← DEPTH-1
BREADTH-1 (Sign Languages)        ← LING-103-105
BREADTH-2 (Field Methods)         ← LING-102-105, LING-203, LING-208

CAPSTONE
LING-399 (Honours Project)        ← all Level 6 + supervision

Legend: ✅ available | 🔵 supplementary | 🟡 partial | ❌ unavailable""")


def _find_problem_file(module, problem):
    """Locate a problem/assignment file by loose name match across a module's dirs."""
    course = os.path.join(REPO_ROOT, "courses", module)
    if not os.path.isdir(course):
        return None
    needle = problem.lower().replace(".md", "")
    candidates = []
    for sub in ("problem-sets", "assessments", "materials", "problem-sets/solutions"):
        d = os.path.join(course, sub)
        if not os.path.isdir(d):
            continue
        for f in os.listdir(d):
            if not f.endswith(".md"):
                continue
            base = f[:-3].lower()
            if needle == base or needle in base:
                candidates.append(os.path.join(d, f))
    # exact match wins
    for c in candidates:
        if os.path.basename(c)[:-3].lower() == needle:
            return c
    return candidates[0] if candidates else None


def _keyword_lectures(module, problem_text, limit=3):
    """Pick lecture-note files whose topic words overlap the problem text."""
    ldir = os.path.join(REPO_ROOT, "courses", module, "lecture-notes")
    if not os.path.isdir(ldir):
        return []
    words = set(re.findall(r"[a-z]{5,}", problem_text.lower()))
    scored = []
    for f in sorted(os.listdir(ldir)):
        if not f.endswith(".md"):
            continue
        try:
            txt = open(os.path.join(ldir, f)).read().lower()
        except OSError:
            continue
        score = sum(1 for w in words if w in txt)
        scored.append((score, os.path.join(ldir, f)))
    scored.sort(reverse=True)
    return [p for s, p in scored[:limit] if s > 0]


def cmd_check(data, module, problem, answer_path=None):
    """Assemble a self-contained grading bundle for an LLM (or a human) to mark.

    Additive: writes to tmp/check/ and never modifies course materials.
    """
    if module not in data["modules"]:
        print(f"Unknown module: {module}")
        return
    pf = _find_problem_file(module, problem)
    if not pf:
        print(f"{RED}No problem file matching '{problem}' in {module}.{NC}")
        print("Try: progress.py status " + module)
        return
    ptext = open(pf).read()

    course = os.path.join(REPO_ROOT, "courses", module)
    # official-ish keys / section answers that ship with the source
    extra = []
    for sub in ("materials", "problem-sets/solutions", "assessments"):
        d = os.path.join(course, sub)
        if not os.path.isdir(d):
            continue
        for f in sorted(os.listdir(d)):
            fl = f.lower()
            if f.endswith(".md") and any(k in fl for k in ("answer", "solution", "-key", "_key")):
                extra.append(os.path.join(d, f))

    lects = _keyword_lectures(module, ptext)

    ans = ""
    if answer_path:
        ap = answer_path if os.path.isabs(answer_path) else os.path.join(os.getcwd(), answer_path)
        if not os.path.exists(ap):
            print(f"{RED}Answer file not found: {ap}{NC}")
            return
        ans = open(ap).read()

    outdir = os.path.join(REPO_ROOT, "tmp", "check")
    os.makedirs(outdir, exist_ok=True)
    safe = re.sub(r"[^a-z0-9]+", "-", problem.lower()).strip("-")
    outpath = os.path.join(outdir, f"{module}__{safe}.md")

    parts = []
    parts.append(f"# Grading bundle — {module} / {os.path.basename(pf)}\n")
    parts.append(
        "You are acting as the course grader. Mark the student's attempt below "
        "**strictly but supportively**. For every sub-question: (a) state whether the "
        "answer is correct, partially correct, or wrong; (b) give the correct answer "
        "with the reasoning worked out step by step; (c) point to the specific concept "
        "to review. Linguistics analyses (rule ordering, features, trees, lambda terms) "
        "must be checked symbol by symbol — do not wave through a plausible-looking "
        "answer. End with a short list of what to study next.\n"
    )
    parts.append("\n---\n\n## Problem statement\n\n" + ptext.strip() + "\n")
    if lects:
        parts.append("\n---\n\n## Relevant lecture notes (context)\n")
        for lp in lects:
            parts.append(f"\n### {os.path.relpath(lp, REPO_ROOT)}\n\n" + open(lp).read().strip() + "\n")
    if extra:
        parts.append("\n---\n\n## Source-provided answers / section keys (context)\n")
        for ep in extra:
            parts.append(f"\n### {os.path.relpath(ep, REPO_ROOT)}\n\n" + open(ep).read().strip() + "\n")
    parts.append("\n---\n\n## Student attempt\n\n")
    parts.append(ans.strip() + "\n" if ans else "_(no answer file supplied — instead, produce a full worked solution key for the problem above)_\n")

    open(outpath, "w").write("\n".join(parts))
    print(f"{GREEN}Wrote grading bundle:{NC} {os.path.relpath(outpath, os.getcwd()) if outpath.startswith(os.getcwd()) else outpath}")
    print(f"  problem file : {os.path.relpath(pf, REPO_ROOT)}")
    print(f"  lecture ctx  : {len(lects)} file(s)")
    print(f"  answer keys  : {len(extra)} file(s)")
    print()
    print("Next: paste that file into any LLM (or `claude -p \"$(cat <path>)\"`),")
    print("or open it here and ask me to grade it.")


def cmd_keys(data, module=None):
    """Report which problem sets have a solution key in courses/<m>/problem-sets/solutions/."""
    mods = [module] if module else MODULES
    for m in mods:
        course = os.path.join(REPO_ROOT, "courses", m)
        psdir = os.path.join(course, "problem-sets")
        soldir = os.path.join(psdir, "solutions")
        if not os.path.isdir(psdir):
            continue
        problems = sorted(f[:-3] for f in os.listdir(psdir) if f.endswith(".md"))
        keys = set()
        if os.path.isdir(soldir):
            keys = {f[:-3].replace("-solution", "").replace("-key", "") for f in os.listdir(soldir) if f.endswith(".md")}
        if not problems:
            continue
        print(f"{CYAN}{m}{NC}")
        for p in problems:
            has = any(p in k or k in p for k in keys) if keys else False
            mark = f"{GREEN}✓ key{NC}" if has else f"{RED}no key{NC}"
            print(f"  {mark}  {p}")
        print()


def cmd_prepare(data, module):
    """Fetch + extract a module's materials if needed."""
    if module not in MODULE_PREP:
        print(f"{YELLOW}No preparation config for {module}{NC}")
        if module in data["modules"]:
            data["modules"][module]["status"] = "available"
            save_progress(data)
        return

    prep = MODULE_PREP[module]
    fetch_script = prep["fetch"]
    source_dir = prep["source_dir"]
    target_dir = prep["target_dir"]
    needs_warning = prep.get("needs_license_warning", False)
    license_warning = prep.get("license_warning", "")

    source_path = os.path.join(REPO_ROOT, source_dir)
    target_path = os.path.join(REPO_ROOT, target_dir)

    # Step 1: Check if already extracted
    lecture_dir = os.path.join(target_path, "lecture-notes")
    if os.path.exists(lecture_dir) and os.listdir(lecture_dir):
        print(f"{GREEN}Materials already extracted for {module}{NC}")
    else:
        # Step 2: Check if source archive exists
        if not os.path.exists(source_path):
            print(f"{CYAN}Fetching {module}...{NC}")
            if os.path.exists(os.path.join(REPO_ROOT, fetch_script)):
                result = subprocess.run(["bash", fetch_script], cwd=REPO_ROOT, capture_output=True, text=True)
                if result.returncode != 0:
                    print(f"{RED}Fetch failed: {result.stderr}{NC}")
                    return
            else:
                print(f"{RED}Fetch script not found: {fetch_script}{NC}")
                return
            print(f"{GREEN}Fetch complete{NC}")
        else:
            print(f"{GREEN}Source archive already exists{NC}")

        # Step 3: Extract
        print(f"{CYAN}Extracting {module}...{NC}")
        _extract_module(module, source_path, target_path)
        print(f"{GREEN}Extraction complete{NC}")

    # Step 4: Show license warning if needed
    if needs_warning:
        print(f"\n{YELLOW}⚠ {license_warning}{NC}")

    # Step 5: Update status
    data["modules"][module]["status"] = "available"
    save_progress(data)
    print(f"\n{GREEN}{module} ready!{NC}")
    print(f"Run: progress.py status {module}")


def _extract_module(module, source_path, target_path):
    """Extract PDFs from source to target as markdown."""
    source = source_path
    target = target_path

    # Ensure subdirs exist
    for subdir in ["lecture-notes", "problem-sets", "assignments", "assessments", "materials"]:
        os.makedirs(os.path.join(target, subdir), exist_ok=True)

    # Module-specific extraction logic
    if module == "LING-101-foundations":
        _extract_mit_24_900(source, target)
    elif module == "LING-104-morphology-i":
        _extract_ucsc_105(source, target)
    elif module == "LING-105-syntax-i":
        _extract_mit_24_902(source, target)  # Uses MIT 24.902 as supplementary
    elif module == "LING-106-semantics-pragmatics-i":
        _extract_stanford_130a(source, target)
    elif module == "LING-201-acoustic-experimental-phonetics":
        _extract_mit_24_915(source, target)
    elif module == "LING-202-phonology-ii":
        _extract_mit_24_901(source, target)
    elif module == "LING-204-syntax-ii":
        _extract_mit_24_902(source, target)
    elif module == "LING-205-formal-semantics":
        _extract_mit_24_903(source, target)
    elif module == "DEPTH-1-advanced-syntactic-theory-i":
        _extract_mit_24_951(source, target)
    elif module == "DEPTH-2-advanced-syntactic-theory-ii":
        _extract_mit_24_952(source, target)
    elif module == "BREADTH-2-language-documentation-field-methods":
        _extract_mit_24_942(source, target)
    else:
        print(f"  No extractor for {module} yet")


# === Extraction functions ===

def _run_mutool(pdf_path):
    """Run mutool and return text."""
    try:
        result = subprocess.run(
            ['mutool', 'draw', '-F', 'txt', str(pdf_path)],
            capture_output=True, timeout=120
        )
        return result.stdout.decode('utf-8', errors='replace')
    except subprocess.TimeoutExpired:
        return f"[TIMEOUT extracting {pdf_path}]"
    except Exception as e:
        return f"[ERROR extracting {pdf_path}: {e}]"


def _clean_text(text):
    text = re.sub(r'page .*?\.pdf \d+\n', '', text)
    text = text.replace('\f', '\n\n')
    text = re.sub(r'\n{4,}', '\n\n', text)
    text = re.sub(r' {3,}', '  ', text)
    return text.strip()


def _extract_mit_24_900(source, target):
    """Extract MIT 24.900 lectures."""
    lecture_map = {
        '1': 'Introduction', '2': 'Morphology-I', '3': 'Morphology-II', '4': 'Morphology-III',
        '5': 'Phonetics-I', '6': 'Phonetics-II', '7': 'Phonetics-III', '8': 'Phonology-I',
        '9': 'Phonology-II', '10': 'Phonology-III', '11': 'Syntax-I', '12': 'Syntax-II',
        '13': 'Syntax-III', '14': 'Syntax-IV', '15': 'Syntax-V', '16': 'Syntax-VI',
        '17': 'Syntax-VII-Semantics-I', '18': 'Semantics-II', '19': 'Semantics-III',
        '20': 'Semantics-IV', '21': 'Semantics-V', '22': 'Dialects', '23': 'Historical-Linguistics',
        '24': 'Endangered-Languages', '25': 'Language-Acquisition', '26': 'Signed-Languages'
    }

    static = os.path.join(source, "static_resources")
    if not os.path.exists(static):
        return

    for pdf in sorted(Path(static).glob("mit24_900s22_lec*.pdf")):
        m = re.search(r'lec(\d+)', pdf.name)
        if m:
            num = m.group(1)
            title = lecture_map.get(num, f"Lecture-{num}")
            text = _clean_text(_run_mutool(pdf))
            out = Path(target) / "lecture-notes" / f"lecture-{num.zfill(2)}-{title.lower()}.md"
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(f"# {title}\n\n*Source: {pdf.name}*\n\n*Diagrams/trees may not render. See original PDF.*\n\n{text}")
            print(f"  {out.name}")

    # Transcripts
    for pdf in Path(static).glob("*transcript*.pdf"):
        text = _clean_text(_run_mutool(pdf))
        out = Path(target) / "materials" / f"{pdf.stem}.md"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(f"# {pdf.stem}\n\n*Source: {pdf.name}*\n\n{text}")


def _extract_stanford_130a(source, target):
    """Extract Stanford LING130a."""
    for pdf in Path(source).rglob("*.pdf"):
        if "restricted" in str(pdf):
            continue
        text = _clean_text(_run_mutool(pdf))
        if len(text) < 100:
            continue
        rel = pdf.relative_to(source)
        name = pdf.stem
        if "handout" in name:
            out_dir = Path(target) / "lecture-notes"
        elif "assign" in name:
            out_dir = Path(target) / "problem-sets"
        elif "exam" in name:
            out_dir = Path(target) / "assessments"
        elif "project" in name:
            out_dir = Path(target) / "assessments"
        else:
            out_dir = Path(target) / "materials"
        out_dir.mkdir(parents=True, exist_ok=True)
        out = out_dir / f"{name}.md"
        out.write_text(f"# {name}\n\n*Source: {rel}*\n\n{text}")


def _extract_mit_24_915(source, target):
    """Extract MIT 24.915 Phonetics."""
    lecture_map = {
        '1': 'Introduction-to-Phonetics-and-Grammar', '2': 'Audition-Analog-Digital-Conversion',
        '3': 'Position-of-Phonetics-in-Grammars', '4': 'Source-Filter-Model-of-Speech-Production',
        '5': 'Acoustics-of-Vowels', '6': 'Spectral-Analysis-Techniques', '7': 'Theory-of-Adaptive-Dispersion',
        '8': 'Source-Filter-Analysis-of-Fricatives', '9': 'Speech-Perception-I-Cues-Perceptual-Space',
        '10': 'Speech-Perception-II-Distinctiveness-and-Cue-Strength', '11': 'Acoustics-of-Nasals-and-Laterals',
        '12': 'Speech-Production', '13': 'Coarticulation-Gestures-and-Timing', '14': 'Basic-Statistics',
        '15': 'Targets-in-Speech-Production', '16': 'Phonology-and-Lexical-Access',
        '17': 'Phonetic-Grammar-and-Lexical-Access', '18': 'Phonetics-and-Sound-Change'
    }

    static = os.path.join(source, "static_resources")
    if not os.path.exists(static):
        return

    for pdf in sorted(Path(static).glob("MIT24_915F15_lec*.pdf")):
        m = re.search(r'lec(\d+)', pdf.name)
        if m:
            num = m.group(1)
            title = lecture_map.get(num, f"Lecture-{num}")
            text = _clean_text(_run_mutool(pdf))
            out = Path(target) / "lecture-notes" / f"lecture-{num.zfill(2)}-{title.lower()}.md"
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(f"# {title}\n\n*Source: {pdf.name}*\n\n*Diagrams may not render. See original PDF.*\n\n{text}")
            print(f"  {out.name}")

    for pdf in Path(static).glob("MIT24_915F15_Assignment*.pdf"):
        m = re.search(r'Assignment(\d+)', pdf.name)
        if m:
            num = m.group(1)
            text = _clean_text(_run_mutool(pdf))
            out = Path(target) / "problem-sets" / f"assignment-{num.zfill(2)}.md"
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(f"# Assignment {num}\n\n*Source: {pdf.name}*\n\n{text}")
            print(f"  {out.name}")

    for pdf in Path(static).glob("MIT24_915F15_FinalProject.pdf"):
        text = _clean_text(_run_mutool(pdf))
        out = Path(target) / "assessments" / "final-project.md"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(f"# Final Project\n\n*Source: {pdf.name}*\n\n{text}")


def _extract_mit_24_901(source, target):
    """Extract MIT 24.901 Phonology."""
    lecture_map = {
        '1': 'Introduction-Course-Overview-Vowels-Articulatory-Description-and-Transcription',
        '2-3': 'Consonants-Articulatory-Description-and-Transcription-Distinctive-Features',
        '4': 'Phonological-versus-Phonetic-Representations',
        '5': 'Alternations-and-Derivations-I',
        '6': 'Alternations-and-Derivations-II',
        '7': 'Constraints',
        '8': 'Phonetics-I-Acoustics-of-Vowels-using-Praat',
        '9': 'Phonetics-II-Acoustics-of-Consonants',
        '10': 'Phonetics-III-Suprasegmentals',
        '11': 'Feature-Geometry',
        '12': 'Course-Review',
        '13': 'Sociolinguistic-Variables',
        '14': 'American-English-Dialects',
        '15': 'Tone-I-African-Languages',
        '16': 'Tone-II-Asian-Languages',
        '17': 'Tone-III-Intonation-and-Phrasing',
        '18': 'Syllables-I-Structure-and-Syllabification',
        '19': 'Syllables-II-Sonority',
        '20': 'Stress-I-Prominence',
        '21': 'Stress-II-Rhythm',
        '22': 'Stress-III-Weight',
        '23': 'Prosodic-Morphology-Reduplication-and-Truncation',
        '24': 'Loanword-Phonology',
        '25': 'Review',
    }

    static = os.path.join(source, "static_resources")
    if not os.path.exists(static):
        return

    for pdf in sorted(Path(static).glob("*.pdf")):
        # MIT 24.901 PDFs have different naming
        name = pdf.stem
        text = _clean_text(_run_mutool(pdf))
        if len(text) < 100:
            continue
        out = Path(target) / "lecture-notes" / f"lecture-{name.lower()}.md"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(f"# {name}\n\n*Source: {pdf.name}*\n\n*Diagrams may not render. See original PDF.*\n\n{text}")
        print(f"  {out.name}")


def _extract_mit_24_902(source, target):
    """Extract MIT 24.902 Syntax II - class notes + problem sets."""
    static = os.path.join(source, "static_resources")
    if not os.path.exists(static):
        return

    # Class notes
    for pdf in sorted(Path(static).glob("*Class*.pdf")):
        name = pdf.stem
        text = _clean_text(_run_mutool(pdf))
        if len(text) < 100:
            continue
        out = Path(target) / "lecture-notes" / f"{name}.md"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(f"# {name}\n\n*Source: {pdf.name}*\n\n*Diagrams may not render. See original PDF.*\n\n{text}")
        print(f"  lecture-notes/{out.name}")

    # Problem sets
    for pdf in Path(static).glob("*ProblemSet*.pdf"):
        name = pdf.stem
        text = _clean_text(_run_mutool(pdf))
        if len(text) < 100:
            continue
        m = re.search(r'ProblemSet(\d+)', name)
        if m:
            num = m.group(1)
            out_name = f"problem-set-{num.zfill(2)}.md"
        else:
            out_name = f"{name}.md"
        out = Path(target) / "problem-sets" / out_name
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(f"# {name}\n\n*Source: {pdf.name}*\n\n*Diagrams may not render. See original PDF.*\n\n{text}")
        print(f"  problem-sets/{out.name}")


def _extract_mit_24_903(source, target):
    """Extract MIT 24.903 Semantics - problem sets."""
    static = os.path.join(source, "static_resources")
    if not os.path.exists(static):
        return

    for pdf in Path(static).glob("*.pdf"):
        name = pdf.stem
        text = _clean_text(_run_mutool(pdf))
        if len(text) < 100:
            continue
        out = Path(target) / "problem-sets" / f"{name}.md"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(f"# {name}\n\n*Source: {pdf.name}*\n\n{text}")
        print(f"  {out.name}")


def _extract_mit_24_951(source, target):
    """Extract MIT 24.951 Syntax I - handouts/PS."""
    static = os.path.join(source, "static_resources")
    if not os.path.exists(static):
        return

    for pdf in Path(static).glob("*.pdf"):
        name = pdf.stem
        text = _clean_text(_run_mutool(pdf))
        if len(text) < 100:
            continue
        out = Path(target) / "materials" / f"{name}.md"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(f"# {name}\n\n*Source: {pdf.name}*\n\n*Diagrams may not render. See original PDF.*\n\n{text}")
        print(f"  {out.name}")


def _extract_mit_24_952(source, target):
    """Extract MIT 24.952 Syntax II - handouts/PS."""
    static = os.path.join(source, "static_resources")
    if not os.path.exists(static):
        return

    for pdf in Path(static).glob("*.pdf"):
        name = pdf.stem
        text = _clean_text(_run_mutool(pdf))
        if len(text) < 100:
            continue
        out = Path(target) / "materials" / f"{name}.md"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(f"# {name}\n\n*Source: {pdf.name}*\n\n*Diagrams may not render. See original PDF.*\n\n{text}")
        print(f"  {out.name}")


def _extract_mit_24_942(source, target):
    """Extract MIT 24.942 Field Methods."""
    static = os.path.join(source, "static_resources")
    if not os.path.exists(static):
        return

    for pdf in Path(static).glob("*.pdf"):
        name = pdf.stem
        text = _clean_text(_run_mutool(pdf))
        if len(text) < 100:
            continue
        out = Path(target) / "materials" / f"{name}.md"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(f"# {name}\n\n*Source: {pdf.name}*\n\n{text}")
        print(f"  {out.name}")


def _extract_ucsc_105(source, target):
    """Extract UCSC LING 105 Morphology."""
    for pdf in Path(source).rglob("*.pdf"):
        if "restricted" in str(pdf):
            continue
        text = _clean_text(_run_mutool(pdf))
        if len(text) < 50:
            continue
        rel = pdf.relative_to(source)
        name = pdf.stem
        fname = pdf.name.lower()
        if "problem" in fname or "exercise" in fname:
            out_dir = Path(target) / "problem-sets"
            if "solution" in fname or "key" in fname:
                out_dir = Path(target) / "assessments"
        elif "handout" in fname or "aggl" in fname or "wedel" in fname:
            out_dir = Path(target) / "lecture-notes"
        else:
            out_dir = Path(target) / "materials"
        out_dir.mkdir(parents=True, exist_ok=True)
        out = out_dir / f"{name}.md"
        out.write_text(f"# {name}\n\n*Source: {rel}*\n\n*UCSC materials: publicly accessible but NOT openly licensed. Personal study only.*\n\n{text}")
        print(f"  {out.relative_to(target)}")


def main():
    if len(sys.argv) < 2:
        print("Usage: progress.py [list|status <module>|read <module> <lecture>|problem <module> <problem>|"
              "start <module>|avail|map|prepare <module>|check <module> <problem> [answer.md]|keys [module]]")
        sys.exit(1)

    data = load_progress()
    cmd = sys.argv[1]

    if cmd == "list":
        cmd_list(data)
    elif cmd == "status":
        if len(sys.argv) < 3:
            print("Usage: progress.py status <module>")
            sys.exit(1)
        cmd_status(data, sys.argv[2])
    elif cmd == "read":
        if len(sys.argv) < 4:
            print("Usage: progress.py read <module> <lecture>")
            sys.exit(1)
        cmd_read(data, sys.argv[2], sys.argv[3])
    elif cmd == "problem":
        if len(sys.argv) < 4:
            print("Usage: progress.py problem <module> <problem>")
            sys.exit(1)
        cmd_problem(data, sys.argv[2], sys.argv[3])
    elif cmd == "start":
        if len(sys.argv) < 3:
            print("Usage: progress.py start <module>")
            sys.exit(1)
        cmd_start(data, sys.argv[2])
    elif cmd == "prepare":
        if len(sys.argv) < 3:
            print("Usage: progress.py prepare <module>")
            sys.exit(1)
        cmd_prepare(data, sys.argv[2])
    elif cmd == "avail":
        cmd_avail(data)
    elif cmd == "map":
        cmd_map(data)
    elif cmd == "check":
        if len(sys.argv) < 4:
            print("Usage: progress.py check <module> <problem> [your-answer.md]")
            sys.exit(1)
        cmd_check(data, sys.argv[2], sys.argv[3], sys.argv[4] if len(sys.argv) > 4 else None)
    elif cmd == "keys":
        cmd_keys(data, sys.argv[2] if len(sys.argv) > 2 else None)
    else:
        print("Usage: progress.py [list|status <module>|read <module> <lecture>|problem <module> <problem>|"
              "start <module>|prepare <module>|avail|map|check <module> <problem> [answer.md]|keys [module]]")
        sys.exit(1)


if __name__ == "__main__":
    main()