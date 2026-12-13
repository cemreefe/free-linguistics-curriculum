# Assignment 3 ("Acoustics Assignment 2") — Lip rounding · solution key (AI-drafted, unreviewed)

> Source problem: [`../assignment-03.md`](../assignment-03.md). A modelling
> exploration on recorded data; the key gives the method, typical numbers, and the
> expected conclusion.

## A. The data

Measure F1, F2, F3 in the steady state of [i], [y], [u], [ɯ] from the supplied
recording (25 ms Gaussian window, LPC/formant tracker, verify by eye against the
spectrogram). Representative values for an adult male (yours will differ; the
*pattern* is what matters):

| Vowel | F1 | F2 | F3 |
|-------|----|----|----|
| [i]  | ~270 | ~2100–2300 | ~2900–3100 |
| [y]  | ~270 | ~1700–1900 | ~2100–2300 |
| [u]  | ~300 | ~700–900   | ~2200–2400 |
| [ɯ]  | ~300 | ~1100–1300 | ~2100–2300 |

Key observations: rounding **lowers F2 and F3** with tongue position held constant;
the drop is large for the front vowel ([i]→[y]: F2 down ~300–500 Hz, F3 down
~700–900 Hz) and present but smaller for the back vowel ([ɯ]→[u]).

## B. Two-tube model of the unrounded vowels

For a non-low vowel, model the tract as a **back cavity** (length L_b) and a
**front cavity** (length L_f) coupled through the constriction. Ignoring coupling:

- Front-cavity resonances: quarter-wave, closed at the constriction, open at the
  lips → F = (2k−1)·c / (4 L_f).
- Back-cavity resonances: for [i], approximately a tube closed at the glottis and
  closed at the constriction → F = k·c / (2 L_b); F1 is instead the Helmholtz
  resonance of the back cavity + constriction (not modelled here).

**Estimate cavity lengths.** Take the resonance you believe is a front-cavity
resonance and solve for L_f; likewise for L_b. For [i], test whether F3 is the
front-cavity resonance: L_f = c / (4·F3) = 35000 / (4·3000) ≈ **2.9 cm** — a
plausible front-cavity length for [i], so F3-as-front-cavity checks out. Then F2 is
a back-cavity resonance: L_b = c / (2·F2) = 35000 / (2·2200) ≈ **8.0 cm**.
For back unrounded [ɯ], F2 is the front-cavity resonance: L_f = c / (4·F2) =
35000 / (4·1200) ≈ **7.3 cm** (front cavity is long for a back vowel).

## C. Deriving the effect of rounding

### Model 1 — lengthen the front cavity
Rounding/protrusion adds effective length ΔL to the front cavity. New front-cavity
resonance: F' = (2k−1)·c / (4 (L_f + ΔL)). To match measured [y] F3 ≈ 2200 Hz from
[i]'s L_f ≈ 2.9 cm: 2200 = 35000 / (4 (2.9 + ΔL)) → L_f + ΔL ≈ 3.98 cm → **ΔL ≈
1.1 cm**. Apply the *same* ΔL to check F2 of [y] and to [ɯ]→[u]. This model
predicts back-cavity resonances are unchanged (matches F1 staying ~constant).

### Model 2 — add a narrow lip constriction (Helmholtz)
Treat the front cavity as a tube closed at both ends and the front-cavity +
lip-constriction as a **Helmholtz resonator**:
F = (c/2π)·√( A_lip / (V_front · L_lip) ), with reasonable values L_lip ≈ 1 cm,
A_lip ≈ 0.3–0.6 cm², A_front ≈ 2–3 cm² (so V_front ≈ A_front·L_f). Plug in and
tune A_lip within the given range to reproduce the measured lowered F2/F3 of the
rounded vowels.

### Cavity-affiliation caveat
Whichever resonance is lower is labelled F2. If rounding pushes the first
front-cavity resonance below the first back-cavity resonance, that front-cavity
resonance becomes F2 (and the back-cavity resonance becomes F3). Track which
physical cavity each measured formant belongs to before and after rounding.

## Expected conclusion

Both models reproduce the qualitative facts (rounding lowers F2/F3, leaves
back-cavity resonances and F1 roughly alone). **Front-cavity lengthening (Model 1)
is usually adequate for the modest rounding here** and needs only one free
parameter (ΔL ≈ 1 cm). The Helmholtz model (Model 2) is more physically faithful
for tight rounding and predicts the extra lowering when a front-cavity resonance
approaches a back-cavity resonance (coupling pushes them apart). State which model
gave the smaller residual against *your* measurements — most students find Model 1
fits the front vowel well and Model 2 needed for large F3 drops.
</content>
