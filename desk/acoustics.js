const acousticsModule = {
  id:'LING-201', title:'Acoustic and Experimental Phonetics',
  goal:'Choose an acoustic measure, check it against a known signal and use it to test an explanation of a speech contrast.',
  entry:'Review LING-102 on voicing, vowels and spectrograms. You need only arithmetic and the spectrum tool in section 3. All signals and study records here are constructed for practice. Do not recruit listeners or record speakers. Keep the laboratory report and perception analysis for the final project.',
  sources:`<p>For production and analysis: Stevens, Acoustic Phonetics (1998); Johnson, Acoustic and Auditory Phonetics (3rd edition, 2012); <a href="https://www.fon.hum.uva.nl/praat/manual/Intro.html">Boersma and Weenink, Praat manual, Intro</a>. For timing: Lisker and Abramson (1964), A Cross-Language Study of Voicing in Initial Stops, Word 20, 384–422.</p>
    <p>For perceptual contrast: Liljencrants and Lindblom (1972), Numerical Simulation of Vowel Quality Systems, Language 48, 839–862. For contextual interpretation: Mann (1980), Influence of Preceding Liquid on Stop-Consonant Perception, Perception &amp; Psychophysics 28, 407–412. For change: Ohala (1981), The Listener as a Source of Sound Change. These are further readings, not sources of the workbook measurements.</p>`,
  units:[
    {
      id:'samples', title:'From pressure to samples',
      lead:'A recording seems to show a strong component at 2 kHz. Could the original signal have contained a tone at 6 kHz instead?',
      text:`# Three scales
A microphone converts changes in pressure into an electrical signal. A digital recording stores a sequence of numerical samples. A sampling rate of 8,000 Hz means one value every 0.125 milliseconds. At this rate, a repeating pattern of 40 samples lasts 5 milliseconds. Its repetition frequency is 1 / 0.005 seconds = 200 Hz. Count intervals, not peaks: six successive peaks of the same phase span five periods.
A different scale describes amplitude. Quantization rounds sample values to available levels. Clipping occurs when the input exceeds the representable range. Repeated flat tops near the limit are a warning. Reducing playback volume cannot reconstruct the lost variation. Doubling sound pressure gives about +6 dB because the pressure level difference is 20 log₁₀(p₂/p₁). A digital amplitude ratio does not specify sound pressure at a listener’s ear without calibration.
# A false frequency
At 8,000 samples per second a 6,000 Hz cosine advances three quarters of a cycle per sample. A 2,000 Hz cosine advances one quarter. At the sample times both give 1, 0, −1, 0, repeatedly. This ambiguity is aliasing. A low-pass filter before sampling removes components above the usable band. For a band limit of 4 kHz choose a sampling rate greater than 8 kHz, with room for the filter transition. A later increase in file rate cannot undo aliasing.
The ear also analyzes frequency selectively. Nearby tones can mask one another. Equal pressure differences at two frequencies need not give equal changes in perceived loudness. Distinguish the physical signal, its stored samples and the auditory judgment.`,
      practice:[['At 16,000 samples per second, how many sample intervals span 25 ms?','400','Convert 25 ms to seconds.','16,000 × 0.025 = 400.']],
      task:'An archive contains an 8 kHz copy and a 24 kHz original. The copy has a peak at 3 kHz. Give a frequency above 4 kHz that could alias to this value. Which file should you use to compare fricative noise up to 9 kHz? Explain why a file header alone is insufficient.',
      key:'A 5 kHz component could fold to 3 kHz without adequate filtering. The 24 kHz original has a Nyquist frequency of 12 kHz and is the candidate for the 9 kHz analysis. Check microphone response, recording filters, clipping and whether the file itself was resampled from a lower rate. Proper filtering of the copy would have removed high-frequency information, not preserved it.'
    },
    {
      id:'resonance', title:'Separate the source from the filter',
      lead:'A speaker sustains one vowel while raising pitch. The strongest spectral line moves. Must the vowel have changed?',
      text:`# A simplified model
A periodic glottal source supplies energy at integer multiples of its fundamental frequency F0. These harmonics need not have equal amplitudes. A vocal tract favors some frequencies over others. In a linear approximation, multiply each source amplitude by the gain of the tract at that frequency. In decibels the corresponding levels add. Radiation at the lips also affects the output.
A formant is a resonance of the tract in this model. A harmonic is a component supplied by the periodic source. Suppose a resonance lies near 520 Hz. At F0 = 100 Hz, a harmonic samples the filter at 500 Hz. At F0 = 200 Hz the adjacent candidates are 400 and 600 Hz. A strong line at 600 Hz need not mean the resonance moved to 600 Hz.
# Predict a reference pattern
Model the tract as a uniform tube closed at the glottis and open at the lips. A pressure maximum at the closed end and minimum at the open end fit a quarter wavelength. Additional modes fit odd multiples of that quarter. With sound speed c and length L, the first three resonances are c/(4L), 3c/(4L) and 5c/(4L). For c = 340 m/s and L = 0.17 m these are 500, 1500 and 2500 Hz.
Real constrictions change these values unequally. Lip protrusion can increase effective length, while narrowing the opening changes the boundary conditions. A single measured formant rarely identifies a unique articulatory configuration.`,
      practice:[['For a uniform tube 0.20 m long at 340 m/s, give the first resonance in Hz.','425','Divide 340 by four times the length in meters.','340/0.8 = 425 Hz.']],
      task:'Predict F2 and F3 for the longer tube. A vowel instead changes from 500, 1500, 2500 to 500, 1250, 2300 Hz. Can length alone in the uniform model account for this? Give a test using the ratios.',
      key:'The longer tube predicts 1275 and 2125 Hz. Uniform lengthening multiplies all three frequencies by the same factor. Observed ratios are 1, about 0.83 and 0.92. The simple model fails. This does not rule out lengthening together with a change in shape.'
    },
    {
      id:'spectrum', title:'Laboratory: measure a spectrum',
      lead:'Use a signal whose ingredients are known to find out when a spectral peak is a trustworthy estimate of frequency.',
      text:`# What the analyzer does
The tool synthesizes samples at 8 kHz. For each candidate frequency it multiplies the samples by a cosine of that frequency and sums the products. It repeats the calculation with a sine. The length of the resulting pair of numbers measures agreement with a sinusoid regardless of its starting phase. This is a discrete Fourier transform. The graph shows magnitude relative to the largest value in the displayed band, not calibrated loudness.
A window of duration T seconds has analysis frequencies spaced 1/T Hz apart. A 20 ms window gives 50 Hz spacing. A rectangular window weights every sample equally. A Hann window tapers the edges. Tapering suppresses distant leakage from a tone between bins, at the cost of a wider central peak. Bin spacing is not a guarantee that two components that far apart will be resolved.
# Protocol
Start with the 500 and 550 Hz pair. Use the rectangular window for 100 ms, then 20 ms. Repeat with Hann weighting. Look for a valley between the two peaks. Next use the single 525 Hz tone. Its frequency falls between bins at 20 ms. Compare the magnitude well away from the peak under both weightings. Finally select the harmonic complex. Its three components have amplitudes 0.35, 1 and 0.6. The pair has amplitudes 1 and 0.7. Every component starts at cosine phase zero.
The graph stops at 1 kHz. Only interior local maxima above −40 dB appear in the peak list. It is possible for a weaker component to be present without appearing as a separate peak.`,
      lab:spectrumLab(),
      task:'Write a 600-word methods and results report. Record the bin spacing, peak list and whether you can separate the pair in each of the four conditions. Explain leakage using the single tone. For the complex, infer a repetition rate from spacing and contrast it with the strongest frequency. Which window would you use to track a spectral change lasting only 15 ms? What would you lose?',
      key:'At 100 ms the grid interval is 10 Hz. Both weightings separate the pair at 500 and 550 Hz. At 20 ms the components occupy adjacent grid points with no intervening bin, so there are not two resolved local peaks. The 525 Hz tone completes 10.5 cycles in 20 ms. Repeating that excerpt joins different endpoint phases and spreads energy across bins. Tapering reduces distant leakage. The complex contains 400, 500 and 600 Hz: its waveform repeats at 100 Hz although its strongest line is 500 Hz. A 10 ms window is shorter than the event but gives 100 Hz spacing. A longer window mixes neighboring events. Report the analysis settings, not just the apparent frequencies.'
    },
    {
      id:'vowels', title:'Vowel targets and perceptual distance',
      lead:'A vowel inventory looks crowded in hertz. Does that imply its categories are hard to tell apart?',
      text:`# Measure comparable parts of a vowel
For a steady vowel, measure F1 and F2 near the midpoint of the periodic interval and inspect adjacent frames. A track that jumps to twice its previous value may have switched resonances. Check the underlying spectrum before correcting it. For a moving vowel, measurements at 20%, 50% and 80% preserve information that a midpoint discards. Percentages align relative time, not necessarily articulatory events.
In many comparisons a higher tongue position corresponds to lower F1. A more anterior constriction often accompanies higher F2, with rounding and other factors held comparable. The relationships are not an inverse dictionary from frequencies to gestures. Compare vowels within speakers before interpreting a difference between groups with different tract lengths.
# Test a dispersion proposal
An adaptive dispersion account asks whether a system favors contrasts that are perceptually distinct. We need a space and a criterion. In this deliberately simplified space both axes use hypothetical auditory units. Score an inventory by its smallest pairwise Euclidean distance. For points (1,2) and (4,6) the distance is the square root of 3² + 4², or 5.
|Inventory|A|B|C
|I|(0,0)|(0,4)|(3,0)
|II|(0,0)|(0,4)|(0,3)
The most widely separated pair is not necessarily the most informative. One crowded pair can determine the score. A maximum-minimum criterion also ignores category variance, duration, effort and the frequency of words distinguished by the contrast.`,
      task:'Compute all six distances and compare the inventories. Now halve the weight of the horizontal coordinate by dividing it by two before measuring. Recompute the minimum for each. Explain why the geometry is a hypothesis about perception rather than a listening result.',
      key:'I has distances 4, 3 and 5. II has 4, 3 and 1. The first minimum is 3 versus 1. After rescaling, I has a minimum of 1.5 and II still has 1. The ranking survives but the margin changes. No listener responses validate the axes or the criterion. A category with wide internal variation can overlap its neighbor even if their centers are far apart.'
    },
    {
      id:'stops', title:'Stop release, aspiration and voicing',
      lead:'Two annotators agree on when vibration begins. Their voice onset times still differ by 12 ms. Which event did they choose as the release?',
      text:`# Define the landmarks
During oral closure pressure can build behind the constriction. Release may produce a short transient, followed by turbulent noise. Voice onset time (VOT) subtracts the release time from the start of sustained periodic vibration. When voicing starts before release and continues through it, this convention gives negative VOT. If closure voicing stops and resumes later, report the interruption rather than silently treating it as continuous.
Mandarin voiceless unaspirated and aspirated stops illustrate why the relevant opposition need not be vocal fold vibration throughout the closure. The following constructed tokens illustrate timing possibilities, not Mandarin norms. All times are in ms from the start of each record. For this exercise use the first clear burst and the first of at least three regular cycles.
|Token|First burst|Last burst|Regular onset
|A|100|100|112
|B|100|112|172
|C|100|100|65
|D|100|108|145
C has uninterrupted prevoicing. In B, using the last burst gives 60 rather than 72 ms. Recording the landmark choices lets a second analyst test how much a definition matters. Three cycles here are an operational criterion, not a physiological threshold.
# Test robustness
A rule that classifies tokens above 40 ms as long lag gives a convenient check on sensitivity. It is a rule for this exercise, not a universal phonetic boundary. Rate, place, following vowel and speaker can all affect timing.`,
      practice:[['Give the signed VOT of C in milliseconds. Use a minus sign if needed.','-35','Subtract the burst time from the onset.','65 − 100 = −35 ms.']],
      task:'Calculate both sets of VOTs. Apply the 40 ms rule. Identify the unstable token, and write an annotation note that would let another analyst recover both answers. Why would pooling all places of articulation be risky?',
      key:'First-burst values are 12, 72, −35 and 45 ms. Last-burst values are 12, 60, −35 and 37 ms. B is long lag under both rules. D changes classification. Keep both burst times and the onset, document which burst defines the primary analysis and report the alternative. A group with more tokens from a place associated with longer lags can have a higher mean without a difference at matched place.'
    },
    {
      id:'noise', title:'Frication, side cavities and spectral gaps',
      lead:'A broad region of weak energy can reflect the source, the shape of the tract or the recording system. Start by asking what kind of excitation is present.',
      text:`# Noise sources
A narrow constriction can generate turbulent flow. A downstream obstacle such as the teeth can contribute strong noise. The cavity in front of the constriction shapes the output. A shorter front cavity often favors higher resonances. Lip protrusion can alter the effective length, so a change in spectral balance is not a direct measurement of tongue position.
One summary is the spectral center of gravity. Here we use power weights: multiply each band center by its power, sum the products and divide by total power. Do not use decibel values directly as weights. Average power from matched central intervals of equal duration and use the same frequency range for every token.
|Band center, kHz|2|4|6|8
|X power|1|1|3|5
|Y power|5|3|1|1
For X the numerator is 2 + 4 + 18 + 40 = 64. Total power is 10, so the center is 6.4 kHz. A low-pass recording can remove precisely the evidence that makes X distinctive.
# Branching tracts
When the velum lowers, the nasal tract can couple to the oral tract. In a nasal consonant a closed oral cavity can act as a side branch. At some frequencies the system transmits little energy, producing an antiresonance. Lateral airflow around the tongue can also create coupled paths and spectral minima. A gap between widely spaced harmonics, by contrast, may simply lack excitation. Compare neighboring frames and source spacing before labeling a spectral dip.`,
      task:'Compute the center for Y. Recompute both after dropping the 8 kHz band. A second pair of tokens has equal centers but different spectral shapes. Construct two such power distributions over the same four bands. Explain why a single measure cannot identify a segment.',
      key:'Y gives 36/10 = 3.6 kHz. Without the top band, X gives 24/5 = 4.8 and Y gives 28/9 ≈ 3.11 kHz. The difference shrinks. Equal weights on the outer bands and equal weights on the inner bands both yield 5 kHz despite entirely different shapes. Duration, transitions and the distribution of energy can still differ.'
    },
    {
      id:'gestures', title:'Overlap and incomplete target attainment',
      lead:'A short vowel has a lower midpoint F2 than a long vowel. Did the speaker select a different target, or run out of time to reach the same one?',
      text:`# A model with a time course
Articulatory gestures overlap. Rounding for a following vowel can begin during a consonant, and an earlier tongue position can influence a later vowel. Call these anticipatory and carryover effects respectively. To distinguish them, vary the preceding and following contexts separately.
Consider a model in which every 20 ms the current value closes half the remaining gap to a fixed F2 target. With an onset of 1000 Hz and target of 2000 Hz, predicted values after 20, 40 and 60 ms are 1500, 1750 and 1875 Hz. A 40 ms vowel reaches its midpoint at 20 ms. A 120 ms vowel reaches it at 60 ms. The predicted midpoint difference is 375 Hz despite identical targets.
# Make the model vulnerable to evidence
The half-gap model makes a stronger prediction than “longer vowels get closer”. Successive changes over equal 20 ms intervals must halve. If an observed trajectory rises by 400, then 400, then 100 Hz, a fixed half-gap rule cannot fit all three increments exactly. Measurement noise and changes in surrounding gestures are possible explanations, but must be evaluated independently.
A normalized time plot compares equivalent fractions of durations. An absolute time plot tests whether trajectories agree at the same elapsed time. Use both before attributing a midpoint difference to a category change.`,
      task:'Repeat the model with onset 1400 Hz and the same target. Compare the two onset conditions after 20 and 60 ms. Give a crossed design that separates preceding context from duration. What observation would challenge the common-target analysis at long durations?',
      key:'The new values are 1700, 1850 and 1925 Hz. The between-context difference contracts from 200 to 50 Hz. Compare both preceding contexts at both durations, holding the following segment and prominence constant. Stable distinct late plateaus after enough time for convergence challenge the specified common-target model. Check whether other gestures or tracking errors could explain the plateaus.'
    },
    {
      id:'perception', title:'Perception study: cues to affricate voicing',
      lead:'If short frication and closure vibration nearly always occur together, ordinary tokens tell us little about how listeners weight the two cues separately.',
      text:`# Cross the cues
An affricate has a closure followed by a fricated release. Imagine a synthetic contrast with two frication durations and two amounts of closure voicing. The table gives responses labeled “voiced” out of 40 judgments per cell. The same eight fictional listeners supplied five judgments per cell. There are no individual records in this summary.
|Frication|No closure voicing|Closure voicing
|Short|22/40|36/40
|Long|4/40|24/40
At short duration, adding closure voicing raises the proportion from 55% to 90%, a 35 percentage point change. At long duration it raises the proportion from 10% to 60%, a 50 point change. The effect of the voicing cue therefore differs by 15 points between duration conditions on the probability scale. An interaction on that scale need not have the same size or even interpretation on another scale.
# Interpret the response
Identification asks which label a listener chooses. Discrimination asks whether stimuli can be told apart. A sharp labeling boundary does not by itself show that listeners cannot hear differences within a category. A forced choice also hides uncertainty and can encourage a response even when the stimulus sounds implausible.
A difference in effect sizes depends on how far each cue was moved. Comparing 10 ms with 90 ms for one cue and 10 ms with 12 ms for another would not yield a general ranking of their importance.`,
      task:'Write a 700-word experimental report. Compare the duration effects at both voicing levels and the marginal effects of each cue with equal cell weights. Evaluate the claim that closure voicing is necessary and sufficient for a voiced response. Explain why 160 responses are not 160 independent listeners. Add a proposed discrimination comparison, without running it.',
      key:'Shortening raises voiced responses by 45 points without vibration and 30 with it. The equal-weight duration effect is 37.5 points. The voicing effect is 42.5 points. Voiced responses occur without vibration, and vibration does not guarantee a voiced response. These observations concern responses, not a deterministic rule in each individual. Repetition within eight listeners creates clustering. Compare discrimination at equal acoustic distances within and across a separately estimated labeling boundary. Report how label bias and stimulus naturalness might affect interpretation.'
    },
    {
      id:'paired', title:'Uncertainty in a repeated-measures design',
      lead:'A difference of 10 ms can be remarkably consistent or depend on one speaker. A mean alone cannot distinguish these cases.',
      text:`# Preserve the pairing
Each row gives one fictional speaker’s mean VOT under two conditions, with equal numbers of tokens. For a within-speaker question, first subtract the baseline from the test value in each row. This removes stable differences in baseline timing from the contrast.
|Speaker|Baseline, ms|Test, ms
|A|12|18
|B|30|38
|C|18|30
|D|45|59
The differences are 6, 8, 12 and 14 ms. Their mean is 10. Subtract 10 from each and square the deviations: 16, 4, 4 and 16. The sample variance divides their sum by n − 1, giving 40/3 square milliseconds. The sample standard deviation is its square root, about 3.65 ms.
# From spread to uncertainty
If speakers are independent draws under the model, the estimated standard error of their mean difference is the sample standard deviation divided by the square root of n. Here it is about 1.83 ms. Under a normal model for independent speaker differences, a two-sided 95% t interval with three degrees of freedom uses a multiplier of 3.182. This gives about 10 ± 5.81 ms. The interval concerns a population mean under assumptions, not the range of individual differences.
With four speakers the distributional assumption is hard to assess. If all speakers read the same two words, a word difference remains confounded with condition. Narrow uncertainty about one contrast cannot rescue the wrong comparison.`,
      task:'Repeat the analysis for differences of 0, 0, 0 and 40 ms. Compute the mean, standard deviation, standard error and model-based interval. Remove the last speaker in both datasets as a sensitivity check. Do not treat removal as a correction.',
      key:'The mean is still 10. Squared deviations total 1200, so the standard deviation is 20 and the standard error is 10 ms. The nominal interval runs from −21.82 to 41.82 ms, but the pattern makes a normal model questionable. Omitting D yields about 8.67 ms in the first set and zero in the second. Report all observations. The second conclusion depends strongly on a single speaker.'
    },
    {
      id:'lexicon', title:'From contextual cues to sound change',
      lead:'An ambiguous sound can favor one word after one context and another word after a different context. Where in the explanation should the context enter?',
      text:`# Two kinds of context
A preceding segment can change the acoustic realization of a stop. A listener who accounts for this influence may interpret an identical transition differently after different segments. A lexical effect concerns which interpretation yields a familiar word. When one interpretation produces a word and the other a nonword, a forced label can reflect a decision preference rather than a change to early auditory encoding.
Consider a constructed identification study. The target interval is identical in all cells. The numbers are percentages of X responses. The preceding context varies between P and Q. The following material makes either X or Y complete a familiar word.
|Preceding context|X gives a word|Y gives a word
|P|80|55
|Q|60|35
Holding the word condition constant, P increases X responses by 20 points. Holding preceding context constant, the X-word condition increases X responses by 25 points. Both contrasts are present. The numbers alone do not locate either effect in the processing sequence.
# A route to change
Suppose rounding before a rounded vowel lowers a consonant’s noise frequencies. If listeners attribute the lowering to the vowel, they may recover the same consonant category. If some learners instead treat the lowering as a property of the consonant, a context-dependent variant could be reanalyzed. This is a possible mechanism, not evidence that a historical change occurred. Evidence of transmission, distribution beyond the conditioning context and dated comparisons would strengthen the account.`,
      task:'Construct a second four-cell table with the same lexical effect in P but no lexical effect in Q. Calculate the interaction. Explain how a mismatch in the acoustic properties of the following material could mimic a lexical effect. Then specify a historical observation that the identification experiment cannot supply.',
      key:'Keep 80 and 55 in P and set both Q values to 50. The lexical contrast differs by 25 points across contexts. If the following material differs systematically in transitions or duration, those cues can shift classification even without word knowledge. A time series showing spread to new contexts across generations would bear on transmission. The response table contains no historical sequence.'
    },
    {
      id:'report', title:'Final project: a contrast under two measurement rules',
      lead:'A laboratory claims that a change in speaking style increases aspiration. Determine how much of its result depends on the definition of release.',
      text:`# Project file
The table contains constructed means in milliseconds. Each speaker produced the same four words once per style. All speakers completed ordinary speech before careful speech. First and last refer to the burst used as the reference for VOT. Both analyses use the same periodic onset in each token. No token was excluded.
|Speaker|Ordinary first|Careful first|Ordinary last|Careful last
|A|20|32|18|24
|B|28|44|25|35
|C|19|27|18|16
|D|33|49|30|40
The instrument sampled at 16 kHz. Annotators located each burst from the waveform and used a 40 ms spectral window to inspect periodicity. The lab also reports a peak in release noise at 9 kHz from the same files. The lab concludes that careful speech necessarily creates a different phonological category.
# Submit a progress note first
Before calculating, state a primary landmark convention, an alternative, the unit of replication and a prediction about the sign of the difference. Write down one result that would change your interpretation. Preserve the note when you revise.`,
      task:`Write 1,800–2,400 words with a reproducible methods section, a table of paired differences, two model-based intervals using section 9 and a comparison of the landmark effects. Identify the speaker whose direction changes. Explain how to audit the spectral claim and the onset timing. Use your section 3 lab to explain the window choice.
Evaluate the causal and phonological claims separately. Propose a better comparison and a perception test drawing on section 8. End with an explicit list of information not available from the means. Use only this project file.`,
      key:`# Numerical checks
First-burst differences are 12, 16, 8 and 16 ms. Mean 13, squared deviations 44, standard error √(44/3)/2 ≈ 1.915. The approximate interval is 6.91 to 19.09 ms. Last-burst differences are 6, 10, −2 and 10. Mean 6, squared deviations 96, standard error √32/2 ≈ 2.828. The interval is −3.00 to 15.00 ms. C reverses. The difference between estimates is 7 ms. The paired changes in the effect are 6, 6, 10 and 6 ms. A difference in whether intervals cross zero is not itself a test of the difference between conventions.
# Interpretation
The wider span between first and last bursts in careful speech contributes to the first-burst effect. The data cannot establish which event listeners use. At 16 kHz, 9 kHz lies beyond Nyquist. Check the file history and frequency scale. A 40 ms window has 25 Hz spacing but can straddle voicing onset. Inspect individual cycles on the waveform and compare a shorter window. Timing precision is not the reciprocal of bin spacing alone.
Order is confounded with style. Counterbalance order and match rate, place and vowel where appropriate to the question. Vary burst spacing and periodic onset independently in a proposed identification task. A shift of a continuous measure does not establish a new lexical contrast. Individual trajectories, within-speaker variance, item effects and annotation agreement cannot be recovered from these means.
# Review before export
Allow four points each for landmark definitions, paired arithmetic, signal audit, competing explanations and the proposed test. Give full credit only where another analyst could repeat the operation or identify the prediction that could fail. Revise any passage that treats a four-speaker interval as a property of every speaker.`
    }
  ]
};

function spectrumLab() {
  const signals = {
    pair:[[500,1],[550,0.7]],
    single:[[525,1]],
    complex:[[400,0.35],[500,1],[600,0.6]]
  };
  return {
    html:`<figure id="spectrum"><figcaption>Magnitude spectrum · 0–1000 Hz</figcaption>
      <label>Signal <select id="components"><option value="pair">Tone pair</option><option value="single">Single tone</option><option value="complex">Harmonic complex</option></select></label>
      <label>Window (ms) <select id="durationMs"><option>100</option><option>20</option><option>10</option></select></label>
      <label>Weighting <select id="taper"><option>Rectangular</option><option>Hann</option></select></label>
      <svg viewBox="0 0 480 228" role="img" aria-label="Magnitude in decibels relative to maximum, by frequency in hertz"></svg>
      <p role="status"></p><label>Inspect frequency bin <input type="range" min="0" value="0" step="1"></label><output></output></figure>`,
    start(root) {
      const lab = root.querySelector('#spectrum');
      const slider = lab.querySelector('input');
      const tau = 2*Math.PI;
      function update() {
        const tones = signals[lab.querySelector('#components').value];
        const n = 8 * Number(lab.querySelector('#durationMs').value);
        const step = 8000/n;
        const hann = lab.querySelector('#taper').value === 'Hann';
        const samples = Array.from({length:n},(_,i)=>{
          const weight = hann ? (1-Math.cos(tau*i/n))/2 : 1;
          return weight * tones.reduce((sum,[f,a])=>sum+a*Math.cos(tau*f*i/8000),0);
        });
        const amplitudes = Array.from({length:n/8+1},(_,k)=>{
          let real=0, imag=0;
          for (let i=0;i<n;i++) {
            const phase = tau*k*i/n;
            real += samples[i]*Math.cos(phase);
            imag -= samples[i]*Math.sin(phase);
          }
          return Math.hypot(real,imag);
        });
        const max = Math.max(...amplitudes);
        const db = amplitudes.map(a=>20*Math.log10(Math.max(0.001,a/max)));
        const peaks = [];
        const points = db.map((v,k)=>{
          if (v > -40 && v > db[k-1] && v > db[k+1]) peaks.push(k*step);
          return `${44+0.4*k*step},${18-2.8*v}`;
        });
        lab.querySelector('svg').innerHTML = `<g fill="currentColor" font-size="16">
          ${[0,20,40,60].map(d=>`<text x="6" y="${23+d*2.8}">${-d}</text><path d="M44 ${18+d*2.8}h400" stroke="currentColor" opacity=".22"/>`).join('')}
          ${[0,250,500,750,1000].map(f=>`<text text-anchor="middle" x="${44+0.4*f}" y="212">${f}</text>`).join('')}
          <polyline fill="none" stroke="currentColor" stroke-width="2" points="${points.join(' ')}"/></g>`;
        lab.querySelector('p').textContent = `Spacing: ${step} Hz. Peaks: ${peaks.join(', ') || 'none'}${peaks.length ? ' Hz' : ''}.`;
        slider.max = db.length-1;
        slider.value = amplitudes.indexOf(max);
        slider.oninput = () => {
          const v = db[slider.value];
          lab.querySelector('output').textContent = `${slider.value*step} Hz: ${v.toFixed(1)} dB${v === -60 ? ' or lower' : ''}`;
        };
        slider.oninput();
      }
      lab.querySelectorAll('select').forEach(el=>el.onchange=update);
      update();
    }
  };
}
