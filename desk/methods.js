const methodsModule = {
  id:'LING-208', title:'Research Methods and Statistics',
  goal:'Turn a linguistic claim into a study you can audit. Reconstruct a dataset, estimate an effect, test a rival explanation and defend a research proposal.',
  entry:'Bring an analysis from LING-201 or LING-207. All data, transcripts and study summaries in the exercises are fictional. Use only the supplied material. A proposal is not permission to collect, reuse or share participant data.',
  sources:`<p>For further study: Litosseliti, ed. (2018), Research Methods in Linguistics, 2nd edition; Winter (2020), Statistics for Linguists: An Introduction Using R; Braun and Clarke (2006), Using Thematic Analysis in Psychology, Qualitative Research in Psychology 3, 77–101.</p>
    <p>For inference and generalization: Clark (1973), The Language-as-Fixed-Effect Fallacy, Journal of Verbal Learning and Verbal Behavior 12, 335–359; Wasserstein and Lazar (2016), The ASA Statement on p-Values, The American Statistician 70, 129–133. For research responsibilities: Linguistic Society of America, Ethics Statement (2009). The workbook uses original exercises and an offline calculator. No statistical software is required.</p>`,
  units:[
    {
      id:'question', title:'From a literature review to a testable question',
      lead:'Does punctuation help readers? Two papers can give different answers without disagreeing about the same quantity.',
      text:`# Read for contrasts, not conclusions
Study A reports that readers finished punctuated stories faster than unpunctuated stories. The punctuated stories were shorter and had more familiar vocabulary. Study B used two versions of the same sentences and found equal accuracy on comprehension questions. Its readers could reread the text without a time limit. Both summaries are invented.
A measures total reading time. B measures final accuracy. A claim that a comma reduces temporary ambiguity predicts a difference near the word that reveals the intended structure. This local effect could disappear from a total time measure. A reader could also recover the intended meaning after an initial delay. Neither report directly measures the proposed mechanism.
# State the target quantity
An estimand is the quantity a study aims to estimate. Consider sentences like “While the editor checked the manuscript fell from the desk.” Without a comma after checked, the manuscript can initially appear to be its object. Define the target as mean time at fell without a boundary comma minus mean time there with one, in milliseconds, averaged equally over readers for a fixed set of sentences. A positive value means slower reading without the comma.
This choice leaves other questions open. An estimate for these sentences need not hold for every verb. An effect on reading time need not be an effect on understanding. A comma can change visual grouping even where no structural ambiguity exists.
# Build a review that someone can check
For each source record the exact question, population, material, comparison, outcome, uncertainty and limitation. Separate the authors’ interpretation from the result. Record the page or table supporting each factual claim. Mark an unavailable detail unknown rather than filling it from another article.`,
      task:'Write a 300-word synthesis of A and B. Replace “punctuation helps” with one directional prediction and a second prediction that distinguishes a structural explanation from a general benefit of punctuation. Identify one result that would challenge the structural account.',
      key:'A confounds punctuation with length and vocabulary. B measures eventual accuracy and permits compensation. Neither rules out a transient delay. Predict longer times at the disambiguating verb without a comma. Predict a larger comma effect with an ambiguous prefix than in otherwise matched sentences where the first verb cannot take an object. A precisely estimated equal effect across both structures would weaken the claim of a special ambiguity benefit.'
    },
    {
      id:'design', title:'What was assigned, sampled and measured?',
      lead:'A hundred trials from one reader can describe that reader in detail. They do not give a sample of a hundred readers.',
      text:`# Design file A
Six fictional readers each receive two matched blocks of sentences, X and Y. They encounter X first and Y second. For each reader an independent fair coin assigns the comma version to one block and the no-comma version to the other. No reader sees the same sentence twice. Each block has ten sentences. The outcome is the mean time at the critical verb over all ten trials. Assume complete records and no carryover between blocks for this file.
The unit of measurement is a trial. Assignment concerns the two blocks within each reader. There are six independent coin flips, not 120. By comparing conditions within readers we remove stable differences in baseline speed from the subtraction. Since X and Y differ in both items and position, any one reader’s contrast can still contain a block effect.
# Randomization and sampling answer different questions
Random assignment makes condition labels unrelated to block characteristics in expectation. With six coins the realized allocation can still be unbalanced. Random sampling would address how well the readers represent a population. A volunteer sample with random assignment is not a random sample of a language community.
A cross-sectional study compares groups at one time. A longitudinal study follows units across occasions. A contrast between younger and older readers can reflect schooling differences between cohorts. A change in the same readers can reflect practice. Neither design removes all alternative explanations.
# Pilot the measurement
A pilot tests whether the procedure works. On fictional records, check that both labels appear for each reader, that the clock starts at the same event, and that repeated key presses cannot generate two trials. Freeze a rule for failures before looking at the direction of the effect.`,
      practice:[['How many distinct condition assignments are possible with six independent fair coins?','64','Multiply two choices for each reader.','Two to the sixth power gives 64. Exact balance was not required.']],
      task:'An analyst instead forces exactly three readers to receive the comma in X. List how this changes the possible assignments and the claim that coin flips are independent. Explain why putting the comma in X for everyone would be worse. Give one way to separate order from item set.',
      key:'Choosing three of six gives (6 × 5 × 4)/(3 × 2 × 1) = 20 assignments. Once three readers get the comma in X, the remaining assignments are fixed. A test must respect that restriction. Always putting the comma in X confounds it with the first position and the X materials. Randomizing whether X or Y appears first separately from assigning the comma would distinguish those factors across readers.'
    },
    {
      id:'measure', title:'Validity, missing values and a reproducible record',
      lead:'A blank timing cell might mean a missed response, a broken clock or an item that was never presented. Converting all three to zero invents a very fast reader.',
      text:`# Define each field before analysis
In this separate pilot, reader plus trial identifies a presentation. Time runs from verb onset to a key press. The flag timeout means no response by 2,000 ms. The flag clock means an equipment failure. A second file is known to contain an accidental duplicate export of trial 2.
|Reader|Trial|Comma|Time ms|Flag
|R1|1|yes|450|ok
|R1|2|no|520|ok
|R1|2|no|520|ok
|R1|3|yes|—|timeout
|R1|4|no|—|clock
|R1|5|yes|490|ok
|R1|6|no|540|ok
Retain the original. In a derived table, remove the documented duplicate, preserve the two flags, and calculate means only for observed times. The observed comma mean is 470 ms. The no-comma mean is 530 ms. The difference describes observed responses. Both conditions lost one trial, but the reasons differ. Equal loss counts do not imply equal bias.
# What information survives a timeout?
If the trial would eventually have ended with a key press, the time is at least 2,000 ms. Such a lower bound is called right censoring. The equipment failure supplies no comparable bound. Replacing a timeout by the cutoff changes the outcome to a capped time. Name the change and avoid presenting that value as an observed response.
# Different measures, different claims
An acceptability rating records a judgment under a prompt, not a corpus frequency. A conversational corpus can reveal when speakers used a construction, but a zero count may reflect few suitable occasions. A questionnaire asking “Do you always notice and understand commas?” combines noticing and understanding. A reliable answer to the wrong question still lacks validity.`,
      practice:[['How many distinct presentations remain after removing the duplicate, including both flagged trials?','6','Use reader and trial as a joint key.','Trials 1 through 6 identify six presentations.']],
      task:'Write a cleaning log with row counts at each step. Recompute the comma mean if the timeout is capped at 2,000 ms. Explain why the new comparison still lacks one value. Replace the double question with one behavioral item and one judgment item that specify a time or context.',
      key:'Seven rows become six presentations. Four have observed response times. Capping gives (450 + 490 + 2,000)/3 = 980 ms in the comma condition. Comparing that with 530 ms reverses the observed contrast, but the clock failure remains unresolved. One item might ask how often the reader reread a clause in the last passage. A separate item could ask how clear the clause boundary seemed on a scale with named endpoints. Neither is a direct timing measure.'
    },
    {
      id:'spread', title:'Describe paired data before testing a hypothesis',
      lead:'A slow reader can be slow in both conditions. The spread of individual reading times need not equal the spread of the differences.',
      text:`# Return to design file A
Each number is a block mean in milliseconds. The last column says which block received the comma. Reconstruct the original X and Y columns before setting the labels aside.
|Reader|No comma|Comma|Comma block
|A|510|500|X
|B|470|450|Y
|C|630|600|Y
|D|560|520|X
|E|530|480|X
|F|610|550|Y
Subtract within each row. The six differences are 10, 20, 30, 40, 50 and 60 ms. The mean is their sum divided by six, or 35 ms. The median is the midpoint of the two central values after sorting, also 35. Plot each difference as a dot on one horizontal scale with a reference line at zero. This display preserves the direction for each reader, which two bars showing the condition means would hide.
# Quantify spread
Subtract 35 from each difference. Squaring the deviations prevents positive and negative values from canceling. Their squared sum is 625 + 225 + 25 + 25 + 225 + 625 = 1,750. Divide by n − 1 to estimate the variance across independent readers: 350 square milliseconds. The square root is the sample standard deviation, about 18.71 ms. Once the mean is fixed, the last deviation is determined by the others. This leaves five degrees of freedom.
The standard error estimates how much the sample mean would vary across repeated samples under a model. For independent identically distributed differences, divide the sample standard deviation by the square root of n. Here the result is 7.64 ms. It is not the typical distance between individual readers and the mean.`,
      practice:[['What is the sample variance of 2, 4 and 6?','4','Square the deviations from 4 and divide their sum by two.','The squared deviations sum to 8. The variance is 4 and the standard deviation is 2.']],
      task:'Recover the X and Y means for readers A and B. Make a dot plot or report the ordered values with their frequencies. In a copy of the data, change F’s difference from 60 to −60. Recompute the mean and median and explain why they move by different amounts. Do not replace the original analysis.',
      key:'A has X = 500 and Y = 510. B has X = 470 and Y = 450. Each original difference occurs once. The altered series is −60, 10, 20, 30, 40, 50. Its mean is 15 and median 25. The mean changes by −120/6 while the median depends only on the new central pair. An influential value is a reason to check provenance, not an automatic ground for deletion.'
    },
    {
      id:'randomization', title:'Laboratory: enumerate the null distribution',
      lead:'If commas had no effect on any block, how often would the assignment mechanism produce a contrast at least this extreme?',
      text:`# A sharp null hypothesis
Assume that changing the comma assignment would leave every block outcome unchanged. Under this sharp null, swapping a reader’s labels simply reverses the sign of that reader’s difference. The independent fair coins in file A make all 64 sign patterns equally likely. This argument relies on the design. It does not permit arbitrary sign changes for observational data.
For two differences 2 and 4, the four possible signed sums are 6, −2, 2 and −6. The corresponding means are 3, −1, 1 and −3. For a two-sided test compare absolute means. Two assignments equal or exceed the observed magnitude of 3. The exact p-value is 2/4. Count ties, including the observed assignment. The p-value is a probability under the null and the assignment procedure, not the probability that the null is true.
# Inspect the distribution
The lab enumerates every sign pattern. Different assignments can give the same mean, so the table counts assignments rather than treating distinct means as equally likely. A zero contributes two assignments with identical outcomes. The calculator accepts two to twelve whole-number differences in the same units. It does not check the design assumptions. Copy the input and results into your analysis before leaving the page.`,
      lab:pairedLab(),
      task:'Write a 600-word analysis of file A. Report the estimate, spread and exact two-sided result. Repeat for the altered F from section 4 and for the first five original readers only. Explain why five nonzero differences cannot give a two-sided p-value below .05 under this procedure. State why it would be wrong to remove F merely to improve a result.',
      key:'File A gives a mean of 35 ms, SD 18.71 ms and 2/64 = .03125. Only the all-positive and all-negative assignments reach that magnitude. Altering F gives 15 ms, SD 39.37 ms and 28/64 = .4375. With the first five, the mean is 30 ms and p = 2/32 = .0625. Every assignment has an opposite with the same absolute mean. With five coins this gives a lower bound of 2/32. Choosing exclusions after seeing results changes the procedure whose error rate the calculation describes.'
    },
    {
      id:'interval', title:'Estimation, precision and multiple decisions',
      lead:'A test can reject a zero effect while leaving the size of a useful effect unresolved. State what would count as useful before looking at an interval.',
      text:`# A different source of uncertainty
For this exercise, suppose reader differences are an independent sample from a normal population with unknown mean and variance. A 95% t interval for the population mean is the observed mean plus or minus a multiplier times its standard error. With six readers the multiplier for five degrees of freedom is 2.571. File A gives 35 ± 2.571 × 7.638, about 15.4 to 54.6 ms.
The interval procedure covers the population mean in 95% of repeated samples under the model. It does not contain 95% of readers. Nor does it give a 95% probability that this fixed parameter lies inside this particular interval. A small sample provides little information about normality. A biased sample can give a narrow interval for the wrong population.
The randomization test used the assignment mechanism and a sharp null for these blocks. The t interval uses a sampling model for reader differences. A valid coin flip cannot establish that the readers represent all readers or that the items represent all sentences.
# Plan precision and decisions
Suppose 25 ms is the smallest difference worth acting on. The interval excludes zero but includes values below and above 25. If spread stays constant, quadrupling the number of independent readers halves the standard error, not the standard deviation. More trials per reader can improve a reader’s mean without creating more independent readers.
If ten independent tests each have a 5% false positive probability under their nulls and all nulls hold, the chance of at least one false positive is 1 − 0.95¹⁰, about 40%. One conservative way to control this family probability at 5% is to use .05/10 for each test. This bound does not require independence. Distinguish a planned primary outcome from exploratory checks.`,
      task:'Use the altered F standard error of 16.073 ms to compute a new interval. A reviewer says “the effect disappeared.” Replace this with a defensible sentence. If the planned standard deviation is 20 ms, how many independent readers give a standard error no larger than 4 ms? Why is that not a power calculation?',
      key:'15 ± 2.571 × 16.073 gives about −26.3 to 56.3 ms. The altered data remain compatible with a benefit, little change or a cost under the assumed model. Solving 20 divided by the square root of n ≤ 4 gives at least 25. Power is the probability of rejecting a specified null under a specified alternative and decision rule. The standard error target alone does not supply those choices.'
    },
    {
      id:'model', title:'Regression as a set of predictions',
      lead:'A comma helps in both conditions. The structural question is whether it helps more when the prefix is ambiguous.',
      text:`# File B: a separate factorial study
Each cell is a fictional mean time at an identical critical verb, in milliseconds. The no-comma indicator N is 1 for no comma and 0 otherwise. The ambiguity indicator A is 1 for an ambiguous prefix and 0 otherwise.
|Prefix|Comma|No comma
|Unambiguous|400|410
|Ambiguous|420|465
Consider the regression equation predicted time = b₀ + b₁N + b₂A + b₃NA. The product NA is 1 only when both indicators are 1. When both equal zero the prediction is b₀ = 400. Changing N alone adds 10. Changing A alone adds 20. Adding those two effects predicts 430 in the last cell. The remaining 35 ms is the interaction b₃. It is also (465 − 420) − (410 − 400).
# Distinguish fit from evidence
The model has four coefficients for four means. A perfect fit to this table is guaranteed. The table alone supplies no within-cell spread or reader-level covariance. An observed time of 500 in the last cell has a residual of 500 − 465 = 35 ms. Plot residuals against fitted values and trial order to look for changing spread or practice effects.
Readers and sentences can both recur. A model with varying intercepts allows readers and items to have different baselines. Varying slopes allow the comma contrast to differ too. Such a mixed model needs information about which units recur and which contrasts vary within them. Adding a label to a table of means cannot recover this information.
For binary accuracy a straight line can predict impossible probabilities. Logistic regression instead models log odds. If 80 of 100 responses are correct, the odds are 80/20 = 4. Doubling the odds gives 8, a probability of 8/9, not 160%.`,
      task:'Reverse the coding of punctuation so that C = 1 means comma. Recover the four coefficients in the order intercept, C, A, CA. Explain the negative interaction. Give a second table with the same average comma benefit but no interaction, assuming equal cell weights.',
      key:'The baseline is now 410. The comma effect there is −10. Ambiguity without a comma adds 55. The interaction is −35, giving 410 − 10 + 55 − 35 = 420. Reversing the contrast reverses its sign without changing the fitted means. The average benefit is (10 + 45)/2 = 27.5. One additive table has comma times 400 and 420 and no-comma times 427.5 and 447.5.'
    },
    {
      id:'coding', title:'Qualitative analysis: keep the sequence intact',
      lead:'A reader says “I went back.” The next clause can change whether you treat this as evidence of a mistaken interpretation.',
      text:`# File C: fictional interview extracts
The prompt was “What happened as you read the sentence?” Parentheses mark a pause in seconds. A dash marks a cut-off. No gaze records accompany these reports.
|ID|Response
|1|I thought she checked it. Then fell made me go back.
|2|I went back (1.0) the print was tiny.
|3|I read straight through. I guessed the answer.
|4|I thought it was the object—no, I mean at first. I read it again.
|5|I read it again, just to be sure.
|6|I changed my mind at fell but kept going.
Preserve the prompt, turn order and qualifying clauses in a transcript. Segmenting every sentence as a separate case would detach the return in 2 from its explanation. A transcript encodes choices: a pause can be measured, but calling it confusion already adds an interpretation.
# Build a codebook
Code R for an explicit report of returning or rereading. Code I for an explicit report of an earlier interpretation or a change of interpretation. A response may receive both. Do not infer I merely from a long pause or from R. For example, 2 has R and a visual explanation, not I. Record borderline decisions alongside the code and preserve the first coding before resolving disputes.
# Make the analytic position visible
A researcher looking for garden paths may notice 1 and overlook 6. Write a reflexive memo about that expectation. In a structured coding exercise, independent agreement can expose unclear boundaries. In an interpretive thematic study the aim might instead be to explain how readers describe checking their own understanding. A count of matching labels would not establish that interpretation.`,
      task:'Code all six turns for R and I. A second coder marks R on 1, 2, 4 and 6 only. Calculate agreement on R and locate both disagreements. Write a 400-word memo comparing two explanations of rereading. Quote one negative case for each direction of the proposed link between rereading and reinterpretation.',
      key:'R occurs in 1, 2, 4 and 5. I occurs in 1, 4 and 6. The coders agree on 1, 2, 3 and 4, or 4/6. Turn 5 reports another reading without naming a mistaken analysis. Turn 6 reports a change but explicitly says the reader continued. A visual problem in 2 and verification in 5 challenge an account that equates every return with syntactic revision. These are reports about behavior, not a direct record of eye movements.'
    },
    {
      id:'integration', title:'Combine evidence without changing the unit',
      lead:'A reader can describe revising an interpretation even when a timer shows little delay. The two measures need not contradict each other.',
      text:`# File D: a linked pilot
These are four new fictional cases. The difference is no-comma minus comma reading time. The report concerns one ambiguous item, whereas the timing contrast averages over many items. The interview took place after a comprehension quiz.
|Case|Difference ms|Report
|K|75|I took the noun as an object first.
|L|65|I stopped to adjust the display.
|M|5|At the verb I changed my reading.
|N|−5|I cannot remember that one.
A joint display places the measures side by side using a justified link. The case identifier permits reader-level comparisons, not the claim that the particular item mentioned caused the average delay. Never join files A and C by row position. Equal numbers of rows do not establish identity.
# Look for discordance
K fits a revision account. L suggests a different source of delay. M shows that a report of revision does not guarantee a large average difference. N supplies no usable recall. Coding N as evidence that no revision occurred would turn missing information into a negative finding.
A sequential design might select contrasting cases after inspecting timing patterns. Such selection helps explore possible explanations but cannot estimate how common an explanation is across all readers. A leading prompt such as “Why did the missing comma confuse you?” presupposes the result. Even a neutral prompt can elicit a reconstruction influenced by the later quiz.`,
      task:'Write a joint interpretation for K through N. Give a neutral follow-up prompt and a sampling rule for an explanatory case study. Specify the extra identifiers and timing information needed to link a reported event to an individual trial. Distinguish evidence that supports an account from evidence that rules out alternatives.',
      key:'K is consistent with a structural delay but does not exclude general hesitation. L and M separate long delays from explicit reports of reanalysis. N is unresolved. A neutral prompt is “What, if anything, do you remember about this part?” A case design might select both high and low contrasts under a rule set in advance. Link reader, session, trial, item version and the relevant region, and record when the report was elicited. Even a correct link cannot make a retrospective explanation a direct measure of an earlier mental state.'
    },
    {
      id:'audit', title:'A reproducible analysis and an ethical stopping rule',
      lead:'A defensible report lets another reader trace each number to a decision. That does not mean every underlying record should be public.',
      text:`# Write a protocol before interpreting the result
A protocol states the question, target population, units, assignment procedure, measures, exclusions, primary comparison, uncertainty method and planned sensitivity checks. Mark any later deviation with its reason and date. An exploratory pattern can motivate another study without becoming a prediction made in advance.
For file A, retain the six original rows. Derive one difference per reader. Check that every reader has both conditions and that all labels have a definition. Sum the differences, divide by six and compare against a second calculation: mean no-comma time minus mean comma time. With complete equally weighted pairs these must agree. Save the sign convention, lab input, assignment count and output precision. Rounding belongs at the reporting stage.
# Separate permission from availability
A public recording can include identifiable voices, bystanders or material shared for a limited purpose. Replacing names with codes does not remove distinctive stories or the possibility of recognition. Consent for transcription is not automatically consent for quotation, redistribution or automated processing. Community authority and individual consent may both matter.
This course uses fictional records. For real research, stop before recruitment, contact or reuse until appropriate supervision, ethics review, data rights and community permissions are established. A data plan would specify minimum fields, access roles, secure storage, withdrawal limits, retention and deletion. The browser notebook is for coursework, not confidential data.
# Report what can be checked
The introduction motivates a comparison. Methods specify how a result was obtained. Results give estimates and their uncertainty, including inconvenient cases. Discussion compares mechanisms and limits. An abstract should not assert a mechanism that the methods cannot distinguish.`,
      task:'Create a one-page reproducibility appendix for file A. Verify the mean by the second route. A proposed extension requires uploading identifiable voice interviews to a public archive, although the consent form mentions only local transcription. Write a stop decision and a safe alternative using the workbook.',
      key:'The no-comma total is 3,310 and the comma total is 3,100. Their difference divided by six gives 35 ms. Retain original labels and the six signed differences, document the independent coin design, and verify the two-sided count against 64 assignments. Do not upload or repurpose the interviews. The stated permission does not cover public sharing. Use fictional file C to demonstrate the coding protocol without exposing anyone’s voice or story.'
    },
    {
      id:'proposal', title:'Second-year assessment: analysis and research proposal',
      lead:'An editor wants to know whether a boundary cue helps listeners identify a word. You have a pilot file, not a license to run a study.',
      text:`# Independent pilot E
Eight fictional listeners each received two matched blocks of ten items. One independently randomized fair coin per listener assigned a cue to one block. The other had no cue. No item was repeated within a listener. The archive reports the block mean time to choose a picture in milliseconds, including errors. All trials produced a response. Assume no carryover. The last columns give the number correct out of ten.
|ID|No cue|Cue|Correct without|Correct with
|1|508|500|9|8
|2|472|460|9|8
|3|516|510|8|8
|4|488|490|9|9
|5|534|530|10|8
|6|502|500|9|9
|7|480|470|10|9
|8|520|520|8|9
Two comments survive. Listener 2: “I pressed as soon as I heard the cue.” Listener 4: “I waited for the whole word either way.” No item-level file or timing of the cue relative to word uniqueness survives. The editor proposes the headline “A cue improves recognition.”
# Submission
First write an 800–1,000 word analysis. Use no cue minus cue for time and cue minus no cue for accuracy. Give the eight differences, SD, SE, a 95% t interval using multiplier 2.365, the exact two-sided result from section 5 and both accuracy rates. Discuss the zero difference, the comments and a rival mechanism.
Then write a 1,800–2,400 word proposal for a fictional follow-up. Use the contrast between recognition and decision from LING-207 or a measurement argument from LING-201. Identify the earlier section and distinguish your previous reasoning from published evidence. Use the portfolio below if you have saved drafts.`,
      lab:yearPortfolio(2),
      task:`Give two competing predictions, a materials example, a sampling and assignment plan, a primary estimand and an accuracy safeguard. Specify the raw table, checks, planned analysis, limits of generalization and a qualitative comparison with a negative case. Include a governance decision and a reproducibility appendix. No recruitment or new data collection is part of the assignment.
Finish with a 120-word abstract and a reply to the editor. Defend the proposal against the objection that the cue merely encouraged earlier guesses. Mark one revision after comparing your work with the model. Export your draft and earlier second-year writing together.`,
      key:`# Pilot audit
Differences are 8, 12, 6, −2, 4, 2, 10 and 0 ms. Their mean is 5 ms. The squared deviations sum to 168, so the variance is 24, SD about 4.90 and SE about 1.73 ms. The interval is approximately 0.90 to 9.10 ms under the sampling assumptions. There are 12 extreme assignments out of 256, giving .046875. The zero doubles both numerator and denominator compared with dropping that sign from the enumeration. It remains an observation for the mean.
Accuracy is 72/80 without the cue and 68/80 with it, a decrease of 5 percentage points. Timing includes errors. The estimate concerns speed of selection, not time to correct recognition. Listener 2 suggests anticipation, while 4 challenges a universal guessing account. Two comments cannot establish the prevalence of either strategy.
# One defensible proposal
Use the LING-207 miniature lexicon. Compare a signal that reliably distinguishes pat from bat with an equally early alert that predicts neither picture. Match level and duration and balance picture positions. An alert could speed choices in both conditions. An informative cue should especially reduce confusions between the relevant competitors. Include a neutral condition to measure the alert effect itself. Specify cue timing relative to sound onset and the earliest reliable distinguishing segment.
Counterbalance items across lists and record listener, item, list, trial order, cue, timestamps, selected picture and accuracy. Define one primary contrast before inspection. For example, compare target accuracy for informative versus alert cues, treating latency as secondary. If speed is primary, specify the largest acceptable accuracy loss and require an uncertainty bound against it. Analyze the design actually chosen: three conditions do not automatically justify the two-label sign test. Plan precision using independent units, retain item variation and report exclusions by condition.
# Editorial decision and self-review
Replace the headline with “Faster picture choices accompanied lower accuracy in the fictional pilot.” Keep the extension on paper. Use only invented records in the archive. A strong abstract states the assignment, effect size, uncertainty, accuracy tradeoff and unresolved mechanism.
Allow five points each for reproducible numerical work, theory and opposing predictions, design and measurement, inference and qualitative integration, and reporting and governance. For each category give one point for a precise claim, two for traceable supporting work, one for an alternative and one for a limitation. Revise any numerical result you cannot reproduce and any project step that lacks permission.`
    }
  ]
};

function pairedLab() {
  return {
    html:`<figure id="pairedLab"><figcaption>Exact paired randomization test</figcaption>
      <label>Signed differences, separated by commas<input value="10,20,30,40,50,60" maxlength="120" autocomplete="off"></label>
      <p role="status"></p><details><summary>Distribution of signed sums</summary><div></div></details></figure>`,
    start(root) {
      const lab = root.querySelector('#pairedLab');
      const input = lab.querySelector('input');
      const status = lab.querySelector('p');
      const table = lab.querySelector('div');
      function update() {
        const fields = input.value.split(',').map(s=>s.trim());
        const n = fields.length;
        if (n<2 || n>12 || fields.some(s=>!/^[-−]?\d{1,6}$/.test(s))) {
          status.textContent = 'Enter 2 to 12 whole numbers, up to six digits each. Use commas and leave no blanks.';
          table.replaceChildren();
          return;
        }
        const values = fields.map(s=>Number(s.replace('−','-')));
        const sum = values.reduce((a,b)=>a+b,0);
        const mean = sum/n;
        const sd = Math.sqrt(values.reduce((a,x)=>a+(x-mean)**2,0)/(n-1));
        // Compare integer sums to include ties without rounding the means.
        const sums = values.reduce((prior,x)=>prior.flatMap(s=>[s+x,s-x]),[0]);
        const counts = new Map();
        let extreme = 0;
        for (const s of sums) {
          counts.set(s,(counts.get(s)||0)+1);
          if (Math.abs(s)>=Math.abs(sum)) extreme++;
        }
        status.textContent = `Mean ${mean.toFixed(2)}; SD ${sd.toFixed(2)}; SE ${(sd/Math.sqrt(n)).toFixed(2)}. Two-sided p = ${extreme}/${sums.length} = ${extreme/sums.length}.`;
        const rows = [...counts].sort(([a],[b])=>a-b).map(([s,count])=>`|${s}|${count}|${Math.abs(s)>=Math.abs(sum) ? 'Yes' : 'No'}`);
        table.innerHTML = reading(['|Sum|Assignments|In tail?',...rows].join('\n'));
      }
      input.oninput = update;
      update();
    }
  };
}
