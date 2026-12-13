# LING-204 — worked solutions to the determinate questions (AI-drafted, unreviewed)

Standard Binding Theory: **A** — an anaphor must be bound (co-indexed with a
c-commanding antecedent) in its binding domain (smallest XP with a subject).
**B** — a pronoun must be free in its binding domain. **C** — an R-expression must
be free everywhere.

---

## PS2 — Binding Theory

| # | Sentence | Judgment & principle | Explanation |
|---|----------|----------------------|-------------|
| 1 | \*Stan thinks that Mary likes himself | **A** violation | *himself* needs a binder in the embedded clause (domain = *that Mary likes himself*). The only c-commanding NP there is *Mary* (3sg fem) — no match; *Stan* is too far (matrix). Anaphor unbound in its domain. |
| 2 | \*Mike_i introduced him_i to the children | **B** violation | Domain = whole clause; *Mike* c-commands *him* and is co-indexed → *him* is bound in its domain. Pronouns must be free there. |
| 3 | Mike_i's mother introduced him_i to the children | OK (satisfies **B**) | Binder of *him* would have to c-command it; *Mike* is inside the subject *[Mike's mother]* and does **not** c-command *him*. So *him* is free in its domain → grammatical, co-indexation allowed. |
| 4 | \*She_i thought that Oprah_i's network was a good idea | **C** violation | *She* c-commands the R-expression *Oprah* (inside the embedded subject) and is co-indexed → *Oprah* is bound. R-expressions must be free everywhere. |
| 5 | John and Mary amuse each other | OK (**A**) | Reciprocal *each other* is an anaphor; bound by the c-commanding plural subject *John and Mary* within the clause. |
| 6 | His_i father thinks that Bill_i is very smart | OK (**B**, **C**) | *His* is inside subject *[his father]*, does not c-command *Bill*; *Bill* is not c-commanded by any co-indexed NP → C satisfied. *His* is free in its domain → B satisfied. |
| 7 | He_i/\*k takes an aspirin if Fred_k has a headache | *he* ≠ *Fred* (**C**) | In the *if*-adjunct, does the matrix subject *he* c-command *Fred*? On the standard analysis the matrix subject c-commands into a clause-final adjunct, so co-indexing *he* with *Fred* → C violation (\*k). *he_i* (some other referent) is fine. |
| 8 | He_i/k takes an aspirin if he_k/m has a headache | two pronouns, free choice (**B**) | Both are pronouns; B only requires each be free in its **own** domain (its own clause). Neither c-commands the other within a binding domain, so any indexing that doesn't create a B/C problem is allowed — hence the multiple options. |
| 9 | Mackey_i said that David_k introduced him_i/\*k to the children | *him* = Mackey, ≠ David | Domain of *him* = embedded clause. *David* c-commands *him* there → *him* must be free of *David* (\*k, by B). *Mackey* is in the matrix, doesn't bind *him* in its domain → *him_i* = Mackey is fine (a free pronoun can be coreferential with a non-binder). |
| 10 | [Her_k mother]_m believes in herself_m/\*k | *herself* = *[her mother]*, ≠ *her* | Anaphor *herself* must be bound by a c-commanding NP in its domain: that is the whole subject *[her mother]* (index m). *her* inside the subject does not c-command *herself* → can't bind it (\*k). |

**PS2 Part I (short answer).**
- *Case Filter*: every phonetically realized NP must be assigned (abstract) Case.
- A Case-Filter violation in English (not from the slides): e.g. **\*It is
  important [John to leave]** — *John* is the subject of a non-finite clause with
  no Case assigner (no finite T, no ECM verb, no *for*); it gets no Case → filtered
  out. The grammatical counterparts *It is important for John to leave* / *…that
  John leaves* supply a Case assigner (*for* / finite T).

**PS2 Part II** — ergative–absolutive vs nominative–accusative: in a
nom–acc language the sole argument of an intransitive (S) is marked like the
transitive **subject** (A), and the transitive **object** (O) is marked
differently (accusative). In an erg–abs language S is marked like **O**
(absolutive), and A gets a distinct (ergative) marking. Diagnostic: look at case
morphology / agreement on S vs A vs O; if S ≡ A ≠ O → nom–acc; if S ≡ O ≠ A →
erg–abs. (Many languages are split, e.g. by tense/aspect or person.)

---

## PS3 — CSC / ATB (Parts I–II determinate)

**Part I.** For your chosen language, provide, with names appropriate to that
language:
- (1a)-type: a plain coordination `[X and Y]`.
- (1b): \*extraction of one whole conjunct — `*Who did [Kathy see [__ and Bill]]?`
- (1c): \*extraction of one whole conjunct — `*Who did [Kathy see [Bill and __]]?`
- (2b)/(2c): \*extraction of a sub-constituent **out of one** conjunct only —
  `*Who does [[Kathy like __] and [Peter hates Ann]]?`
- (3): ✓ **ATB** — extraction from **all** conjuncts in parallel:
  `Who does [[Kathy like __] and [Peter hate __]]?`
A language has ATB if the across-the-board pattern is grammatical while the
one-conjunct pattern is not. (Avoid a wh-in-situ language, where the test can't
be run.)

**Part II.** The island conditions to instantiate, each with a violating example:
CNPC (complex NP: relative clause / noun complement), Wh-Island, Subject
Condition, Adjunct Condition, Coordinate Structure Constraint, (and Left Branch,
if covered). For each: one starred sentence + a sentence saying which condition it
violates and why the gap is inside the island.

**Part III** — comparison of German-like (1) vs non-German (2) — analytic
discussion, no fixed key.

---

## PS4 — Case, A- vs A′-movement

- **I.** Expletives *it/there* **are** subject to the Case Filter: they are overt
  NPs. Check: they are barred from Caseless positions — `*It is important [there to
  be a solution]` improves to `…[for there to be a solution]`; expletive *there* in
  subject of a finite clause gets nominative (`There are problems`). So they need,
  and can receive, Case.
- **II.** (1) *The children are certain to be successful* = **A-movement** (raising;
  *be certain* here is raising, non-thematic subject). (2) *Which children does
  John like?* = **A′-movement** (wh-movement to Spec-CP). Verb evidence: A-movement
  feeds/agrees with the raising predicate and there is no *do*-support / no
  reconstruction for scope in the same way; A′-movement in (2) triggers
  **subject–aux inversion / *do*-support** (*does*), diagnostic of C.
- **III.** (1) *It seems that Katie is sick*: *Katie* gets **Case** from embedded
  finite T (nominative) and its **θ-role** from *sick* (predicate). (2) *Katie
  seems to be sick*: *Katie* gets its **θ-role** in the embedded clause (from
  *sick*) but **Case** from matrix finite T after raising (the infinitival T
  assigns no Case) — classic θ-position ≠ Case-position split.
- **IV.** *the boy is certain eah is likely to win* — *eah* is subject of the
  **finite** *is likely* → it gets nominative Case there and does not raise. That
  is compatible with *eah* being **either** a referential NP **or** an expletive;
  the sentence does **not** let you decide, because *be certain*/*be likely* are
  raising predicates that assign no θ-role to their subject, so an expletive is
  licensed, but a referential subject that originates lower and raises is also
  possible. Inconclusive.
- **V.** (1) *\*Frank is certain will buy the house* — the embedded clause is
  finite (*will buy*) so its subject position must be filled and Case-marked;
  *Frank* has raised out of a **finite** Spec-TP, which is impossible (finite
  Spec-TP is a Case position, movement from a Case position = improper). (2)
  *\*There is certain to win the race* — *win* is unergative and assigns a θ-role
  to its subject; expletive *there* is only licensed when the associate stays low,
  but here there is no associate → θ-criterion / expletive-licensing failure.
- **VI.** (1) *It* = pure **expletive** (weather/extraposition *it*, no reference).
  (2) *It* = **referential** pronoun picking out *the robot doctor*. Same string,
  different lexical item.
- **VII.** *He_i seems to himself_i to be ugly* ✓ vs *\*He_i seems to him_i to be
  ugly* vs *It seems to him_i that he_i is ugly* ✓. Shows **A-movement bleeds
  Principle B / feeds Principle A**: after *he* raises past the experiencer
  *to himself/him*, in (1) the raised subject binds the anaphor (A satisfied); in
  (2) it would bind a pronoun in its domain (B violated); in (3) no raising (finite
  complement), *he* and *him* are in different clauses, both free → OK.
- **VIII.** All three involve an **intervention / minimality** violation
  (Head Movement Constraint for (1) *\*Have he can…*; super-raising / relativized
  minimality for (2) *\*Ivan is certain it is likely to win* — *Ivan* raises across
  the intervening expletive *it*; wh-island / superiority for (3)).
- **IX.** A-movement doesn't induce Weak Crossover: *[Every boy]_i seems to his_i
  mother t_i to be a genius* — the raised QP binds *his* with no WCO effect (cf.
  the A′ case *\*Who_i does his_i mother love t_i?*).
- **X. The A/A′ table** — justification of each cell:

| Chain property | A-movement | A′-movement | Why |
|---|---|---|---|
| Head of chain in a **Case** position | **yes** | **no** | A-movement lands in Spec-TP (nominative) / object of ECM — Case positions. A′-movement lands in Spec-CP, not a Case position (the wh-phrase got Case in its base/A-position). |
| Head of chain in a **θ** position | **no** | **no** | Both are movement to non-θ positions (θ-criterion: a chain has exactly one θ-role, assigned at the foot). |
| Foot of chain in a **Case** position | **no** | **sometimes** | A-movement moves *from* a Caseless position (that's why it moves). A′-movement can move a phrase that already has Case (e.g. *Who_i did you see t_i?* — *who* had accusative). |
| Foot of chain in a **θ** position | **sometimes** | **sometimes** | Raising: foot is non-θ (expletive-associate); control/passive-of-θ: subject A-moves from a θ-position. A′: *Who left?* foot is θ (subject); *Who did you say [that Mary left]?* foot is θ too; adjunct extraction — foot non-θ. |

---

## PS5 — *wrong* constructions; adjunct-control; unaccusativity diagnostics

**I. Derivational relations among (1) *It is wrong that Bob insulted the
president*, (2) *Bob was wrong to insult the president*, (3) *It was wrong of Bob
to insult the president*.**
Diagnostic from the paradigm: (4)/(10) show that the *that*-clause and the *for*-to
clause allow expletive/idiom-chunk subjects (*there*, *the cat…out of the bag*) →
these are **raising**-type frames, no thematic relation between matrix subject and
*wrong*. (5) shows *there* **cannot** appear as the matrix subject of the (2)-frame
→ (2) is **not** raising: its subject *Bob* is θ-marked by *wrong* (a "*Bob* has
the property of being wrong-to-do-X" reading — evaluative subject control). (7)/(9)
(#) show a non-agentive subject is semantically odd in frames (2) and (3) → both
require an **agentive/responsible** matrix argument. (8) *\*It is wrong of there…*
and (13)/(14) losing the idiom reading confirm the *of Bob* / matrix-subject
*Bob* in (2)–(3) is a **thematic** (control) argument, not a raised one.
**Conclusion:** (1) is the plain propositional-evaluation frame; (3) adds a
thematic "*of* NP" responsible party controlling PRO; (2) is derived by making that
responsible party the **matrix subject** (subject-control evaluative *be wrong*),
**not** by raising from the infinitive. So (2) and (3) are related (same θ-grid,
different realization of the responsible argument); neither is derived from (1) by
movement.

**II. Agent of *discover* / pronoun indices in adjunct(subject)-control gerunds.**
1. *Discovering that Mary had failed the exam upset her very much* — PRO
   (agent of *discovering*) is **arbitrary / contextually supplied** (NOC:
   subject gerund), most naturally = *her* (Mary) but need not be; *her* = Mary OK
   (no c-command from inside the subject gerund → no Principle B/C issue).
2. *Discovering that she had failed… upset Mary* — PRO arb/ = Mary; *she* can be
   Mary (pronoun free in its domain; *Mary* doesn't c-command *she* from object
   position into the subject) — bound-variable-ish coreference OK.
3. *Discovering that she had failed… upset her* — PRO arb; *she* and *her* can
   corefer with each other and with a discourse referent; nothing forces
   disjointness. The point: subject gerunds are **NOC**, PRO's reference is not
   syntactically fixed, and the overt pronouns are only subject to B/C, which are
   satisfied on any indexing here.

**III. Properties of an unaccusativity diagnostic** (no examples): it should
(i) pick out a class of intransitives whose sole argument behaves like an
**object/internal argument** (D-structure/underlying object), (ii) be
**independent** of the meaning "unaccusative" (not just semantic
agentivity/telicity) so it can be tested, (iii) apply to a **syntactic** position
(e.g. sensitivity to a rule referencing objects — resultatives, *ne*-cliticisation,
auxiliary selection, participial absolutives), (iv) ideally converge with other
independent diagnostics, and (v) not be reducible to a surface property shared by
unergatives.

---

## PS8 — Covert movement, PRO/control, ellipsis, binding

- **I.** *Who did her brother see?* and *Her brother saw every girl.* share that a
  quantificational element (wh / *every girl*) can bind / license a pronoun (*her*)
  that it does **not** c-command on the surface → argues for **covert movement**
  (QR / wh reconstruction) giving the quantifier a c-commanding LF position (this
  is inverse-linking / WCO-evading behavior in the wh case, and QR in the second).
- **II.** *Three girls read every book* — two readings: (a) **surface scope**
  ∃>∀: there are three (specific) girls, each of whom read every book; (b)
  **inverse scope** ∀>∃: for every book, there are three girls (possibly different)
  who read it. World for (a): girls A,B,C; each read books 1–5. World for (b):
  book 1 read by A,B,C; book 2 by D,E,F; … no single trio covers all. Derivation:
  **QR** — adjoin *every book* above or below *three girls* at LF; relative
  adjunction height = relative scope.
- **III.** *\*Mary hates to see oneself* — the controlled PRO subject of *to see*
  is controlled by *Mary* (3sg fem), so the reflexive object must be *herself*;
  *oneself* requires a generic/arbitrary antecedent, which OC PRO here is not.
  Feature clash between the (definite, controlled) PRO and the generic anaphor.
- **IV.** (5) *George liked his cake and Betsy did too* — **both** strict (Betsy
  liked George's cake) and sloppy (Betsy liked Betsy's cake); *his* is a pronoun
  bound by/coreferent with the subject, so ellipsis allows either. (6) *George
  thought that it was time to get in shape, and his wife Betsy did too* — **strict
  only** salient (Betsy thought it was time for *George* to get in shape) unless
  *get in shape* has an implicit controlled subject giving a sloppy reading (Betsy
  thought it was time for *Betsy*…). Pattern: sloppy reading needs a bindable
  variable in the antecedent VP; where the pronoun/PRO is bound by the subject you
  get the sloppy option, where it's referential you get strict.
- **V.** (7) *Only Sally thinks that [PRO arriving late] is bad.* Bound-variable
  reading: *Only Sally* λx. x thinks [x's arriving late] is bad (PRO = bound by
  *Sally*/the operator). Strict reading: *Only Sally* λx. x thinks [Sally's
  arriving late] is bad. World where **strict true, BV false**: Sally thinks
  Sally-arriving-late is bad; Bill also thinks Sally-arriving-late is bad, but Bill
  does **not** think Bill-arriving-late is bad → "only Sally" true on strict (only
  Sally has the self-directed worry) ... adjust: strict = everyone-but-Sally lacks
  the thought "Sally late is bad"; BV = everyone-but-Sally lacks "own lateness
  bad". Construct the two worlds so exactly one of these holds. (7) is judged true
  in the BV-world and, for many speakers, also acceptable on strict — and PRO in a
  **subject** clause is **NOC**, which is exactly why the strict reading is
  available (OC PRO would force sloppy/BV only).
- **VI.** Showing the infinitive is an **IP/TP**, not a bare VP, means it has a
  **subject position** (Spec-TP); something must fill it (EPP); that something is
  unpronounced and not a trace of movement (θ-position, no available raiser) →
  **PRO**.
- **VII.** (8) *Susan is certain to punish her son…* — **A-movement** (raising):
  *be certain* + *to* is a raising frame; *Susan* is not θ-marked by *certain*
  (cf. *It is certain that Susan will…*), idiom chunks / expletives OK. (9) *Susan
  is eager to reward her son…* — **control**: *be eager* θ-marks its subject
  (*\*It is eager that…*, *\*There is eager to…*), so *Susan* controls PRO.
- **VIII.** Against "deletion under identity" (*Mary wants Mary to win* → *Mary
  wants to win*): (a) Principle C — if a copy of *Mary* were in the embedded
  subject, *Mary wants [Mary to win]* should be a C violation on the intended
  coreference, yet the control sentence is fine; (b) sloppy-only readings and
  quantified controllers — *Every girl wants to win* ≠ *Every girl wants every girl
  to win*; (c) *only*/focus — *Only Mary wants to win* has the bound reading, not
  "*only Mary wants Mary to win*". So the gap is PRO (a bound minimal pronoun), not
  a deleted full copy.
- **IX.** Counterexample to "only like categories conjoin": e.g. *Pat is [a
  Republican] and [proud of it]* (NP and AP), or *She walked in [happy] and [in a
  hurry]* (AP and PP) — coordination of unlike categories exists, so that premise
  of Landau's conjunction argument is weak.
- **X.** (10) *The Beast_i thought they would tear him_i to pieces* — *him* is a
  pronoun in an embedded finite clause, free in its domain → B satisfied,
  coreference OK. (11) *\*The Beast_i sought [PRO_i to tear him_i to pieces]* —
  *seek…to* is **control**: PRO is controlled by *The Beast*, so PRO_i c-commands
  *him_i* **within the infinitival binding domain** → *him* is bound in its domain
  → **Principle B** violation. The difference is finite clause (10, pronoun free)
  vs control infinitive (11, PRO makes the pronoun locally bound).
- **XI.** Four OC-only exclusions, one example each:
  (arb) *\*Susan_i decided that [PRO_arb to leave] would be fun* is impossible with
  a controlled reading; (long-distance) *\*John_i thinks that Mary said [PRO_i to
  wash himself]*; (non-c-commanding) *\*[John_i's mother] tried [PRO_i to leave]*;
  (strict under ellipsis) *John managed to control himself and Bill did too* —
  no strict ("Bill controlled John") reading.
- **XII.** (12) *I_i believed that [PRO_i/j to give myself/himself up] would be a
  better option for John_j* — subject clause → **NOC**; PRO can be *I* (→ *myself*)
  or *John* (→ *himself*), long-distance/arbitrary control possible; clause type =
  **subject**. (13) *I_i believed that Sandra_i/j wouldn't want [PRO_j/\*i to give
  herself/\*myself up]* — complement clause → **OC**; PRO controlled by the local
  subject *Sandra* (→ *herself*), \*I → \*myself; clause type = **complement**.
- **XIII.** (14) *Mary cleaned the apartment listening to music* ✓ vs (15) *\*The
  apartment was cleaned listening to music* — the adjunct depictive/participial has
  a **PRO subject controlled by the matrix subject**; it needs an
  **agent/external-argument** controller. In the passive (15) the external argument
  is demoted/implicit and *the apartment* (theme) can't control the agentive
  adjunct PRO → control failure (subject-oriented adjunct control; implicit
  passive agent doesn't license it).
- **XIV.** Two arguments PRO is syntactically real: (a) it controls **agreement /
  reflexive binding** (*PRO to perjure oneself/himself* tracks the controller's
  φ-features); (b) it licenses **floating quantifiers / secondary predicates**
  requiring a subject (*They tried [PRO to all leave]*, *[PRO to arrive drunk]…*).
  These do **not** transfer straightforwardly to *pro*: *pro* is in **finite**
  clauses with independent agreement, is not obligatorily controlled, and allows
  arbitrary/deictic reference, so the OC-diagnostics (obligatory local
  c-commanding antecedent, sloppy-only ellipsis, no arb) distinguish PRO from *pro*.
- **XV.** (16) *Bill_i does not think that seeing himself_i in the mirror will make
  it easier* — the anaphor *himself* is inside a **gerund/clausal subject** whose
  **PRO subject is controlled by *Bill***; *himself* is then bound by that PRO
  within the gerund → **Principle A is satisfied locally** (binder = PRO, not the
  distant *Bill* directly), so no violation despite the surface distance.
- **XVI.** PRO vs *pro* w.r.t. **Weak Crossover**: A′-dependencies involving *pro*
  can show WCO, whereas OC PRO, being obligatorily bound by a c-commanding
  controller in an A-relation, does not create WCO configurations — controlled PRO
  patterns with A-binding (WCO-immune), *pro* linked by an operator patterns with
  A′-binding (WCO-sensitive).
</content>
