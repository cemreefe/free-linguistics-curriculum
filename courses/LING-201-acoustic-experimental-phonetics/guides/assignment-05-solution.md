# Assignment 5 ("Acoustics Assignment 4") — Vocal-tract scaling · solution key (AI-drafted, unreviewed)

> Source problem: [`../assignment-05.md`](../assignment-05.md). Closed-form; this
> one is clean. Scale factor for a "90%" female tract: k = 0.9.

## (i) Proportional change in F2 and F3 if all dimensions are shortened to 90%

F2 and F3 here are **tube resonances** (back-cavity half-wave and front-cavity
quarter-wave). Every tube resonance is inversely proportional to the tube length:
f ∝ 1/L. If L → 0.9 L, then

  f_female / f_male = 1 / 0.9 = **1.111…** → **F2 and F3 each rise by ~11%.**

Crucially, the proportional change is **the same for F2 and F3** (both ∝ 1/L), so
uniform scaling predicts F2_ratio = F3_ratio.

## (ii) Proportional change in F1 (Helmholtz resonance) under uniform 90% scaling

F1 is the Helmholtz resonance of the back cavity + constriction:

  f = (c / 2π) · √( A_c / (V · L_c) )

where A_c = constriction cross-sectional area, L_c = constriction length,
V = back-cavity volume. Under uniform linear scaling by k = 0.9 **in all three
spatial dimensions**:

- areas scale as k² : A_c → 0.9² A_c = 0.81 A_c
- lengths scale as k : L_c → 0.9 L_c
- volumes scale as k³ : V → 0.9³ V = 0.729 V

So

  f_female / f_male = √( 0.81 / (0.729 · 0.9) ) = √( 0.81 / 0.6561 ) = √1.2346 =
  **1.111…**

**F1 also rises by ~11%** — i.e. under *uniform* scaling all three formants change
by the identical factor 1/k. (This is the general result: uniformly scaling a
resonator by k scales every resonance, Helmholtz included, by 1/k.)

## (iii) Comparison with Peterson & Barney (1952) ratios for [i]

| Formant | Observed F♀/F♂ ratio | Uniform-scaling prediction |
|---------|----------------------|----------------------------|
| F1 | 1.15 | 1.11 |
| F2 | 1.22 | 1.11 |
| F3 | 1.10 | 1.11 |

Uniform scaling predicts **all three ratios equal (~1.11)**. The observed ratios
are **not equal**: F2 is scaled up much more than predicted (1.22 ≫ 1.11), F3 a
little *less* than predicted (1.10 < 1.11), and F1 somewhat more (1.15). The
relationship that needs explaining is **F2_ratio > F3_ratio**, which uniform
scaling cannot produce.

## (iv) Non-uniform scaling explains F2 vs F3

Physiological data (Chiba & Kajiyama 1941; Fant 1966) show the female vocal tract
is **not** uniformly smaller: the **pharynx (back cavity) is proportionally much
shorter** in females than the oral cavity is.

For [i]:

- **F2 is a back-cavity (pharyngeal) resonance.** A disproportionately short back
  cavity raises F2 by *more* than the uniform 11% → observed ratio 1.22.
- **F3 is a front-cavity (oral) resonance.** The mouth is scaled down less than the
  average → F3 rises by *less* than 11% → observed ratio 1.10.

Hence F2_ratio > F3_ratio falls straight out of "pharynx shrinks more than mouth".

**F1 is different:** as a Helmholtz resonance it depends on back-cavity volume and
the constriction geometry, and its female/male ratio is also affected by
differences in larynx height and overall tract shape rather than a simple
cavity-length story, so its ratio (1.15) is not diagnostic of the front/back split
in the same clean way.
</content>
