# Esperanto translation exercise · solution key (AI-drafted, unreviewed)

> Source: [`../../materials/esperanto.md`](../../materials/esperanto.md). Esperanto
> is fully agglutinating with no allomorphy, so the morphicon is exact.

## Part 1 — Morphicon

### Word-class vowels (endings on the root)
- **Noun root ends in `-o`** (`knab-o`, `patr-o`, `lingv-o`); plural `-j`,
  accusative/direct-object `-n`, so plural accusative = `-o-j-n`.
- **Adjective root ends in `-a`** (`alt-a`, `bon-a`); agrees with its noun in
  number (`-j`) and case (`-n`): `bon-a-j-n`.
- **Verb root ends in a tense/mood suffix**, never a bare vowel:
  `-as` present, `-is` past, `-i` infinitive (`-os` future, `-us` conditional,
  `-u` imperative are not needed for the given data).

### Affixes and function morphemes
| Morpheme | Function |
|----------|----------|
| `la` | definite article (invariant) |
| `-o` / `-a` / `-e` | noun / adjective / adverb class marker |
| `-j` | plural (nouns & adjectives) |
| `-n` | accusative (direct object; also goal) |
| `-as`, `-is`, `-i` | present, past, infinitive |
| `mal-` | opposite/reversal prefix (`mal-alt-a` 'short', `mal-san-a` 'ill') |
| `-ig-` | causative / transitivising ('make X', 'cause to be X'): `grand-ig-i` 'to enlarge', `san-ig-i` 'to cure', `dorm-ig-i` 'to put to sleep' |
| `-iĝ-` | inchoative / become ('become X'): `mal-san-iĝ-i` 'to fall ill', `grand-iĝ-i` 'to grow' |
| `-ec-` | abstract-quality nominaliser ('-ness'): `bel-ec-o` 'beauty', `facil-ec-o` 'ease', `grand-ec-o` 'size' |
| `-ej-` | place-of noun ('place for X'): `dorm-ej-o` 'dormitory', `preĝ-ej-o` 'church', `trink-ej-o` 'bar' |
| `-in-` | female counterpart: `knab-in-o` 'girl', `onkl-in-o` 'aunt', `patr-in-o` 'mother' |
| `ĉu` | yes/no question particle (clause-initial) |
| `ne` | negation (preverbal) |
| `ĉar` | 'because'; `ankaŭ` 'also'; `de` 'of'; `en` 'in'; `esti` 'to be'; `povi` 'can'; `voli` 'to want' |
| pronouns | `mi` I, `li` he, `ŝi` she, `vi` you; possessives add `-a`: `mia`, `ŝia`, `ĝia` (agree `-j`/`-n`) |

### Roots seen
`alt-` high, `san-` healthy, `grand-` big, `dorm-` sleep, `knab-` boy, `bel-`
beautiful, `patr-` father, `trink-` drink, `vin-` wine, `bon-` good, `monaĥ-` monk,
`preĝ-` pray, `lern-` learn, `facil-` easy, `vid-` see, `onkl-` uncle, `lingv-`
language, `kon-` know, `esperant-` Esperanto, `lern-` learn, `lug-`(→`lingv-`).

## Part 2–3 — Phrase-structure sketch

```
S      → (ĉu) NP VP (ĉar S) | Vinf-clause VP
NP     → (poss) (la) AdjP* N-word (AdjP*)      [Adj agrees: -j, -n]
N-word → mal- ? Root (-in-) (-ec-|-ej-) -o (-j) (-n)
VP     → (ne) V-word (NP) (PP) | (ne) Vaux Vinf (NP)
V-word → mal- ? Root (-ig-|-iĝ-) (-as|-is)
Vinf   → mal- ? Root (-ig-|-iĝ-) -i
PP     → (de|en) NP
AdjP   → (mal-) (poss) Root -a (-j) (-n)
```

**Transformations / notes needed:**
- **Accusative assignment**: mark the direct-object NP (and its adjectives) with
  `-n`. `esti` takes a predicate nominative/adjective → **no** `-n`
  (`estas sana`, `estas facila`).
- **Number agreement**: copy `-j` from head N onto its adjectives and possessives.
- **Infinitival subject**: `lerni … estas facila` — a non-finite clause as subject;
  predicate adjective stays nominative singular.
- **Question**: front `ĉu` (yes/no). No subject–verb inversion.
- Subject pro-drop is marginal here (`vidis ŝian onklon` in (7) has no overt
  subject → 'I saw…'); treat as optional 1SG pro-drop or a typo for `mi vidis`.

## Part 4 — Translations into Esperanto

a. *Did her aunt know my mother?*
   **Ĉu ŝia onklino konis mian patrinon?**
b. *His health deteriorated.* (his health = his becoming-ill / worsening of health)
   **Lia sano malboniĝis.**  (or *Li malsaniĝis* 'he fell ill')
c. *The boys can also learn difficult languages at school.*
   **La knaboj ankaŭ povas lerni malfacilajn lingvojn en la lernejo.**
d. *The monks adorned the church.*
   **La monaĥoj beligis la preĝejon.**  (bel-ig-is 'made beautiful')
e. *Does your mother want to put the boys to sleep?*
   **Ĉu via patrino volas dormigi la knabojn?**

## Part 5 — "Interesting" discussion points
- `-ig-` (causative, transitive) vs `-iĝ-` (inchoative, intransitive) is the pivot
  of the whole problem: `grandigi` 'enlarge' / `grandiĝi` 'grow';
  `malsanigi` 'sicken (sb)' / `malsaniĝi` 'fall ill'.
- `mal-` composes freely with adjectives and verbs and stacks with `-ec-`, `-ej-`.
- Accusative `-n` marks both objects and goals; predicate complements of `esti`
  lack it — evidence `esti` is not a normal transitive verb.
- Adjective–noun agreement in both number and case is the transformation a bare
  PSG can't state locally.

## Part 6 — The title mistake (extra credit)
The title *"Esperanta tradukeksercico"* — the intended word for 'exercise' is
**ekzerco / ekzercado**, and 'translation exercise' should be
**tradukekzerc(ad)o**, spelled with **-kz-**, not **-ks-** (`tradukeksercico` is
misspelled; also the `-ic-` is not a standard Esperanto suffix). The made-up
problem's own title contains a non-Esperanto spelling.
</content>
