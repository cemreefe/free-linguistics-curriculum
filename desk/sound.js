const sound = [
  {
    id: 'phonetics', title: 'Phonetics', sessions: '5–7',
    lead: 'Say the last sound of leaf and hold it. Now do the same with leave. Keep the lower lip in place as you switch between them. What else has to change?',
    reading: `
# From movement to sound
Phonetics studies how people produce, transmit and perceive speech. To describe an unfamiliar sound, start with an action that another person can try to reproduce. For [f] in leaf, air from the lungs passes through a narrow gap between the lower lip and the upper teeth. Turbulent air makes a sustained noise. For [v] in leave, a similar constriction accompanies vibration of the vocal folds in the larynx. You may feel the vibration if you rest a fingertip lightly against your throat.
The International Phonetic Alphabet (IPA) gives us symbols for describing pronunciation. Square brackets enclose a phonetic transcription. Each symbol stands for a sound, not a spelling. Compare phone [foʊn] with foam [foʊm] in one North American pronunciation. The first two letters of phone represent one sound. Conversely, the last letter of box represents two consonants, [ks].
A transcription is a claim about a particular pronunciation. A broad transcription leaves out detail. A narrow one can use extra marks called diacritics. For instance, [pʰ] records the puff of air after release in a typical pronunciation of pin. The superscript does not represent another syllable. You can use a broad transcription for comparing words even if you need a narrower one to investigate that puff.
# Three coordinates for consonants
Place describes where air meets a constriction. Move from the lips toward the throat. Bring both lips together for a bilabial sound. For an alveolar sound, raise the tongue tip or blade to the ridge just behind the upper teeth. For a velar sound, raise the back of the tongue toward the soft palate. Hold the last sound of sing to locate that contact. In the pronunciation [sɪŋ], you do not release a separate [ɡ].
Manner describes how air moves. For an oral stop, close the oral tract completely and block the passage to the nose. Pressure builds behind the closure. A fricative keeps a narrow channel open. For a nasal, maintain an oral closure but lower the soft palate so that air escapes through the nose. Compare the beginning of buy with the beginning of my. The lips alone give a poor account of the difference.
Voicing concerns vocal fold vibration. In the following chart, paired symbols give the conventional voiceless and voiced categories in that order. The timing of vibration varies by language and position. An English sound classified as voiced need not vibrate throughout its closure.
|Place|Stop|Fricative|Nasal
|Bilabial|p b|—|m
|Labiodental|—|f v|—
|Dental|—|θ ð|—
|Alveolar|t d|s z|n
|Postalveolar|—|ʃ ʒ|—
|Velar|k ɡ|—|ŋ
This is a selection for English, not an inventory of possible human sounds. Compare thin [θɪn] with then [ðɛn]. Both initial sounds are dental fricatives. Compare ship [ʃɪp] with sip [sɪp]. The first constriction in ship lies further back. In chip [tʃɪp] a closure opens into friction. This coordinated sequence is an affricate, often written [t͡ʃ].
# Vowels and the shape of the vocal tract
A vowel has no complete closure or narrow channel that produces sustained friction. Compare the vowels in bead [bid], bed [bɛd] and bad [bæd]. Try holding each one. The tongue body moves lower and the jaw generally opens. Now compare bead with food [fud]. In the conventional description of [u], the tongue body is high and back and the lips are rounded. Many English speakers produce a more fronted vowel in food.
!vowels
Vowels can also change quality within a syllable. In [aɪ] in my, the tongue moves toward a higher front position. This is a diphthong. In the first syllable of about [əˈbaʊt], an unstressed central vowel, schwa [ə], precedes the stressed syllable. The mark [ˈ] appears before the stressed syllable, not necessarily before its vowel.
# From a signal to an inference
Voiced speech often has a repeating pattern. If ten cycles take 0.05 seconds, the frequency is 10 divided by 0.05, or 200 cycles per second (200 Hz). This fundamental frequency is a major cue to pitch. It is not the same as the frequencies at which the vocal tract resonates. Those resonances produce bands of energy called formants.
For one speaker, higher vowels generally have a lower first formant (F1). Front vowels generally have a higher second formant (F2) than comparable back vowels. Lip rounding can lower F2 too. The synthetic examples below keep the source pitch fixed while the resonances change. They illustrate a principle, not a pronunciation standard. Listen at low volume.
!audio
Compare A and B first. The first resonance rises while the second remains fixed. This suggests a move toward a lower vowel. Compare A and C. An F2 difference alone does not tell you how much of the change came from tongue position and how much from the lips. A measurement constrains the explanation without uniquely identifying the gesture.
# A transcription procedure
Say sheep slowly. Identify the initial sustained noise, the vowel and the final closure. Choose [ʃ] rather than [s] by comparing sheep with seep. Choose [i] rather than [ɪ] by comparing sheep with ship. Record [ʃip]. Only then compare your result with the spelling. The double e supplies no reason to insert a second vowel.`,
    checks: [
      ['Which coordinate distinguishes [m] from [n]?', 'Place', 'Voicing', 0, 'Both are voiced nasals. The closure moves from the lips to the alveolar ridge.'],
      ['Which broad transcription starts with a voiced dental fricative?', '[θɪn]', '[ðɛn]', 1, 'The IPA symbol [ð] denotes the voiced member of this dental pair.'],
      ['A sample has 12 cycles in 0.06 seconds. What is its fundamental frequency?', '200 Hz', '720 Hz', 0, 'Divide the number of cycles by the time in seconds.']
    ],
    prompt: 'Transcribe fish, fin, shin and sing for the example accent. Describe every consonant by place, manner and voicing. Which comparison isolates a place difference alone? Explain why spelling is insufficient. Then predict the direction of the F1 difference between [i] and [æ] for the same speaker.',
    answer: 'Fish [fɪʃ], fin [fɪn], shin [ʃɪn], sing [sɪŋ]. The voiceless fricatives are labiodental [f], postalveolar [ʃ] and alveolar [s]. The voiced nasals are alveolar [n] and velar [ŋ]. Fin and shin differ only in the place of the initial fricative. Fish and fin change several properties of the last consonant. The digraphs sh and ng each represent one consonant here. Expect lower F1 for high [i] than for low [æ]. If your pronunciation differs, distinguish your own transcription from this reference accent.',
    source: 'Ladefoged and Johnson, A Course in Phonetics, 7th ed., chapters 1–3 and 8. International Phonetic Association, Handbook of the IPA (1999), part 1.'
  },
  {
    id: 'phonology', title: 'Phonology', sessions: '8–10',
    lead: 'Hold a slip of paper in front of your mouth. Say pin, then spin. Many English speakers move the paper further at the release of the first p. Why do both words still seem to contain the same consonant?',
    reading: `
# Contrast and distribution
A phone is a speech sound described in phonetic terms. A phoneme is a contrastive category in an analysis of a language. We write [pʰ] for a particular aspirated phone and /p/ for a proposed phoneme. To argue for two phonemes, look for a difference that can signal a difference in meaning when everything else stays the same.
In English, pin and bin constitute a minimal pair. Their initial sounds occur before the same vowel and the same final consonant. The contrast between /p/ and /b/ distinguishes the two words. A minimal pair is strong evidence for a contrast. Failure to find one in a small word list is not evidence that no contrast exists.
Compare the following typical pronunciations. The mark [ʰ] indicates a delay between release and the onset of regular voicing, with audible airflow. All the examples have one stressed syllable.
|After silence|After [s]
|pin [pʰɪn]|spin [spɪn]
|top [tʰɑp]|stop [stɑp]
|kin [kʰɪn]|skin [skɪn]
Within this sample, the environments for aspirated and unaspirated initial-series stops do not overlap. We call this complementary distribution. The sounds are also phonetically similar. We can treat them as context-dependent realizations, or allophones, of the same phonemes. The regularity extends to a natural class: the voiceless oral stops [p t k] share properties despite their different places.
The six words alone cannot distinguish a rule about word beginnings from one about stressed syllables. Consider the aspirated stop in the second syllable of attack [əˈtʰæk]. The word has already begun. A better first approximation is to aspirate a voiceless stop that starts a stressed syllable. In spin, [s] starts the syllable. This rule does not describe every degree of aspiration in every accent.
# From alternations to rules
An alternation occurs when the same meaningful unit has different pronunciations in different contexts. Compare these regular English plurals. Read the rightmost sound of the singular, not its last letter.
|Singular|Plural|Added material
|cap [kæp]|caps [kæps]|[s]
|cliff [klɪf]|cliffs [klɪfs]|[s]
|cab [kæb]|cabs [kæbz]|[z]
|key [ki]|keys [kiz]|[z]
|bus [bʌs]|buses [bʌsɪz]|[ɪz]
|dish [dɪʃ]|dishes [dɪʃɪz]|[ɪz]
A rule based only on voicing predicts [s] for both cap and bus. It fails for bus. The ending after a sibilant contains an extra vowel in this variety. Sibilants include [s z ʃ ʒ tʃ dʒ]. Their prominent high-frequency noise distinguishes them from other consonants such as [f].
One analysis starts with underlying /z/. First insert [ɪ] between a sibilant and the suffix. Then devoice the suffix to [s] immediately after a voiceless sound. In notation, A → B / X __ Y means that A becomes B between X and Y. The underscore marks the site of the change. The plus sign below marks a morpheme boundary.
|Input|After insertion|After devoicing
|/kæp+z/|kæpz|kæps
|/kæb+z/|kæbz|kæbz
|/dɪʃ+z/|dɪʃɪz|dɪʃɪz
For dishes the inserted vowel separates [ʃ] from the suffix, so devoicing cannot apply. Reverse the rules while keeping their structural conditions fixed. Devoicing would first produce a final [s]. Even if insertion still applied, the result would end in [ɪs]. The order matters to this particular analysis. It does not follow that the data exclude every analysis without ordered rules.
# A discovery procedure
List every occurrence of each target sound with one neighbor on either side. Include a boundary sign where there is no neighbor. If the sounds contrast in identical environments, do not write a rule predicting the choice solely from those neighbors. If they never overlap, test whether the environments define a natural class. Then look for alternations in related words. They can reveal a connection that a list of unrelated forms cannot.`,
    checks: [
      ['Which pair best supports a contrast in the same environment?', 'pin and spin', 'pin and bin', 1, 'Spin adds a segment. Pin and bin differ in the identity of a single initial consonant.'],
      ['Which plural ending follows the last sound of judge [dʒʌdʒ] in this analysis?', '[ɪz]', '[z]', 0, 'The affricate [dʒ] triggers vowel insertion before the voicing rule applies.'],
      ['What suffix follows a new noun ending in [θ]?', '[ɪz]', '[s]', 1, 'The dental fricative is voiceless but not sibilant.']
    ],
    prompt: 'Analyze these constructed pairs (bare stem, stem plus /i/): [pak, patʃi], [suk, sutʃi], [pan, pani], [sat, sati]. Give a rule, predict the suffixed form of [mek], and propose a form that would distinguish conditioning by [i] from conditioning by any vowel.',
    answer: 'The two stems ending in [k] show [tʃ] before the suffix. The other final consonants persist. A narrow rule is k → tʃ / __ i. It predicts [metʃi]. A suffix /a/ gives a test: [meka] under the narrow analysis, [metʃa] under the any-vowel analysis. These data also allow a rule specific to this suffix. Test another suffix beginning with [i] or a stem containing [ki]. No alternation in these four pairs proves what happens in every word.',
    source: 'Hayes, Introductory Phonology (2009), chapters 2 and 6. Anderson et al., Essentials of Linguistics, 2nd ed., chapter 4.'
  }
];
