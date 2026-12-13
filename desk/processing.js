const processingModule = {
  id:'LING-207', title:'Psycholinguistics',
  goal:'Use errors, response times and learning patterns to compare explanations of how people understand and produce language.',
  entry:'Review LING-108 on experimental claims and LING-201 on acoustic cues. All records here are fictional. Work only with the supplied materials. Do not test children, recruit participants or interpret the exercises as clinical assessments. Keep your model comparison and error analysis for the final report.',
  sources:`<p>For spoken recognition: Marslen-Wilson (1987), Functional Parallelism in Spoken Word-Recognition, Cognition 25, 71–102; McClelland and Elman (1986), The TRACE Model of Speech Perception, Cognitive Psychology 18, 1–86. For sentence processing: MacDonald, Pearlmutter and Seidenberg (1994), The Lexical Nature of Syntactic Ambiguity Resolution, Psychological Review 101, 676–703.</p>
    <p>For production: Dell (1986), A Spreading-Activation Theory of Retrieval in Sentence Production, Psychological Review 93, 283–321; Levelt, Roelofs and Meyer (1999), A Theory of Lexical Access in Speech Production, Behavioral and Brain Sciences 22, 1–38. For reading and memory: Coltheart et al. (2001), DRC: A Dual Route Cascaded Model of Visual Word Recognition and Reading Aloud; Baddeley (2003), Working Memory: Looking Back and Looking Forward.</p>
    <p>For acquisition and the brain: Saffran, Aslin and Newport (1996), Statistical Learning by 8-Month-Old Infants, Science 274, 1926–1928; Hickok and Poeppel (2007), The Cortical Organization of Speech Processing, Nature Reviews Neuroscience 8, 393–402. The teaching datasets are not results from these studies.</p>`,
  units:[
    {
      id:'evidence', title:'From a response to a processing claim',
      lead:'A person presses a key 70 milliseconds sooner after hearing one word than another. Which part of recognizing the word took less time?',
      text:`# Specify the observable event
In a lexical decision task a listener decides whether a sound sequence is a word in a specified language. Reaction time depends on when the clock starts. Suppose the word lasts 480 milliseconds and the response occurs 710 ms after onset. Time from offset is 230 ms. Neither interval isolates the time spent retrieving the meaning. A listener can begin to recognize a word before its end.
|Set|Mean duration|Mean response from onset|Correct decisions
|Familiar|400 ms|650 ms|94/100
|Less familiar|490 ms|720 ms|82/100
Subtracting the durations gives 250 and 230 ms from offset, provided the duration means refer to the same trials as the response means. The familiar set goes from a 70 ms advantage to a 20 ms disadvantage. Neither summary proves that familiar words take longer or less time to retrieve. The duration difference changes the interpretation of the clock.
# Name the intervening processes
A serial model might add acoustic encoding time, lexical retrieval time, decision time and motor time. Subtraction isolates retrieval only if the other stages take equal time and the stages really add. In a cascade, partial output from one process feeds the next before the first has finished. A delay in one process may then overlap with work elsewhere.
Accuracy matters because a quick guess can yield a short latency. If the table reports only correct response times, more difficult trials may be missing disproportionately from one condition. An error is an outcome, not a reason to erase a trial from the record.`,
      practice:[['A 530 ms word receives a response 740 ms after onset. How many milliseconds after offset is the response?','210','Subtract stimulus duration.','740 minus 530 is 210.']],
      task:'Write a results paragraph with both clocks and the accuracy difference. Identify two ways that the less familiar set could differ besides familiarity. Describe a comparison that would make the retrieval interpretation stronger and a conclusion it would still not license.',
      key:'From onset the familiar set is faster by 70 ms. From offset it is slower by 20 ms. Accuracy is higher by 12 percentage points. Match duration, phoneme count and the point at which competing words diverge. Compare the same response mapping across conditions. Even a remaining difference could include decision confidence or effects of learning the task. These means do not reveal the moment when meaning became available.'
    },
    {
      id:'cohort', title:'Model laboratory: recognizing a word in time',
      lead:'After the first sound of a word, several entries may fit. A useful model must specify what happens when later evidence contradicts an early choice.',
      text:`# A miniature mental lexicon
The mental lexicon is a hypothesis about stored word knowledge and the links among form, meaning and grammatical behavior. Here represent just four forms as ordered strings of sounds. The invented forms are pat, pan, bat and ban. The corresponding training counts are 6, 2, 1 and 1. Each string has three segments. We assume the listener knows the word boundaries.
A strict cohort model retains entries that match every observed segment so far. A mismatching word cannot return. A graded model starts with a positive weight for every entry. Each matching position multiplies its weight by 1 and each mismatch multiplies it by 0.1. Divide each resulting weight by the sum to get a share of support. The two procedures below use the same starting weights to isolate the difference in mismatch treatment.
# Work through one update
After p, the strict model retains pat and pan with relative weights 6 and 2. The share for pat is 6/8 = 75%. The graded weights are 6, 2, 0.1 and 0.1. The share for pat is 6/8.2, about 73.2%. The next segment a matches every entry, so neither distribution changes. Evidence need not reduce competition at every instant.
These are deliberately small models. A support share is not a response time, a fixation probability or a direct measurement of activation. Predicting behavior requires another assumption connecting the model to the task.`,
      lab:cohortLab(),
      task:'Write a 600-word comparison. Record the distributions after p, pa and pat under both rules. Change the input to pam. Explain what each model does when no exact entry survives. Then use bat with equal and frequency-based starting weights. Give an observation that would distinguish the models and one that would not.',
      key:'For p and pa, strict shares in list order are 75%, 25%, 0%, 0%. Graded shares are about 73.2%, 24.4%, 1.2%, 1.2%. For pat, strict retains only pat. Graded weights are 6, 0.2, 0.1 and 0.01, so pat has about 95.1%. At pam no strict entry survives. All graded entries receive the same final penalty, so their shares return the pa distribution even though total support falls. For bat, graded weights are 0.6, 0.02, 1 and 0.1, versus 0.1, 0.01, 1 and 0.1 with equal priors. A forced choice of bat fits both rules. Reliable evidence of a discarded competitor later influencing responses would challenge strict elimination given a specified response model.'
    },
    {
      id:'priming', title:'What does a priming effect connect?',
      lead:'Seeing nurse after doctor can be easier than seeing nurse after carpet. Does that difference reveal a stored link between two words?',
      text:`# Separate the prime from the target
A prime precedes a target. To measure facilitation, subtract response time after a related prime from response time after an unrelated one. Hold the target fixed across lists. Otherwise the result could reflect how easy the targets themselves are. In this fictional visual lexical decision study the same targets occur across conditions but each reader encounters a target only once.
|Prime to target onset|Related|Unrelated|Neutral symbol
|100 ms|545|570|560
|800 ms|490|590|550
At the short interval the unrelated-minus-related contrast is 25 ms. Relative to the neutral condition, related trials are faster by 15 ms and unrelated trials slower by 10. At the longer interval the full contrast is 100 ms. A larger difference can reflect benefits, costs or both. The symbol baseline may itself require different processing from a word.
# Rival mechanisms
An activation account proposes that processing a word raises the availability of associated entries. An expectancy account proposes that a reader anticipates likely targets, particularly when many pairs are related. A decision account locates some benefit after target access: recognizing a relationship may encourage a word response. The accounts are not mutually exclusive.
Semantic similarity and association can come apart. A needle and thread often occur together but are not interchangeable tools. Two near synonyms may rarely occur together. A study that always varies both properties together cannot separate them.`,
      task:'Calculate benefits and costs at 800 ms. Construct a hypothetical comparison of high and low proportions of related pairs at both intervals. State an interaction predicted by a slow expectancy mechanism. Explain why a short interval alone does not establish unconscious processing.',
      key:'The related benefit is 550 − 490 = 60 ms. The unrelated cost is 590 − 550 = 40 ms. A slow expectancy mechanism predicts that raising the proportion of related pairs increases the relatedness effect especially at the long interval. Keep the critical pairs identical and change the filler distribution. Timing alone does not measure awareness, and repeated exposure can produce expectations before a particular trial starts.'
    },
    {
      id:'sentence', title:'Sentence comprehension before the sentence ends',
      lead:'While the editor checked the manuscript fell from the desk. At what point does a reader need to reconsider what the editor checked?',
      text:`# Two structures for a prefix
At the manuscript, one parse takes the noun phrase as the object of checked. A second ends the subordinate clause after checked and starts a new subject. At fell, the second analysis supplies a subject immediately. The first needs revision. Such a temporary commitment to an interpretation that later fails is called a garden path.
Compare “While the editor checked, the manuscript fell from the desk.” A comma signals a boundary. The noun phrase can now enter as the subject of fell from the start. This is a useful control, but adding punctuation also changes visual information and may itself change reading times.
|Condition|the manuscript|fell|from the desk
|No comma|475|510|625
|Comma|470|440|585
These fictional region times give differences of 5, 70 and 40 ms. Later difficulty can spill into the following region. Compare the same region across conditions rather than comparing a one-word region with a three-word region.
# Two accounts of commitment
A structural preference account might initially attach an available object to the current clause. A constraint-based account combines several cues, including how often checked occurs without an object, how plausible the object is and whether context favors a new subject. Both can predict a delay at fell. A comparison where plausibility varies before the disambiguating verb is more informative than another example with all cues aligned.`,
      task:'Bracket both prefix analyses. Compare the manuscript with the chandelier as the possible object of checked, keeping the disambiguating verb fell. Predict how a strong plausibility effect would change the comma contrast. Explain what properties of the new noun phrase would also need control.',
      key:'One parse is [While the editor checked the manuscript] and the other [While the editor checked] [the manuscript ...]. If a chandelier is a less plausible object in this context, a cue-sensitive account predicts less commitment to the object parse and a smaller comma benefit at fell. Match word length, frequency and plausibility as a subject of fell. A delayed effect of plausibility can also arise during revision, so its timing matters.'
    },
    {
      id:'memory', title:'Retrieval, interference and agreement',
      lead:'The key to the cabinets were missing. Why might a nearby plural noun make this error harder to notice?',
      text:`# Retrieval by cues
A memory system can keep a representation active or recover it when a later word requires it. In a cue-based account the verb prompts retrieval using features such as subject status and number. In the example, key has the required structural role while cabinets matches plural number. Retrieving the wrong noun can make were appear less surprising. An alternative is that the subject phrase was encoded with the wrong number before the verb appeared.
The table gives fictional mean reading times in milliseconds at the verb. The head key is always singular. The local noun is cabinet or cabinets. The verb is was or were.
|Local noun|Grammatical was|Ungrammatical were
|Singular|410|520
|Plural|415|465
The mismatch cost falls from 110 to 50 ms. Most of the shift comes from faster reading of the ungrammatical plural verb. An account that predicts equal confusion in grammatical and ungrammatical sentences would miss this asymmetry.
# Distinguish memory claims
A temporary store for speech sounds can explain some immediate serial recall patterns, including confusions among similar-sounding items. That does not establish that the same store maintains a syntactic dependency. A longer dependency also permits more potential distractors. Length, similarity and time should not all be varied together if the aim is to isolate interference.`,
      practice:[['By how many milliseconds does the mismatch cost decrease with a plural local noun?','60','Calculate the two within-row differences before comparing them.','110 minus 50 gives a reduction of 60 ms.']],
      task:'Give the simple effect of local number in each verb condition. An analyst predicts a symmetric cost of 55 ms on grammatical trials and a benefit of 55 ms on ungrammatical trials. Evaluate that prediction. Describe a contrast that holds dependency length fixed while changing how well a distractor matches a retrieval cue.',
      key:'Plural minus singular gives +5 ms with was and −55 ms with were. The benefit matches the prediction, but the grammatical cost does not in these means. We need variability to assess the discrepancy statistically. Vary only the number of an intervening noun within matched prepositional phrases. A further test could change structural position while holding number constant. The observed interaction alone does not uniquely locate the error at retrieval.'
    },
    {
      id:'production', title:'Production workshop: analyze the error, not the speaker',
      lead:'To say a sentence, a speaker has to decide what to convey, choose words, organize their grammatical roles and prepare a sequence of gestures. Which of these operations can a slip reveal?',
      text:`# Separate planning levels
A staged account distinguishes a message, a lexical representation with grammatical properties, a phonological form and a motor plan. The term lemma often refers to the lexical representation before its sound form is fully available. An interactive account allows activation at one level to affect candidates at another. Both can explain why a word related in meaning might replace the intended one.
# Constructed error file
The intended forms are supplied here. In natural conversation an analyst would often lack that information. Use the smallest defensible description before assigning a mechanism.
|ID|Intended|Produced
|A|red cup|ced rup
|B|paper bag|baper bag
|C|big dog|big bog
|D|pour the tea|pour the coffee
|E|the cat chased the dog|the dog chased the cat
|F|the key to the cabinets was lost|the key to the cabinets were lost
In A read ced with initial /k/. The two initial consonants exchange places while the vowels stay put. In B the later /b/ appears early, an anticipation. In C an earlier /b/ persists, a perseveration. The last two terms describe direction. They do not settle whether the source of the error was phonological planning or motor execution.
# Compare mechanisms fairly
An exchange of initial sounds suggests that material from both words was available before the first word was completed. It does not establish that every later word in the sentence had already been planned. A greater number of real-word than nonword errors might reflect lexical feedback, but also detection bias or the number of available real-word neighbors. Count opportunities, not just memorable slips.`,
      task:'Write a 700-word error analysis. Classify all six records and give a rival interpretation for D and E. Explain how F relates to section 5 without treating a comprehension time as a production error rate. A fictional archive has 24 real-word slips among 600 opportunities and 12 nonword slips among 150 opportunities. Evaluate the claim of a real-word bias.',
      key:'A is an onset exchange, B anticipation and C perseveration. D is a semantically related substitution, although a change of intention could sound the same. E exchanges the two nouns or reflects a reversed event plan. F is an agreement mismatch consistent with attraction. A common influence of an intervening plural is possible across production and comprehension, but their dependent measures differ. The rates are 4% and 8%. Raw counts favor real words while these opportunity-adjusted rates do not. The opportunity definitions and likelihood of detecting each slip still need justification.'
    },
    {
      id:'reading', title:'Reading words that do not follow a simple rule',
      lead:'A reader can pronounce an invented string they have never seen. The same reader can also pronounce an exception such as English pint. What knowledge does each success require?',
      text:`# Two ways to derive a pronunciation
A dual-route model includes a procedure that maps spelling units to sound units and a pathway that retrieves information about familiar whole words. For an unfamiliar but pronounceable string such as nist, the first procedure can produce a plausible pronunciation. For pint, applying the pattern in mint, hint and lint would give the wrong vowel in standard English pronunciations. Word-specific knowledge matters.
A distributed model can instead learn overlapping connections among spelling, sound and meaning. A familiar exception can receive strong support from repeated experience while common spelling patterns generalize to new strings. Successful performance on both tasks therefore does not by itself establish two independent routes.
# Fictional accuracy records
Each cell shows correct readings out of 20 matched attempts in a hypothetical acquired reading difficulty study. The novel strings were screened for more than one acceptable pronunciation.
|Profile|Regular familiar|Exception familiar|Novel
|P|19|9|18
|Q|19|18|8
The contrast reverses. P has more difficulty with exceptions than novel strings. Q shows the opposite pattern. This double dissociation challenges a single scale of overall difficulty with a fixed ordering of tasks. It does not prove that exactly two independent anatomical modules exist.
Developmental dyslexia concerns persistent difficulty acquiring fluent or accurate reading. Adult performance after an acquired change is not a direct model of a child learning to read. Instruction, language experience and the consistency of the writing system matter. No profile here is a diagnostic test.`,
      task:'Calculate exception accuracy minus novel accuracy for both profiles in percentage points. Give the difference between those contrasts. Propose a control for articulatory difficulty and one for word familiarity. Explain why a real-word advantage cannot be measured with regular words alone.',
      key:'P gives 45% − 90% = −45 points. Q gives 90% − 40% = +50 points. The contrasts differ by 95 points. Repetition of matched spoken forms could check whether the same sound sequences present production difficulty. Match exception and regular sets for print exposure and age of acquisition. A real-word advantage requires a comparison with nonwords, and the result may depend on which words were selected.'
    },
    {
      id:'brain', title:'Brain evidence and the limits of localization',
      lead:'A person can understand a word they have difficulty repeating. Repetition requires more than access to the word’s meaning.',
      text:`# Decompose a task
The temporal lobes include regions involved in analyzing auditory speech. Frontal and motor regions contribute to planning and producing speech. Parietal and temporal regions and the connections among them contribute to mapping sounds onto articulatory representations. A broad dual-stream proposal distinguishes ventral pathways involved in mapping sound to meaning from dorsal pathways involved in auditory–motor mapping. These are networks, not a map assigning one word class to each patch of tissue.
Compare three tasks. Spoken word-to-picture matching requires hearing the word, discriminating the pictures and choosing a referent. Immediate repetition requires an output plan and may be possible without full understanding. Picture naming starts from visual information and requires lexical and phonological retrieval. Each task recruits several processes.
|Fictional profile|Matching|Repetition|Naming
|R|38/40|16/40|34/40
|S|19/40|35/40|18/40
R’s relatively preserved naming makes a severe general inability to produce speech a poor sole explanation for low repetition. S’s repetition shows that accurate reproduction need not guarantee accurate selection of a picture. However, both poorly performed tasks for S involve pictures. A difficulty with visual recognition could imitate a semantic deficit.
# Compare evidence types
A lesion is an area of tissue damage. A relation between lesion location and performance can implicate a region or a connection, but damage may affect several processes at once. Functional imaging identifies changes associated with tasks. Activation during a task does not by itself establish necessity. Aphasia is an acquired language impairment; the name does not determine which components are affected in an individual.`,
      task:'Build a process-by-task chart for auditory analysis, picture recognition, semantic access and speech output. For S propose a comprehension comparison without pictures and a visual comparison without spoken words. For R compare a sound-to-articulation account with a short-term retention account. Limit the exercise to design reasoning.',
      key:'All three language tasks need different combinations of processes. Matching uses auditory and picture analysis plus a link to meaning. Repetition needs auditory analysis and output, with no logical requirement to select a referent. Naming uses visual recognition and output. Spoken synonym judgments and nonverbal picture matching help separate two accounts of S. For R, a delay manipulation at matched sequence length tests retention, but delayed repetition can also invite rehearsal. No lesion site or clinical diagnosis follows from this table.'
    },
    {
      id:'learning', title:'Acquisition: finding units in a stream',
      lead:'An infant hears overlapping cues rather than a list of words separated by reliable silences. Can the sequence of syllables itself carry information about boundaries?',
      text:`# Count conditional probabilities
In a constructed training stream each syllable except the last has a successor. The table includes only positions with an observed successor. Read a row as the possible continuations of its first syllable. A transitional probability is the number of occurrences of a pair divided by all counted continuations of the first syllable.
|First syllable|Next pa|Next bi|Next ku|Next lo
|pa|0|30|0|0
|bi|10|0|0|20
|ku|0|0|0|10
|lo|20|0|10|0
The pair pa-bi occurs 30 times and has probability 1 given pa. The pair ku-lo occurs only 10 times and also has probability 1 given ku. The pair bi-pa has the same count as ku-lo but probability 10/30. A learner tracking counts alone treats the latter two alike. A learner tracking conditional probabilities distinguishes them.
# What has been learned?
A learner could propose boundaries after syllables with several possible continuations. In this file pa-bi and ku-lo are plausible units. Neither probability nor frequency supplies a meaning or proves that these are words. Familiarization followed by a difference in looking time can show discrimination under suitable controls. A preference for a familiar pattern and a preference for novelty can both occur under different conditions, so direction needs an explicit prediction.
A learning mechanism and an initial bias are compatible. A learner must have a way to represent events and retain some history to estimate a transition. Evidence that distributional information is useful does not establish that it is sufficient for every aspect of language.`,
      practice:[['How many counted continuations of bi are there?','30','Sum across the bi row, not down the bi column.','Ten pa and twenty lo continuations give 30.']],
      task:'Compare lo-ku with ku-lo by count and probability. Create a test pair that distinguishes an account based on frequency from one based on transition probability using the existing table. Explain why a discrimination effect would not demonstrate that a child had acquired the syntax of the units.',
      key:'Both pairs occur ten times. The probability of ku after lo is 10/30, compared with 10/10 for lo after ku. A count-only model predicts equality. A forward-transition model gives greater support to ku-lo. The two sequences differ in order as well as probability, so an actual design would counterbalance syllable identities. Distinguishing sequences does not establish categories, meanings or how the sequences combine in clauses.'
    },
    {
      id:'generalization', title:'Generalization beyond the training examples',
      lead:'A learner first says went, later says goed and eventually says went again. Why can a new error be evidence of learning?',
      text:`# Track the denominator
An overregularization applies a productive pattern where the conventional target is irregular. In this fictional longitudinal file, the target is an irregular past tense. The counts cover all elicited past contexts for a fixed list of verbs. Other includes bare stems and no response.
|Session|Conventional irregular|Regularized|Other
|Early|8|0|12
|Middle|10|6|4
|Late|18|1|1
Among overt marked responses the conventional proportion falls from 8/8 to 10/16 before rising to 18/19. Among all opportunities it rises from 8/20 to 10/20 to 18/20. A U-shaped curve in the first measure coexists with steady improvement in the second. Neither measure alone establishes a sequence of mental grammars.
# Compare mechanisms
One proposal stores familiar irregular forms and uses a productive default when retrieval fails. Another learns graded mappings between present and past forms, with similar items influencing one another. Both can produce a temporary rise in errors. Vary the similarity of invented verbs to familiar irregular families while holding exposure constant. A categorical default without analogy predicts less sensitivity to neighborhood than a model that generalizes from similar forms.
For subsequent language learning, age of first exposure can covary with amount of input, schooling, literacy and contexts of use. A comparison of groups differing in all of these cannot isolate maturation. Likewise, a difference between spoken and signed language learning can reflect access to fluent input rather than the sensory channel itself.`,
      task:'Calculate the three regularization rates among marked responses and among opportunities. Give an item-level explanation for the middle session. State why these aggregate records do not document one particular verb passing through all three stages. Add a prediction that could distinguish the two simplified mechanisms.',
      key:'Among marked forms the rates are 0%, 37.5% and roughly 5.3%. Among opportunities they are 0%, 30% and 5%. New attempts on previously omitted low-frequency verbs could supply the errors while previously correct verbs remain correct. A verb-by-session record is needed to trace an individual trajectory. Matched novel verbs with different similarity to irregular neighbors could show graded irregular responses, challenging a strict default-only generalization account.'
    },
    {
      id:'report', title:'Final report: when a competitor returns',
      lead:'An invented study claims to have proved that context changes perception. Decide what the measurements establish and what further assumptions the claim needs.',
      text:`# Study file
The display contains four familiar pictures called pat, pan, bat and ban. In each trial a spoken instruction ends with pat. Early in the word the first consonant is either clear or degraded. An earlier sentence favors pat or gives no information. Each of 20 fictional listeners supplies five trials per condition. The display positions are balanced. All degraded trials occur in the second half of the session. The same sound recording is reused within each clarity condition.
The table counts trials with a look at pat at two specified instants after word onset. Each instant permits one coded outcome per trial. Other outcomes include looks away from the pictures. The final column counts correct picture choices. There are 100 trials per row.
|Signal and context|250 ms|650 ms|Correct
|Clear, neutral|45|82|96
|Clear, supportive|62|88|98
|Degraded, neutral|25|65|86
|Degraded, supportive|55|84|95
The report claims that supportive context restored an eliminated word candidate inside the perceptual system. It gives no individual trial transitions, no acoustic classification of the degraded consonant and no separate counts for the other three pictures. Eye movements take time to plan. A fixation timestamp is not the time at which acoustic information first influenced processing.
# Before reading the comparison
Write one prediction for a strict model that actually receives b as its first segment. Write a second for the graded model with training weights and the full input bat. State how, if at all, each prediction could be compared with looks at a picture.`,
      task:`Write 1,800–2,300 words. Calculate context benefits for each signal condition at both times and for final accuracy. Compare the two benefits at each outcome. Use the section 2 model to calculate support for pat after bat. State exactly what an elimination account must assume to be contradicted by these data.
Give two explanations for the apparent recovery that do not require perceptual feedback. Calculate the minimum and maximum number of degraded supportive trials with a target look at both instants. Explain what the bounds say about claims of recovery within trials. Propose a better design on paper, address the sampling units, and end with a replacement abstract of at most 120 words. Use no participant data beyond this file.`,
      key:`# Numerical audit
At 250 ms the context benefits are 17 and 30 percentage points for clear and degraded speech. The difference of benefits is 13. At 650 ms the benefits are 6 and 19, again a difference of 13. Final accuracy benefits are 2 and 9, a difference of 7. The different outcomes need not measure the same process. Under strict matching of bat, pat is eliminated. In the graded model its support is 0.6/1.72, about 34.9%. That value is not a predicted fixation rate without an explicit mapping.
# Recover the possible overlap
Of 100 degraded supportive trials, 55 had an early target look and 84 a late one. At least 55 + 84 − 100 = 39 had both. At most 55 had both. Thus between 29 and 45 had a late target look without an early one. Lack of an early look does not mean the word was considered and eliminated. The table contains no direct measure of that event.
# Alternative reasoning
The signal might remain ambiguous rather than being categorized as b. Context might guide visual attention or a final decision without altering the acoustic representation. The strict model would need a known mismatching input, irreversible elimination and an observation rule excluding target looks from other causes. A stronger comparison varies order, uses several recordings and target words, preserves trial histories and separates context effects before sound onset from later shifts. Repeated trials cluster within listeners and the single target limits lexical generalization.
# Model abstract
In a fictional picture selection study, supportive context increased target looks and correct choices. The context difference was larger for degraded speech at both sampled times. Because degradation was confounded with session order and individual transitions were unavailable, the results cannot establish a return of an eliminated word candidate. A model linking acoustic evidence to gaze and choice is needed to locate the effect.
Award four points each for contrasts, model calculations, overlap reasoning, rival accounts and design revision. Require a specific prediction and an explicit limitation for full credit in each area. Revise any sentence that treats a look as a direct observation of a lexical representation.`
    }
  ]
};

function cohortLab() {
  const words = ['pat','pan','bat','ban'];
  return {
    html:`<figure id="cohortLab"><figcaption>Support after each segment</figcaption>
      <label>Input <select><option>pat</option><option>pam</option><option>bat</option></select></label>
      <label>Segments heard <select><option>0</option><option selected>1</option><option>2</option><option>3</option></select></label>
      <label>Starting weights <select><option>Training counts</option><option>Equal</option></select></label>
      <div></div><p role="status"></p></figure>`,
    start(root) {
      const lab = root.querySelector('#cohortLab');
      const [input,length,start] = lab.querySelectorAll('select');
      function update() {
        const heard = input.value.slice(0,Number(length.value));
        const prior = start.selectedIndex ? [1,1,1,1] : [6,2,1,1];
        const scores = words.map((word,i)=>{
          const misses = [...heard].filter((sound,j)=>sound!==word[j]).length;
          return [misses ? 0 : prior[i],prior[i]*0.1**misses];
        });
        const totals = [0,1].map(k=>scores.reduce((sum,row)=>sum+row[k],0));
        const rows = scores.map((row,i)=>{
          const shares = row.map((weight,k)=>totals[k] ? (100*weight/totals[k]).toFixed(1)+'%' : 'Undefined');
          return `|${words[i]}|${shares.join('|')}|${row[1].toFixed(3)}`;
        });
        lab.querySelector('div').innerHTML = reading(['|Word|Strict|Graded|Graded weight',...rows].join('\n'));
        lab.querySelector('p').textContent = `Heard: ${heard || 'nothing'}. Graded total: ${totals[1].toFixed(3)}.` + (totals[0] ? '' : ' No strict candidate remains.');
      }
      lab.onchange = update;
      update();
    }
  };
}
