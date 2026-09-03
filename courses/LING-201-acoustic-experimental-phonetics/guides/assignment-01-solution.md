# Assignment 1 — Basic Acoustics · solution key (AI-drafted, unreviewed)

> Source problem: [`../assignment-01.md`](../assignment-01.md). See
> [`README.md`](README.md) for status. The item numbers jump 3 → 5 in the
> extracted text; there is no Q4 in the source.

## 1. Fundamental frequency from the waveform of [œ]

**Method (this is the checkable part):** F0 = 1 / T, where T is the duration of one
glottal period. On the displayed waveform, measure the time between two
corresponding points (e.g. two successive major positive peaks, or the start of two
successive pitch periods) that are *n* periods apart, then T = Δt / *n*. Using
several periods and dividing reduces measurement error.

**Applied to this figure:** the window runs 0 – 0.05035 s. Read off how many
complete periods fill the window. For an adult male voice you will see roughly
5 periods in ~50 ms → T ≈ 0.010 s → **F0 ≈ 100 Hz**. If you count ~6 periods,
T ≈ 8.3 ms → F0 ≈ 120 Hz. The defensible answer is "about 100–120 Hz"; state the
count you used.

*Self-check:* in Praat, `To Pitch...` on the same signal should return a value in
the range your hand measurement gives.

## 2. Adding 300 Hz and 500 Hz sinusoids (each peak amplitude 1)

**(a) Fundamental frequency of the sum.** A sum of sinusoids is periodic with period
equal to the least common multiple of the component periods; its fundamental
frequency is the **greatest common divisor of the component frequencies**:

  gcd(300, 500) = **100 Hz**.

The complex wave repeats every 1/100 s = 10 ms. Note that 300 and 500 are the 3rd
and 5th harmonics of 100 Hz. The time-domain shape is the point-by-point sum of the
two sine waves: a 100 Hz-periodic waveform with two humps per cycle, amplitude
ranging between −2 and +2.

**(b) Spectrum.** Two spectral lines only:

| Frequency | Amplitude |
|-----------|-----------|
| 300 Hz | 1 |
| 500 Hz | 1 |

There is **no energy at 100 Hz or 200 Hz or 400 Hz** even though the waveform's
period corresponds to 100 Hz. This is the "missing fundamental": periodicity at
100 Hz with no 100 Hz component.

## 3. Hearing pitch over an analogue telephone (nothing below 400 Hz)

The perceived pitch of a voiced sound corresponds to its F0, i.e. to the **spacing
between adjacent harmonics**, not to the presence of the F0 component itself. A
100 Hz voice has harmonics at 100, 200, 300, 400, 500, 600 … Hz. The telephone
removes everything below 400 Hz, but the surviving harmonics (400, 500, 600 …) are
**still spaced 100 Hz apart**, so the signal is still periodic at 100 Hz. The
auditory system extracts this periodicity and assigns the **residue / virtual
("missing fundamental") pitch** of 100 Hz. Pitch is therefore preserved even though
the fundamental and the first three harmonics are gone.

## 5. Best signal-to-noise ratio from quantization

For a full-amplitude sinusoid where the only noise is uniform quantization noise,
the standard result is

  **SNR ≈ 6.02 N + 1.76 dB**  (N = number of bits),

derived from SNR = (signal power)/(quantization-noise power) with quantization
error uniform over one quantization step *q* (noise power q²/12) and a sinusoid of
amplitude spanning the full 2^N steps.

| Quantization | 6.02 N + 1.76 | Johnson's rule of thumb (≈ 6 dB/bit) |
|--------------|---------------|--------------------------------------|
| **(a) 8-bit** | 6.02·8 + 1.76 ≈ **49.9 dB** (~50 dB) | ~48 dB |
| **(b) 16-bit** | 6.02·16 + 1.76 ≈ **98.1 dB** (~98 dB) | ~96 dB |

Each added bit halves the quantization step, quartering the noise power → +6 dB SNR.
Johnson (pp. 57f.) states the ~6 dB-per-bit figure, so "≈48 dB" and "≈96 dB" are
also acceptable if you used his simplified formula; note which you used.
</content>
