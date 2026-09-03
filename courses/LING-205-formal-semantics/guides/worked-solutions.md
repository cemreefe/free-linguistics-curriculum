# LING-205 — worked solutions (AI-drafted, unreviewed)

## PS2 · Q2 — Iterated exclusive disjunction

⟦p ⊕ q⟧ = T iff exactly one of p, q is T. Compute (p ⊕ q) ⊕ r:

| p | q | r | p⊕q | (p⊕q)⊕r |
|---|---|---|-----|---------|
| T | T | T | F | **T** |
| T | T | F | F | **F** |
| T | F | T | T | **F** |
| T | F | F | T | **T** |
| F | T | T | T | **F** |
| F | T | F | T | **T** |
| F | F | T | F | **T** |
| F | F | F | F | **F** |

**Pattern: (p⊕q)⊕r is true iff an *odd* number of p, q, r are true** — i.e. exactly
one, or all three. This is the **parity** function.

**Predicted meaning for "We will invite Peter or Paul or John":** true iff we
invite exactly one of them **or** all three of them; **false iff we invite exactly
two.** English sentences with two disjunctions never have this meaning — inviting
Peter and Paul (but not John) does not falsify the sentence, and inviting all three
is not felt to be a distinguished "true" case. So iterated ⊕ is empirically wrong.

**Conclusion:** English *or* is **not lexically ⊕ (exclusive)**. If it were, it
would compose associatively into the parity reading. The "exclusive" flavour is a
**scalar/Quantity implicature** ("…and not both", from asserting the weaker
inclusive *or* rather than *and*), which upper-bounds the whole disjunction once
and does not iterate. Basic denotation = inclusive ∨.

---

## PS3 — Partee, ter Meulen & Wall propositional-logic exercises

These are mechanical (truth tables, tautology/contradiction/contingency checks,
translating English connective arguments into PL, testing validity). Method:
1. Translate to PL with a stated key.
2. Build the full truth table (2ⁿ rows for n atoms).
3. **Tautology** = all-T column; **contradiction** = all-F; **contingent**
   otherwise. **Valid argument** = no row with all premises T and conclusion F.
   **Equivalence** = identical columns.
Self-check every one against a truth-table generator or `nltk.sem`/Prover9.

---

## PS4 — Conversational implicature

### I. "serving Metro-Boston at over twenty locations" ⇝ fewer than 30

Scale of **round numbers**: ⟨…, over ten, over twenty, over thirty, …⟩. Saying
"over twenty" is choosing a scale point. By the **Maxim of Quantity** (make your
contribution as informative as required) together with **Manner** (round figures
are used for round facts): if the company had over thirty locations, "over thirty"
would be equally brief, more informative, and equally relevant, so a cooperative
advertiser would have said it. They didn't ⟹ the next round point up does **not**
hold ⟹ the number is below where you'd round to thirty ⟹ **fewer than about 30**
(and, from the literal content, more than 20). The implicature is cancellable
("over twenty — in fact, over forty") and reinforceable, so it is not an
entailment.

### II. (a) conversationally implicates (b): not an entailment, and the calculation

**(1) a. Joan swung at the ball ⇝ b. Joan missed.**
*Not an entailment:* cancellable without contradiction — "Joan swung at the ball
and knocked it out of the park" is coherent; *swing at* lexically encodes an
attempt, not its failure.
*Calculation:* Quantity + Relevance. Hitting is the salient, more newsworthy
outcome; had Joan hit it, "Joan hit the ball / homered" would be the expected
report. The speaker used the weaker "swung at" ⟹ the stronger "hit" was not
warranted ⟹ Joan did not hit ⟹ missed. *Context premise:* in the discourse
(a game report) the result of the swing is what's relevant.

**(2) a. I wonder what time it is ⇝ b. the speaker wants the addressee to tell
them the time.**
*Not an entailment:* "I wonder what time it is — don't tell me, I'll check" is
coherent.
*Calculation:* Quality (the speaker sincerely lacks the information) + Relevance
(why assert your ignorance of p to someone who can supply p, unless resolution is
wanted?). In a context where the addressee plausibly knows or can get the time,
announcing one's ignorance is cooperative only as an indirect request ⟹ the
speaker wants to be told. *Context premises:* addressee has access to the time;
raising it is otherwise pointless.

**(3) a. Jill and Greg went to the movies ⇝ b. …together.**
*Not an entailment:* "Jill and Greg went to the movies, but separately / to
different theatres" is coherent; the plain conjoined predication is neutral
between collective and distributive.
*Calculation:* Manner (avoid prolixity) + stereotype/Relevance. The compact
"[Jill and Greg] went to the movies" is the way to describe a single joint outing;
if they went independently, a cooperative speaker would mark it ("Jill went to the
movies and so did Greg", "separately") ⟹ joint/collective reading implicated.
*Context premise:* a leisure outing by two named people is stereotypically joint.

---

## PS6 — Full composition of *Hannibal is a dog who t saw Shelby*

Structure (interpretable in the H&K system; *is a* contributes nothing):
`[ Hannibal [ [dog] [ who [ t [ saw Shelby ] ] ] ] ]`

Pick arbitrary world *w* and arbitrary filler *a*.

```
⟦Hannibal is a dog who t saw Shelby⟧^{w,a}
 = ⟦dog who t saw Shelby⟧^{w,a} ( ⟦Hannibal⟧^{w,a} )          [FA; "is a" vacuous]
 = ⟦dog who t saw Shelby⟧^{w,a} ( Hannibal )                   [lexicon (2b)]
 = [ λx . ⟦dog⟧^{w,a}(x) = ⟦who t saw Shelby⟧^{w,a}(x) = 1 ] ( Hannibal )   [PM (6)]
 = 1  iff  ⟦dog⟧^{w,a}(Hannibal) = ⟦who t saw Shelby⟧^{w,a}(Hannibal) = 1
```

Restrictor branch:
```
⟦dog⟧^{w,a}(Hannibal) = [ λx . x is a dog in w ] (Hannibal)     [lexicon (2d)]
                      = 1  iff  Hannibal is a dog in w          [λ-conversion]
```

Relative-clause branch:
```
⟦who t saw Shelby⟧^{w,a} = λx . ⟦t saw Shelby⟧^{w,x}            [PA (5)]
so  ⟦who t saw Shelby⟧^{w,a}(Hannibal) = ⟦t saw Shelby⟧^{w,Hannibal}
 = ⟦saw Shelby⟧^{w,Hannibal} ( ⟦t⟧^{w,Hannibal} )               [FA]
 = ⟦saw Shelby⟧^{w,Hannibal} ( Hannibal )                       [trace rule (3): ⟦t⟧^{w,a}=a]
 = [ ⟦saw⟧^{w,Hannibal} ( ⟦Shelby⟧^{w,Hannibal} ) ] ( Hannibal )   [FA]
 = [ (λx. λy. y saw x in w) ( Shelby ) ] ( Hannibal )           [lexicon (2f),(2a)]
 = [ λy . y saw Shelby in w ] ( Hannibal )                      [λ-conversion]
 = 1  iff  Hannibal saw Shelby in w                             [λ-conversion]
```

Combine:
```
⟦Hannibal is a dog who t saw Shelby⟧^{w,a}
 = 1  iff  Hannibal is a dog in w  AND  Hannibal saw Shelby in w.
```

---

## PS7 — *The killer of the black cat escaped*

**1. Structure** (interpretable; two nested definites, ι = the-operator):

```
[S [DP the [NP [N killer] [PP of [DP the [NP black cat]]]]] [VP escaped]]
```

**2. Three states of affairs**
- **False:** "the black cat" refers to cat *c*; "the killer of the black cat"
  refers uniquely to person *k* (the one who killed *c*); *k* did **not** escape
  (e.g. *k* was caught at the scene).
- **No truth value — inner definite fails:** there is **no** unique black cat
  (either none, or two black cats), so ⟦the black cat⟧ is undefined ⟹ the PP
  argument of *killer* is undefined ⟹ the whole subject DP is undefined ⟹ no
  truth value.
- **No truth value — outer definite fails, inner OK:** there **is** a unique black
  cat *c*, but **no unique killer** of *c* — either *c* died of natural causes
  (no killer) or *c* was killed by two people acting together (no unique killer).
  ⟦the killer of the black cat⟧ is undefined ⟹ no truth value.

**3. Lexical entry for *killer***
It must combine with the *of*-PP (an individual, after the inner *the* applies) to
yield a one-place predicate:

  ⟦killer⟧^{w,a} = λy . λx . x killed y in w

Then ⟦killer of the black cat⟧^{w,a} = λx . x killed ιz[black cat(z)] in w, and the
outer *the* maps that predicate to the unique such x (undefined if not unique) —
giving exactly the presupposition-failure pattern in part 2.

---

## PS8 — Monotonicity and NPI licensing

For `D(A)(B)` ("D A B", A = restrictor/first argument, B = nuclear scope/second):
**↓MON** = downward in A (A′⊆A preserves truth); **MON↓** = downward in B.
Fauconnier–Ladusaw: NPIs are licensed in a **downward-monotone (DE)** argument.

| Quantifier | Left arg (A) | Right arg (B) | NPI in A? | NPI in B? |
|------------|--------------|---------------|-----------|-----------|
| **two** (≥2) | ↑ (upward) | ↑ (upward) | no | no |
| **several** | ↑ | ↑ | no | no |
| **a few** | ↑ | ↑ | no | no |
| **between three and six** | non-monotone | non-monotone | no | no |
| **most** | non-monotone | ↑ (upward) | no (marginal for some) | no |
| **exactly three** | non-monotone | non-monotone | no | no |
| **at most five** | ↓ (downward) | ↓ (downward) | **yes** | **yes** |

Checks (examples):
- *two / several / a few*: "A few students passed" ⇒ "A few people passed" (up in A),
  ⇒ nothing about a subset of "passed"; and it **follows from** "A few students
  passed easily" (up in B). Upward both ways ⟹ no NPI: *"\*A few students had any
  money."*
- *between three and six / exactly three*: enlarging or shrinking either argument
  can flip truth in both directions ⟹ non-monotone ⟹ no NPI:
  *"\*Exactly three students have ever been there."*
- *most*: "Most students smoke" ⇒ "Most students do something" (up in B), but
  **not** down in B; and it is **non-monotone in A** ("most students" vs "most
  first-year students" — no entailment either way). NPIs are generally out in both
  arguments: *"\*Most students had any money", "?Most students who had any interest
  came"* (marginal).
- *at most five*: "At most five students came" ⇒ "At most five students came late"
  (down in B) and ⇒ "At most five linguistics students came" (down in A). Downward
  both ways ⟹ NPIs fine in both: *"At most five students have ever been there",
  "At most five students who had any money showed up."*

**Fauconnier–Ladusaw assessment.** For this list the hypothesis holds up well: the
only DE quantifier, *at most five*, is the only one that licenses NPIs, and it does
so in **both** arguments, exactly as predicted; the non-monotone quantifiers
(*between three and six*, *exactly three*) and the upward ones (*two*, *several*,
*a few*, and *most* in its nuclear scope) license none. The one pressure point is
**most**: its restrictor is **non-monotone**, yet some speakers find weak NPIs
("any", "ever") marginally acceptable there — and downward inferences in the
restrictor of *most* genuinely fail, so a strict F–L (Ladusaw 1979) predicts **no**
licensing, matching the majority judgment. Accounting for the marginal cases needs
a weaker notion (**Strawson-downward-entailment**, von Fintel 1999) that lets
*most*'s restrictor count as DE once existence/uniqueness presuppositions are held
fixed. So: F–L is confirmed by the clean cases here and the residual *most* facts
motivate the Strawson-DE refinement rather than overturning the hypothesis.
</content>
