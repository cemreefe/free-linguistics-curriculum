---
name: linguistics
description: Free Linguistics Curriculum - self-study progress tracking and course queries
---

# Linguistics Curriculum Skill

This skill provides commands to interact with the Free Linguistics Curriculum for self-study.

## Available Commands

All commands run via `progress.py` in the scripts directory.

### `progress.py list`
Show all 23 modules with status and progress.

### `progress.py status <module>`
Show detailed progress for a module including available lectures and problem sets.

### `progress.py read <module> <lecture>`
Mark a lecture as read. Lecture name is the filename without `.md`.

Example:
```bash
python3 scripts/progress.py read LING-101-foundations lecture-01-introduction
```

### `progress.py problem <module> <problem>`
Mark a problem set as done.

Example:
```bash
python3 scripts/progress.py problem LING-101-foundations assignment-01
```

### `progress.py start <module>`
Mark a module as in-progress.

### `progress.py avail`
Show only modules with local materials.

### `progress.py map`
Show the curriculum dependency map with prerequisites.

### `progress.py check <module> <problem> [your-answer.md]`
Assemble a self-contained **grading bundle** into `tmp/check/` — the problem text,
the most relevant lecture notes, any source-provided section answers, and your
attempt — with a strict marking prompt. Paste it into any LLM (or
`claude -p "$(cat tmp/check/<file>)"`), or open it here and ask for a mark. With no
answer file it becomes a "produce a full worked key" prompt.

### `progress.py keys [module]`
Show which local problem sets have an AI-drafted solution key in
`courses/<module>/problem-sets/solutions/`.

## Self-check without an instructor

- **`problem-bank/`** (repo root) — curated index of external practice that you can
  mark yourself: competition archives with published solutions (NACLO, IOL, UKLO,
  OzCLO), auto-checkers (**PhonologyPad** for rule phonology, **Lambda Calculator**
  for semantic composition, **R/OpenIntro** for stats), and OER answer keys.
  Start at `problem-bank/README.md` and `problem-bank/by-module.md`.
- **`courses/<m>/problem-sets/solutions/`** (or `materials/solutions/`) —
  AI-drafted, unreviewed solution keys and analysis guides for the local problem
  sets that ship none (LING-201, 202, 204, 205, 106, 104, DEPTH-1/2, LING-101).
  Every file is labelled and states its confidence.
- **`scripts/build-reader-notes.py`** — writes additive `*.reader.md` siblings that
  reflow the hard-to-read extractions (LING-101 lecture *transcripts*;
  LING-201/202 de-wrapped notes). Originals are untouched.

## Module Status Meanings

| Status | Meaning |
|--------|---------|
| `available` | Full course materials extracted (lectures, problems, assessments) |
| `partial` | Some materials (textbook + some lectures) but incomplete |
| `supplementary` | Supplementary materials only (not the primary course) |
| `unavailable` | No local materials (only syllabus/reading list) |
| `in_progress` | You marked this as currently studying |

## Modules with Full Materials (available)

| Module | Description | Lectures | Problems |
|--------|-------------|----------|----------|
| `LING-101-foundations` | MIT 24.900 Intro Linguistics | 26 | 5 PS + 4 papers |
| `LING-106-semantics-pragmatics-i` | Stanford LING130a Semantics/Pragmatics | 15 | 7 assign + 2 exams |
| `LING-201-acoustic-experimental-phonetics` | MIT 24.915 Phonetics | 18 | 8 assign + project |
| `LING-104-morphology-i` | UCSC LING 105 Morphology | 3* | 10+ problems |

*UCSC materials have no lecture slides, only handouts and problems

## Modules with Partial/Supplementary Materials

| Module | Description | What's there |
|--------|-------------|--------------|
| `LING-105-syntax-i` | UCL PLIN0003 Syntax I | *Essentials* Ch.6 + MIT 24.900 syntax sessions |
| `LING-202-phonology-ii` | MIT 24.901 Phonology (supp) | 23 lectures |
| `LING-204-syntax-ii` | MIT 24.902 Syntax II (supp) | 8 problem sets + class notes |
| `LING-205-formal-semantics` | MIT 24.903 Semantics (supp) | 11 problem sets |
| `DEPTH-1-advanced-syntactic-theory-i` | MIT 24.951 | 32 handouts/PS |
| `DEPTH-2-advanced-syntactic-theory-ii` | MIT 24.952 | 21 handouts/PS |
| `BREADTH-2-language-documentation-field-methods` | MIT 24.942 (supp) | 13 class notes |

## Quick Start

```bash
# See the whole curriculum
python3 scripts/progress.py list

# See what you can actually study now
python3 scripts/progress.py avail

# Prepare a module (fetch + extract if needed, then mark ready)
python3 scripts/progress.py prepare LING-101-foundations
python3 scripts/progress.py prepare LING-104-morphology-i   # fetches UCSC materials
python3 scripts/progress.py prepare LING-201-acoustic-experimental-phonetics

# Start a module
python3 scripts/progress.py start LING-101-foundations

# Check your progress
python3 scripts/progress.py status LING-101-foundations

# Mark a lecture read
python3 scripts/progress.py read LING-101-foundations lecture-01-introduction

# See the prerequisite map
python3 scripts/progress.py map

# Get a problem-set attempt marked
python3 scripts/progress.py check LING-201-acoustic-experimental-phonetics assignment-04 my-answer.md

# See which problem sets have an AI-drafted key
python3 scripts/progress.py keys LING-204-syntax-ii

# Build reader-friendly lecture files (additive)
python3 scripts/build-reader-notes.py
```

## Notes

- Progress is saved in `.progress.yml` (gitignored)
- Only local markdown files are tracked
- `unavailable` modules have no local content — only reading lists in the repo
- The 14 `unavailable` modules: LING-102, 103, 107, 108, 203, 206, 207, 208, 301, 302, 399, BREADTH-1