# Semantics & pragmatics — self-marking practice

Anchor modules: **LING-106** (Semantics & Pragmatics I), **LING-205** (Formal
Semantics). LING-106 already ships section practice **with answers**
(`courses/LING-106-*/materials/*-answers.md`, `*-solutions.md`); local AI-drafted
keys for the seven Stanford assignments are in
[`courses/LING-106-semantics-pragmatics-i/problem-sets/solutions/`](../courses/LING-106-semantics-pragmatics-i/problem-sets/solutions/),
and for the MIT 24.903 problem sets under
[`courses/LING-205-formal-semantics/materials/solutions/`](../courses/LING-205-formal-semantics/materials/solutions/).

## Automatic checker (the big win)

| Tool | What it checks | Where | Terms |
|------|---------------|-------|-------|
| **The Lambda Calculator** | you build the semantic derivation tree; it does β-reduction and type-checking and tells you whether the composition is well-formed and what the root denotation is | [lambdacalculator.com](https://lambdacalculator.com/) | free, reference-only |
| **Coppock & Champollion exercise files** | designed *for* the Lambda Calculator — load, solve, verify | bundled with the book (below) | CC BY 4.0 |
| **Prover9 / Mace4, or any first-order model checker** | entailment and consistency claims: does Γ ⊨ φ? is this set of sentences satisfiable? | [prover9 page](https://www.cs.unm.edu/~mccune/prover9/) | free |
| **NLTK `nltk.sem`** (`Expression`, `Model`, `Valuation`) | evaluate a logical form in a model you specify; check truth-conditions | [nltk.org/howto/semantics.html](https://www.nltk.org/howto/semantics.html) | Apache 2.0 |

Composition exercises (types, lambda terms, function application, predicate
modification, quantifier raising) are the bulk of LING-106/205 and are **fully
self-checkable** in the Lambda Calculator: if it reduces to the intended
truth-conditions with no type clash, the analysis is right.

## Textbooks & courses with solutions

| Resource | Solutions? | Terms | Notes |
|----------|-----------|-------|-------|
| **Coppock & Champollion, *Invitation to Formal Semantics*** · [eecoppock.info/bootcamp/](https://eecoppock.info/bootcamp/semantics-boot-camp.pdf) | text + exercises **CC BY 4.0 — `adaptable`**; full solution key is instructor-only (email authors) — the Lambda Calculator fills the gap | | the best free formal-semantics course book; direct fit for LING-205 and the second half of LING-106 |
| **Esipova, Theiler & Champollion, *Introduction to Semantics*** · [wp.nyu.edu/introsem](https://wp.nyu.edu/introsem/) | full course: slides, problem sets, some with keys | reference-only (check per file) | undergraduate pace; fits LING-106 |
| **Stanford LING 130a section practice** (already in this repo) | **answers provided** for most sets | CC BY-SA | composition, quantifiers, implicature, presupposition, speech acts, vagueness |
| ***Essentials of Linguistics 2e* ch. 7–8** · [pressbooks](https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/) | **answers included — `adaptable`** (CC BY-NC-SA) | | lexical & compositional semantics, pragmatics, with checks |
| **Kearns, *Semantics* (Palgrave)** | discussion-question answers in later editions | reference-only | descriptive/truth-conditional |
| **NACLO/IOL "semantics" & "logic" problems** — see [analytic-problem-solving.md](analytic-problem-solving.md) | **yes** | © competitions | scope, quantifier, kinship-logic problems |

## Self-check by construction (pragmatics side)

Implicature / presupposition / speech-act analyses can't be run in a calculator,
but they are checkable against **diagnostics**:

- **Implicature**: show it is cancellable, reinforceable, non-detachable,
  calculable, and context-dependent. If a putative implicature fails cancellability,
  you've mislabelled it (it's an entailment or a conventional implicature).
- **Presupposition**: apply the family-of-sentences test (negation, question,
  modal, antecedent of a conditional). Projection behaviour is the key.
- **Grice / Q-R-M**: state which maxim is exploited and derive the implicature step
  by step; compare to the Stanford `grice` handout and section answers in this repo.
</content>
