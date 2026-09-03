# Free linguistics curriculum

An attributed, source-led linguistics curriculum assembled from real university
courses and openly licensed scholarly material.

This project does **not** use generated prose as a substitute for academic course
design. Its default workflow is to adopt or minimally adapt materials that have
actually been taught, preserve their reading and assessment structure, and record
the provenance and licence of every item.

## Current status

The repository is in its foundation stage:

- the programme architecture has been benchmarked against six university
  linguistics curricula and the 2023 QAA Linguistics benchmark;
- reuse and provenance rules are in place;
- all 23 module packages have source-faithful, source-locked, or governance
  scaffolds, including a linked advanced-syntax pathway, dedicated signed-language
  breadth, field methods, and the honours-project record;
- a three-level, 360-credit reference architecture is defined; and
- no module has yet passed academic review or become delivery-ready.

See [the curriculum architecture](docs/CURRICULUM.md),
[architecture review](docs/ARCHITECTURE_REVIEW.md),
[degree-parity standard](docs/DEGREE_PARITY_STANDARD.md), current
[parity audit](docs/PARITY_AUDIT.md), and
[source-course roadmap](docs/SOURCE_ROADMAP.md). The per-module result is the
[course completion and gap ledger](docs/COURSE_STATUS.md); the dependency-ordered
remediation sequence is the [delivery-readiness critical path](docs/DELIVERY_READINESS_PLAN.md).

The machine-readable structure is in [programme.yml](programme.yml), and the
benchmark-derived graduate capabilities are in the
[programme outcome map](docs/PROGRAMME_OUTCOMES.md). Programme assessment
requirements are tracked in [the assessment map](docs/ASSESSMENT_MAP.md).

## Curriculum shape

The earlier twelve-course sketch was too small and insufficiently progressive for
a full-degree comparison. The working target is now:

- 360 UK credits / 180 ECTS-equivalent credits;
- 3,600 notional hours;
- eight Level 4 foundation modules;
- eight Level 5 development modules;
- six Level 6 taught modules, including linked advanced depth; and
- one 30-credit honours research project.

These are planning values, not awarded academic credit. A module counts only after
its real-world source courses, materials, assessments, permissions, workload,
support, and academic review have been documented.

## Start the first course

Open [LING-101 Foundations of Linguistics](courses/LING-101-foundations/README.md).
The guide points directly to MIT's lecture notes, videos, assignments, and readings.

To download MIT's official offline course package and verify it against the recorded
SHA-256 digest:

```sh
bash scripts/fetch-mit-24-900.sh
```

The 24 MB package is unpacked under `.sources/`, which is intentionally ignored by
Git. Videos remain available from MIT's download page and are not included in the
offline archive.

Additional source-faithful scaffolds are
[LING-102 Phonetics and Transcription](courses/LING-102-phonetics-transcription/README.md),
[LING-103 Phonology I](courses/LING-103-phonology-i/README.md),
[LING-104 Morphology I](courses/LING-104-morphology-i/README.md),
[LING-105 Syntax I](courses/LING-105-syntax-i/README.md),
[LING-106 Semantics and Pragmatics I](courses/LING-106-semantics-pragmatics-i/README.md),
[LING-107 Language in Society: Discourse and Power](courses/LING-107-language-society-discourse-power/README.md),
[LING-108 Core Issues and Academic Practice](courses/LING-108-core-issues-academic-practice/README.md),
[LING-201 Acoustic and Experimental Phonetics](courses/LING-201-acoustic-experimental-phonetics/README.md),
[LING-202 Phonology II: Prosodic Structure and Constraint-Based Analysis](courses/LING-202-phonology-ii/README.md),
[LING-203 Morphosyntactic Analysis](courses/LING-203-morphosyntactic-analysis/README.md),
[LING-204 Syntax II: Locality and Scope](courses/LING-204-syntax-ii/README.md),
[LING-205 Formal Semantics](courses/LING-205-formal-semantics/README.md),
[LING-206 Historical Linguistics and Language Change](courses/LING-206-historical-linguistics-language-change/README.md),
[LING-207 Psycholinguistics](courses/LING-207-psycholinguistics-acquisition-processing/README.md),
[LING-208 Research Methods and Statistics](courses/LING-208-research-methods-statistics/README.md),
[LING-301 Linguistic Typology and Diversity](courses/LING-301-linguistic-typology-diversity/README.md),
[LING-302 Corpus Linguistics](courses/LING-302-corpus-linguistics/README.md),
[DEPTH-1 Advanced Syntactic Theory I](courses/DEPTH-1-advanced-syntactic-theory-i/README.md),
[DEPTH-2 Advanced Syntactic Theory II](courses/DEPTH-2-advanced-syntactic-theory-ii/README.md),
[BREADTH-1 Linguistics of Sign Languages](courses/BREADTH-1-linguistics-of-sign-languages/README.md), and
[BREADTH-2 Language Documentation and Field Methods](courses/BREADTH-2-language-documentation-field-methods/README.md).
The [LING-399 Honours Research Project](courses/LING-399-honours-research-project/README.md)
is a source-compared governance scaffold and remains unusable until qualified
supervision, ethics review, and independent examination actually exist.

## Self-study without an instructor

The course scaffolds preserve real problem sets but most were graded by a human and
ship no answer key. Two additive layers help you mark your own work:

- **[`problem-bank/`](problem-bank/README.md)** — a curated, module-mapped index of
  external practice you *can* check yourself: competition archives that publish full
  worked solutions (NACLO, IOL, UKLO, OzCLO), automatic checkers (PhonologyPad for
  ordered-rule phonology, the Lambda Calculator for semantic composition,
  R/OpenIntro for statistics), and openly licensed OER answer keys. Nothing there is
  redistributed — it is linked and described, `reference-only` unless a file says
  otherwise.
- **`courses/<module>/problem-sets/solutions/`** (or `materials/solutions/`) —
  clearly labelled **AI-drafted, unreviewed** solution keys and analysis guides for
  the local problem sets that have none. These are study aids, not course material:
  they do not count toward any parity gate and each states its own confidence.

Tools (see [the skill doc](.claude/skills/linguistics/SKILL.md)):

```sh
python3 scripts/progress.py check <module> <problem> [your-answer.md]   # grading bundle
python3 scripts/progress.py keys  <module>                             # which sets have a key
python3 scripts/build-reader-notes.py                                  # reader-friendly *.reader.md siblings
```

## Validate the architecture

Run all four structural checks after changing the programme or a course record:

```sh
ruby scripts/check-programme.rb
ruby scripts/check-course-records.rb
ruby scripts/check-course-status.rb
ruby scripts/check-yaml-duplicates.rb
```

These checks detect inconsistent credits, levels, module IDs, source-comparison
counts, parity-gate metadata, incomplete scaffold file sets, duplicate YAML
keys, and drift between course records and the public completion ledger. Passing
them does not turn a failed academic gate into a pass.

## Rules of the project

- Read [the reuse policy](docs/REUSE_POLICY.md) before importing anything.
- Record each source using [the source record template](SOURCE_RECORD_TEMPLATE.yml).
- Publicly visible does not mean openly licensed.
- Commercial textbook references may be retained, but their contents may not be
  copied without permission.
- New academic content requires a named human reviewer with relevant expertise.
- Contributions must follow [CONTRIBUTING.md](CONTRIBUTING.md).

## Independence

This project is independent. Attribution to a university or instructor identifies
a source; it does not imply sponsorship, affiliation, approval, or endorsement.
University names and logos must not be used as project branding.

## Licence

Except where an item says otherwise, educational content is available under
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Small
software utilities in `scripts/` are available under the MIT License. See
[LICENSE.md](LICENSE.md) for details.
