const academicModule = {
  id:'LING-108', title:'Core Issues and Academic Practice',
  goal:'Build a defensible argument about what speakers know. Learn to distinguish a finding from a proposed explanation and to report the limits of both.',
  entry:'Use the earlier workbooks as your reading file. The study reports in this course are fictional teaching examples, not published results. Keep the short critique in section 5, presentation in section 10 and final paper in section 11. No data collection is required.',
  sources:`<p>For acquisition and learning: Crain and Nakayama (1987), Structure Dependence in Grammar Formation, Language 63, 522–543; Pullum and Scholz (2002), Empirical Assessment of Stimulus Poverty Arguments, The Linguistic Review 19, 9–50. For universals: Evans and Levinson (2009), The Myth of Language Universals, Behavioral and Brain Sciences 32, 429–448.</p>
    <p>For comparison across species: Hauser, Chomsky and Fitch (2002), The Faculty of Language, Science 298, 1569–1579. For language and thought: Winawer et al. (2007), Russian Blues Reveal Effects of Language on Color Discrimination, <a href="https://doi.org/10.1073/pnas.0701644104">PNAS 104, 7780–7785</a>. For interpreting brain measurements: Poldrack (2006), Can Cognitive Processes Be Inferred from Neuroimaging Data?, Trends in Cognitive Sciences 10, 59–63.</p>
    <p>These references identify debates to investigate. Cite a source as read only if you consulted it. The independent assignments can instead cite the numbered workbook sections.</p>`,
  units:[
    {
      id:'knowledge', title:'What can a judgment reveal?',
      lead:'A speaker understands a sentence they have never heard before. Does this show that they know a rule? What else might produce the same behavior?',
      text:`# Three levels of a claim
A mental grammar is a proposed system of knowledge that supports production and interpretation. It is not a handbook of recommended usage. A record of one utterance is an observation. A statement about a regular relation among utterances is a generalization. A claim about the representation that makes the regularity possible is an explanation. Keep the three levels separate in your notes.
Consider The dog that chased the cats is asleep. The singular form is agrees with dog rather than the adjacent plural cats. The observation concerns this sentence. A generalization says that agreement follows the head of the subject phrase. One explanation says that a speaker builds a hierarchical phrase and retrieves a number feature from its head.
# Rival explanations
A learner who always follows the first noun also selects is here. Change the sentence to Beside the cats, the dog is asleep. A first-noun strategy now favors are. The head analysis still selects is. A control such as The dog is asleep checks the shared prediction but cannot choose between the accounts.
A speaker who produces are once might have retrieved the wrong noun under processing pressure. A theory of knowledge and a theory of how that knowledge is used make different claims. To preserve that distinction without dismissing inconvenient evidence, specify before looking at the results what error pattern your processing explanation predicts.`,
      task:'For The photo of the children is missing and Near the photo, the children are waiting, identify the controller and the nearest noun before the finite verb. Test first-noun, nearest-noun and head rules. Write one sentence at each of the three levels of claim.',
      key:'Photo controls is in the first example, where children is nearest. Children controls are in the second, where it is also nearest. The first-noun rule succeeds only on the first and the nearest-noun rule only on the second. The head rule fits both. A claim about mental representation still needs a reason to favor it over a strategy that happens to make the same choices on these two items.'
    },
    {
      id:'sources', title:'Read a paper against its evidence',
      lead:'An abstract says that readers “ignore agreement errors”. The methods section says the researchers measured time spent on one word. What evidence connects the two claims?',
      text:`# A miniature paper for audit
Report A, fictional, paragraph 1. We asked whether readers detect mismatches in number. Twenty-four readers each saw eight sentences, four with matching subjects and verbs and four with mismatches. Each sentence appeared in only one condition across the entire study. Readers advanced through the words with a key.
Paragraph 2. Mean reading time at the verb was 420 milliseconds in the matching set and 421 in the mismatch set. The next word took 375 and 440 milliseconds respectively. We excluded advances above two seconds. The report did not give the number of exclusions or separate participant results.
Paragraph 3. The one-millisecond difference at the verb shows that readers ignore number agreement.
# Reconstruct the warrant
A warrant connects evidence to a conclusion. Here it would have to say that any detection produces an immediate difference at the verb large enough to appear in these averages. But processing can spill over to a later word. The 65-millisecond difference at the next position matters. Different sentence sets could also differ in word length or predictability. Neither an immediate null effect nor a later difference settles the mechanism.
Create an evidence note with the report identifier, location, observed measure, comparison and strongest conclusion you can defend. Write a separate field for your criticism. This prevents your inference from reappearing in your notes as something the author reported.`,
      practice:[['How many more milliseconds did the following word take on average in the mismatch set? Enter digits.','65','Subtract the matching condition at the same position.','440 minus 375 is 65. This is a difference of means, not a count of readers.']],
      task:'Write a 120-word abstract replacing paragraph 3. Include the sample size, item allocation, both differences and one missing quantity. Then name a measurement that could distinguish failure to detect an error from detection without a delay at the verb.',
      key:'The study reports nearly equal average verb times and a larger difference one word later. Because different sentences supplied each condition, item properties remain a rival explanation. The means alone do not show whether most readers behaved similarly. Exclusion counts by condition would help assess selective loss. A separate judgment about the same contrast could show sensitivity without immediate slowing, although asking for judgments could itself alter attention.'
    },
    {
      id:'universals', title:'A universal needs a denominator',
      lead:'If every observed language with property A has property B, the informative cases are the languages with A. The others cannot test that direction of implication.',
      text:`# Define the proposition
An unrestricted universal claims a property for every language. An implicational universal says that if A holds, B holds. A tendency predicts a distribution rather than an exceptionless restriction. A counterexample to an implication must combine A with absence of B. A language with B but no A tests the converse instead.
For this constructed sample, A means that ordinary transitive clauses usually place the object before the verb. B means that spatial adpositions usually follow their noun phrase. Apply both criteria to the same variety. Unknown is not the same as absent.
|Variety|Family|A|B
|L1|East|yes|yes
|L2|East|yes|yes
|L3|East|yes|yes
|L4|West|no|yes
|L5|North|yes|unknown
|L6|South|no|no
Three varieties support the implication directly, but all three belong to the same family. The sample therefore confounds ancestry with the presence of both properties. L4 defeats the converse. L5 matters precisely because it could supply the missing counterexample.
# Compare like with like
A description based on one elicited sentence may identify a possible order rather than the usual order. If a grammar permits both orders, the coding manual needs a rule for deciding whether one is usual. Changing the definition after encountering an exception can make a proposal immune to evidence. Record the definition first and report uncertain cases separately.`,
      practice:[['How many rows have known B and satisfy the antecedent A?','3','Exclude a missing B even if A is present.','L1 through L3 supply fully coded positive antecedents.']],
      task:'Suppose L5 turns out to have B = no. Evaluate the strict implication and the statement “among observed A varieties, most have B”. Compare the result of weighting each A family equally. Why might geography still matter after balancing families?',
      key:'L5 defeats the strict implication. Three of four A varieties have B, so the sample majority statement holds. Within East the proportion is 1 and within North it is 0. Their equal-weight mean is 0.5, not a strict majority. Contact among neighbors can create similarities even across families. Neither weighting scheme alone estimates a universal probability.'
    },
    {
      id:'learning', title:'The input and the learner',
      lead:'A child need never hear the exact question they produce. That fact rules out one explanation, not every account based on experience.',
      text:`# What would have to be missing?
A poverty-of-the-stimulus argument tries to establish that the information available to a learner is insufficient to explain some acquired knowledge without particular prior constraints. It needs a precise target, a description of the available evidence and a specified learner. Simply noting that the target is complex does not show that it cannot be learned.
For yes/no questions compare moving the first auxiliary with moving the main clause auxiliary. The boy who can swim will compete distinguishes the rules. A child who asks Will the boy who can swim compete? favors the structural rule on this trial. Familiar examples with only one auxiliary do not distinguish the rules directly.
# Direct and indirect evidence
A corpus search for questions with subject relatives can estimate the frequency of one kind of direct evidence. Other sentences might teach where a subject ends, which auxiliaries combine with which verbs or which strings recur as units. A learner that uses these patterns has different informational resources from one that memorizes whole questions.
Both theories can assume something prior to experience. The disputed point might be whether a bias toward hierarchical structure is specific to language or follows from a more general ability to organize sequences. A useful comparison specifies what each account predicts for unfamiliar constructions rather than labeling one theory “nature” and the other “learning”.`,
      task:'A fictional archive contains 12,000 questions, of which six directly distinguish the rules. Calculate the frequency per thousand. Identify two reasons why this archive does not tell you what an individual child learned. Give an example of evidence relevant to phrase boundaries that is not itself a yes/no question.',
      key:'Six divided by twelve thousand gives 0.5 per thousand. The sample may not represent any individual’s input and the learner may not notice or understand each example. A declarative such as The boy who can swim and the girl who can dive will compete provides coordination evidence about subject structure. Its usefulness depends on the learner’s representations.'
    },
    {
      id:'critique', title:'Coursework I: critique a learning claim',
      lead:'The authors of a fictional report conclude that children are born knowing which auxiliary to move. Audit each premise before you decide what the study shows.',
      text:`# Report B: question formation
Paragraph 1. Twelve learners produced questions about pictures. Each saw three prompts that could distinguish a first-auxiliary rule from a main-auxiliary rule and three controls with only one auxiliary. Every critical prompt used the phrase the dog who can swim and the main auxiliary will. Controls described familiar animals.
Paragraph 2. For critical prompts, 24 responses placed will first and preserved the relative clause. Three placed can first instead. Nine were fragments or statements. Twenty-one of the 24 structural responses came from seven learners. On controls, 33 of 36 responses were well-formed questions.
Paragraph 3. No question with the dog who can swim occurred in the accompanying 500-question archive. The authors infer that learners could not have learned the structural rule from language input.
# Plan a critique
Start with the narrowest positive finding. Reconstruct the strongest version of the argument for the conclusion. Then isolate a premise that the evidence fails to establish. A useful objection identifies the effect on interpretation. “The study was small” is incomplete without saying which comparison the sample cannot support.
Report both denominators. Restricting analysis to the 27 responses that choose one of the rules estimates a conditional proportion. Including fragments estimates how often a structural question appeared per opportunity. Neither number gives the fraction of learners with a stable grammar.`,
      task:'Write 700 words. Give both proportions and explain the controls. Test a template account that places will first whenever the memorized subject occurs. Propose two critical items with different auxiliaries. Address the archive search and distinguish evidence for a structural generalization from evidence for its origin. Cite Report B by paragraph. Do not collect new data.',
      key:'Structural responses represent 24/27 = 88.9% of classified choices and 24/36 = 66.7% of opportunities. Controls establish that question production was often possible without a competing auxiliary. They do not test the competing rules. The same subject and auxiliary recur on every critical trial. A template therefore fits many correct responses. Compare The birds that have landed can fly and The cat that will jump has arrived. The structural predictions begin Can and Has. A search for one string misses other structures and indirect cues. Paragraph 2 favors structural outputs over first-auxiliary outputs on these items. Paragraph 3 does not isolate an innate source. Check that each criticism leads to a changed prediction or a narrower conclusion.'
    },
    {
      id:'thought', title:'Does naming change discrimination?',
      lead:'A group is faster to distinguish colors on opposite sides of a naming boundary. Does language change perception, memory, the choice of response or some combination?',
      text:`# Specify which stage is measured
A color comparison task can involve encoding a stimulus, retaining it, comparing alternatives, choosing a response and pressing a key. A time difference at the end can originate at several stages. A claim that language affects some part of the task is weaker than a claim that the visual system cannot represent a distinction without a word for it.
Report C, fictional. The same group completed three versions of a color discrimination task. Across pairs straddled a naming boundary. Within pairs did not. Mean response times in milliseconds refer to correct trials only. Physical distances were matched by one specified color metric.
|Concurrent task|Within|Across
|None|640|590
|Repeat digits|710|705
|Tap a pattern|700|650
The across advantage is 50 milliseconds without a second task and 5 during digit repetition. The change in the advantage is 45 milliseconds. Tapping preserves the original difference despite a general slowdown. This comparison is more informative than comparing 590 with 705, which mixes general slowing with the boundary effect.
# Consider alternatives
Digit repetition may occupy verbal resources, consistent with an account using names during comparison. But it might also impose a different memory demand. Matching a physical metric does not guarantee matching perceptual distance. Without error rates we cannot exclude a shift toward fast guesses in one condition. These figures illustrate reasoning and are not the measurements in Winawer et al.`,
      practice:[['By how many milliseconds does the boundary advantage shrink from tapping to digit repetition?','45','Compare differences within each row first.','The advantages are 50 and 5 milliseconds.']],
      task:'Write a result sentence and an interpretation sentence for Report C. Then describe a possible accuracy pattern that would undermine a speed-only explanation. Why would a claim that language makes within-category discrimination impossible conflict with the reported procedure?',
      key:'Across responses were faster by 50 milliseconds during tapping and 5 during digit repetition. The smaller difference under verbal load is compatible with use of labels during the task. If faster across responses also had far more errors, a speed–accuracy tradeoff would be plausible. Correct within-category trials existed because the report computed their mean. Their frequency and relation to chance remain unknown.'
    },
    {
      id:'brain', title:'Inferring a process from a signal',
      lead:'A response is common when people process speech. When the response occurs, how likely is speech processing? These are different conditional questions.',
      text:`# Read the table in both directions
Report D is a fictional set of task blocks. A signal exceeded a threshold in a predefined region. The labels describe the assigned task, not direct observation of a mental process.
|Task|Signal present|Signal absent
|Speech comparison|18|2
|Other tasks|32|48
In speech blocks the signal appeared in 18/20 = 90%. Of all blocks with the signal, 18/50 = 36% involved the speech task. The denominator changes because the second question starts by selecting positive signals. Inferring that a process occurred from an observed response is often called reverse inference. It depends on how selectively the response tracks the process and on how common the process is in the comparison set.
# Relate a sound to its control
Suppose the speech task compares two consonants while the control presents silence. Differences could reflect hearing any sound, making a decision or maintaining a stimulus in memory. A comparison with a matched nonspeech sound and the same decision demands would remove some alternatives. It would not prove the region performs one computation exclusively.
A regional association also does not demonstrate necessity. Evidence about disruption or impairment can answer other questions, but differences in task difficulty and the contributions of connected regions still require attention. Do not turn a group average into an individual diagnosis.`,
      task:'Hold the conditional rates fixed but consider 80 speech blocks and 20 other blocks. Calculate the expected positive count in each group and the proportion of positive blocks assigned to speech. Explain the change without proposing a new neural mechanism.',
      key:'At 90% there are 72 expected positives in speech blocks. The other rate is 32/80 = 40%, giving eight positives. Of 80 positives, 72 or 90% now come from speech. Only the mixture of tasks changed. This does not identify which component of a speech task the signal tracks.'
    },
    {
      id:'evolution', title:'Modality, communication and origins',
      lead:'A claim about the evolution of language can concern a signal, a learning ability or a system for combining meanings. A finding about one may leave the others open.',
      text:`# Separate the channel from the structure
Signed languages use patterned contrasts in handshape, location and movement. Their grammar does not require a sequence of speech sounds. A theory identifying human language with vocal imitation alone therefore misses a central case. This observation does not establish that the historical first language was signed. A fact about present possibilities is not a chronology.
# A constructed comparison
An archive describes an animal signal A in feeding contexts, B in travel contexts and AB before travel toward a feeding site. One account assigns a meaning to each component and a rule to their combination. Another stores three signals independently. Observing AB many times improves an estimate of its distribution but does not by itself decide whether a receiver combines its parts.
Suppose a fourth signal C occurs near water. A prediction for CB can distinguish the accounts if we state the order and the rule before examining the record. If the rule means travel toward the resource identified by the first signal, CB predicts travel toward water. A successful prediction would count against a list restricted to the old signals. It would not establish unrestricted human syntax.
# Historical inference
A shared ability can reflect inheritance from a common ancestor or independent adaptation to similar pressures. Evidence about the distribution of related capacities across species helps compare histories. Language change within a community is a different process: a greeting can spread within decades without a change to the biological capacities of the people using it.`,
      task:'Write two predictions for BA under two distinct combination rules that both fit AB. Explain why absence of BA in a small archive is weak evidence. Compare this problem with the template alternative in Report B. Use the fictional record only.',
      key:'An ordered rule could require resource first and action second, so BA has no licensed interpretation. An unordered combination could give BA the same meaning as AB. The archive may simply lack a context in which BA could occur. Both this case and Report B require new combinations to separate a stored whole from a general operation. Evidence for recombination in one system is not evidence that the two systems share every mechanism.'
    },
    {
      id:'citation', title:'Make every claim traceable',
      lead:'A paraphrase changes the wording. It does not convert another person’s observation into your own finding.',
      text:`# Keep a source ledger
Record the author or responsible organization, title, version or date, location of the passage and what you actually consulted. Keep verbatim text in quotation marks from the moment you take notes. Add a separate sentence stating the role of the source in your argument. For a calculation preserve the original counts, any exclusions and the transformation you applied.
For example, write: “Among the classified critical responses, 24 of 27 began with the main auxiliary (my calculation from LING-108, Report B, paragraph 2).” The count comes from the exercise. The denominator reflects your decision to exclude nine fragments or statements. A reader can now reconstruct both steps.
# Primary and secondary access
If you read only a textbook’s description of an experiment, cite the textbook passage as your source. You can name the experiment as described there, but do not invent page numbers or imply you checked the original methods. A bibliography in this workbook is a route to a source, not proof that you read it.
A direct quotation needs an exact location. A paraphrase still needs attribution. An adapted example should say which words or conditions you changed. A fictional example should never acquire a real author’s name merely because it illustrates a related phenomenon.
# Audit assistance
If you used an editor, tutor or text generator, state the task it performed. Check every reference and calculation against the available record. Remove unverifiable claims. A plausible citation is not evidence that the cited text says what you need.`,
      task:'Repair this draft: “Winawer et al. showed a 45 ms effect, proving words change what everyone sees.” Assume you read only Report C. Supply an in-text citation, a bibliography entry for the material actually read and a sentence explaining what further evidence would be needed. Then distinguish your calculation from the supplied values.',
      key:'“In a fictional task, the across-category advantage was 45 milliseconds smaller during digit repetition than tapping (my calculation from Free Linguistics Curriculum, LING-108, section 6, Report C).” Reference: Free Linguistics Curriculum. Core Issues and Academic Practice. Section 6, Does naming change discrimination?, Report C, offline workbook, version consulted. Add the actual version or access date. The four times are supplied; subtracting the two differences is your analysis. A claim about early perception needs evidence separating encoding from memory and response selection.'
    },
    {
      id:'defense', title:'Oral defense and revision',
      lead:'A listener can follow the calculations and still reject your conclusion. Build a presentation around the inference most open to challenge.',
      text:`# A four-minute argument
Use the first minute to specify a disputed claim and a concrete contrast. In the second minute, show the decisive records and name the denominator. In the third, reconstruct a rival account in terms its proponent could accept. In the fourth, give a separating prediction and state what you would still not know.
For Report D, the opening could be: “A signal appears in nine out of ten speech blocks. Yet most blocks with that signal are not speech blocks.” Explain the reversal by identifying the two reference sets before giving the arithmetic. A listener who misses the conditioning event cannot evaluate a percentage.
# Prepare for a real objection
A weak objection says the report could be wrong. A stronger one says that changing the mixture of tasks changes the result without changing the signal’s selectivity. The second objection identifies a manipulable assumption. Answer it with a worked alternative rather than a restatement of the conclusion.
Practice privately or prepare an equivalent written defense. No recording or upload is required. The written alternative checks argument structure and responsiveness, not oral delivery.`,
      task:'Choose Report A, B, C or D. Prepare four slide captions and a spoken explanation or a 450-word written defense. Then answer these questions without reading your first draft: “Which observation would persuade you to change your mind?” and “Which result could arise even if your explanation were false?” Record one revision prompted by each question.',
      key:'For Report A, a possible sequence is: a claim about detection; two positions with different delays; an item-selection alternative; and a comparison using matched versions of the same items. If the later difference vanished after matching, the spillover interpretation would weaken. If mismatched sentences happened to have longer following words, the difference could arise without agreement processing. Assess whether each caption advances the argument and whether the answer to each objection changes a specific claim. Do not infer speaking proficiency from a written script.'
    },
    {
      id:'paper', title:'First-year synthesis: evidence for structure',
      lead:'A learner uses a familiar opening in a new sentence. Does that establish a productive rule? Bring evidence from several courses to bear on one precise claim.',
      text:`# Report E: transfer to new combinations
A fictional follow-up uses a different learner group from Report B. Each row contains 30 trials. The report does not state how many learners contributed to each row. A structural response fronts the main auxiliary, preserves the subject relative and keeps the remaining verb form appropriate. A linear response fronts the first auxiliary. Other includes incomplete and unclassified answers.
|Prompt type|Structural|Linear|Other
|Familiar subject and auxiliaries|26|2|2
|New subject, familiar auxiliaries|22|4|4
|New subject and auxiliaries|15|5|10
All familiar prompts contain a short subject relative. New subjects contain longer relative clauses. The new auxiliaries also occur less often in the practice items. The authors conclude that the decline in structural responses proves that learners store complete questions and lack productive rules.
# Bring earlier analyses into the argument
Use LING-105 section 9 to specify the competing rules. Use LING-104 section 10 to reconsider whether a single pronunciation or form identifies a unique underlying structure. For a parallel problem about productivity use LING-103 section 7. LING-107 section 3 supplies the distinction between a token estimate and a speaker estimate. You may disagree with a proposed analogy. State where it breaks down.
The portfolio below gathers your saved course responses. It does not transmit them or assign a grade. If a response is missing, you can reconstruct the argument directly from the relevant workbook section.`,
      lab:yearPortfolio(),
      task:`Write 1,800–2,200 words. First, give a labelled example where the two question rules disagree. Calculate structural rates per opportunity and per classified answer. Identify the confounds. Compare Reports B and E without pooling their counts. Defend the strongest version of a template account and the strongest version of a structural account. Use two earlier modules and give precise section references.
Propose a crossed comparison in which familiarity and length vary independently. Predict what each theory should do. Identify what your comparison would not settle about innateness. Append a source ledger and a revision note answering one objection from your oral defense. Do not collect participant data.`,
      key:`# Numerical audit
Structural responses per opportunity are 26/30, 22/30 and 15/30, or 86.7%, 73.3% and 50%. Among classified responses the corresponding figures are 26/28, 22/26 and 15/20, or 92.9%, 84.6% and 75%. The decline persists, but its size depends on how incomplete responses enter the question. Neither denominator gives the proportion of individuals with a stable strategy.
# Model argument
A list restricted to the familiar complete questions cannot simply retrieve the new items. A template with variable noun slots and familiar auxiliary combinations could transfer partially. A structural account predicts the same main-clause choice across items but can accommodate increased errors under independently specified memory demands. The present table changes subject length with novelty. It also changes practice frequency. Report B lacks the transfer contrast and concerns a different sample. It cannot serve as a matched baseline.
Compare short familiar, long familiar, short novel and long novel subjects with matched auxiliary exposure. A length-only processing account predicts a cost within both familiarity levels. A strict familiar-template advantage predicts differences at matched length. Both effects could coexist. Success in novel conditions does not distinguish a learned structural bias from an innate one.
# Portfolio review
Rate each dimension from zero to four: an explicit syntactic contrast, reproducible calculations, fair alternatives, a discriminating design, and traceable source use. Four requires correct evidence, an argument connecting it to the claim and an explicit limit. Two indicates a plausible claim without a complete demonstration. Zero indicates missing or contradictory evidence. For each weak dimension identify the earlier exercise you need to redo. Preserve both drafts and record what changed.`
    }
  ]
};

function yearPortfolio(year = 1) {
  const name = ['First-year','Second-year','Third-year'][year-1];
  return {
    html:`<figure><figcaption>${name} writing portfolio</figcaption><div id="yearDrafts"></div><button class="secondary" id="yearExport">Export ${name.toLowerCase()} writing</button></figure>`,
    start(root) {
      const books = modules.filter(m=>year === 3 ? /^(LING-3|BREADTH-|DEPTH-)/.test(m.id) : m.id.startsWith('LING-'+year+'0'));
      const entries = () => {
        const work = books.map(m=>[m.id,moduleText(m)]);
        if (year === 1) work.unshift(['LING-101',foundationsText()]);
        return work;
      };
      const list = root.querySelector('#yearDrafts');
      function refresh() {
        list.replaceChildren();
        for (const [id,body] of entries()) {
          const details = document.createElement('details');
          const title = document.createElement('summary');
          title.textContent = id + (body ? ' · Saved writing' : ' · No writing yet');
          const text = document.createElement('p');
          text.style.whiteSpace = 'pre-wrap';
          text.textContent = body || 'No responses in this browser.';
          details.append(title,text);
          list.append(details);
        }
      }
      refresh();
      root.querySelector('#response').addEventListener('change',refresh);
      root.querySelector('#yearExport').onclick = () => downloadText(name+' portfolio',entries().map(([id,body])=>id+'\n\n'+(body || 'No saved responses.')).join('\n\n'));
    }
  };
}
