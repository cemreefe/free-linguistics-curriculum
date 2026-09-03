# Syntax — self-marking practice

Anchor modules: **LING-105** (Syntax I), **LING-204** (Syntax II: locality & scope),
**DEPTH-1/2** (advanced syntactic theory). Local AI-drafted keys for the MIT 24.902
problem sets are in
[`courses/LING-204-syntax-ii/problem-sets/solutions/`](../courses/LING-204-syntax-ii/problem-sets/solutions/),
and for the MIT 24.951 / 24.952 handout problems under each DEPTH course's
`materials/solutions/`.

## Tools that check a derivation

| Tool | What it checks | Where | Terms |
|------|---------------|-------|-------|
| **Syntax Tree Editor / phpSyntaxTree / [mshang.ca/syntree](https://mshang.ca/syntree/)** | renders your bracketed tree so you can eyeball well-formedness | web | free |
| **Stabler's Minimalist Grammar parsers** (e.g. `mgtdb`, the UCLA CS/Ling MG toolkit) | given a lexicon, tells you whether a string is derivable and shows the derivation | [linguistics.ucla.edu/people/stabler/](https://linguistics.ucla.edu/people/stabler/) | reference-only |
| **Universal Dependencies treebanks** · [universaldependencies.org](https://universaldependencies.org/) | gold constituency/dependency for real sentences — grade your constituency tests against it | CC BY-SA / per-treebank | |
| **The Penn Treebank / TIGER guidelines** | annotation manuals double as "how the answer should look" | reference-only | |

## Textbooks with answer keys / worked solutions

| Resource | Solutions? | Terms | Notes |
|----------|-----------|-------|-------|
| **Carnie, *Syntax: A Generative Introduction* (Wiley) + *The Syntax Workbook*** | *Workbook* has fully worked solutions to its problems | reference-only | best match for LING-105; GB/early-minimalist |
| **Sportiche, Koopman & Stabler, *An Introduction to Syntactic Analysis and Theory* (Wiley)** | solutions manual (instructor); UCLA LING 20/120/165 pages post keyed sets · [linguistics.ucla.edu/people/stabler/20/](https://linguistics.ucla.edu/) | reference-only | rigorous; feeds LING-204 |
| **Adger, *Core Syntax* (OUP)** | exercise solutions circulated for instructors; some worked online | reference-only | minimalist; feeds DEPTH-1 |
| ***Essentials of Linguistics 2e* ch. 6** · [pressbooks](https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/part/chapter-6-syntax/) | **answers included — `adaptable`** (CC BY-NC-SA) | | constituency, X-bar, trees, ambiguity — with checks |
| **NACLO/IOL "syntax" problems** — see [analytic-problem-solving.md](analytic-problem-solving.md) | **yes** | © competitions | word-order and agreement problems |
| **MIT 24.900 / 24.902 recitation notes** (already in this repo, `courses/LING-101-*` and `courses/LING-204-*`) | some worked examples | CC BY-NC-SA | |

## Self-check by construction

1. **Constituency**: for every claimed constituent, pass it through ≥2 diagnostics
   (movement, clefting, coordination, pro-form substitution, answer fragment,
   ellipsis). A node you can't support with a test is a guess.
2. **Selection**: check every head's complement/specifier against its
   subcategorization; no unlicensed daughters, no unfilled obligatory positions.
3. **Movement**: each movement must have a trigger, respect locality (islands,
   phase edges, minimality), and leave an interpretable trace/copy. Reconstruct
   the LF and check the scope/binding facts it predicts against the data.
4. **Predict acceptability**: cover a grammaticality judgement in the problem,
   derive it, then reveal — matching the ✓/✱ pattern is your key.

## DEPTH-1 / DEPTH-2 (advanced)

These are graduate MIT courses (24.951 movement/argument structure; 24.952
locality, barriers, minimalism). There is **no answer key** for the handout
problems anywhere public. The local `materials/solutions/` files are best-effort
AI drafts flagged low-confidence — use them as a reasoning partner, and validate
against the primary literature each handout cites (Rizzi 1990, Cinque 1990,
Chomsky 1986/1995/2000, Marantz 1997, etc.) rather than as an authority.
</content>
