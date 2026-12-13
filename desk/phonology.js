const phonologyModule = {
  id:'LING-103', title:'Phonology I',
  goal:'Infer a sound system from incomplete data. Test it on unfamiliar words and state what would change your analysis.',
  entry:'Use LING-102 for IPA and articulation. Keep a notebook with three columns: observed forms, proposed representations and predictions. Reserve the last column for forms you have not checked. The datasets below are constructed and independent unless stated otherwise.',
  sources:`<p>For parallel explanations see <a href="https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/part/4-phonology/">Anderson et al., Essentials of Linguistics, chapter 4</a>. For distribution, features and alternation see Hayes, Introductory Phonology (2009), chapters 2–7. For syllables, weight and tone see chapters 13–15.</p>
    <p>On opacity see Kiparsky (1973), Abstractness, Opacity, and Global Rules. On independent representations of tone see Goldsmith (1976), Autosegmental Phonology. These are optional references. The two problem sets and examination are original exercises.</p>`,
  units:[
    {
      id:'contrast', title:'What counts as a contrast?',
      lead:'A difference that a listener can hear need not distinguish words. A difference that listeners rarely notice may be the best clue to a word boundary.',
      text:`# Three questions about a difference
Suppose a recording contains English spy and pie. In many varieties the stop in pie has a longer interval between release and voicing. One question is whether we can measure that difference. Another is whether the difference alone can turn one word into the other. A third is whether a listener can use aspiration to infer that there was no preceding [s]. Only the second question directly concerns lexical contrast.
A phoneme is a category that can distinguish lexical forms in a particular analysis. Allophones are its phonetic realizations. These are relations within a system. The labels do not attach permanently to sounds. Hindi, for instance, distinguishes plain and aspirated voiceless stops in the same initial environment. English aspiration after release cannot simply be projected onto the Hindi inventory.
# Establish the comparison
|Form|Meaning|Frame
|pat|needle|__at
|bat|roof|__at
|ban|rope|__an
|pin|rice|__in
|pʰin|rice, emphatic|__in
The pair [pat] and [bat] holds the rest of the word constant. The difference between [p] and [b] is enough to identify different words. The same logic applies to [t] and [n] in [bat] and [ban]. A common error is to compare [pat] and [ban] and credit both segment differences with the contrast. The two words alone do not tell us which difference matters.
The last two tokens share a lexical meaning. They might show emphasis, speaker variation or optional aspiration. They do not establish that aspiration is predictable everywhere. A word list needs information about meanings, contexts and speakers. Even a perfect transcription cannot supply these facts.`,
      task:'Add [bin] “cloud” to the table. Identify all new one-segment comparisons with different meanings. Count an aspirated stop as one segment. Which comparison is relevant to voicing alone? What extra observation would show an independent aspiration contrast?',
      key:'[bin] differs from [ban] in vowel, from [pin] in initial voicing and from [pʰin] in initial stop identity. Only [pin] versus [bin] holds aspiration constant under the stated transcription. A new lexical item [pʰat] distinct from [pat], in matched speech conditions with reproducible meanings, would support an aspiration contrast. This need not remove the possibility of emphatic aspiration elsewhere.'
    },
    {
      id:'distribution', title:'From environments to rules',
      lead:'List the places where each sound occurs before deciding how many phonemes there are.',
      text:`# Keep every token
Consider [sama], [uso], [asi], [ʃina], [aʃi] and [su]. A tempting generalization is that [ʃ] occurs before [i] and [s] elsewhere. But [asi] contains [s] before [i]. A complete inventory of contexts would have exposed this counterexample. If [asi] and [aʃi] are distinct words, the analysis fails directly. If they are variants of one word, the categorical rule still fails as stated.
Now work with a different sample: [sama], [uso], [aʃi], [ʃina], [su], [mas]. The left contexts of [ʃ] are [a] and the word edge. The right context is always [i]. For [s] the right contexts are [a o u] and the word edge. Reducing each token to the following segment gives a compact partition.
# State the mapping
Write /s/ → [ʃ] / __ i. The first item is the input. The arrow points to the result. The slash after the result introduces the environment. The underscore marks the target position. A word edge is #. The default is identity: a segment stays as it is unless a rule changes it.
The rule predicts [muʃi] from /musi/. A prediction is stronger than a restatement of the sample. We can ask whether the rule extends to a new preceding vowel and across a suffix boundary. It also predicts [se] from /se/, even though the corpus says nothing about [e]. Mark that prediction as extrapolation.
# Do not merge by distribution alone
English [h] and [ŋ] have little positional overlap in many varieties. Treating them as one category would require an unusual relation between a glottal fricative and a velar nasal. Look for phonetic motivation, recurrent alternation in the same morpheme and evidence about gaps before combining two phones.`,
      practice:[['Apply the second sample’s rule to /sasi/. Enter the surface form without brackets.','saʃi','Check the vowel to the right of each s separately.','The first s precedes a. Only the second precedes i.']],
      task:'Construct a rule for [nala], [ana], [aŋka], [uŋku], [anpa], [in] and [aŋga]. Write all immediate environments of the two nasal phones. Predict /anka/, /anba/ and /anxa/. Give two possible interpretations of [x] for the purpose of the rule.',
      key:'[n] has #__a, a__a, a__p and i__#. [ŋ] has a__k, u__k and a__g. Changing n to ŋ before velar stops gives [aŋka], [anba], [anxa]. A rule before all velars gives [aŋxa] if [x] is the IPA velar fricative. The data do not tell us whether [x] belongs to the conditioning class. The [p] token argues against general place agreement with every stop.'
    },
    {
      id:'phonemes', title:'Choosing a representation',
      lead:'Two analyses can fit every word in a list yet disagree about a suffix. Follow the same morpheme through several forms.',
      text:`# What the word list hides
|Bare|With -a|With -i|Meaning
|lat|lata|lati|grass
|lat|lada|ladi|salt
|mut|muda|mudi|water
|sit|sita|siti|stone
Two bare nouns sound the same. The suffixed forms distinguish them. Assume for now that each stem has a single stored form and that the two suffixes are stable. Choose /lat/ for grass and /lad/ for salt. A rule d → t / __ # hides the difference in isolation. This loss of a contrast in a particular environment is neutralization.
# Compare directions
Start instead with /lat/ for both. A rule voicing [t] between vowels predicts [lada] for both stems. Writing a special list of stems that undergo voicing can rescue that account, but the list must encode the difference that the underlying consonants already expressed. The issue is not whether an alternative can be made to fit. The issue is where it stores the information and which unseen forms it predicts.
# Separate the boundaries
A stem boundary is not necessarily a word boundary. In /lad+a/ the segment /d/ is at the end of a stem but followed by a vowel in the word. A rule targeting all stem-final stops applies too often. In /lad/ the same segment is both stem-final and word-final. The bare form alone cannot choose between these domains.
Even the word-final analysis leaves room for alternatives. A rule targeting the end of a syllable agrees with it if all nonfinal stops here begin syllables. Add a consonant-initial suffix to bring the analyses apart.`,
      task:'For /lad+na/ assume syllabification lad.na and no other process. Give the word-final and syllable-final predictions. If the result is [latna], does this prove a syllable rule? State another environment that gives the same result and design a separating case.',
      key:'Word-final devoicing leaves [lad.na]. Coda devoicing gives [lat.na]. Devoicing before consonants plus word-final devoicing also fits. To test the accounts, find an allowed complex onset containing /d/ before another consonant, for example /dra/. A coda rule alone leaves [dra]. General preconsonantal devoicing predicts [tra]. Check independently that the onset exists.'
    },
    {
      id:'classes', title:'Features and natural classes',
      lead:'A feature analysis makes a claim about which sounds should behave together. Its value appears when a new segment enters the inventory.',
      text:`# Define the inventory first
Use the following deliberately small inventory. The sign + means the feature is present, − that it is absent. Sonorants here include the nasals and the vowel. Continuants allow sustained central oral airflow. In this convention the oral closure of a nasal counts as noncontinuant.
|Phones|Voice|Sonorant|Continuant
|p t k|−|−|−
|b d g|+|−|−
|s|−|−|+
|z|+|−|+
|m n|+|+|−
|a|+|+|+
A natural class under this analysis consists of the segments selected by a conjunction of feature values. Start with the intended set. Retain the values its members share. Then read back every segment that satisfies those values. If an unwanted member survives, no further conjunction of the shared values can remove it.
For [b d g], [+voice, −sonorant] is too broad: [z] survives. Add [−continuant] to exclude it. For [m n] the conjunction [+sonorant, −continuant] works in the table. Adding a liquid to the inventory might change the answer. An inventory-specific description is not a universal definition of nasals.
# A rule as a prediction
A rule changing [−sonorant] to [−voice] at the word edge changes voiced stops and [z]. It also mentions voiceless obstruents but leaves their value unchanged. Features not mentioned in the change carry over. Thus /b/ gives [p], not [t]. If only stops devoice, add [−continuant] to the input. A stem ending in /z/ now distinguishes the two accounts.`,
      task:'Can these three features pick out [p k] but not [t]? Can they pick out [m n b d g]? Show the surviving rows for each attempt. Add a place feature to separate [t] from [p k]. What happens if the inventory gains [ʔ]?',
      key:'[p t k] have identical columns. No conjunction separates them. [+voice, −continuant] selects exactly [m n b d g]. With [−coronal] added to [−voice, −sonorant, −continuant], [t] drops out. If [ʔ] is a voiceless noncoronal stop under this convention it also survives. A representation without a specified oral place for [ʔ] may require different logic. State the feature convention before evaluating a class.'
    },
    {
      id:'alternation', title:'Problem set I: endings and evidence',
      lead:'Recover a suffix from its effects on the stem. A consistent segmentation is part of the argument, not a preliminary answer supplied by the spelling.',
      text:`# Worked comparison
In [nam] ~ [nami] and [tok] ~ [toki], attaching /i/ is enough. In [pas] ~ [paʃi], the added vowel also puts the stem consonant in a new environment. One analysis uses /pas+i/ and palatalization. A second stores /pas/ and /paʃ/ as stem variants selected by the ending. An additional ending /in/ makes different predictions if the listed variant is selected only by the original suffix.
# Your dataset
|Bare|Plural|Possessed|Gloss
|tas|taʃi|tasa|reed
|mos|moʃi|mosa|fish
|luk|luki|luka|cliff
|mat|mati|mata|paint
|mat|madi|mada|cord
|sut|sudi|suda|cloud
|nas|naʃi|nasa|dog
|pan|pani|pana|tent
Assume that each row represents one lexeme. No morphological category is marked by stress. The two forms pronounced [mat] have different meanings. Do not pool them as a single observation.
# Writing the argument
Begin with an example where nothing except the suffix changes. State a prediction from that analysis and cite the first row that defeats it. Introduce only the changes you need. For each new rule, include a row where it does not apply. This protects against an analysis that derives a striking alternation but damages a regular form.`,
      task:`Write 800–1,000 words. Identify the suffixes and all stem inputs. Derive both [mat] forms and both plurals, then explain the s alternation. Compare a rule account with listed stem variants. Predict the result of adding /-in/ to reed, cord and paint. Explain whether the two rules require ordering relative to each other.
After recording predictions, consider a new singular [ʃim] with plural [ʃimi]. Does its initial consonant force you to add /ʃ/? Give one stronger test.`,
      key:`The stable rows support /-i/ and /-a/. Roots /tas mos luk mat mad sud nas pan/ suffice. Final d → t applies in /mad/ and /sud/ but not /mad+i/. Paint /mat/ needs no change. The plurals [mati] and [madi] retain the distinction. Intervocalic voicing as a general rule fails on [mati]. The rule s → ʃ before i derives [taʃi moʃi naʃi] while keeping [tasa mosa nasa]. Neither rule creates or removes the other’s context. No order follows.
Expect [taʃin], [madin], [matin]. A variant selected specifically by the plural need not extend to /-in/. Listing can reproduce the known paradigm but needs extra assumptions for new endings. /sim/ and /sim+i/ already give [ʃim] and [ʃimi]. A distinct lexical [sim] in the same conditions would challenge that analysis.
Review four criteria separately: complete segmentation, correct derivations including controls, a viable competitor, and a distinguishing prediction. Rewrite any part where the argument depends on an unstated exception.`
    },
    {
      id:'order', title:'Rule order and opacity',
      lead:'The surface form [aʃ] contains no following vowel. How could a vowel have caused the change from /s/?',
      text:`# Apply each rule to the previous line
Suppose P changes s to ʃ before i. D deletes word-final i. Apply each once. Under P then D, /asi/ becomes aʃi and then [aʃ]. The trigger has disappeared. Under D then P, /asi/ becomes as and stays [as]. Deletion first removes the environment for palatalization. This order is called bleeding. Reversing it gives counterbleeding: the change survives despite the loss of its apparent trigger.
|Stage|Input one|Input two|Input three
|Underlying|asi|as|asina
|P|aʃi|as|aʃina
|D|aʃ|as|aʃina
The second input shows why changing every final s to ʃ cannot replace P. The third shows why D needs the word edge. The argument for /asi/ still needs independent evidence, such as [aʃina] when /-na/ follows the stem. Otherwise, storing /aʃ/ may be enough.
# Feeding and counterfeeding
Replace D with R, which raises e to i word-finally. R then P gives /ase/ → asi → [aʃi]. Raising creates the context for palatalization. This is feeding. P then R gives /ase/ → ase → [asi]. A surface [s] stands before [i] even though the grammar contains a rule changing s before i. This counterfeeding order leaves an apparent missed application.
In both opaque orders the final string alone hides a relevant generalization. Evidence for separate stages comes from comparisons across words. The names describe interactions between specified rules. They do not prove those rules are the only possible analysis.`,
      practice:[
        ['P then D on /sisi/: intermediate form after P?','ʃiʃi','P applies throughout the word. Delay deletion.','Both instances of s precede i.'],
        ['P then D on /sisi/: surface form?','ʃiʃ','D only removes a vowel at the word edge.','The first i remains and both changed consonants survive.'],
        ['P then R on /sese/: surface form?','sesi','R targets only the final e. Do not reapply P.','The final i appears too late to trigger P.']
      ],
      task:'Derive /mise/, /misi/ and /mis/ under both orders of P and R. Which input decides the order? Suppose all three give [miʃi], [miʃi] and [mis] respectively. Does the evidence also order P relative to D?',
      key:'P before R gives [misi], [miʃi], [mis]. R before P gives [miʃi], [miʃi], [mis]. Only /mise/ distinguishes the two. The observations support feeding. D belongs to the earlier grammar, not this comparison. In fact a general rule deleting all final i at the end would contradict the outputs. Do not order rules until you establish that they coexist.'
    },
    {
      id:'productivity', title:'A productive pattern or a historical residue?',
      lead:'A regular correspondence across old words can survive after speakers stop extending it. A history of the pattern and a grammar for current speakers answer different questions.',
      text:`# A possible history
At an earlier stage, a plural suffix /i/ caused a preceding root vowel /a/ to become [e]. At a later stage the suffix disappeared. The descendants of [tak] and [teki] are [tak] and [tek]. This is a possible history of an alternation, not evidence that present speakers still supply a silent vowel.
Compare three current analyses. One lists both forms. A second changes /a/ to [e] in the plural without a triggering vowel. A third preserves /i/, applies a vowel rule and deletes the suffix. All three can derive the observed pair. Evidence for /i/ might come from a class where it still surfaces, or a second effect that independently refers to it.
# Evaluate constructed responses
|Item class|Alternating plural|Other plural
|Old nouns|48|2
|Recent loans|12|18
|Invented nouns|8|32
The rates are 96%, 40% and 20%. A historical lexicon can make an alternation look general. Only the invented items rule out prior memory of exactly those noun pairs by design. Even then, similarity to a particular familiar noun can help a speaker choose a response. The table omits which people supplied which responses.
A categorical rule with no competing options predicts too much if all these forms qualify. A claim of no generalization at all needs an account of the eight novel responses. To interpret them, compare an alternative that was equally easy to produce but unsupported by known word families.`,
      task:'The eight alternating responses all came from two speakers who supplied four trials each. Eight other speakers each supplied four nonalternating trials. Compare the pooled rate with the number of speakers who sometimes alternate. What would change if eight different speakers supplied one alternating response each? Specify a lexical confound.',
      key:'The pooled rate stays at 8/40. In the first sample 2/10 speakers alternate at least once and they do so consistently. In the second, 8/10 do so at least once and none does so consistently. Aggregate rates conceal the difference between variable speakers and a mixture of stable grammars. New words close to a frequent alternating family could elicit the pattern by analogy.'
    },
    {
      id:'syllables', title:'Syllable structure and lawful clusters',
      lead:'Count the vowel nuclei in [apla]. The answer still leaves open whether [p] belongs with the first vowel or the second.',
      text:`# Onset, nucleus and coda
A syllable has a nucleus, often a vowel. Material before the nucleus in that syllable forms the onset. Material after it forms the coda. The nucleus and coda together form the rhyme. In [pan] the onset is [p], the nucleus [a] and the coda [n]. A syllabic consonant can occupy the nucleus in some systems. For this exercise only vowels are nuclei.
Suppose all single consonants can start a syllable. The only two-consonant onsets are [pl tr kr]. A coda can contain at most one consonant. Maximize onsets subject to these constraints: give the following syllable as many consonants as it can legally accept. Then [a.pla] is preferred over [ap.la], but [am.pa] is required because [mp] is not an onset. For [antra], the largest legal onset is [tr], leaving [n] for the first coda.
# What the generalization buys
A preference for rising sonority in onsets can help explain why a stop followed by a liquid often works. Sonority is a relative ranking: in a common scale, vowels outrank liquids, liquids outrank nasals, and nasals outrank stops. But [pr] would rise too. Its absence from our stipulated list shows that a sonority scale alone does not supply a complete grammar. In real samples, absence might be an accidental gap.
If a coda nasal triggers lengthening of a preceding vowel, [an.tra] supplies a test that goes beyond intuitions about syllable breaks. A morphological boundary might block resyllabification. Compare forms inside a stem with forms assembled across a boundary before applying one universal instruction to both.`,
      practice:[['Syllabify [akra] with a period.','a.kra','Check the full list of allowed onsets.','kr is licensed, so k need not close the first syllable.'],['Syllabify [apra].','ap.ra','Rising sonority alone is insufficient.','pr is absent from the allowed list.']],
      task:'Syllabify [atla], [akri], [atpla] and [ampra]. Identify the string that cannot be parsed without a repair. Propose insertion and deletion repairs for it. State which facts would reveal the repair rather than just its result.',
      key:'[at.la], [a.kri], [at.pla]. In [ampra], [pr] is not an onset and [mp] cannot be a coda. Insertion can give [am.pi.ra]. Deleting p can give [am.ra]. Compare related forms or independently known inputs to show the extra vowel or missing consonant. A surface [amra] alone need not contain any deleted segment.'
    },
    {
      id:'weight', title:'Problem set II: weight and stress',
      lead:'A language can count time-bearing units rather than segments. Two syllables with different numbers of consonants can have the same weight.',
      text:`# Represent the rhyme
A mora is a unit of phonological weight. In one common analysis a short vowel carries one mora and a long vowel carries two. A coda may contribute a mora in a particular language. The onset need not count at all. If codas count, CVV and CVC are both heavy. If they do not, only CVV is heavy among those two types. A phonologically heavy syllable need not be longer than every light one in every recording.
# Identify competing analyses
A language stresses the first syllable in [ˈma.ta] and the second in [ma.ˈtaː]. Two analyses fit: stress the rightmost heavy syllable, otherwise the first, or stress a final long vowel, otherwise the first. An initial long vowel in a two-syllable word is a poor test because both rules select it. A medial long vowel between two light syllables gives a better comparison.
# Independent corpus
The dots supply syllable boundaries. The mark ˈ precedes the stressed syllable. Assume one main stress per word. A long vowel occupies a single nucleus.
|A|B
|ˈka.la.ma|ka.ˈlaː.ma
|ˈpa.ti|pa.ˈtin
|ˈsuː.la.mi|suː.ˈlam.i
|ˈpla.ka.ta|pla.ka.ˈtaː
|ˈtam.pa.na|tam.pa.ˈnan
|ˈki.tra.mu|ki.tra.ˈmun
Treat the stipulated boundaries as data even where a different language might syllabify differently.`,
      task:`In 800–1,000 words, assign moras in each word. Formulate one stress rule and a fallback. Compare it with a rule counting onset consonants, a rule selecting the leftmost heavy syllable and a rule ignoring codas. Cite a decisive form against each. Predict stress in [mu.plaː.tan], [a.tra.ku] and [miː.taː.la].
Now consider a new [ˈtuːn.paː]. Explain why this matters. Test a three-mora analysis against a two-mora cap and propose a competing explanation that does not add a third mora.`,
      key:`With one mora per short vowel, two per long vowel, one per coda and none per onset, column A has 111, 11, 211, 111, 211, 111. Column B has 121, 12, 221, 112, 212, 112. Stress the rightmost heavy syllable, otherwise the first. [ˈki.tra.mu] rejects giving [tr] enough weight to make the second syllable heavy. [suː.ˈlam.i] rejects both leftmost-heavy and ignoring codas. Predictions: [mu.plaː.ˈtan], [ˈa.tra.ku], [miː.ˈtaː.la].
The new item should have final stress if both heavy syllables count alike. Assigning three moras to [tuːn] and selecting the rightmost syllable of greatest weight when any is heavy would fit. A two-mora cap with a separate preference for closed long syllables could fit too. Lexical stress is a further possibility. Test more long closed syllables in both positions before changing the weight scale.
Check every row against your rule. In revision, distinguish evidence for a stress preference from independent evidence for mora count, such as a process that lengthens a vowel after coda loss.`
    },
    {
      id:'tone', title:'Tone, association and phrase edges',
      lead:'When deletion removes a vowel, its tone may survive. A representation that separates tones from vowels can describe that survival directly.',
      text:`# Two rows and a relation
Write H for high and L for low. An acute accent marks H, a grave accent L, and a circumflex a falling HL contour. Suppose each vowel is a tone-bearing unit. In [ká.là] the ordered tones H and L link respectively to the first and second vowels. A sequence of two high syllables can have two separate H tones or a single H linked to both. A pitch trace alone need not settle the difference.
# Following a tone through deletion
In /tá+ì/ the first vowel has H and the suffix vowel has L. Suppose the second vowel disappears after another vowel. If its tone survives without a link, it is floating. Relink it to the preceding vowel after that vowel’s original tone. The result is [tâ]. Simply deleting the second vowel together with its tone would have produced [tá]. In /tán+ì/ the consonant prevents vowel contact and the suffix remains audible as [tánì].
A falling contour can therefore have at least two sources: two tones stored on a single vowel or association of a surviving suffix tone. To argue for the latter, show the suffix in forms where it does not disappear. Check whether other suffixes undergo the same vowel loss and whether they leave different tones behind.
# Compare intonation
A phrase edge can contribute a pitch target independently of the word’s tones. A final rise on a question is not by itself evidence for a suffix. Compare the same lexical material at phrase edges and in phrase interiors, and compare declaratives and questions. Tone and intonation can coexist; one need not displace the other.`,
      task:'Derive /pà+í/, /pán+í/ and /pá+ì/ under this account. Use a caron for rising LH. Compare an analysis with vowel deletion but no relinking. Which example is the weakest diagnostic for relinking? Describe the links for one contour.',
      key:'[pǎ], [pání], [pâ]. The first vowel of [pǎ] is the only vowel and carries L followed by H. Without relinking expect [pà], [pání], [pá]. The consonant-final stem is the weakest test of relinking because deletion never applies. It is still valuable evidence for the suffix vowel.'
    },
    {
      id:'exam', title:'Take-home examination',
      lead:'Use a fresh dataset. Keep your first account, even if later evidence forces a revision. The revision is part of the assessment.',
      text:`# Part A: the hidden vowel
A language has a bare form, an extended form with /-na/ and a second extension with /-u/. A final vowel can disappear in the bare form. The extensions in this problem attach directly to the stored stem. Treat [ʃ] as a single segment.
|Gloss|Bare|With -na|With -u
|branch|paʃ|paʃina|paʃiu
|stone|pas|pasna|pasu
|hut|mut|mutina|mutiu
|gate|mut|mutna|mutu
|leaf|kiʃ|kiʃina|kiʃiu
|lake|kasa|kasana|kasau
|arrow|sin|sinna|sinu
# Part B: independent prosody data
In another language the stress pattern is [ˈmi.la.na], [mi.ˈlan.a], [miː.la.ˈnan] and [ˈpli.ta.ma]. A linguist concludes that coda consonants have weight but initial consonants do not. A second linguist claims that only syllables containing a nasal coda attract stress. Neither has examined a nonnasal coda.
# Part C: deletion and tone
In a third language a suffix surfaces as [ù] after consonants. After vowel-final stems it disappears. Both [ká] and [sá] acquire a falling contour when suffixed. No pitch records are available outside phrase-final position.`,
      task:`Allow one day including a break before revision. Write a report in three parts. In A list the inputs, give ordered rules, show each intermediate form for branch, stone, hut and arrow, and identify any counterexample to the simplest analysis. Compare with a listed-stem account. Give two possible repairs to your analysis and a new form that separates them.
In B propose rules for both accounts and two tests that isolate coda quality and vowel length. In C draw the tonal associations, describe an intonational alternative and design a comparison. End with a paragraph explaining which conclusion you trust least and why.`,
      key:`# A: 12 marks
An economical initial hypothesis uses /pasi pas muti mut kisi kasa sin/. Palatalize s before i, then delete final i. Bare /pasi/ → paʃi → paʃ, /pas/ → pas → pas, /muti/ → muti → mut. Extensions protect i from deletion. Reversing the rules wrongly gives [pas] for branch. The fourth derivation /sin/ → ʃin → ʃin fails. Do not conceal this error. The alternation in hut supports a hidden i independently of the consonant change.
One repair limits palatalization to postvocalic s before i. Another limits it to s before stem-final i, using the stem edge even when an extension follows. Both protect arrow. Test /masin/: the first gives [maʃin], the second [masin]. Alternatively store /paʃi/ and /kiʃi/ with no palatalization. The table does not show an alternation between s and ʃ within those stems. The listed analysis plus deletion is a serious competitor. A productive alternation across related forms would strengthen the rule account. Award three marks each for inputs, derivations, explicit failure and an alternative with a discriminating prediction.
# B: 6 marks
Stress the rightmost heavy syllable, otherwise the first, with codas and long vowels heavy. Alternatively stress the rightmost nasal-closed syllable, otherwise the first. Compare [mi.la.tan] with [mi.la.tak] and [mi.la.ta] with [mi.la.taː]. The general account selects final stress in the nonnasal closed and long cases. The nasal account selects initial stress in both. Award two marks for rules and two per controlled comparison.
# C: 6 marks
The high stem tone precedes a floating L that links to the retained vowel. A phrase-final low boundary tone could instead explain the fall if suffixed and bare forms differ in phrasing. Compare bare and suffixed tokens both medially and finally under matched sentence types. Award two marks each for links, alternative and controls. Use the total only to identify areas for revision. A correct prediction with no derivation does not earn the derivation marks.`
    }
  ]
};
