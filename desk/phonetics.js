const phoneticsModule = {
  id: 'LING-102', title: 'Phonetics and Transcription',
  goal: 'Describe a speech gesture, predict its acoustic consequences and defend a transcription against alternatives.',
  entry: 'Review chapter 3 of Foundations. Use one section per study session. Keep two records: what you observed and what you inferred. Revisit your first transcription after the laboratory work. The exercises use your own speech and constructed signals. They cannot certify production accuracy.',
  sources: `<p>Read <a href="https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/part/3-phonetics/">Anderson et al., Essentials of Linguistics, chapter 3</a> for articulatory terminology. For reference recordings, use the <a href="https://www.internationalphoneticassociation.org/content/ipa-chart">International Phonetic Association chart</a> and its audio resources. These external references require internet access.</p>
    <p>Further reading: Rogers, The Sounds of Language (2000), chapters 1–4 and 7–14. Lisker and Abramson (1964), A Cross-Language Study of Voicing in Initial Stops, Word 20, 384–422. The exercises are original, not UCL assessments.</p>`,
  units: [
    {
      id:'tract', title:'From airflow to articulation',
      lead:'Hold [m] briefly and release it into [a]. Which closure opens? Which passage normally closes? The answer involves more than the lips.',
      text:`# Two valves and a source
In ordinary speech the lungs supply outward air pressure. The larynx sits above the trachea. Its vocal folds can vibrate as air flows through the glottis, the space between them. Farther along, the soft palate or velum can close against the pharyngeal wall to separate the nose from the oral airflow. The lips can stop the oral stream independently. During [m] the oral exit is shut but the nasal passage is open. For an oral [a] the oral exit opens and the velum normally rises.
Try [ma] and [ba] at a comfortable volume. The closure for [b] can build pressure behind the lips. During [m], air can escape through the nose. Both may involve vocal fold vibration, but a bilabial closure alone cannot tell you which you heard. Place constrains the possibilities without determining the manner.
# Active and passive articulators
In [f], the lower lip approaches the upper incisors. In [s], the tongue blade typically creates a narrow channel close to the alveolar ridge. The channel directs a jet toward the teeth. The passive articulator names a target region. The active articulator moves toward it. In [k], the tongue dorsum approaches the velum. This use of the velum as a contact surface differs from its role in opening or closing the nasal passage.
A single symbol can hide continuous adjustment. Alternate key and coo. The tongue body can contact the roof farther forward before the front vowel. Overlap between gestures is coarticulation. The following vowel can influence the preceding closure before the vowel becomes audible.`,
      task:'Describe three successive intervals in [amba]: the sustained nasal, the transition to the oral stop and the following vowel. Keep lip aperture, nasal passage and voicing in separate columns. What can a silent frontal video of the lips establish?',
      key:'The lips close for [m] and stay closed into [b]. The nasal passage closes during the transition to the oral stop. Lip release begins the vowel interval. Expect vibration in [m] and [a], with possible weakening during pressure buildup in the stop. A frontal view can support the shared closure and release, but cannot show the timing of velum movement or vibration.'
    },
    {
      id:'english', title:'Transcription as a record of evidence',
      lead:'In a common English pronunciation, the vowel in bead lasts longer than the vowel in beat. Length alone does not identify the vowel category.',
      text:`# Establish a reference variety
The following working system represents a rhotic North American variety with distinct vowels in cot and caught. Your speech may have a merger there. Document differences rather than overwriting them. The following rows give lexical anchors, not universal correspondences between letters and sounds.
|High or near high|Mid or central|Low or near low
|fleece [i]|dress [ɛ]|trap [æ]
|kit [ɪ]|strut [ʌ]|lot [ɑ]
|goose [u]|thought [ɔ]|price [aɪ]
|foot [ʊ]|about [ə] initially|mouth [aʊ]
The last two entries on the right are trajectories. Write both qualities in the same syllable. For this exercise use [eɪ] in face and [oʊ] in goat. Write [ɹ] for the English approximant rather than [r], the IPA trill. The symbol [j] represents the onset of yes. A spelling j often represents [dʒ].
# A reproducible first pass
Read a word once in a short carrier such as Say ___ again. Cover the spelling. Mark the strongest syllable before writing consonants. Identify each vowel nucleus and then work outwards. Read the result back and compare it with what you produced. Keep a question mark in your notes beside uncertain decisions.
For paper a possible broad transcription is [ˈpeɪpɚ]. The final symbol denotes a rhotic central vowel. The mark before [p] belongs to the whole stressed syllable. A more detailed account may include aspiration on the initial stop. Do not introduce detail simply because a dictionary predicts it. State whether you transcribed an observed production or supplied an expected form.`,
      task:'Write broad forms for cheap, judge, yes, rough, choice, coat, bird and enough. Identify one affricate, one approximant and one unstressed vowel in the set. Then repeat in a carrier. If you change a symbol, explain what observation changed your mind.',
      key:'Reference forms: [tʃip], [dʒʌdʒ], [jɛs], [ɹʌf], [tʃɔɪs], [koʊt], [bɝd], [əˈnʌf]. The onset of cheap is an affricate. The onset of yes is an approximant. The first vowel of enough is unstressed and can also have a higher quality. A documented difference of accent is not an error in observation.'
    },
    {
      id:'detail', title:'Broad and narrow transcription',
      lead:'A student writes the same initial consonant for the stressed syllable in attack and the stop in stack. Is this a mistake? First specify the purpose of the transcription.',
      text:`# Choosing a level
Slashes enclose a phonological representation. Brackets enclose phonetic detail at whatever resolution the task needs. A broad phonetic transcription can ignore predictable variation without claiming that it does not occur. A narrow transcription commits you to more observations. It is useful when the research question concerns exactly that variation.
Compare [əˈtʰæk] with [stæk]. The [ʰ] signals aspiration. In many North American varieties, the medial consonant in city can be a short tongue contact [ɾ], a tap. This can also occur in words spelled with d. Similarity of sound in a particular environment does not imply loss of the contrast in all environments. Initial tie and die still differ.
# Overlap and boundaries
A tilde over a vowel indicates nasalization. In [mæ̃n] the velum can lower while the vowel is still underway. This is consistent with anticipation of the nasal. A small raised corner [t̚] marks no audible release. Hearing no burst is not the same as demonstrating no closure. In button a possible realization has a syllabic nasal [n̩]. The vertical mark below the nasal identifies it as the syllable nucleus.
Transcribe one utterance twice, first for lexical identity and then for a specific timing question. In the second pass, identify which symbols correspond to observations you could verify, such as a closure interval, and which summarize a category inferred from context.`,
      task:'Compare the proposed records [pɪn], [pʰɪ̃n] and /pɪn/. State which can answer a question about anticipatory nasalization. Give a control word and one confound. Then explain why the absence of a tilde in the first record is inconclusive.',
      key:'Only the second record positively marks nasalization. It is consistent with, but does not prove, anticipation. Compare pit in a matched carrier, with vowel, onset and stress held as constant as possible. The change of coda can change vowel duration too. A broad record can omit nasalization by convention. The phonological form need not encode predictable phonetic overlap.'
    },
    {
      id:'places', title:'Coronal and dorsal contrasts',
      lead:'Two closures can touch nearly the same part of the palate yet involve different parts of the tongue. A place label is often only the beginning of the description.',
      text:`# The tongue as several articulators
The apex is the tip, the blade lies just behind it, and the dorsum forms much of the tongue body. A dental stop [t̪] involves a contact near the teeth. An alveolar [t] has contact around the ridge. A retroflex [ʈ] typically uses a retracted apex and contact farther back. Exact articulations vary across languages. The symbol alone cannot show the size or duration of the contact.
Beyond the coronal series, [c] represents a voiceless palatal stop with the tongue body at the hard palate. [k] is velar. [q] is uvular, farther back. The printed c is not a convention for the English spelling of cat. Compare matched sequences [aca], [aka], [aqa] in a reference recording. Use neighboring vowel changes as cues, but do not classify a stop solely from a single vowel quality.
# Central and lateral airflow
In [l] the tongue makes a central contact while air escapes along one or both sides. In [ɬ] a narrow lateral path produces friction and there is no ordinary voicing. A trill [r] uses aerodynamic conditions that sustain repeated contacts. A tap [ɾ] normally has one brief contact. An approximant [ɹ] need not make a complete contact. The shared letter r in everyday spelling does not make these the same gesture.
# Listening protocol
Choose three unfamiliar consonants from the linked reference chart. Listen once with labels visible. Replay in a different order with labels concealed if the player permits. Write the observed cue before the symbol. Compare your production with the recordings. Treat self-ratings as provisional.`,
      task:'A constructed sample contains [ta], [t̪a], [ʈa], [ka] and [qa] with different meanings. Classify the first three against the last two by active articulator. Design two confusion sets for listening practice and say which cue each set isolates. What additional evidence would support a claim that [ʈ] always involves a curled tip?',
      key:'The first three are coronal and the last two dorsal. A dental versus alveolar stop pair targets contact location within the coronals. The velar versus uvular pair targets dorsal location. Hold vowel, speaker and rate constant first. Acoustic evidence by itself cannot establish a specific tongue shape. Imaging or direct articulatory measurements across tokens and speakers could test a restricted claim, not an unrestricted universal.'
    },
    {
      id:'vowels', title:'Vowel quality and secondary gestures',
      lead:'Lip rounding and tongue position both change the spectrum. A low second formant does not tell you which articulator moved.',
      text:`# Separate dimensions
Sustain [i]. Round the lips while attempting to keep the tongue body still. The result should approach [y], a close front rounded vowel. Compare [u], which is close back rounded. To approach [ɯ], unround a back [u]. In practice, moving the lips alone is difficult. State the intended manipulation and the possible movement you could not control.
At close-mid height, [e] and [ø] illustrate a front rounding contrast. At open-mid height, compare [ɛ] and [œ]. These IPA reference qualities define comparison points, not promises that every language with a symbol such as /e/ has the identical phonetic value. Look for differences within a speaker before comparing absolute values between speakers.
# Resonance and interpretation
The following invented measurements in Hz come from one model speaker. F1 generally increases as the vowel opens. All else equal, fronting tends to raise F2 and lip rounding tends to lower it. Neither tendency is a one-to-one inverse mapping from a spectrum to an articulatory shape.
|Token|F1|F2
|A|290|2450
|B|300|1950
|C|310|850
|D|730|1350
A plausible analysis places A high and front, B high with rounding or some retraction, C high and back, and D lower. If the speaker independently confirmed the same tongue position for A and B, the case for a lip effect would become stronger. The F2 difference between A and B is 500 Hz. It is not a measure of tongue travel.
# Secondary articulation
A consonant can have a main constriction and a secondary gesture. [kʷ] indicates rounding during a velar stop. [tʲ] indicates palatalization. The raised symbol describes overlapping gestures. In a sequence [tj], the approximant can have an independent timing interval. A slow pronunciation and patterns across related forms can help distinguish the analyses.`,
      task:'Sketch A–D on axes with low F1 at the top and high F2 on the left. Predict the main acoustic change from [i] to [y] and from [i] to [ɛ]. Explain how changing speakers midway would weaken each inference.',
      key:'A is upper left, B lies to its right at similar height, C is upper right and D is lower between B and C on F2. Expect a fall in F2 with rounding, and a rise in F1 with opening. Differences in tract dimensions, habitual settings and vowel targets can shift frequencies between speakers independently of the manipulation.'
    },
    {
      id:'vot', title:'Laboratory: voice onset time',
      lead:'The release of a stop and the onset of voicing are separate events. A measurement must specify both landmarks.',
      text:`# A signed duration
Voice onset time (VOT) equals the time at which sustained voicing begins minus the stop release time. A negative value marks voicing that begins before release. A small positive value marks short lag. A longer delay can contain aspiration. No single millisecond boundary identifies the same categories in all languages.
Suppose release is at sample 3200 and steady pulses begin at sample 3920. At 16000 samples per second the delay is 720/16000 seconds, or 45 ms. Report the sampling rate and your choice of landmarks. A 45 ms estimate is not a property of the printed letter.
# Marking the signal
The constructed waveform below has a brief release transient, an irregular interval and a sustained periodic interval. Move the two markers to the events. The axis spans 0 to 160 ms. The burst is brief, so do not use the largest later peak as a proxy for release. The result below the plot reports your estimate, not a reference value.
When a real token contains multiple releases, specify which release you used. Where prevoicing continues from a previous vowel, a new onset may not be identifiable. Mark the token as uncertain rather than forcing a convenient zero.`,
      lab: votLab(),
      task:'Estimate the VOT of the display. Next calculate VOT for three tokens with (release, onset) times in ms of (120, 65), (205, 218) and (358, 426). If you place every release 4 ms later, how does the distribution shift? Describe a reproducibility check.',
      key:'The display sets release at 32 ms and regular pulses at 92 ms, giving +60 ms. Small differences are expected when locating the first cycle. The supplied tokens yield −55, +13 and +68 ms. Later release labels reduce each estimate by 4 ms. The spread and ranking remain unchanged. Hide the first labels, remeasure in a different order and report signed and absolute discrepancies.'
    },
    {
      id:'spectrum', title:'Reading a spectrogram',
      lead:'A waveform plots amplitude against time. A spectrogram asks which frequencies contribute energy during each short interval.',
      text:`# Choose a window
A spectrum plots energy by frequency over one analysis window. Sliding the window in small steps yields a spectrogram. Time runs left to right, frequency rises vertically, and dark regions on a conventional grayscale display mark stronger energy. Changing the display range can make a weak event disappear without changing the signal.
A short window separates events close in time but spreads narrow frequency components. A longer window separates close frequencies better while pooling events over more time. At 100 Hz a cycle lasts 10 ms. A 5 ms window contains only half a cycle. A 40 ms window contains four. A long window can help identify harmonic spacing but can smear a brief release.
# Source and filter
Equally spaced horizontal lines in a sustained voiced interval often correspond to harmonics. Adjacent lines at 600, 720, 840 and 960 Hz suggest a fundamental of 120 Hz. Broad concentrations of energy around certain harmonics can indicate formants. The strongest visible harmonic is not necessarily the fundamental. During a pitch change, individual harmonics can move through a relatively stable resonance.
# Segment boundaries
A constructed interval begins with weak energy, followed by a vertical transient, diffuse high-frequency energy and then a periodic portion with clear bands. A stop followed by aspiration and a vowel is plausible. To distinguish aspiration from a following fricative, inspect the duration and concentration of the noise, compare similar tokens and consider a cluster analysis. Acoustic landmarks do not guarantee phonological boundaries.
For practice in Praat, open a recording of your own voice and choose View and Edit. Select part of a sustained vowel. Compare spectrogram window lengths near 0.005 and 0.040 seconds. Record settings and the direction of the visible change. Use the numerical example below if recording is impractical.`,
      task:'A vowel has resolved lines at 900, 1050 and 1200 Hz. Energy is concentrated near 450 and 2100 Hz. Estimate F0, F1 and F2. How many cycles fit a 40 ms window? If F0 doubles with no change to the vocal tract, which visible features should change? Why can a formant tracker still move?',
      key:'Spacing suggests F0 of 150 Hz. The two envelopes suggest F1 near 450 Hz and F2 near 2100 Hz. Six cycles fit 40 ms. Doubling F0 makes harmonic spacing 300 Hz. The resonances need not move, but the sparser spectrum samples the filter less densely. An estimated formant can shift even with a stable tract.'
    },
    {
      id:'air', title:'Airstream mechanisms',
      lead:'A stop specifies a constriction. It does not by itself specify what creates the pressure difference across that constriction.',
      text:`# Initiator and direction
Pulmonic egressive sounds use air driven outward from the lungs. Glottalic mechanisms exploit larynx movement and a constricted glottis. Lingual mechanisms use a cavity between two oral closures. Separate the source of the pressure difference from the place where the audible release occurs.
In a canonical ejective [kʼ], a velar closure and a glottal closure trap air. Raising the larynx reduces cavity volume. The oral release lets compressed air escape. The apostrophe-like mark distinguishes this from an aspirated pulmonic [kʰ]. A strong burst alone is insufficient evidence for an ejective.
For an implosive such as [ɓ], lowering the larynx during closure can reduce oral pressure. Many implosives maintain voicing and need not show strong inward flow at the lips. A sealed piston analogy captures part of the mechanism but misses continuing airflow through vibrating folds.
# Two oral closures
For a click, a back closure and a more anterior contact enclose a cavity. Expansion reduces its pressure. Release of the forward closure allows air inward. The symbol [ǀ] marks a dental click and [ǁ] a lateral click. Accompanying gestures, including voicing or nasality, can distinguish additional sounds. The click symbol alone does not specify every property of the accompaniment.
A useful record distinguishes which closures coexist, which cavity changes volume, the direction of pressure change and which contact releases first. Use reference recordings to compare sounds. A written label does not establish that you can produce a contrast.`,
      task:'Compare [k], [kʼ], [ɓ] and [ǀ] along the four dimensions above. A recording has a sharp transient. Give two possible mechanisms and name a measurement that would help separate them.',
      key:'Pulmonic [k] has a velar closure with pressure driven by the lungs. Ejective [kʼ] adds glottal closure and compresses the intervening air before oral release. [ɓ] has bilabial closure with downward larynx movement and often voicing. [ǀ] releases a dental contact after cavity expansion while a posterior closure still holds. A pulmonic and an ejective stop can both have sharp bursts. Synchronized larynx motion and pressure evidence would be more decisive than the transient alone.'
    },
    {
      id:'prosody', title:'Phonation, tone and duration',
      lead:'A pitch rise can be part of a word, part of a phrase, or both. A line on a pitch display cannot decide the linguistic analysis.',
      text:`# Phonation
Modal voice is a useful reference setting for ordinary periodic vibration. Breathy voice often combines periodic energy with audible airflow noise. Creaky voice can involve irregular pulses and strong constriction. The marks [a̤] and [a̰] distinguish breathy and creaky qualities. Frequency trackers sometimes interpret alternating strong and weak pulses as a period twice as long. An abrupt downward jump can be an analysis error rather than a change in intended pitch.
# Relative pitch
Tone can distinguish lexical items or grammatical forms. Intonation concerns patterns associated with larger stretches such as phrases. A tone language can also have intonation. Relative levels matter. A speaker with a high baseline can produce a low tone at a higher frequency than another speaker’s high tone.
Use a ratio to compare intervals. A doubling of frequency is one octave or 12 semitones. The interval in semitones equals 12 times the base-two logarithm of the final frequency divided by the initial frequency. A rise from 100 to 150 Hz and a rise from 200 to 300 Hz both span roughly seven semitones. Their absolute changes differ.
# Duration
Length can distinguish words. It also varies with speech rate, surrounding consonants, prominence and phrase position. A long vowel mark [ː] without a unit of time expresses a category or relative judgment. Report milliseconds separately. If all examples of one candidate category occur phrase-finally, the duration comparison cannot distinguish lexical length from final lengthening.`,
      task:'Constructed records A: word X 110→165 Hz, Y 160→120 Hz. B: X 180→270 Hz, Y 240→180 Hz. Compare directions and ratios. Give a crossed design for separating lexical tone from questions versus statements. Add a control for duration.',
      key:'X rises by a factor of 1.5 in both speakers. Y falls to 0.75 of its starting frequency. Recordings of X and Y in both questions and statements for each speaker would separate the factors better than X only in questions. Hold segmental material, phrase position and rate comparable. A persistent word difference within sentence types would support a lexical contribution.'
    },
    {
      id:'inventory', title:'From phones to inventories',
      lead:'Two researchers can count different numbers of consonants in the same recordings. The disagreement can concern analysis rather than hearing.',
      text:`# From tokens to categories
A phonetic inventory states which phones you observed under specified conditions. A phonemic inventory proposes contrastive categories. Count a repeated token once when listing types. Keep a separate frequency list so a rare item does not disappear. Spellings do not settle whether an affricate patterns as a unit or a sequence.
Suppose a constructed sample contains [pa] leaf, [ba] ash, [ta] cup, [ka] bowl, [pʰi] path, [tʰi] rope and [kʰi] gate. The first four support contrasts before [a]. Aspiration accompanies every observed voiceless stop before [i]. The sample gives no [pi] with a different meaning from [pʰi]. Treating aspiration as predictable is economical but tentative. The sample also lacks [bi]. A gap does not mean that form is impossible.
# Sampling and comparison
To compare inventories across languages, first use comparable criteria for loanwords, marginal phones, geminates and relation to dialect. An inventory from a single word list and one from a decade of documentation differ in opportunity to detect rare contrasts. A sample with ten closely related varieties is not equivalent to ten independent histories.
The following assessment tests the reasoning behind a transcription. It does not replace listening to an unfamiliar speaker. For a separate oral portfolio, use trusted recordings linked in the course references. Transcribe before looking at labels. Retain a list of recurring confusions. Ask a competent listener to evaluate a sample of your own productions if one is available.`,
      task:`# Final practical
Submit a short report. List the consonant phones in the sample. Give the smallest provisional inventory supported by the contrasts before [a]. State a rule and three further observations that could force revision. Now add [pi] fish alongside [pʰi] path. What changes and what remains open?
# Measurement appendix
For two tokens of the new contrast, release samples are 2400 and 3200. Onset samples are 2592 and 4352 at 16 kHz. Calculate VOT. A second annotator places the second onset 80 samples earlier. Report the effect. Explain why two tokens cannot establish a population boundary.
# Oral portfolio
Describe one reproducible listening or production error and a targeted comparison. Separate self-assessment from independent feedback.`,
      key:`The observed phones are [p b t k pʰ tʰ kʰ]. The set /p b t k/ suffices provisionally for the initial consonants. Aspirate voiceless stops before [i] in the sample. An aspirated stop before [a], an unaspirated voiceless stop before [i], or variation conditioned by stress rather than vowel would challenge that rule. The added minimal pair supports a contrast for the labials under matched conditions. It does not establish equivalent pairs for the other places.
VOT is 192/16000 seconds = 12 ms and 1152/16000 seconds = 72 ms. The revision subtracts 5 ms, leaving 67 ms. One token per category cannot estimate within-category spread, effects of rate or between-speaker differences.
Assess the report separately for transcription consistency, interpretation of contrasts, measurement accuracy and limits on inference. Revise each claim that lacks a cited form or calculation. For the oral portfolio, an example would be repeated confusion of [y] and [u] followed by contrasting [i y u] from one reference speaker. This is a practice protocol, not evidence that you performed it.`
    }
  ]
};

function votLab() {
  return {
    html:`<figure><canvas width="960" height="250" style="width:100%" aria-label="Constructed waveform. A short burst near 30 ms gives way to low-amplitude noise. Stable pulses begin just past 90 ms."></canvas>
      <label>Release (ms)<input id="burst" type="range" min="0" max="160" value="15"></label>
      <label>Voicing onset (ms)<input id="onset" type="range" min="0" max="160" value="115"></label>
      <output aria-live="polite"></output></figure>`,
    start(root) {
      const ctx = root.querySelector('canvas').getContext('2d');
      const burst = root.querySelector('#burst'), onset = root.querySelector('#onset');
      function draw() {
        ctx.clearRect(0,0,960,250);
        ctx.font = '24px Georgia';
        ctx.fillStyle = ctx.strokeStyle = '#173e34';
        for (let t=0;t<=160;t+=20) ctx.fillText(t, Math.min(914,t*6),240);
        ctx.beginPath();
        for (let x=0;x<960;x++) {
          const t=x/6;
          const y=t<32?0:t<34?88*Math.sin(x*2):t<92?12*Math.sin(x*x):68*Math.sin((t-92)*Math.PI/4);
          ctx.lineTo(x,108-y);
        }
        ctx.stroke();
        ctx.fillStyle='#963f1a';
        for (const field of [burst,onset]) ctx.fillRect(field.value*6-2,0,4,215);
        root.querySelector('output').textContent=`${onset.value} − ${burst.value} = ${onset.value-burst.value} ms VOT`;
      }
      burst.oninput = onset.oninput = draw;
      draw();
    }
  };
}
