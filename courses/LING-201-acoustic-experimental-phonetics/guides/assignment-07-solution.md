# Assignment 7 — Write-up of the affricate voicing study · solution key (AI-drafted, unreviewed)

> Source problem: [`../assignment-07.md`](../assignment-07.md). MIT supplies the
> results and the three `lmer` model summaries; the task is to interpret them. The
> approximate-t-test rule the handout gives: |t| > 2 ⇒ p < 0.05.

## What the descriptive stats show

| Measure | /dʒ/ (stop / vowel) | /tʃ/ (stop / vowel) |
|---------|---------------------|---------------------|
| VOT (ms) | 58 / 58 | 109 / 116 |
| Peak frication intensity (dB) | 64.1 / 64.3 | 66.3 / 67.2 |
| F1 onset (Hz) | 421 / 425 | 535 / 527 |

## Mixed-model interpretation (baseline = /dʒ/ after a stop)

### VOT — `VOT_ms ~ affricate * context + (affricate*context | subject) + (1 | rhyme)`
- **Intercept 58.4 ms, t = 13.2** — mean VOT of /dʒ/ after a stop.
- **affricatetS +50.6 ms, t = 13.8** — /tʃ/ has ~51 ms longer VOT than /dʒ/.
  Large and highly significant: **VOT robustly distinguishes the two affricates.**
- **contextvowel −0.07 ms, t = −0.03** — no effect of preceding segment on /dʒ/
  VOT. /dʒ/ is **not** less devoiced / longer-lag after a vowel: consistent with
  /dʒ/ being devoiced in *both* contexts.
- **affricatetS:contextvowel +6.8 ms, t = 2.43** — significant interaction: the
  /tʃ/–/dʒ/ VOT difference is ~7 ms larger after a vowel (i.e. /tʃ/ lengthens
  slightly after a vowel while /dʒ/ does not). Small relative to the 51 ms main
  effect.

### Frication intensity — same fixed-effect structure
- **Intercept 64.1 dB, t = 37.3.**
- **affricatetS +2.14 dB, t = 3.07** — /tʃ/ frication ~2 dB more intense;
  statistically significant but small — a **weak secondary cue**.
- **contextvowel +0.33 dB, t = 0.75** and **interaction +0.56 dB, t = 1.27** —
  neither significant.

### F1 onset — `F1 ~ affricate * context + (affricate + context | subject) + (1 | rhyme)`
- **Intercept 421 Hz, t = 12.3.**
- **affricatetS +114 Hz, t = 4.61** — F1 onset ~114 Hz higher after /tʃ/;
  significant. A **real secondary correlate**, and an expected *by-product of the
  VOT difference*: after /tʃ/'s longer voiceless interval, F1 has risen further
  from its low consonantal locus (and the low-frequency onset is "cut back") before
  voicing begins.
- **contextvowel +2.2 Hz, t = 0.22**, **interaction −9.9 Hz, t = −0.71** — neither
  significant.

## Conclusions to state in the write-up

1. **The /tʃ/–/dʒ/ contrast is carried primarily by VOT** (frication + aspiration
   duration): ~58 ms vs ~110 ms, a highly reliable ~2× difference.
2. **Voicing is not the phonetic exponent of the contrast.** /dʒ/ is extensively
   devoiced, and — per the null context effect on VOT and the descriptive
   voicing counts — this happens even between vowels for word-initial /dʒ/. The
   study "was not generally successful in eliciting fully voiced affricates."
3. **Secondary cues**: higher F1 onset after /tʃ/ (~114 Hz, significant, largely a
   consequence of the VOT difference) and slightly greater frication intensity for
   /tʃ/ (~2 dB, significant but minor).
4. **Context** (post-[p] vs post-vowel) matters little once affricate identity is
   modelled; only a small VOT interaction (/tʃ/ a touch longer after a vowel).
5. **Parallel to stops**: this mirrors English /b d ɡ/ vs /pʰ tʰ kʰ/ — underlying
   "voiced" obstruents surface voiceless utterance-initially and after voiceless
   consonants, and the laryngeal contrast is maintained by a **duration / aspiration
   (VOT) difference plus secondary spectral cues**, not by phonetic voicing.

*Caveats to note*: 9 subjects, 7 rhymes, 502 observations; the |t| > 2 significance
rule is approximate; the F1-onset model dropped the by-subject interaction random
effect (convergence), so its interaction estimate is the least trustworthy.
</content>
