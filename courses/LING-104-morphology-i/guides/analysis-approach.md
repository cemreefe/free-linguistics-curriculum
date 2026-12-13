# Analysis approach + self-check for the paradigm problems (AI-drafted, unreviewed)

Covers the larger LING-104 problems where a full key is error-prone but the
analysis is **verifiable by construction**: Latin (`materials/latin_peoples.md`),
Italian (`materials/italian_oleary.md`), Maori (`materials/maori_heekin.md`),
German (`materials/german_kraus.md`), Bavarian (`materials/bavarian_sheets.md`),
Hungarian (`materials/hungarian_morrison.md` — compare the existing
`materials/hungarian_morrison_solution.md`), Turkish/Japanese causatives
(`materials/turk_jap_causatives.md`), Swahili passive (`materials/swahili_passive.md`).

## The universal procedure

1. **Build a form table.** One row per data item; columns for every meaning
   component the gloss distinguishes (lexeme, and each grammatical feature —
   number, case, gender, tense, person, voice, …).
2. **Isolate the root.** Find the material common to all forms of one lexeme.
   List every root with its gloss.
3. **Isolate each affix.** Hold everything constant but one feature; the segment
   that varies is that feature's exponent. Record affix, position (prefix / suffix
   / infix / circumfix), and the feature value it spells out.
4. **State allomorphy.** Where one feature has several exponents, state the
   phonological or morphological environment that selects each (e.g. Latin case
   endings by declension class; Hungarian suffixes by vowel harmony; Maori passive
   by "thematic consonant").
5. **State the morpheme order / template** and any morphophonemic rules
   (assimilation, deletion, epenthesis, stress shift).
6. **Regenerate every datum** from roots + affixes + rules. **This is the check:**
   - every given form must be derivable;
   - no rule may also derive a form the data contradicts;
   - unexplained residue must be named (loan, suppletion, gap) — not ignored.
7. **Predict a held-out form** before revealing it: cover one paradigm cell at the
   start; at the end, generate it and compare to the real value.

## Problem-specific pointers

### Latin (`latin_peoples`)
- Part I is 1st/2nd declension: separate **stem** (`īnsul-`, `domin-`, `amīc-`,
  `puell-`, `bon-`, `magn-`…) from **ending**. Endings conflate case + number +
  (in adjectives) gender; there is no clean segmentation into "case morph" +
  "number morph" — that is the point (portmanteau / cumulative exponence).
- Build the paradigm grid: gender (m/f/n) × number (sg/pl) × case (nom, acc "d.o.",
  gen "of", dat "to/for", abl "by/with"). Fill from the data; e.g. `-ō` = 2nd-decl
  m/n sg dat/abl (syncretism), `-īs` = 1st/2nd pl dat/abl, `-ārum` = 1st pl gen,
  `-ōrum` = 2nd pl gen, `-am` = 1st sg acc, `-ās` = 1st pl acc, etc.
- Adjective agreement: adjective takes the ending of the declension matching the
  noun's **gender**, not the noun's own declension class (`agricola inimicus` —
  1st-decl *form* of noun, but masculine, so 2nd-decl *adjective* ending).
- Part II adds 3rd declension (consonant stems): note the **nominative singular**
  is often unpredictable (`pēs`/`ped-`, `lēx`/`lēg-`, `homō`/`homin-`); the
  oblique stem is regular. Neuter 3rd: nom = acc, plural in `-a` (`flūmina`,
  `tempora`).

### Italian (`italian_oleary`), German (`german_kraus`), Bavarian (`bavarian_sheets`)
- Nominal inflection + (German) noun plural classes and (Italian) gender/number
  `-o/-a/-i/-e`. Watch for **umlaut as plural exponent** in German/Bavarian
  (`Buch`/`Bücher`) — non-concatenative; treat the vowel change as a morph.
- German case is largely on the **article/adjective**, not the noun — factor the
  DP, don't force case onto the noun stem.

### Maori (`maori_heekin`)
- Classic **"passive/thematic consonant"** problem: passive suffix surfaces as
  `-tia, -ngia, -hia, -a, -ria, -kia, -mia…`. Two analyses to weigh:
  (i) underlying stem-final consonant deleted word-finally in the active, retained
  before the passive vowel suffix `-a`; (ii) lexically listed passive allomorphs.
  Argue from productivity and loanword behaviour. State which you pick and why —
  this is a designed "competing analyses" problem.

### Hungarian (`hungarian_morrison`)
- **Vowel harmony**: suffixes have front/back (and often rounded) allomorphs
  selected by the last stem vowel. Also possessive + case + plural stacking.
  Cross-check your morpheme order and harmony rule against the provided
  `hungarian_morrison_solution.md`.

### Turkish / Japanese causatives (`turk_jap_causatives`), Swahili passive (`swahili_passive`)
- Valency-changing suffixes. For each: does the suffix add an argument
  (causative: new causer subject, old subject → object/oblique) or rearrange them
  (passive: patient → subject, agent → oblique/omitted)? State the argument-structure
  mapping and the morpheme's position relative to tense/agreement.
- Turkish causative allomorphy (`-DIr / -t / -Ir …`) is phonologically and
  lexically conditioned; state the conditioning. Stacked causatives ("make X make
  Y do Z") are the test case — check your rule generates them.

## External self-check

Run any segmentation/paradigm analysis against a **NACLO or IOL** problem of the
same type — those come with full published solutions. See
[`../../../../problem-bank/morphology.md`](../../../../problem-bank/morphology.md).
For allomorphy driven by phonology (Hungarian harmony, Turkish causative, Maori
passive), encode your rules in **PhonologyPad** and let it verify the derivations.
</content>
