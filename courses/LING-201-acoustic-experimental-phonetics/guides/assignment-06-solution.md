# Assignment 6 — English affricate voicing, data collection · solution key (AI-drafted, unreviewed)

> Source problem: [`../assignment-06.md`](../assignment-06.md). A measurement task;
> the "key" is the protocol and the result pattern (the same data set is analysed
> in Assignment 7, whose provided statistics confirm the pattern — cross-check
> against [`assignment-07-solution.md`](assignment-07-solution.md)).

## Measurement protocol

Record the minimal pairs (choke/joke … chin/gin) in both carrier phrases —
`Type "X" for me.` (after voiceless [p]) and `Say "X" for me.` (after a vowel) —
in the two list orders given; do **not** measure the list-final items *chive/jive*.
For every token measure, in Praat with waveform + wide-band spectrogram (view to
8000 Hz):

| Measure | How |
|---------|-----|
| **VOT** | release of the stop closure of the affricate → onset of clear periodicity at vowel onset. For an affricate the "release" is the start of frication; VOT here spans frication + any aspiration up to voicing onset. |
| **Frication intensity** | RMS intensity during the frication portion, away from the release transient and the following vowel; if there's a choice, take the highest value. Set Pitch-range lower limit to 200 Hz so the intensity window is short enough. |
| **F1 at voice onset** | F1 value at the first glottal pulse (or at F1 onset if F1 isn't visible exactly at voice onset). |
| **Closure voicing** | full / part / none — voicing striations through the stop-closure phase (ignore a stray period or two at frication offset). |
| **Frication voicing** | full / part / none — low-frequency voicing striations under the frication noise. |

Record one token per row: `Word · Context · Repetition · VOT(s) · Intensity(dB) ·
F1(Hz) · closure-voicing · frication-voicing`.

## Expected pattern of results

- **VOT clearly separates /tʃ/ from /dʒ/**: /dʒ/ ≈ 55–60 ms, /tʃ/ ≈ 105–120 ms
  (roughly a 2× difference — the affricate analogue of unaspirated vs aspirated
  stops). This is the primary cue.
- **Devoicing of /dʒ/**: closure and frication of /dʒ/ are frequently realised
  with *no* voicing, even in the `Say`-context (after a vowel). You should see more
  closure voicing for /dʒ/ after a vowel than after [p], but still often "none".
  Frication of /dʒ/ is usually voiceless in both contexts. So the /tʃ/–/dʒ/
  contrast is **not** reliably carried by voicing.
- **Frication intensity**: slightly *lower* for /dʒ/ than /tʃ/ (~2 dB), a weak
  secondary cue; little context effect.
- **F1 at voice onset**: *lower* after /dʒ/ (~420 Hz) than after /tʃ/ (~530 Hz).
  This follows from the VOT difference — after the longer voiceless interval of
  /tʃ/, F1 has already risen away from its low consonantal locus / been "cut back"
  by the time voicing starts.
- **Context** (preceding [p] vs vowel) has only small effects once affricate
  identity is accounted for; expect at most a slight VOT lengthening for /tʃ/ after
  a vowel (a small affricate×context interaction).

*Self-check:* your by-affricate means for VOT, intensity and F1 onset should be
within ~15% of the class values quoted in Assignment 7.
</content>
