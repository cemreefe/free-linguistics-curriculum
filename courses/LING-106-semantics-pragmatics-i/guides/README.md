# Solution guidance — LING-106 assignments (AI-drafted)

**Status: AI-drafted, not reviewed by a semanticist. Use for self-checking only.**
No official Stanford solutions to the assignments were published.

## Read this first: you already have checkable practice

LING-106 ships **section practice with worked answers** — the best self-check in the
module. Before worrying about the assignments, do these (in `../../materials/`):

| Topic | Practice | Answers |
|-------|----------|---------|
| Set theory | `ling130a-section-sets.md` | `ling130a-section-sets-solutions.md` |
| Composition | `ling130a-section-composition.md` | `…-composition-answers.md` |
| Compounds | `ling130a-section-compounds.md` | `…-compounds-answers.md` |
| Quantifiers | `ling130a-section-quantifier-analyses.md` | (worked in file) |
| Implicature | `ling130a-section-implicature.md` | `…-implicature-answers.md` |
| Presupposition | `ling130a-section-presupposition.md` | `…-presupposition-answers.md` |
| Speech acts | `ling130a-section-speechacts.md` | `…-speechacts-answers.md` |
| Vagueness | `ling130a-section-vagueness.md` | `…-vagueness-answers.md` |
| Midterm / final | `…-practice-midterm.md` / `…-practice-final.md` | `…-practice-midterm-answers.md` |

For **composition** questions (types, λ-terms, function application, predicate
modification, QR), verify mechanically in **the Lambda Calculator**
([lambdacalculator.com](https://lambdacalculator.com/)) — see
[`../../../../problem-bank/semantics-pragmatics.md`](../../../../problem-bank/semantics-pragmatics.md).

## Why there are no full per-assignment keys here

Most assignment questions are **deliberately open**: "find a naturally occurring
example that…", "identify two differences…", "you get full credit if you provide a
judgment; we do not presuppose any particular judgment is correct", or a
final-project draft. These are marked on reasoning and evidence, not against a key.
[`worked-determinate-parts.md`](worked-determinate-parts.md) works the sub-questions
that *do* have determinate answers (adjective typology, composition, entailment vs.
implicature diagnostics) and gives, for the open ones, what a strong answer must
contain.

## Self-marking an open answer

Use `progress.py check`:

```sh
python3 scripts/progress.py check LING-106-semantics-pragmatics-i assignment-05 my-answer.md
```

It bundles the assignment, the matching handout, and the relevant section answers
into one grading prompt. The rubric the bundle asks the grader to apply: correct
data/judgments, correct application of the named test or typology, an analysis that
is explicit and falsifiable, and acknowledgement of indeterminacy where the
question invites it.
</content>
