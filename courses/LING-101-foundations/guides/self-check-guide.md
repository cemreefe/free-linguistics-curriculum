# LING-101 problem sets — what to attempt solo, and how to check it (AI-drafted)

Ordered as on the OCW pages. **PS0 and all consultant/fieldwork parts are out of
scope for unsupervised study** (ethics gate — see `../../assessments.md`).

## PS1 — Iñupiaq morphology (Part 1: supplied data) — attempt solo ✓

**Task:** segment the 21 supplied Iñupiaq sentences into morphemes; state
allomorphs + their conditioning in plain English; then **generate** two new
sentences ("You are all right", "The parkas are white").

**Method:** build a form grid (root × person/number × case × TAM as the glosses
distinguish); hold all-but-one feature constant to isolate each affix; state
allomorphy by phonological environment (Iñupiaq has vowel/consonant assimilation
and gemination at morpheme boundaries).

**Self-check (no key needed):**
1. **Regeneration** — every one of the 21 sentences must be derivable from your
   morpheme inventory + rules. If one isn't, the analysis is incomplete.
2. **No overgeneration** — none of your rules may also produce a string the data
   contradicts.
3. **The two generated sentences** are the built-in check: you can only produce
   them if your affixes and rules are right. Verify each morpheme you use appears
   with a consistent meaning elsewhere in the data.

*Part 2 (elicit plural marking from a consultant): study the task design only; do
not collect data from a speaker without an approved protocol.*

## PS2 — Greenlandic (Kalaallisut) vowels, IPA, phonological analysis — supplied-data parts solo ✓

**Task:** transcribe the supplied forms in IPA; find the vowel alternations; write
ordered rules deriving the surface forms from underlying representations.

**Self-check:**
- Put your URs + ordered rules into **PhonologyPad**
  ([problem-bank/phonology.md](../../../../problem-bank/phonology.md)) and let it
  derive every surface form — a definitive yes/no on rule content and ordering.
- Check each rule is a **natural class** process (Greenlandic vowel lowering /
  backing near uvulars [q ʁ] is the classic pattern here) — a rule referring to an
  arbitrary segment list is a red flag.

*Any consultant/fieldwork portion: task design only.*

## PS3 — Syntactic data collection & analysis — mostly consultant-based ✗ (design only)

If a version uses **supplied** English data (constituency tests, tree drawing),
attempt it and self-check by: running ≥2 constituency diagnostics per node
(movement, coordination, clefting, pro-form, fragment answer); verifying every
head's selectional requirements are met; and comparing your trees to
Universal Dependencies gold parses for similar sentences
([problem-bank/syntax.md](../../../../problem-bank/syntax.md)). Fieldwork version:
design only.

## PS4 — Syntax trees, competing analyses, cross-linguistic question formation — supplied-data parts solo ✓

**Task:** draw trees for the supplied sentences; present two competing analyses of
a construction and argue between them; analyse question-formation data from a
supplied language.

**Self-check:**
- Trees: bracket them and render in phpSyntaxTree / mshang.ca/syntree to catch
  ill-formedness; each movement needs a trigger and must respect locality.
- Competing analyses: for each, list the predictions it makes that the other
  doesn't, then find the datum that decides. A "better" analysis with no
  distinguishing prediction isn't an argument.
- Question formation: state the movement (or in-situ strategy), the landing site,
  and what it predicts for islands / multiple questions; check against the
  supplied paradigm's ✓/✱ pattern.

## Papers (Assignments 1–3, final revision)

Rubrics are on the OCW assignment pages (100-point rubrics for A1 and A2). Assess a
draft against the published rubric; for the fieldwork report (A3) — supervised
activity, design study only. Use `progress.py check` with the rubric text pasted in
as context for a mock mark.

## Best substitute for graded practice

Because none of the above has an answer key, do parallel problems that **do**:
**UKLO** (mark schemes) → **NACLO** (solution booklets) → **IOL** (solutions PDFs),
plus ***Essentials of Linguistics 2e*** chapters 3–6 (answers inline). These cover
the same morphology / phonology / syntax / semantics analysis skills 24.900 tests,
and you can check every answer. See
[`../../../../problem-bank/analytic-problem-solving.md`](../../../../problem-bank/analytic-problem-solving.md).
</content>
