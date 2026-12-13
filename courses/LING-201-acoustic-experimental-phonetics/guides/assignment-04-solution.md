# Assignment 4 ("Acoustics Assignment 3") · solution key (AI-drafted, unreviewed)

> Source problem: [`../assignment-04.md`](../assignment-04.md). Closed-form; check
> the arithmetic. c = 35000 cm/s.

## 1. Minimum sampling rate to measure F1 and F2

**Principle.** By the sampling theorem you must sample at more than twice the
highest frequency you need to represent: f_s > 2 · f_max. Here f_max is the
**expected maximum F2** for this speaker; anything above that can be removed by the
anti-aliasing low-pass filter before digitising.

**Estimate max F2 from the tube model.** F2 is highest for a high front vowel like
[i]. With a 15 cm tract and a constriction ~4 cm long, split the remaining 11 cm
into back and front cavities (roughly 8 cm back, 3 cm front for [i]). The candidate
resonances:

- back cavity (closed–closed for [i]), first resonance: c/(2·L_b) = 35000/(2·8) ≈
  **2190 Hz**
- front cavity (quarter-wave), first resonance: c/(4·L_f) = 35000/(4·3) ≈ **2920 Hz**

F2 is the lower of the formants of interest, ≈ 2200 Hz, but F2 can reach ~2500 Hz
for extreme [i] and shorter back cavities. Take **max F2 ≈ 2500 Hz** as a safe
design figure.

**Answer.** f_s,min > 2 · 2500 = **5000 Hz ≈ 5 kHz** to capture F1 and F2 without
aliasing (with a brick-wall anti-alias filter at 2500 Hz). In practice you would
use a margin — e.g. 8–10 kHz — because real anti-alias filters roll off gradually
and because you usually also want F3. State your assumed max F2; the method is the
graded part.

## 2. Effect of the ear canal (2.5 cm, open at one end)

The ear canal is closed at the eardrum and open at the pinna → a **quarter-wave
resonator**. Resonant frequencies: f = (2k−1) · c / (4 L).

First resonance: f₁ = c / (4 · 2.5) = 35000 / 10 = **3500 Hz**.

So the ear canal acts as a band-pass filter that **boosts sound-pressure level at
the eardrum by ~10–15 dB around 3.5 kHz** (next resonance ~10.5 kHz). This
canal resonance is part of why human hearing is most sensitive in the 3–4 kHz
region. (Real ear canals are ~2.5–3 cm and irregular, giving a measured resonance
nearer 2.5–3 kHz; with the numbers given, 3500 Hz is the answer.)

## 3. FFT spectral resolution

Interval between analysis points = **sampling rate ÷ number of samples in the
window**:

  Δf = 11000 / 512 ≈ **21.5 Hz**.

(The FFT produces 512 points spanning 0 to f_s; the spacing between adjacent bins is
f_s / N. Only the first 256 are below Nyquist = 5500 Hz.)
</content>
