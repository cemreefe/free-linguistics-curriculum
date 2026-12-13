# LING-106 assignments — determinate parts worked; open parts, what a strong answer needs

**AI-drafted, unreviewed.** The PDF→text extraction mangles the λ-notation, so for
the formal sub-questions this gives the *method* and a clean worked analogue rather
than a transcription-dependent line-by-line key. Check formal answers in the
**Lambda Calculator** and against `../../materials/ling130a-section-composition-answers.md`.

---

## Assignment 1

- **Q1 fieldwork (3 pts) — open.** Strong answer: a genuine naturally-occurring
  utterance (give the source), correctly identified as manifesting *one* named
  phenomenon (false/uncommon presupposition, scalar implicature, etc.), with a
  one-line explanation of *which words* trigger it and *why* it counts.
- **Q2–3 — open/analytic.** Strong answer applies the class-1 "Overview" taxonomy
  consistently and notes indeterminacy.

## Assignment 2 — compounds

- **Dialect (green onion / spring onion) — semi-determinate.** Both are
  **modifier–head, "HEAD is/resembles MODIFIER" type**; likely both fall under a
  *source/origin* or *comparison* relation in Levin et al.'s Appendix A. The
  determinate part: they must receive the **same** classification (same denotation,
  same relation) — if your two classifications differ, you've made an error or
  found genuine indeterminacy you must flag. Consistency with Levin et al.'s core
  hypotheses = the compound's meaning is (largely) predictable from head +
  modifier + relation.
- **"Unexpected existing compounds" — open.** Give real compounds whose meaning is
  *not* compositional from the relation categories; explain the gap.

## Assignment 3 — formal

- **Q1 `remoh` adjective typology — determinate.** Method: check the two Partee
  conditions.
  - *Intersective*: ⟦Adj N⟧ = ⟦Adj⟧ ∩ ⟦N⟧, and ⟦Adj N⟧ ⊆ ⟦Adj⟧ as a set of
    individuals independent of N. (e.g. *carnivorous*)
  - *Subsective (non-intersective)*: ⟦Adj N⟧ ⊆ ⟦N⟧ always, but not intersective
    (depends on N). (e.g. *skillful*)
  - *Non-subsective, non-privative*: ⟦Adj N⟧ ⊄ ⟦N⟧ necessarily (e.g. *alleged*).
  - *Privative*: ⟦Adj N⟧ ∩ ⟦N⟧ = ∅ (e.g. *fake*, *former*).
  "Choose the strongest classification that matches" = if it satisfies
  intersectivity, say **intersective** (not merely subsective). Read the given λ
  term: if it returns `⟦N⟧ minus some fixed set U` independent of N, the result is
  still a subset of ⟦N⟧ → **subsective**; if that subtraction can pull in
  individuals outside ⟦N⟧, it's weaker. Given the name ("U −  …") it is almost
  certainly **subsective** (it removes a fixed U-portion from the noun set),
  possibly **privative** if U ⊇ ⟦N⟧. Justify from the term.
- **Q2 `resembles` = λy. {y} (a new transitive V) — determinate.**
  - (a) ⟦resembles⟧(⟦x⟧) = **{⟦x⟧}** — the singleton set containing x's denotation.
  - (b) "T if ⟦y⟧ ∈ ⟦resembles⟧(⟦x⟧), else F" = T iff ⟦y⟧ ∈ {⟦x⟧} = **T iff ⟦y⟧ =
    ⟦x⟧**. So this "resembles" is just identity — a point the question is making.
- **Q3 Composition (4 pts) — determinate, mechanical.** For each root node give
  (i) the rule name from the "Semantic composition" handout (Function Application,
  Predicate Modification, Non-branching Node / Terminal, etc.) and (ii) the fully
  reduced meaning. Worked analogue (their example): for `[S [PN Homer] [VP [V
  introspects]]]` → rule **(S) = Function Application**, meaning **"T if ⟦Homer⟧ ∈
  ⟦introspects⟧, else F"**. For `[S [PN Bart] [VP [V teases] [PN Homer]]]`: VP node
  by FA = ⟦teases⟧(⟦Homer⟧); S node by FA = **"T if ⟦Bart⟧ ∈ ⟦teases⟧(⟦Homer⟧),
  else F"**. Do the same for 3.1–3.x; verify each in the Lambda Calculator.

## Assignment 4 — *two* vs *both* (3 pts) — semi-determinate

At least two real contrasts (present a minimal pair for each):

1. **Definiteness / familiarity.** *both* is definite-like — presupposes a salient
   set of exactly two ("*both students*" ⇒ there are two contextually given
   students, and it's about all of them). *two* is typically indefinite/cardinal
   ("*two students*" = at least/exactly two, new). → *"Both students passed"* vs
   *"Two students passed"* differ in whether the two are presupposed.
2. **Maximality / "all of the two".** *both* = the maximal set of two (universal
   over a 2-set); *two* need not exhaust ("*Two of the five came*" ✓ / "*\*Both of
   the five came*" ✗).
3. **Syntax:** *both* floats (*"The students both left"*) and appears in
   *both … and …*; cardinal *two* does neither in the same way.
Mark the ungrammatical member with `*`; 1–2 sentences on the nature of each contrast.

## Assignment 5 — *cheap but not free* (3 pts) — analytic, determinate diagnosis

Target: does *cheap* **entail** ¬free, or merely **implicate** it?
- Attested "*cheap — in fact, free*" is **felicitous** → *cheap* does **not entail**
  ¬free (an entailment cannot be coherently followed by its own negation). This is
  a **cancellation** observation.
- So *cheap* **scalar-implicates** ¬free (free < cheap on an informativeness scale;
  asserting the weaker *cheap* implicates you couldn't assert the stronger *free*).
- Strong answer: state the entailment test and the cancellability test, apply both
  to the attested data, conclude *implicature*, and note the in-class result (the
  right-hand panel) is what an entailment account can't explain.

## Assignment 6 — implicature tests (2 pts) — determinate procedure

For each sentence + target meaning, and for **each** of reinforceability and
cancellability:
- **Reinforceability:** append the target meaning explicitly; if the result is
  **not redundant/odd**, that **supports** conversational-implicature status
  (entailments are redundant when reinforced).
- **Cancellability:** append "…but in fact not [target]" / "…in fact [stronger]";
  if the result is **not contradictory**, that **supports** implicature status.
- e.g. *"I haven't seen Evil Dead II yet"*, target = 'I intend to': reinforce → *"…
  and I intend to"* (fine → supports implicature); cancel → *"… and I don't intend
  to"* (fine → supports implicature). Give the example + a judgment; per the
  handout you get full credit for any stated judgment.

## Assignment 7 — final-project draft (10 pts) — open

Deliverable-shaped: preliminary title(s), the updated introduction from A6, a
section-by-section map with a sentence or two on each, the data you'll use, and the
analysis you expect to give. Marked on coherence and feasibility, not correctness.
</content>
