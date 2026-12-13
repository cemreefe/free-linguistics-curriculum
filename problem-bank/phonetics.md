# Phonetics — self-marking practice

Anchor modules: **LING-102** (transcription), **LING-201** (acoustic & experimental).

LING-201's own assignments (MIT 24.915) are quantitative acoustics + Praat
measurement tasks. Local AI-drafted keys now live in
[`courses/LING-201-acoustic-experimental-phonetics/problem-sets/solutions/`](../courses/LING-201-acoustic-experimental-phonetics/problem-sets/solutions/).
The resources below let you generate *more* of the same and verify by construction.

## Transcription (LING-102)

| Resource | Solutions? | Terms | Notes |
|----------|-----------|-------|-------|
| **IPA transcription drills — Univ. of Manchester "All About Linguistics"** · [allaboutlinguistics.group.shef.ac.uk](https://allaboutlinguistics.group.shef.ac.uk/) and **UCL Dept. of Phonetics "Introduction to Transcription"** | self-check keys | reference-only | narrow vs broad transcription exercises with answers |
| **Interactive IPA charts — [ipachart.com](https://www.ipachart.com/), [interactive IPA (i.ipa)](https://linguistics.ucla.edu/people/keating/IPA/inter_chart_2018/IPA_2018.html)** | audio = the key | reference-only | click a symbol, hear it; drill production/identification |
| **Wikipedia "IPA for X" + Wiktionary** | given pronunciations = key | CC BY-SA | transcribe a word list, check against Wiktionary's IPA |
| **Seeing Speech / Dynamic Dartmouth MRI & ultrasound** · [seeingspeech.ac.uk](https://www.seeingspeech.ac.uk/) | articulatory video = key | reference-only | match transcription to articulation |
| ***Essentials of Linguistics 2e* ch. 3** · [pressbooks](https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/part/chapter-3-phonetics/) | answers included — `adaptable` (CC BY-NC-SA) | | articulatory description with checks |

## Acoustic analysis & Praat (LING-201)

| Resource | Self-check mechanism | Terms | Notes |
|----------|--------------------|-------|-------|
| **Praat** · [fon.hum.uva.nl/praat](https://www.fon.hum.uva.nl/praat/) + the built-in **"Intro" tutorial** and **Feedback/Help pages** | tutorial states expected outputs | free software | do every step of the Intro tutorial; your numbers should match its worked figures |
| **UCLA Phonetics Lab — "Practical phonetics" / Ladefoged *A Course in Phonetics* companion** · [phonetics.ucla.edu](https://phonetics.ucla.edu/) | published example measurements | reference-only | measure the archived recordings, compare to the lab's tables |
| **Peterson & Barney (1952) vowel formant data** (reproduced widely, e.g. in Hillenbrand et al. 1995 dataset) · [homepages.wmich.edu/~hillenbr/voweldata.html](https://homepages.wmich.edu/~hillenbr/voweldata.html) | dataset *is* the key | public dataset | measure F1/F2 of your own vowels, check they land in the right region of the published space |
| **Source–filter / tube-model calculators** — work the algebra yourself: F<sub>n</sub> = (2n−1)c/4L for a uniform tube, c ≈ 35000 cm/s | closed-form answer | — | this is what the LING-201 keys do; any tube-model problem is fully self-checkable |
| **"Speech Analysis with Praat" course notes** — e.g. Will Styler's *Using Praat for Linguistic Research* · [wstyler.ucsd.edu/praat/](https://wstyler.ucsd.edu/praat/) | worked examples | reference-only, freely posted | thorough, task-oriented |
| **Experimental design** — see [methods-stats-psycholing.md](methods-stats-psycholing.md) for the final-project side of LING-201 |

### Fully self-checkable LING-201 problem types

- fundamental frequency from a waveform (count periods / measure one period)
- complex-wave construction and its spectrum (superpose sinusoids)
- Nyquist / minimum sampling rate given expected max formant
- quantization SNR in dB: ≈ 6.02 · bits + 1.76
- FFT bin spacing: sampling rate ÷ window length
- tube-model resonances, effect of vocal-tract scaling (ratios), Helmholtz resonance
- effect of a tube open at one end (quarter-wave resonator) on the ear-canal problem

These need no key beyond the formulas — the local solution files show the full working.
</content>
