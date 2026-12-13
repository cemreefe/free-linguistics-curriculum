# Free Linguistics Curriculum

How much of a language can you work out from six words?

Start with *Inside a word*, a free, offline introduction to morphology: the study of how words fit together. In five short lessons, you go from spotting the plural in *bees* to predicting a word in a language you have never seen.

[Download the ZIP](https://github.com/cemreefe/free-linguistics-curriculum/archive/refs/heads/rebuild/verifiable-curriculum.zip) · [Try a puzzle here](#try-a-puzzle) · [Explore the curriculum](docs/CURRICULUM.md)

## Start in five minutes

1. Extract the ZIP. Keep the files in the `desk` folder together.
2. Open `desk/index.html` in your browser.
3. Choose **Start lesson 01**. Make a prediction before you open a hint.

No account, installation, or AI service required. The first lesson takes about five minutes. Allow about half an hour for the full unit.

![The Study Desk shows the next lesson, the five lessons in Inside a word, and your progress.](docs/study-desk.png)

The desk checks 12 answers and explains the reasoning. Each lesson unlocks a new review question 24 hours after you finish it. Reopen the same file in the same browser to resume. Progress stays in browser storage. Clearing that storage erases it.

## Try a puzzle

In this invented language, each word part keeps the same form and meaning.

| Word | Meaning |
| --- | --- |
| *lum* | star |
| *lumti* | stars |
| *palum* | my star |
| *ner* | moon |

How would you say *my moons*? Which two comparisons support your answer?

<details>
<summary>Hint</summary>

Compare each of the first three words with <i>lum</i>. Which change tells you how many stars there are? Which tells you whose star it is?

</details>

<details>
<summary>Check your reasoning</summary>

*Palum* adds *pa-* to mark “my.” *Lumti* adds *-ti* to mark the plural. Put *ner* between them and you get *pa-ner-ti*, written *panerti*.

That is a prediction. None of the examples shows both pieces together. A speaker who supplied the form for “my stars” could help you test whether the two pieces combine as you expect.

</details>

## Where to go next

- **For a first university course**, open [LING-101: Foundations of Linguistics](courses/LING-101-foundations/README.md). It follows Norvin Richards’s MIT course. The [self-check guide](courses/LING-101-foundations/guides/self-check-guide.md) identifies which parts of the assignments you can attempt alone.
- **For more problems with answers**, browse the [problem bank](problem-bank/README.md). It points to competition archives, worked solutions, and tools that check your analysis.
- **For a longer study plan**, use the [curriculum map](docs/CURRICULUM.md) alongside the [module status guide](docs/COURSE_STATUS.md). Check what each module still needs before you commit to it.

The offline desk covers one unit. The wider curriculum maps 23 modules across three levels, from introductory phonetics to independent research. It draws on university courses and scholarly materials. Some resources require internet access, and some assignments require a qualified supervisor.

> **Academic status:** The Study Desk lessons and some self-check guides are AI-written drafts awaiting expert review. No module has passed full academic review. The project awards no credit or degree.

## Optional: practice in the terminal

The command-line tool offers 17 additional exercises. For example, you can analyze Esperanto word structure or check an IPA transcription. These exercises and their progress records are separate from the browser lessons.

<details>
<summary>Set up the Python tools on macOS or Linux</summary>

From the repository root, use Python 3.11 or newer:

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install PyYAML
python flc.py exercises
python flc.py show morphology-esperanto
```

Use the answer format in the prompt. Save your answer as `answer.yml`, then run:

```sh
python flc.py check morphology-esperanto answer.yml
```

Run `python flc.py path` to see the full program. Run `python flc.py --help` for source downloads and other commands.

</details>

## Contribute

A useful bug report includes the lesson, your answer, and the feedback you expected. If another analysis fits the data, show which examples support it. [Open an issue](https://github.com/cemreefe/free-linguistics-curriculum/issues/new) or read the [contribution guide](CONTRIBUTING.md).

For new academic material, document the source, reuse rights, and named expert review. See the [reuse policy](docs/REUSE_POLICY.md) and [source record template](SOURCE_RECORD_TEMPLATE.yml).

<details>
<summary>Curriculum design and validation</summary>

The [program specification](programme.yml) sets a planning target of 3,600 hours. The [architecture review](docs/ARCHITECTURE_REVIEW.md) explains the university comparisons behind that target. The [outcome map](docs/PROGRAMME_OUTCOMES.md) and [assessment map](docs/ASSESSMENT_MAP.md) describe what students would need to demonstrate. See the [audit](docs/PARITY_AUDIT.md) and [delivery plan](docs/DELIVERY_READINESS_PLAN.md) for gaps.

After changing a course record or the program structure, run:

```sh
ruby scripts/check-programme.rb
ruby scripts/check-course-records.rb
ruby scripts/check-course-status.rb
ruby scripts/check-yaml-duplicates.rb
```

These checks catch inconsistent records. They do not establish academic quality.

</details>

## License and attribution

Unless otherwise marked, educational content uses [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Utilities in `scripts/` use the MIT License. External materials retain their own terms. See [LICENSE.md](LICENSE.md).

This is an independent project. Naming a university or instructor identifies a source and does not imply endorsement.
