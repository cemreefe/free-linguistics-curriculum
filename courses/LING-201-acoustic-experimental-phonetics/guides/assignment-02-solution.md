# Assignment 2 — Aspiration contrasts in Mandarin · solution key (AI-drafted, unreviewed)

> Source problem: [`../assignment-02.md`](../assignment-02.md). This is a
> measurement + observation task, so the "key" is a protocol plus the pattern of
> results you should obtain and can check against the published literature.

## Part 1 — VOT of the stops

**How to measure.** In Praat, align the waveform and a wide-band spectrogram.
Voice Onset Time = interval from the **stop release burst** (the sharp transient
marking the end of the closure) to the **onset of periodic voicing** for the
following vowel (first glottal pulse / start of a regular vertical striation
pattern in the spectrogram, and periodicity in the waveform). Measure at the
zero-crossing nearest each landmark; report in seconds (or ms) to the nearest ms.
Deliver as a two-column tab-separated file: `word <TAB> VOT`.

**Expected results.** Mandarin has a two-way *aspirated / unaspirated* contrast in
voiceless stops (no phonemic voiced series). You should find a clean bimodal
distribution:

| Series | Typical VOT (Taiwanese/Standard Mandarin, careful speech) |
|--------|----------------------------------------------------------|
| unaspirated /p t k/ | **short-lag, ≈ 5–25 ms**, voicing starts at or just after release |
| aspirated /pʰ tʰ kʰ/ | **long-lag, ≈ 65–110 ms** (often longest for /kʰ/), a clear interval of aperiodic aspiration noise before voicing |

No (or negligible) prevoicing: closures are voiceless for both series. Place effects:
velars tend to have the longest VOT within each series; the [i] context tends to
lengthen aspiration slightly relative to [a]/[u].

*Self-check:* plot your VOTs; the two clouds should not overlap. Compare to
Rochet & Fei (1991), or any published Mandarin VOT study — your means should land
within ~15 ms of theirs.

## Part 2 — The affricates /ts tsʰ/, /ʈʂ ʈʂʰ/, /tɕ tɕʰ/

**Is the contrast parallel to the stop contrast?** Yes, in essence. The unaspirated
affricates have frication that ends at (or just before) voicing onset; the
aspirated affricates have frication **followed by a distinct interval of aspiration
noise** (breathy, lower-amplitude, spectrally shaped by the following vowel) before
voicing begins. That aspiration interval is the affricate analogue of stop VOT.

- **Can we measure "VOT" of an affricate?** Operationally yes: measure from the
  **offset of frication noise** to the onset of voicing. The hard part is locating
  frication offset — frication is high-amplitude, high-frequency, spectrally
  concentrated (for [s]-type, energy > 4 kHz; for [ɕ]/[ʂ], somewhat lower);
  aspiration is lower-amplitude and more broadband/vowel-shaped. Use the point
  where the high-frequency, high-intensity frication drops abruptly in level as
  frication offset. View the spectrogram to 8000 Hz (Spectrogram settings) to see
  the frication/aspiration boundary and any voicing striations.

- **Does voicing play a role in either contrast?** Little to none. Both stop series
  and both affricate series have voiceless closure/frication. The contrast is
  carried by **duration and presence of post-release/post-frication aspiration**,
  not by vocal-fold vibration during the consonant.

- **Is there an identifiable aspiration interval after the "aspirated" affricates?**
  Yes — compare `tsʰa` with `tʰa`: the aspiration following `tsʰ` should look
  spectrally like the aspiration following `tʰ` (same following vowel → same
  aspiration spectrum), just preceded by a longer frication portion. For the
  unaspirated `tsa`, voicing follows frication with essentially no aspiration gap.

**Expected measurement pattern:** total (frication + aspiration) duration is
substantially longer for the aspirated affricates; the *frication* portion alone is
similar across the two series, with the difference concentrated in the added
aspiration interval — mirroring how aspirated vs unaspirated stops differ mainly in
the post-release aspiration, not the burst.
</content>
