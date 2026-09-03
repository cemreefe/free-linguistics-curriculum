# Problem bank — practice you can mark yourself

The course scaffolds in [`courses/`](../courses/) preserve real taught problem sets,
but most of those were graded by a human and ship **no answer key**. This directory
is an additive index of **external practice material that you _can_ check without an
instructor**, mapped onto the curriculum's modules.

Nothing here replaces a course. It points you at problems that come with one of:

1. **a published solution** — competition archives (NACLO, IOL, UKLO, OzCLO) release
   full worked solutions alongside every problem;
2. **an automatic checker** — software that verifies your analysis (PhonologyPad for
   ordered-rule phonology, the Lambda Calculator for semantic composition, Praat for
   measurements against known values); or
3. **an openly licensed answer key** — OER textbooks (*Essentials of Linguistics 2e*)
   whose exercises include solutions.

## Licensing

Every external resource is listed **reference-only** unless a file says otherwise:
this repository links to it and describes it, it does not redistribute it. Verify
the licence on the resource itself before copying anything into your own notes.
Competition problems are generally © the competition and the problem authors;
they are free to *use* for study and practice but not to republish.

The two resources we may quote/adapt (both carry an explicit open licence) are
flagged `adaptable` in the tables:

- ***Essentials of Linguistics*, 2nd ed.** — CC BY-NC-SA 4.0
- **Coppock & Champollion, *Invitation to Formal Semantics*** — CC BY 4.0
  (exercise *solutions* are still instructor-only; the checker fills that gap)

## How to use it with the tracker

```sh
# assemble a grading bundle for a problem you attempted
python3 scripts/progress.py check <module> <problem> my-answer.md

# see which local problem sets now have an AI-drafted key
python3 scripts/progress.py keys <module>
```

`check` bundles the problem text, the most relevant lecture notes, and any
section answer keys into one file under `tmp/check/`. Paste that into any LLM, or
open it here and ask for a marking.

## Files

| File | Domain | Anchor modules |
|------|--------|----------------|
| [analytic-problem-solving.md](analytic-problem-solving.md) | cross-domain "rosetta" analysis | LING-101, 104, 203, 206, 301 |
| [phonetics.md](phonetics.md) | articulatory / acoustic / Praat | LING-102, 201 |
| [phonology.md](phonology.md) | rules, features, OT, prosody | LING-103, 202 |
| [morphology.md](morphology.md) | segmentation, glossing, paradigms | LING-104, 203 |
| [syntax.md](syntax.md) | constituency, trees, movement | LING-105, 204, DEPTH-1/2 |
| [semantics-pragmatics.md](semantics-pragmatics.md) | composition, scope, implicature | LING-106, 205 |
| [historical-typology.md](historical-typology.md) | comparative method, universals | LING-206, 301 |
| [methods-stats-psycholing.md](methods-stats-psycholing.md) | design, R, processing | LING-207, 208, 302 |
| [by-module.md](by-module.md) | one row per LING module | all |
</content>
</invoke>
