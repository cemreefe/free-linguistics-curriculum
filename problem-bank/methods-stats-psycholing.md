# Research methods, statistics & psycholinguistics — self-marking practice

Anchor modules: **LING-207** (Psycholinguistics), **LING-208** (Research Methods &
Statistics), **LING-302** (Corpus Linguistics), and the experimental final projects
of **LING-201** and **LING-399**.

## Statistics — fully self-checkable

Statistics practice is the most self-checkable domain in the whole curriculum:
every exercise has a numeric answer, and you can verify it two ways (by hand and
in software).

| Resource | Solutions? | Terms | Notes |
|----------|-----------|-------|-------|
| **Winter, *Statistics for Linguists: An Introduction Using R* (Routledge)** — companion repo | **all datasets + scripts public**, worked in the book · [github.com/bodowinter/statistics_for_linguists](https://github.com/bodowinter/statistics_for_linguists) | code MIT-ish, reference-only text | the standard modern course book; regression-first |
| **Sonderegger, *Regression Modeling for Linguistic Data* (MIT Press, open access)** · [osf.io / mitpress](https://mitpress.mit.edu/9780262551786/) | open-access text with worked analyses + code | open access | rigorous mixed-models treatment |
| **Levshina, *How to Do Linguistics with R*** | datasets + code public | reference-only | broad recipe book |
| **OpenIntro Statistics** · [openintro.org](https://www.openintro.org/) | **full solutions to odd exercises + labs** | CC BY-SA | general stats grounding; do the labs in R |
| **swirl** (`install.packages("swirl")`) | interactive, auto-checked R lessons | free | learn R by doing, graded live |
| **R itself** | run the test, compare to your hand calculation | GPL | a χ², t-test, or `lm()` result *is* the key for a by-hand exercise |

### Self-check by construction

Compute a statistic by hand (or in a spreadsheet), then run it in R
(`t.test`, `chisq.test`, `lm`, `lmer`) — the numbers must match. For study
design, run a **power analysis** (`pwr`, `simr`) and a **simulation**: generate
fake data under a known effect, fit your planned model, check it recovers the effect.

## Experimental design (LING-207, LING-201/399 projects)

| Resource | Terms | Notes |
|----------|-------|-------|
| **PsychoPy** ([psychopy.org](https://www.psychopy.org/)) / **jsPsych** ([jspsych.org](https://www.jspsych.org/)) / **PCIbex** ([farm.pcibex.net](https://farm.pcibex.net/)) — free experiment builders with tutorial walkthroughs whose expected output is documented | free | build the classic paradigms (lexical decision, self-paced reading, Visual World, priming) and confirm your timing/logging against the tutorial |
| **OSF** ([osf.io](https://osf.io/)) — thousands of preregistrations & materials for published psycholinguistics studies | mixed/open | reverse-engineer a design from a paper + its posted materials; your reconstruction is checkable against theirs |
| **"Experimental Syntax / Sprouse acceptability" materials** · [sprouse.uconn.edu](https://www.sprouse.uconn.edu/) | reference-only | judgement-study design and analysis, with data |
| **CogSci / mental-chronometry problem sets** — many open course pages (e.g. MIT 9.59 / 24.900, UMD LING) post keyed problems | reference-only | RT logic, factorial design, confounds |

## Corpus linguistics (LING-302)

| Resource | Self-check mechanism | Terms | Notes |
|----------|--------------------|------|-------|
| **AntConc / #LancsBox / corpus tools** with the **BNC/COCA sample**, or **Sketch Engine** trial | tutorials give expected concordance/collocation counts | free / trial | replicate a published collocation table exactly |
| **Universal Dependencies** · [universaldependencies.org](https://universaldependencies.org/) | gold annotation | CC BY-SA | grade your POS/dependency tagging against the treebank |
| **NLTK book** · [nltk.org/book](https://www.nltk.org/book/) | worked code + outputs | CC BY-NC-ND text, Apache code | every example is a checkable exercise |
| **CLMET / COHA / Google Books n-grams** | published diachronic frequencies | mixed | replicate a change-over-time figure |
| **Gries, *Quantitative Corpus Linguistics with R*** | datasets + scripts public | reference-only | ties corpus work to the stats module |

## Psycholinguistics content (LING-207)

No local materials yet. Until a source course is added, use: **Fernández &
Cairns, *Fundamentals of Psycholinguistics*** (review Qs), the **MIT 9.59/24.900
acquisition lectures already in `courses/LING-101-*`**, **CHILDES** ([childes.talkbank.org](https://childes.talkbank.org/))
for acquisition data problems (transcripts + MLU are the key), and NACLO's
acquisition/processing problems (solutions published).
</content>
