# assn08 — Thai vowels · solution key (AI-drafted, unreviewed)

> Source: [`../df4a8d1c16dc9493069231e9b2775e78_MIT24_901F10_assn08.md`](../df4a8d1c16dc9493069231e9b2775e78_MIT24_901F10_assn08.md).
> Praat measurement + phonemic categorisation.

## The nine Thai monophthong phonemes

Thai has nine short (and nine long) monophthongs. The short-vowel system:

| | front unrounded | central unrounded | back rounded |
|-|-----------------|-------------------|--------------|
| high | i | ɯ | u |
| mid  | e | ə | o |
| low  | ɛ | a | ɔ |

Your task is to assign each of the nine recorded words (krVt, sVd, phV?, klVŋ, fVn,
ŋVn, ?Vn, khVn 'thick soup', khVn 'go up') to one of these nine. Use audition first,
then the formant plot to confirm.

## Method

1. Measure **F1** and **F2** at the vowel's steady state (mid-vowel), 25 ms window,
   LPC formants, max formant ~5000 Hz (male).
2. Plot with **F1 on the Y-axis, F2 on the X-axis, low values in the NE corner**
   (so the plot mimics a vowel quadrilateral: high vowels top, front vowels right).
3. Rank the nine vowels high→low on F1, and separately on F2.

## Expected interpretation

- **F1 tracks vowel height inversely:** lowest F1 → high vowels [i ɯ u];
  highest F1 → low vowels [ɛ a ɔ]. So the F1 ranking recovers the height tiers.
- **F2 tracks frontness/backness:** highest F2 → front [i e ɛ]; lowest F2 → back
  rounded [u o ɔ]; central [ɯ ə a] in between. (Note [ɯ] is high *back unrounded*:
  high F2 relative to [u] but lower than [i].)
- Cross the two rankings: (low F1, high F2) = [i]; (low F1, mid F2) = [ɯ];
  (low F1, low F2) = [u]; (high F1, high F2) = [ɛ]; (high F1, low F2) = [ɔ];
  (high F1, mid F2) = [a]; the three mid vowels [e ə o] fill the middle F1 band.

**Does the formant ranking help identify the vowels?** Yes — F1 rank ≈ height rank
and F2 rank ≈ backness rank, so plotting/ranking the formants reconstructs the
9-way system geometrically even where audition is uncertain (especially for the
central series [ɯ ə], which English lacks). Words that end in [ʔ] or a stop
(krVt, sVd, phVʔ) will have shorter, possibly slightly centralised vowels — measure
at the steady state before the closure.
</content>
