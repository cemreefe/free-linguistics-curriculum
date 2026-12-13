const societyModule = {
  id:'LING-107', title:'Language in Society: Discourse and Power',
  goal:'Measure a variable, analyze a conversation and assess a language policy. In each case, distinguish a pattern in the evidence from an explanation of it.',
  entry:'Use the fictional records supplied here. Do not recruit people, record conversations or collect social media posts. Keep your analyses from sections 3 and 8 for the final paper. Examples from named varieties illustrate patterns, not descriptions of every speaker.',
  sources:`<p>For variation and style: Labov, Sociolinguistic Patterns (1972), chapter 2; Bell (1984), Language Style as Audience Design; Eckert (2008), Variation and the Indexical Field. For English grammar: Green, African American English (2002), chapter 2.</p>
    <p>For interaction and multilingualism: Schegloff, Jefferson and Sacks (1977), The Preference for Self-Correction in the Organization of Repair in Conversation; Gumperz, Discourse Strategies (1982); Spolsky, Language Policy (2004).</p>
    <p>For perception and inequality: Rubin (1992), Nonlanguage Factors Affecting Undergraduates’ Judgments of Nonnative English-Speaking Teaching Assistants; Hill (1998), Language, Race, and White Public Space; Anderson et al., <a href="https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/part/chapter-2-language-power-and-privilege/">Essentials of Linguistics, chapter 2</a>. The data in this workbook are not results from those studies.</p>`,
  units:[
    {
      id:'norms', title:'Whose grammar is being assessed?',
      lead:'A supervisor marks “They be working nights” as an error and substitutes “They are working nights.” Has the supervisor preserved the claim?',
      text:`# A contrast the correction can erase
In varieties of African American English with invariant habitual be, the original can describe a recurring schedule. It need not report what is happening at the moment. The replacement can describe a temporary arrangement. For the habitual reading, They regularly work nights is a closer paraphrase. Compare a worker who normally works at night but is on holiday this week. The recurring pattern can still be true.
A descriptive claim identifies a pattern in a specified variety and context. A prescription tells someone what to use for a purpose. A workplace may prescribe a particular written convention. Its policy does not establish that other varieties lack grammatical distinctions. Nor does the existence of a regular pattern show that every speaker uses it in every setting.
# The hidden comparison
An accent is a pattern of pronunciation. A dialect includes other properties such as vocabulary and syntax. Describing one employee as having an accent treats another pronunciation as a reference point. A listener may find a familiar pronunciation easy to process without that pronunciation being intrinsically clearer.
A language ideology is a set of beliefs connecting ways of speaking with social values. In the inference “She uses a local vowel, so she is careless”, the observation about a vowel cannot establish the judgment about diligence. To study the judgment, identify who makes it, which alternatives the listener recognizes and what consequences follow.`,
      task:'A handbook says “Staff must avoid regional expressions because customers cannot understand them.” Separate the rule, its empirical justification and a possible social judgment. Propose a comparison that would test comprehension without treating approval as comprehension. Use hypothetical materials only.',
      key:'The prohibition is a prescription. The claim about customers predicts errors in understanding. A judgment that regional speech signals incompetence would require further evidence; it is not entailed by the wording. A hypothetical comparison could hold the instruction constant and compare correct completion of a task under two wordings. A professionalism rating alone would not test comprehension. Differences in familiarity could affect performance.'
    },
    {
      id:'coding', title:'Designing a count that can be repeated',
      lead:'An analyst reports six contractions. Without knowing how many opportunities there were to contract, we cannot compare the rate with another speaker’s.',
      text:`# Specify the variable before counting
Consider the choice between I am and I’m in a fictional transcript. Restrict this study to I followed by present-tense am before an overt progressive verb, in a positive main clause. Count each completed clause once. Mark unreadable material unknown. Exclude quoted examples and abandoned starts. This is a research decision, not a claim that contraction occurs only there.
|Line|Transcript|Decision
|1|I’m waiting.|Contracted
|2|I am waiting.|Full
|3|Yes, I am.|Outside
|4|I’m ready.|Outside
|5|I ... working.|Unknown
|6|I’m going home.|Contracted
Line 3 has no following verb and the stranded affirmative form resists ordinary contraction. Line 4 has an adjective. It could have alternated, but it belongs to another construction. Line 5 is too uncertain to establish which form occurred. The observed rate is 2/3. If line 5 is independently confirmed to be eligible but the variant remains unknown, the rate lies between 2/4 and 3/4.
# Preserve the record
A transcript can standardize contractions away. If a typist expands every I’m to I am, the apparent variation may be editorial. Keep the original and a separate coded column. A codebook specifies the decision rules, the unit of counting, treatment of uncertain cases and the version of the source. A second analyst should be able to recover the count from those instructions alone.`,
      practice:[['Of the six lines, how many have a known variant inside the defined envelope? Enter a digit.','3','Do not count exclusions or unresolved tokens.','Lines 1, 2 and 6 meet the criteria.']],
      task:'Code these five independent lines: (a) I am leaving. (b) I’m tired. (c) I’m leaving. (d) I’m— I am leaving. (e) The example says “I’m leaving.” State the rate. A second analyst counts the abandoned start as a contraction too. Recalculate and identify the exact source of disagreement.',
      key:'Count a as full, c as contracted and the completed clause in d as full. Exclude b and e. The rate is 1/3. Adding the false start yields 2/4. The difference concerns eligibility and the unit of analysis. It does not show that the analysts heard different variants in the same completed clause.'
    },
    {
      id:'rates', title:'Quantitative project: who contributes the tokens?',
      lead:'The same workplace supplies formal briefings and informal exchanges. The two settings give different answers depending on whether the unit of comparison is a person or a token.',
      text:`# Supplied counts
Apply the definition from section 2. Each entry gives contractions out of eligible clauses. The three speakers contribute different numbers of tokens. Briefings and informal exchanges also differ in topic and audience.
|Speaker|Briefing|Informal
|A|2/20|9/30
|B|6/10|8/10
|C|36/40|5/5
The pooled briefing estimate is (2 + 6 + 36) / (20 + 10 + 40) = 44/70. It answers a question about a randomly selected eligible briefing token in these data. The unweighted mean of speaker rates is (10% + 60% + 90%) / 3. It answers a different question: select one of these speakers uniformly, then select a token from that speaker’s briefing.
# Change the sample, not the records
Use the controls to compare both estimates. Omit one speaker at a time. A reversal in the pooled result need not imply a reversal within any person. In particular, five instances out of five do not establish a categorical rule for C. Do not delete that row just because it affects the answer. Report the analysis with and without it.
A difference between rates measured in percentage points is subtraction. An increase from 10% to 30% is 20 percentage points, or a 200% increase relative to the initial rate. Give the original rates to avoid confusing those quantities.`,
      lab:variationLab(),
      task:'Write a 500-word results section. Give both estimates for each setting, each speaker’s change and the result after omitting C. Explain the reversal. Add one sentence for a general reader and one limitation concerning sampling. An editor proposes counting all 115 observations as independent speakers. Explain the error.',
      key:'Briefings have 44/70 = 62.9% and informal exchanges 22/45 = 48.9%. Speaker means are 53.3% and 70%. Changes within A, B and C are +20, +20 and +10 percentage points. Without C the pooled rates are 8/30 = 26.7% and 17/40 = 42.5%. C has the highest rate and supplies most briefing tokens but few informal tokens. All three people contracted more often informally, although the total proportion was lower there. There are 115 eligible clauses from three people, not 115 independent people. Neither the balance of topics nor the selection of people warrants a population claim.'
    },
    {
      id:'communities', title:'Networks, practices and social categories',
      lead:'Two workers have the same job title. One trains newcomers every day. The other works alone. Which similarities should matter to a theory of language use?',
      text:`# Define the group by the claim
A speech community can share norms of evaluation even when members produce different rates of a variant. Evidence for a shared norm might come from similar changes across settings or common judgments. Similar rates alone need not establish shared norms. The speakers in section 3 differ substantially in their baseline behavior but shift in the same direction.
A community of practice develops through sustained engagement in a shared activity. Members negotiate how to do the work and develop a repertoire of expressions, routines and expectations. A list of people who share a demographic label is not evidence of that engagement. A network description, by contrast, can start with specified ties between individuals without assuming a common practice.
# A network calculation
Take four fictional workers A, B, C and D. A tie means that two people regularly review each other’s reports. The undirected ties are AB, AC, BC and CD. Four people have six possible pairs, so density is 4/6. C has three direct ties while D has one. If we changed the relation to shared lunch breaks, the graph might change even though the people did not.
A relationship is multiplex if the same pair is linked in several ways, for instance as colleagues and housemates. Dense contact might support a local convention. Equally, people who already share practices may seek one another out. A snapshot cannot decide the direction of influence.`,
      practice:[['How many review ties remain after removing C and all ties involving C?','1','Keep only pairs among A, B and D.','AB is the sole surviving tie.']],
      task:'A and B regularly call a revised report a “second pass”. C uses the term only when reviewing with them. D never uses it. Compare a network explanation with an explanation based on task type. Which missing comparison matters most? State why no inference about gender or social class follows.',
      key:'C links the closely connected group to D and may accommodate to A and B. Alternatively, only A and B may work on documents that need a second review. Compare C doing the same revision task with D and with A or B, with comparable opportunities to use the term. The observations supply no measures of gender or class. Even recorded categories would require an argument about what practices connect them to the form.'
    },
    {
      id:'style', title:'Style as a social action',
      lead:'A radio presenter shifts from “the road is closed” to “you’ll need to go round the back”. The audience, topic and activity may all have changed.',
      text:`# Compare explanations
An attention-to-speech account predicts that monitoring speech can shift production toward a speaker’s more closely monitored forms. An audience-design account asks how speakers respond to the people they address or imagine addressing. A stance account asks how particular choices help someone act as an expert, critic or ally. These explanations can overlap. To evaluate them, look for moments when their predictions diverge.
# A fictional broadcast
|Turn|Presenter
|1|The authority has confirmed a closure on Mill Road.
|2|Pat, are you still at the junction?
|3|Right, you’ll need to go round the back.
|4|For listeners joining us, Mill Road remains closed.
Turn 1 identifies the authority as the source. Turn 2 selects a named addressee. Turn 3 uses second person and gives practical advice. Turn 4 explicitly redirects the broadcast. The changes in address are visible. The claim that the presenter became less careful is an inference. The transcript supplies neither pause timing nor access to the script.
# Indexical meaning
A form can point to a social relationship or stance without literally naming it. This is indexical meaning. A local expression might suggest solidarity in one interaction and an exaggerated performance in another. A listener’s interpretation depends on the surrounding features, their expectations and the activity. Do not assign a permanent personality trait to a single pronunciation.`,
      task:'Identify two contrasts between turns 1 and 3. For each, state an audience explanation and a task explanation. Write a hypothetical fifth turn that gives practical advice to the full audience. Describe which prediction it tests and what the transcript cannot show about actual delivery.',
      key:'Turn 1 reports a source in the third person. Turn 3 addresses someone directly and recommends action. Direct address could reflect a named caller or the activity of giving instructions. “For everyone heading home, you’ll need to take Station Road” keeps advice but restores the broad audience. Persistence of second person would weaken a strictly caller-only account. A constructed turn states a prediction, not a new observation. The transcript cannot establish volume, accent or spontaneity.'
    },
    {
      id:'change', title:'Time, contact and multilingual repertoires',
      lead:'An expression is common among younger residents. Does it spread as new generations arrive, or do the same people stop using it as they age?',
      text:`# Compare dates as well as ages
An apparent-time comparison uses age groups at one date as evidence about possible change. A trend study compares samples from the same population at different dates. A panel follows the same individuals. These designs answer different questions. The table gives the percentage reporting weekly use of a local greeting in two independent surveys.
|Age|2000|2020
|20–29|70%|75%
|40–49|35%|65%
|60–69|20%|30%
People aged 20–29 in 2000 would be 40–49 in 2020. The two samples from that birth cohort give 70% and 65%. The same age bracket 40–49 rises from 35% to 65%. A cohort replacement account is plausible. The five-point difference is not a measured change within individuals. Migration and survey coverage could alter the cohort sample.
# Contact is not a single mechanism
A multilingual speaker’s repertoire includes resources used across settings and interlocutors. A switch between languages during an exchange can mark a quotation, change of addressee or change of activity. Borrowing concerns the incorporation of a form into a recipient system. A single item in a transcript may be compatible with either analysis. Look at repeated use, inflection, pronunciation and distribution across speakers before deciding.
Suppose the greeting entered through sustained contact with another language. Its history would not establish the intention of a speaker who uses it today. A conventional greeting may circulate among people who do not otherwise use the source language.`,
      task:'Compare the 40–49 cohort in 2000 with its age in 2020. Give the within-cohort difference and the same-age difference for 60–69. Explain why a stable age-grading account alone struggles with the middle row. What additional records would help separate borrowing from a switch tied to one addressee?',
      key:'The cohort ages into 60–69 and shifts from 35% to 30%, a five-point decrease in the samples. The oldest bracket rises from 20% to 30%, ten points. A stable life-stage effect alone predicts similar rates at the same age across dates, unlike the middle row’s thirty-point rise. Recurrent use with multiple interlocutors and integration into local morphology could support borrowing. Neither criterion is conclusive by itself.'
    },
    {
      id:'perception', title:'What a listener rating measures',
      lead:'A listener gives one voice a low score for clarity but transcribes every word correctly. Which observation should determine whether the message got through?',
      text:`# Distinguish outcomes
Intelligibility can be measured by success at recovering words or information. Comprehensibility often refers to perceived ease of understanding. Accentedness measures perceived distance from a reference pronunciation. A listener may understand a voice accurately yet find it unfamiliar. A rating of professionalism adds another social judgment.
# A controlled comparison
Imagine a fictional archive in which two groups heard the same audio under different labels. Assignment to labels was random. Each group had twenty listeners who each answered five content questions. The ease scale runs from 1, very difficult, to 7, very easy.
|Label|Correct answers|Mean ease
|Visiting lecturer|90/100|4.1
|Local lecturer|91/100|5.8
The acoustic signal is identical. Differences cannot reflect an actual pronunciation difference between the two presentations. The observed ease gap is 1.7 scale points. The accuracy gap is one percentage point. These numbers use different scales and should not be divided to compare effect strength.
# What remains uncertain
Random assignment helps isolate a label effect, but the table gives no variability in ratings, no item-level counts and only one voice. A single easy recording could produce near-ceiling accuracy. A matched-guise design uses contrasting performances by the same speaker to reduce differences between voices. This label manipulation instead holds even the performance fixed. Neither design recreates every ordinary encounter.`,
      task:'Write a two-sentence public interpretation and a methods paragraph. Explain why the accuracy data do not prove equal intelligibility in the population. Give one design change that would broaden generalization and one that could distinguish perceived effort from a willingness to admit difficulty. Do not run the study.',
      key:'The local label received higher ease ratings for identical audio. The groups answered nearly the same proportion of questions correctly. Near equality in one sample is not an equivalence test. Include several voices and items in a hypothetical design. Compare self-reports with response times on matched tasks while accounting for speed–accuracy tradeoffs. Response time is also affected by factors other than effort. The hundred answers per condition are clustered within twenty listeners.'
    },
    {
      id:'interaction', title:'Interaction project: repair and institutional control',
      lead:'When a clerk repeats a customer’s words as a question, the next turn can show what the participants treated as unclear.',
      text:`# Analyze actions in sequence
A first action such as a question makes a response relevant. Such linked actions form an adjacency pair. The second action need not immediately follow the first. A clarification can intervene. Repair is the work participants do to resolve trouble with speaking, hearing or understanding. Distinguish who initiates repair from who supplies the solution.
# Constructed service exchange
The clerk must enter one date into a form. Parentheses show a pause in seconds. The transcript contains no information about gaze, overlap or accent.
|Line|Speaker|Words
|1|Clerk|When did the leak start?
|2|Tenant|Friday. Well, that’s when I saw the stain.
|3|Clerk|This Friday?
|4|Tenant|Last Friday, the sixth.
|5|Clerk|So the leak began on the sixth.
|6|Tenant|(0.8) That’s when I noticed it.
|7|Clerk|I’ll put the sixth.
In line 2 the tenant qualifies the answer without a prompt. Line 3 initiates a repair about the date. The tenant supplies the solution in line 4. Line 5 offers a formulation, a version of what the clerk takes the earlier talk to mean. The date issue may be resolved while the distinction between discovery and onset remains unsettled.
Line 6 repeats a qualification instead of simply agreeing. This next turn gives evidence that the distinction matters to the tenant. The pause alone would not support a diagnosis of anxiety or deception. Institutional power can be studied through who selects the questions, who can close a sequence and whose wording enters the record.`,
      task:'Prepare a three-minute oral explanation for yourself. Then write 600 words citing lines 2–7. Distinguish two repair problems, explain why the final record matters and give a competing account of the clerk’s conduct. Rewrite the last turn to preserve uncertainty. Revise one inference after imagining that the official field is “date first noticed”.',
      key:'The calendar reference is clarified in 3–4. Line 2 distinguishes noticing from onset, line 5 collapses them, and line 6 reasserts the distinction. Line 7 selects a date without specifying which event the record represents. If the field asks for onset, the entry risks converting a report into a stronger claim. A required form might explain the selection without deliberate dismissal. “I’ll record the sixth as the day you noticed it and leave the start date unknown” preserves both. If the field records discovery, the risk is smaller, though the spoken formulation in line 5 remains inaccurate. Evaluate line citations, sequential reasoning, alternative explanation and revision separately.'
    },
    {
      id:'genres', title:'Genres, quotation and unequal consequences',
      lead:'A complaint becomes a case note, then a press statement. Each version can change who appears responsible without changing the date in the record.',
      text:`# Follow a claim across documents
A genre is a recognizable type of communicative activity, such as a complaint or a ruling. A register is a pattern of linguistic choices associated with a situation. A case note and a press statement can share a formal register while doing different work.
|Document|Constructed text
|Tenant statement|I first saw the stain on Friday. I don’t know when it began.
|Case note|Leak reported Friday. Onset uncertain.
|Press release|A leak began on Friday and was promptly addressed.
The first version distinguishes observation from onset. The second introduces reporting, which need not have occurred on the day of discovery. The third supplies an onset, removes uncertainty and evaluates the response as prompt without giving a repair time. The passive was addressed omits the responding agent. Passive grammar alone does not prove deliberate evasion.
# Quotation and performance
Imagine an advertisement that imitates a local variety to suggest authenticity. The same employer corrects staff who use it during service. The contrast raises a question about who receives the benefit of a recognizable style and who bears its costs. To argue for appropriation, examine attribution, history, control, compensation and the consequences for users. A shared expression alone cannot settle the issue.
Parody can expose a stereotype or reinforce it. Ask who is being positioned as ridiculous and whose perspective the text invites. An analyst can describe the contrast without reproducing degrading language or imitating a group.`,
      task:'Rewrite the press release using only claims licensed by the tenant statement. Compare an active and a passive version. Then identify two records that would help assess the hypothetical employer’s treatment of local speech. Give a rival explanation that could be tested without assuming intent.',
      key:'“The tenant first noticed a stain on Friday. The start date is unknown to the tenant.” A passive version can say “A stain was first noticed by the tenant on Friday.” Both retain the source. Neither establishes reporting or response time. Compare the advertising brief with written staff evaluations and actual consequences for similar expressions. Task-specific demands for precision could be a rival, but that account predicts comparable treatment of equally clear expressions regardless of social association.'
    },
    {
      id:'policy', title:'Language policy and access',
      lead:'An office publishes a translation policy. Its booking form still requires people to request an interpreter in a language they may not read.',
      text:`# Three kinds of evidence
Distinguish explicit management, everyday practices and beliefs about appropriate language use. A written policy documents intended management. The language choices available on the booking screen show part of actual practice. Staff comments about who should learn a language reveal beliefs. One kind of evidence cannot substitute for the others.
A status decision gives a language a role, such as acceptance in hearings. Corpus planning concerns forms, terminology or writing systems. Acquisition planning concerns opportunities to learn a language. Translation of a single document need not change the status of applications written in that language.
# Follow the service pathway
The fictional records count applications, not unique residents. Each row starts with people who reached the first screen. The group labels describe the selected interface, not ethnicity or proficiency.
|Interface|Started|Submitted|Resolved
|A|120|108|81
|B|80|40|34
Resolution among submitted applications is 75% for A and 85% for B. Among all starts it is 67.5% for A and 42.5% for B. Selecting only submitted cases conceals a large difference at the earlier stage. Even starts exclude people who could not find or access the service.
# Ethical limits
Public availability does not automatically justify reuse of identifiable complaints. Names removed from a rare event may not protect a participant. For this course, use only the fictional table. An actual evaluation would require an appropriate authorization process, a reason to collect each field and a plan for community participation, storage, access and deletion.`,
      practice:[['What percentage of B starts reached submission? Enter a number without a percent sign.','50','Use starts as the denominator.','Forty of eighty starts reached submission.']],
      task:'Calculate submission rates and the difference in resolution per start. A manager says interface B is more effective because 85% exceeds 75%. State exactly what is true in that sentence and what does not follow. Propose a change and a measure of success that would not reward excluding difficult cases.',
      key:'Submission rates are 90% and 50%. The resolution gap per start is 25 percentage points in favor of A. B has a higher observed resolution rate conditional on submission, but selection and case difficulty may differ. Offer an accessible language choice before the booking process and compare completion and resolution per start over similar periods. Report starts as well as ratios and consider unmet demand outside the observed pathway. A change in the ratio alone cannot identify a cause.'
    },
    {
      id:'paper', title:'Final paper: whose account becomes the record?',
      lead:'An institution can classify a case consistently and still change what the applicant said. Test that possibility against a second set of fictional records.',
      text:`# A new case file
A housing service asks staff to classify each report as “urgent” or “routine”. An urgent record receives an earlier review. The official guidance says “Record an applicant’s stated need for immediate assistance. If unclear, ask a follow-up question.”
|Line|Office North|Office South
|1 Applicant|Could somebody come today?|Could somebody come today?
|2 Clerk|Is it an emergency?|Would tomorrow be too late?
|3 Applicant|I can’t use the only sink.|I can’t use the only sink.
|4 Clerk|I’ll note an appliance fault.|I’ll flag it for today.
Only these lines are available. The files do not specify the final categories assigned to these two calls. In the aggregate records below, direct and indirect refer to the first request. Each cell gives urgent records out of requests of that type. All calls in this table received a final category.
|Office|Direct|Indirect
|North|24/40|6/20
|South|9/10|48/80
Treat “Send someone today” as a direct imperative and “Could somebody come today?” as an indirect request in this coding exercise. The records contain no independent severity measure.`,
      task:`Write 1,800–2,400 words. State one question connecting the language of requests to institutional decisions. Define the unit, codebook and denominators. Calculate the direct and indirect rates within each office, then pooled and equally weighted across offices. Explain any disagreement. Compare this calculation with section 3.
Analyze the turns in both calls using the distinction between a request and its grammatical form. Explain how the follow-up questions shape the possible answers. Revisit your section 8 argument about records. Give two alternatives to a claim of bias and one policy revision that addresses a demonstrated uncertainty. End with a paragraph on evidence the service should not collect without justification. Keep analysis of the fictional data separate from any general claim about real communities.`,
      key:`# Quantitative check
North gives 60% direct and 30% indirect. South gives 90% and 60%. The direct advantage is 30 points in each. Pooled rates are 33/50 = 66% and 54/100 = 54%, a 12-point difference. Equal office weights give 75% and 45%. Most indirect requests come from South, where both rates are higher. Pooling narrows the gap but does not reverse it. Section 3 shows that reversal is possible, not inevitable.
# Discourse check
Both applicants use an interrogative as a request. North asks for a category judgment. South asks about a deadline. Neither receives a direct yes or no. The lack of a usable sink can function as evidence for urgency. North reformulates the problem as a fault. South names an intended response time. Neither line proves the formal category assigned. As in section 8, the analyst must distinguish the spoken formulation from the unseen database entry.
Severity differences and allocation of cases to specialist teams could contribute to the rates. A common follow-up about the consequences of delay, with separate fields for the applicant’s words and the decision, would make disagreement easier to examine. Do not infer that this change will eliminate the gap. Collecting identifiable voices or sensitive demographic information needs a separate justification and safeguards.
# Revision criteria
Evaluate five areas out of four: reproducible coding, arithmetic and weighting, evidence from specific turns, competing explanations, and justified policy limits. Full credit requires showing the reasoning and addressing a plausible objection in each area. Rewrite any claim that identifies a cause from these counts alone. Export the paper with the two earlier analyses so the changes in your reasoning remain visible.`
    }
  ]
};

function variationLab() {
  const rows = [ [[2,20],[9,30]], [[6,10],[8,10]], [[36,40],[5,5]] ];
  return {
    html:`<figure id="variationLab"><fieldset><legend>Include speakers</legend>
      ${['A','B','C'].map(id=>`<label><input type="checkbox" checked> ${id}</label>`).join('')}</fieldset>
      <div aria-live="polite"></div></figure>`,
    start(root) {
      const lab = root.querySelector('#variationLab');
      const boxes = lab.querySelectorAll('input');
      const output = lab.querySelector('div');
      function show() {
        const chosen = rows.filter((_,i)=>boxes[i].checked);
        if (!chosen.length) {
          output.textContent = 'No rate is defined. Select at least one speaker.';
          return;
        }
        const pct = n => (100*n).toFixed(1)+'%';
        const summary = ['Briefing','Informal'].map((name,i)=>{
          let count=0, total=0, rates=0;
          for (const row of chosen) {
            const [k,n] = row[i];
            count+=k;
            total+=n;
            rates+=k/n;
          }
          return `|${name}|${count}/${total} (${pct(count/total)})|${pct(rates/chosen.length)}`;
        });
        output.innerHTML = reading(['|Setting|Pooled|Mean of rates',...summary].join('\n'));
      }
      lab.onchange = show;
      show();
    }
  };
}
