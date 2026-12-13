const language = [
  {
    id: 'variation', title: 'Language variation', sessions: '22',
    lead: 'A speaker says walking in an interview and walkin’ over lunch. Before counting how often this happens, decide which words could have shown the difference.',
    reading: `
# Defining a variable
A dialect is a variety associated with a community or region. An accent concerns pronunciation. A dialect can also differ in its vocabulary and grammar. A standard variety has institutional support, for instance through schools and publishing. Institutional support does not tell us which variety has the more systematic grammar.
In several English varieties, an unstressed ending spelled -ing can end in [ŋ] or [n]. The spelling walkin’ can suggest that someone dropped a g. Compare the movements instead. Both [ŋ] and [n] are nasal consonants. They differ in place of articulation. In the pronunciation [wɔkɪŋ] there is no final [ɡ] to remove.
A linguistic variable is a point in the system with alternative realizations. For a first study, restrict the possible tokens to progressive verbs with an unstressed ending, such as working in they are working. Do not automatically count a stressed root such as sing, or a noun such as ceiling. The set of eligible contexts is sometimes called the envelope of variation. A token is one occurrence, not one distinct word.
# Rates and their denominators
Imagine two speakers, each recorded in two settings. These are invented counts of [n] out of all eligible tokens. The interviews and conversations contain different amounts of speech.
|Speaker|Interview|Conversation
|A|1 of 10|12 of 60
|B|36 of 60|7 of 10
Within A the rate increases from 10% to 20%. Within B it increases from 60% to 70%. Pool the speakers and the direction reverses. Interviews have 37 of 70, about 53%. Conversations have 19 of 70, about 27%. B, who uses [n] more often in both settings, supplies most interview tokens. A supplies most conversation tokens.
An equally weighted average of speaker rates gives 35% for interviews and 45% for conversation. That answers a different question from the pooled rate. One estimates the average of these two people’s rates, the other the proportion of tokens in these recordings. Neither licenses a statement about every speaker in the community.
# Variation and interpretation
The same person can change speech in response to audience, subject matter or the identity they wish to express. A difference between situations is evidence for stylistic variation. The numbers alone cannot identify a speaker’s intention. If the two recordings also differ in topic or frequency of particular verbs, the effect might be partly lexical.
Consider a grammatical example. In varieties of African American English with habitual be, They be working at night can describe a recurring activity. It does not simply assert that they are working right now. Replacing be with are without considering the context can erase a distinction. The descriptive question is which meanings the construction permits and under which conditions. No one example characterizes every speaker of a variety.`,
    checks: [
      ['Which token belongs in the proposed count?', 'They are writing', 'A gold ring', 0, 'Writing is a progressive verb with an unstressed ending. Ring is a root.'],
      ['Which measure describes a randomly selected eligible interview token in this sample?', '35%', '37 of 70', 1, 'The pooled fraction counts tokens. The other measure weights speakers equally.']
    ],
    prompt: 'A new sample gives C: interview 3/20, conversation 6/20. D: interview 12/20, conversation 15/20. Compare pooled and speaker-specific changes in percentage points. Explain why a reversal cannot arise here with these denominators. Give one alternative to a causal claim about formality.',
    answer: 'C rises from 15% to 30% and D from 60% to 75%. Pooling gives 15/40 to 21/40, or 37.5% to 52.5%. Both changes are 15 percentage points. Each speaker contributes half the tokens in each setting, so the pooled change is the mean of the two changes. The conversational sample could contain verbs that favor [n] regardless of formality. Compare like verbs within speakers.',
    source: 'Labov, Sociolinguistic Patterns (1972), chapter 2. Green, African American English: A Linguistic Introduction (2002), chapter 2. Counts are constructed.'
  },
  {
    id: 'history', title: 'Reconstructing language change', sessions: '23',
    lead: 'English father, fish and foot resemble Latin pater, piscis and pēs in a peculiar way. The first sounds regularly differ. That difference is part of the evidence for a common history.',
    reading: `
# A repeated relation
Cognates are forms inherited from a common ancestral form. The English and Latin examples illustrate a wider correspondence between Germanic and other Indo-European languages. Latin is not the parent of English. Comparing entire series helps distinguish inheritance from chance resemblance, borrowing and sound symbolism.
Historical comparison starts by aligning forms with plausible related meanings and comparing sounds in comparable positions. A correspondence is an observed relation across languages. A sound change is a hypothesis about how a particular branch developed over time. Do not turn one into the other without further evidence.
# A reconstruction on invented data
Assume that each row represents inherited forms and that the letters in the table are phonetic symbols. An asterisk before a historical form marks a reconstruction rather than a direct observation.
|Meaning|A|B|C
|leaf|pala|fala|pala
|ash|puni|funi|puni
|stone|tapa|tapa|tapa
|rope|supi|supi|supi
|net|tina|tina|tina
Align each initial segment. Two sets show p : f : p. The initial t and s remain the same across branches. Now look inside stone and rope. The p between vowels corresponds to p everywhere, even in B. A rule that changes every p in B predicts the wrong forms *tafa and *sufi. The position of the sound matters.
Reconstruct *pala and *puni. A possible change in B is *p → f / # __, where # marks the start of the word. This reconstructs one stop in both initial and internal position. It predicts B [fami] for an inherited *pami. A pattern of correspondences creates predictions about words outside the dataset.
# What remains uncertain
The data do not force that reconstruction. We could posit initial *f and a shared change to p in an ancestor of A and C. That account has different implications about the family tree. Two languages that share an innovation can provide evidence of a subgroup. Keeping an ancestral feature does not by itself group them. Counting languages is especially misleading if ten varieties all descend from a single recent branch.
Look for forms beginning with f in A and C. If some align with f in B too, a simple rule changing all initial *f to p in A and C needs revision. Seek another related language with independent evidence and examine other initial stops. A broader *p, *t, *k pattern might change which account is economical.
# Beyond sound change
Analogy can reshape an inherited form on the model of a productive pattern. English speakers who produce a regular past such as dived apply a pattern also visible in walked. Borrowing moves a form across languages through contact rather than ancestry. A recent loan can retain a sound that disappeared earlier from inherited words. Treat exceptional forms as evidence to investigate, not as rows to delete.`,
    checks: [
      ['Which B form follows the initial-only change from *pupa?', 'fufa', 'fupa', 1, 'The second p is between vowels and remains a stop.'],
      ['Do shared retentions alone establish a subgroup?', 'No', 'Yes', 0, 'Different branches can independently preserve an ancestral feature.']
    ],
    prompt: 'New proposed cognates are A paka, B faka, C paka and A akap, B akaf, C akap. Identify what challenges the initial-only hypothesis. Propose a broader conditioning rule and predict B for *pap and *apa. Explain what evidence you would want before accepting it.',
    answer: 'The final correspondence in akap is unexpected. A rule changing p to f at either word edge gives faf for *pap and apa for *apa. One final token is weak evidence. Seek further final stops, internal p next to consonants, morphological alternations and evidence of borrowing. A competing rule changing p everywhere except between vowels can be tested with a medial cluster.',
    source: 'Campbell, Historical Linguistics: An Introduction, 3rd ed. (2013), chapters 2, 3 and 5. The three comparison languages are fictional.'
  },
  {
    id: 'transmission', title: 'Language transmission and revitalization', sessions: '24',
    lead: 'Two communities each report 600 fluent speakers. In one, most children use the language at home. In the other, nearly all fluent speakers are grandparents. What does the count leave out?',
    reading: `
# Uses, generations and access
Intergenerational transmission means that a younger generation acquires a language through interaction with older users. Speaker counts alone say little about that process. We also need to know who has regular access, what activities use the language and whether children use it with one another.
A domain is a recurring context of use, such as home, a workplace or a school. A person may understand family conversations but conduct most written work in another language. Fluency labels can conceal differences between comprehension, production, literacy and confidence. Multilingualism is not itself evidence of shift. Shift involves a change in patterns of use across time or generations.
# Interpreting a cross-section
In the constructed survey below, each group contains 40 residents. The counts show people who report weekly use, not numbers judged fluent. A person may appear in both columns.
|Age|At home|With friends
|12–18|18|6
|30–45|29|22
|60–75|33|31
Younger respondents report less peer use. The home-to-peer difference is 12 people in the youngest group, but this is a difference in totals. It does not establish that exactly 12 specific respondents use the language only at home. Without a cross-tabulation, the six peer users might all be home users or none might be.
A comparison across ages at one time is called apparent-time evidence. It is compatible with a decline across generations. It is also compatible with people changing their practices as they age. To distinguish those accounts, compare similar cohorts at different dates or follow the same participants over time using appropriately authorized records. Neither strategy automatically removes differences in migration or sampling.
# Evidence for decisions
Documentation aims to create usable records of language practice. A grammar can explain a pattern without giving anyone the ability to hear a particular narrative. Recordings with annotations can preserve examples without giving families occasions to converse. Revitalization aims to expand or renew use according to priorities set by the community. The best outcome measure depends on that goal.
For a community that prioritizes conversation between siblings, the number of archived recordings measures work completed, not the desired change. Access to speakers, time, educational policy and past coercion can affect opportunities. Avoid treating families as responsible for conditions they did not choose. Consent to record a story is not consent to distribute it or train a model on it. This chapter requires no contact with speakers and no collection of personal data.`,
    checks: [
      ['What fraction of younger respondents report peer use?', '15%', '30%', 0, 'Six of forty is 15%. The home-minus-peer difference is 30 percentage points.'],
      ['Does a single survey demonstrate change within individuals?', 'Yes', 'No', 1, 'The age groups contain different people measured at one time.']
    ],
    prompt: 'Use the youngest row to give the smallest and largest possible number of home-only users. Construct both cases explicitly. A proposed program aims to increase peer conversation. Recommend one outcome measure, one comparison and one limit on interpretation using hypothetical aggregate records only.',
    answer: 'If the six peer users are among the eighteen home users, twelve use the language only at home. If the groups are disjoint, eighteen use it only at home. The union then has 24 people, within the sample of 40. Compare the fraction reporting regular peer conversation in the same age range before and after the program, with the same definitions. Increased reporting can reflect a changed sample or willingness to report. A before-and-after comparison alone does not establish causation.',
    source: 'UNESCO Ad Hoc Expert Group on Endangered Languages (2003), Language Vitality and Endangerment, factors 1–4. Hinton, Huss and Roche, eds., The Routledge Handbook of Language Revitalization (2018).'
  },
  {
    id: 'acquisition', title: 'Language acquisition', sessions: '25',
    lead: 'A child says went on Monday and goed on Tuesday. If accuracy fell, did the child know less on Tuesday?',
    reading: `
# Generalization and retrieval
Using a familiar form can reflect retrieval of a stored example. Applying a pattern to a new form demonstrates productivity. A production such as goed applies a regular past pattern where the adult variety uses an irregular form. This is overregularization. A single token cannot establish when or how a child learned the pattern.
One possible account combines memory for specific forms with a productive default. A second account learns graded associations among similar words and their past forms. Both can produce errors. Evidence that rules out simple repetition does not by itself decide between these more detailed theories.
# Novel forms as a diagnostic
Jean Berko asked children to extend English morphology to invented words. The logic depends on the child not having learned the specific answer as a familiar word. To see the connection with phonology, compare a new noun ending in [p] with one ending in [b]. Adding [s] to the former and [z] to the latter shows more than an undifferentiated response of adding the same sound to everything.
Consider these fictional response counts. In each column, the numerator is the number of responses matching the target. The denominator is the number of usable trials. The same participants contribute several trials.
|Condition|Familiar roots|New roots
|After [p]|19/20|16/20
|After [b]|18/20|15/20
|After [s]|17/20|7/20
New roots after [s] show a gap of 50 percentage points from familiar roots. It could reflect difficulty inserting a vowel, a problem hearing the stimulus or a way of avoiding a longer form. To distinguish them, inspect errors. A missing response, an unchanged root and a suffix without a vowel are different outcomes. Collapsing all three into incorrect conceals useful evidence.
# Comprehension and production
An infant who looks longer at one stimulus may discriminate it without knowing its meaning. In a habituation design, repeated presentation reduces a measured response. Recovery after a sound changes can indicate sensitivity to the contrast. Compare with a group exposed to another instance of the same category to estimate recovery unrelated to the contrast. A null difference might reflect fatigue or limited sensitivity of the measure.
A child who recognizes a form but rarely produces it can still know something about it. Production places demands on retrieval, motor planning and the social situation. Conversely, imitation can yield an accurate form without the generalization we intend to measure. Ask what the task actually makes observable.
# Evidence across time
A U-shaped trajectory means relatively high accuracy, then a drop, then recovery. To demonstrate it for one child, follow comparable items and opportunities across multiple dates. Combining younger children who use a few familiar verbs with older children who try much harder verbs can create an apparent drop without any individual decline.`,
    checks: [
      ['Which observation is stronger evidence against memorizing the exact answer?', 'A correct new plural', 'A familiar plural', 0, 'A genuinely new item removes the option of recalling that whole plural.'],
      ['How many independent children are represented by 20 usable trials?', 'Exactly 20', 'Not specified', 1, 'Participants can contribute several trials.']
    ],
    prompt: 'In an invented longitudinal record, one learner gives target irregular past forms on 9/10, 10/20 and 18/20 opportunities. Plot the proportions in words. Explain why the changing denominators and verb lists matter. Specify a reanalysis that could distinguish a change in item mix from a change in performance. Do not collect data.',
    answer: 'Accuracy falls from 90% to 50% and recovers to 90%, although correct counts never fall. If the middle list introduces many unfamiliar verbs, the original verbs might still be correct. Compare the same verbs in similar contexts at all three dates, track opportunities and separate regularized forms from omissions. Even a matched U-shape would not uniquely identify a learning mechanism.',
    source: 'Berko (1958), The Child’s Learning of English Morphology, Word 14, 150–177. Marcus et al. (1992), Overregularization in Language Acquisition, Monographs of the Society for Research in Child Development 57(4). All counts are invented.'
  },
  {
    id: 'sign', title: 'Signed languages', sessions: '26',
    lead: 'A language can distinguish words without using different sounds. What would constitute a minimal pair in a visual language?',
    reading: `
# Language and modality
A modality is a channel for production and perception. Many signed languages use visual perception and movements of the hands, face and body. Tactile signing uses touch. A description of language that requires spoken vowels would exclude systems with productive vocabulary, sentence structure and linguistic communities. A description in terms of contrast and combination can apply more widely.
American Sign Language (ASL) and British Sign Language (BSL) are distinct languages. The use of English in the surrounding societies does not make the signed languages identical. Fingerspelling can represent letters of a written alphabet, but a signed language is not a series of spelled words. An English gloss is a convenient label for a sign, not a transcription of its form or a word-for-word translation.
# Simultaneous contrasts
A first description of a manual sign distinguishes the shape of the hand, its location, the orientation of the palm and its movement. We also need information about the other hand and nonmanual actions. Timing matters: a sign can move between two locations or change handshape during the movement. The features need not occupy separate time slots.
The ASL signs conventionally glossed MOTHER and FATHER illustrate a familiar contrast in location. In common citation forms, the thumb of an open, spread hand contacts the chin region or the forehead respectively. Regional and individual forms can differ. A written description cannot teach their precise execution. Use fluent signing models for production study.
Consider an invented notation exercise. The labels below are arbitrary. They do not represent ASL signs. Assume that palm orientation, timing, facial expression and the other hand are constant.
|Label|Shape|Place|Motion
|A|flat|chest|tap
|B|flat|chin|tap
|C|curved|chin|tap
|D|flat|chest|circle
A and B differ in location alone. B and C isolate handshape. A and D isolate movement. If distinct meanings are stable and no other features differ, these pairs support contrastive use of each parameter. Comparing C and D changes all three, so their difference does not establish the contribution of any particular one.
# Grammar across time and space
Some nonmanual actions extend over more than one manual sign. In descriptions of ASL, raised brows can accompany a yes/no question. The duration and context matter. The same visible gesture cannot be assigned one universal function in every signed language. A transcription that records only a row of English labels would lose evidence about how far the marking extends.
A useful annotation has separate time-aligned tracks for the two hands, gaze, head and brows. If a brow movement starts before a sign and ends two signs later, a single vertical list of labels cannot show that alignment. Here the same methodological issue arises as in phonetics: a transcription preserves some distinctions and omits others.
# What the analysis licenses
Evidence that a feature distinguishes two lexical items is not evidence that it has an independent meaning. The difference between [p] and [b] distinguishes pin and bin, but neither sound alone means the difference between the objects. Do not infer a general meaning for a location from two signs. Even an iconic sign, one whose form resembles part of its meaning, follows language-specific conventions.`,
    checks: [
      ['Which pair isolates motion?', 'B and D', 'A and D', 1, 'Only A and D share location and shape while differing in movement.'],
      ['What record preserves the scope of a brow action?', 'Time-aligned tracks', 'An English gloss alone', 0, 'Alignment shows which signs overlap the action.']
    ],
    prompt: 'Add an invented form E so that C and E differ only in motion while D and E differ in two parameters. Give every feature. Describe one unrecorded difference that would invalidate the minimal-pair argument. Explain why this exercise cannot demonstrate competence in a signed language.',
    answer: 'Choose curved, chin, circle for E. It differs from C only in movement and from D in shape and location. If E also reverses palm orientation, C and E no longer isolate movement. The table trains analysis of a notation, not visual discrimination, grammatical production or conversation. Those require language-specific input and feedback from competent signers.',
    source: 'Sandler and Lillo-Martin, Sign Language and Linguistic Universals (2006), parts I and II. Valli et al., Linguistics of American Sign Language: An Introduction, 5th ed. (2011).'
  }
];
