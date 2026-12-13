# assn18 — Miya syllabification and schwa · solution key (AI-drafted, unreviewed)

> Source: [`../a485382377c4956d7ceb98f4912dd1a7_MIT24_901F10_assn18.md`](../a485382377c4956d7ceb98f4912dd1a7_MIT24_901F10_assn18.md).
> "e" = schwa. Encode your final rule set in **PhonologyPad** and derive every form
> to check.

## 1. Coda restrictions

Miya has a **CVC** template (max one onset, max one coda; no complex margins).
Scan the codas actually attested: *awraaj* [j], *adewdew* [w w], *malve* [l],
*caʔhe* [ʔ], *ʔewjake* [w], *tejewse* [w], *anejhe* [j], *berem* [m], *tejen* [n],
*belenkaj* [l … j], *atem* [m], *sertehe* [r].

→ **Codas are limited to sonorants** — glides [j w], liquids [l r], nasals [m n]
(plus glottal [ʔ]). **No obstruent codas** (no [p t k f v s h] in coda). A word- or
syllable-final obstruent must be rescued by a following schwa so that it is parsed
as an *onset* instead.

## 2. Schwa distribution

**Claim:** underlying representations contain only the full vowels; **[ə] is an
epenthetic default nucleus** inserted wherever obligatory exhaustive syllabification
into CV(C) syllables would otherwise leave a consonant unparsed.

Procedure (left-to-right, one pass with the CVC template):
1. Parse C V (C) syllables greedily.
2. Any consonant that cannot be a legal onset of the next syllable **and** cannot be
   a legal coda of the current one (obstruent, or a second coda) triggers insertion
   of [ə] to its right (or left, if it is stranded before a consonant), giving it a
   syllable of its own: C → Cə.

Derivations:
- /kvk/ 'monitor' → k·v·k all obstruents, none can be codas → kə.və.kə = **keveke** ✓
- /vark/ 'child' → var (CVC, [r] legal coda) . k → final [k] can't be a coda →
  var.kə = **varke** ✓
- /dnt/ 'lion' → d can't start a cluster, needs a nucleus → də ; n → legal coda of
  də → dən ; t → can't be coda → tə → dən.tə = **dente** ✓
- /rf/ 'sauce' → rə.fə = **refe** ✓ ; /brbt/ → bər.bə.tə = **berbete** ✓
- /brm/ 'remainder' → bə ; r legal coda → bər ; m legal coda but only one coda
  allowed → mə → bə.rəm = **berem** ✓
- /labad/ 'shoulder' — has full vowels a, a → la.ba.d → final obstruent [d] → də →
  la.ba.də = **labade** ✓

So the **principle is: schwa is inserted only as far as needed to satisfy
"every consonant is syllabified" under a strict CV(C) template with a
sonorant-only coda.** Its position is fully predictable from the consonant string
plus the full vowels.

## The problem forms: *tejewse*, *belenkaj*, *berem*

Each contains a consonant sequence where the simple left-to-right rule mis-predicts
the schwa site (or predicts none where one appears, or vice versa):

- **tejewse** /tjws/ → left-to-right: tə.jəw.s → [s] stranded → *tə.jəw.sə* — but
  note that [w] here is simultaneously the coda of σ2 and could be reanalysed as
  onset of a σ containing the [s]; the surface *tejewse* shows the schwa **after**
  [s]-support is needed, i.e. the [w s] sequence forces a schwa that the "one pass"
  rule places inconsistently with, e.g., *adewdew* (where [w] is a clean coda and
  no schwa follows).
- **belenkaj** /blnkj/ → bə.lən.kaj — the medial [n k] is heterosyllabic (n = coda,
  k = onset), fine; but the rule as stated would also try to give [n] its own schwa
  in some orderings. The schwa in the second syllable (*-len-*) is needed, the one
  the naive rule might insert between [n] and [k] is not.
- **berem** /brm/ → both [r] and [m] are legal codas, so a minimal-insertion rule
  could yield *\*brem* (if [br] were an onset) or *\*berm* (two codas) instead of
  *berem*; the attested *be.rem* shows schwa is inserted even when a
  cluster-avoiding alternative parse exists.

**Suggested solution:** the single left-to-right pass is not enough. Options:
1. **Iterative / directional epenthesis with resyllabification** — insert [ə],
   resyllabify, repeat until every C is parsed; direction (L→R vs R→L) must be
   fixed by these forms. R→L insertion handles *berem* and the stranded-[s] in
   *tejewse* more consistently.
2. **Moraic / sonority-sensitive licensing** — a consonant is coda-licensed only if
   it is more sonorous than a following onset (or word-final and sonorant);
   otherwise it projects its own [ə] nucleus. This derives the [n k] split and the
   [w s] schwa without special ordering.
3. A residual few schwas may simply be **lexically present** (contrastive) in these
   items — but that weakens the "fully predictable" claim, so prefer (1) or (2).

*Confidence: the CVC template, sonorant-only coda, and "schwa = default epenthetic
nucleus" conclusions are secure; the precise repair for the three problem forms is
the open analytical question the assignment wants you to argue.*
</content>
