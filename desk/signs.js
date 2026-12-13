const signsModule = {
  id:'BREADTH-1', title:'Linguistics of Sign Languages',
  goal:'Analyze how signers coordinate hands, face, body and space. Compare competing grammatical explanations with timed annotations and published cross-language data.',
  entry:'Review LING-301 on comparison and LING-107 on interaction. This is an analysis course, not instruction in any sign language. The timed records and sketches are constructed. They let you test interpretations of annotations, not learn to recognize signs from video. Do not film anyone or use personal recordings.',
  sources:`<p>For structural analysis: Sandler and Lillo-Martin (2006), Sign Language and Linguistic Universals; Johnston and Schembri (2007), Australian Sign Language: An Introduction to Sign Language Linguistics. For variation: Lucas, Bayley and Valli (2001), Sociolinguistic Variation in American Sign Language. For contact: Emmorey, Borinstein, Thompson and Gollan (2008), Bimodal Bilingualism, Bilingualism: Language and Cognition 11, 43–61.</p>
    <p>Section 10 combines Ulrike Zeshan’s Irregular Negatives in Sign Languages and Question Particles in Sign Languages, chapters 139 and 140 in Dryer and Haspelmath, eds. (2013), The World Atlas of Language Structures Online. Counts and selected codes adapted from the <a href="https://github.com/cldf-datasets/wals/tree/81298aa26d01fdc11b769bcc7fa87ad9e43d7ccd">CLDF edition</a> under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. For the comparative analyses see also Zeshan, ed. (2006), Interrogative and Negative Constructions in Sign Languages.</p>`,
  units:[
    {
      id:'access', title:'Language experience is not a hearing category',
      lead:'A study compares people described as deaf and hearing. What does that tell us about when they first had sustained access to a language?',
      text:`# Separate language, channel and community
American Sign Language (ASL) and British Sign Language (BSL) are distinct languages. The widespread use of English in both countries does not predict a shared signed grammar. A system designed to represent English word order manually is a different object of study from either language. Fingerspelling an English name during an ASL interaction does not turn the interaction into English.
Deaf can name a cultural or linguistic identity. People differ in the terms they use for themselves. Hearing status does not identify a person’s languages, their family practices or their community affiliations. A hearing child may acquire a sign language from infancy. A deaf child may encounter fluent signing much later. Visual access itself varies; tactile signing practices also belong in an account of language diversity.
# Four invented biographies
|Case|First sustained access to a language|First regular use of language Q
|A|Q from birth|Birth
|B|A different sign language from birth|Age 12
|C|Spoken language from birth|Age 12
|D|No reliable earlier record|Age 12
Q is an invented sign language. Comparing A with B changes both age of exposure to Q and prior language experience. Comparing B with C holds the reported age of Q exposure constant but changes prior modality and language. D has an unknown history. Coding D as having no earlier language would convert an archival gap into a developmental claim.
A question about age of first accessible language is not the same as a question about age of acquisition of Q. Distinguish both from years of use and current opportunities to interact.`,
      task:'A paper calls B, C and D “late first-language learners”. Write a replacement methods paragraph and identify two explanations for an observed A–B difference. Give one question that these four biographies cannot answer even if a grammar score is available.',
      key:'B and C acquired another language before Q. For D the earlier record is insufficient. Describe all three as first using Q regularly at 12, with separate fields for prior language. A–B differences could reflect experience with Q or transfer from the earlier language. Without exposure histories and independent comparisons, a score difference cannot identify an effect of delayed access to a first language.'
    },
    {
      id:'contrast', title:'From articulatory descriptions to phonological contrasts',
      lead:'Two signs have different meanings and the same path of movement. Which other properties must be checked before calling them a minimal pair?',
      text:`# Describe the signal first
A sign can involve a configuration of selected fingers, a palm orientation, a location relative to the body and a movement. A path movement displaces the hand. A local movement might change finger aperture without changing the hand’s location. A hold is an interval of relative stability in a specified articulator. One hand can hold while the other moves.
The following Q records all involve the dominant hand alone, equal durations and no recorded difference in facial activity. H1 and H2 are distinct hand configurations. A and B name locations, not people. The labels in capitals are glosses: convenient identifiers, not English instructions for producing the signs.
|ID|Shape|Location|Palm|Path|Gloss
|1|H1|A|in|up|SHELF
|2|H2|A|in|up|LAMP
|3|H1|B|in|up|LETTER
|4|H1|A|out|up|FENCE
|5|H1|A|in|down|GATE
|6|H2|B|out|up|TICKET
Comparing 1 and 2 isolates handshape. Comparing 2 and 6 changes both location and orientation. A contrast in meaning plus a difference in several dimensions does not show which difference matters. Even a plausible minimal pair depends on the accuracy of the transcription.
# Variation within a sign
Suppose H1 appears slightly more open before H2 in fluent sequences but the difference is absent in isolation. Anticipatory coarticulation is one explanation: preparation for the following configuration starts early. A contrastive H1 versus H2 distinction can coexist with this predictable variation.`,
      practice:[['Which record paired with 1 isolates palm orientation? Enter the ID.','4','Keep H1, location A and the upward path fixed.','Only 4 differs from 1 in palm orientation alone.']],
      task:'List the four minimal contrasts involving 1. Compare 3 with 6. Design an analysis of existing hypothetical records that would distinguish a following-handshape effect from a signing-rate effect. Explain why a gloss-only transcript cannot supply the answer.',
      key:'Pairs 1–2, 1–3, 1–4 and 1–5 isolate shape, location, orientation and path. Records 3 and 6 differ in shape and orientation. Cross the next configuration with fast and slow rates, holding the current sign and signer constant. Measure aperture at comparable points. A gloss can remain SHELF throughout, so gloss identity alone gives no aperture measurement.'
    },
    {
      id:'tiers', title:'Annotation laboratory: what happens at the same time?',
      lead:'A transcript printed as three words hides the fact that one hand continues to represent an object after the other hand has started a new action.',
      text:`# Q file 2: a timed annotation
A tier is a record of events on one dimension. Times are milliseconds from the start of the excerpt. Count the start but not the end of each interval, so a boundary at 400 belongs to the event starting there. The non-dominant hand establishes a stationary surface. The dominant hand later depicts something passing over it.
|Tier|Start|End|Annotation
|Dominant|0|400|BOX
|Dominant|400|900|MOVE
|Dominant|900|1200|STOP
|Other hand|200|1000|Surface hold
|Brows|100|1100|Raised
|Head|650|1200|Shake
To find overlap take the earlier end minus the later start, or zero if the intervals do not meet. The surface and MOVE overlap from 400 to 900. The surface begins during BOX and continues into STOP. A string BOX MOVE STOP cannot encode those facts.
# Compare boundary conventions
One annotator begins the headshake at the earliest detectable departure from rest. Another begins it at the first clear reversal, 150 ms later. Neither has changed the recording. The choice changes how much of MOVE counts as accompanied by a shake. Use the control to compare them. The cursor reports every active tier at a chosen instant.
Do not infer that an operator applies only to the words it overlaps. An articulator can anticipate an upcoming construction or continue into a following one. The relation between timing and interpretation needs an independent comparison.`,
      lab:tierLab(),
      practice:[['Under the first convention, how many milliseconds do both the raised brows and headshake overlap?','450','Use the later start, 650, and the earlier end, 1100.','1100 − 650 = 450.']],
      task:'Write a 500-word annotation memo. Give the four-way overlap of MOVE, the surface, raised brows and headshake under both conventions. List the active tiers at 900 and 1000 ms. A coder requires at least half of MOVE to overlap the shake. Does the decision survive the change? State what evidence would be needed to interpret the shake as negation.',
      key:'The common span is 650–900, or 250 ms, under the first convention and 800–900, or 100 ms, under the second. At 900 STOP replaces MOVE. Surface, brows and shake remain. At 1000 the surface has ended. The proportions are 50% and 20%, so only the first meets the criterion. A comparison with affirmative and negative contexts and independent interpretation evidence is needed. The threshold alone does not identify grammatical function.'
    },
    {
      id:'depiction', title:'Depicting objects and their movement',
      lead:'A hand moving around another hand can represent a vehicle moving around a building. Which aspects of the form are conventional and which track the particular scene?',
      text:`# Q file 3: keep the referent and the event apart
In an entity depiction the moving hand represents an entity. In a handling depiction the configuration represents how an agent holds or manipulates something. The same object can appear in both. Some analyses call recurring handshape classes classifiers. The label alone does not settle whether a construction consists entirely of categorical morphemes.
|Record|Event|Moving hand|Path
|A|Car travels left|Flat H|Straight left
|B|Bus travels left|Flat H|Straight left
|C|Car rounds a corner|Flat H|Curved left
|D|Person walks left|Upright U|Straight left
|E|Person moves a toy car by hand|Grip G|Straight left
A and C hold the referent constant while changing the path. A and B hold the configuration constant across two vehicle types. A and D keep the path constant across different referents. E introduces a hand manipulating an object. It does not show that every small vehicle belongs to a new entity class.
# Test categorical and gradient accounts
In another series, depicted turns of 20, 40 and 60 degrees correspond to measured hand turns of 18, 35 and 52 degrees. This ordering is consistent with gradient mapping. Three averages could also conceal three conventional direction categories. Inspect individual distributions and intermediate scenes before deciding. A conventional choice of handshape can coexist with fine variation in path.
An iconic relation is a motivated resemblance between form and meaning. It need not be transparent to someone who does not know the language. A curved movement could depict a route, an edge or an action, depending on the construction.`,
      task:'Propose two analyses of H and one discriminating observation. Predict what each would say about a toy car rolling by itself versus a full-sized car being pushed. Explain why an accuracy score from people guessing isolated forms would not identify the morphological structure.',
      key:'H may classify vehicles in entity depictions, or it may represent a particular flat aspect of a scene. A tall narrow vehicle and a flat nonvehicle could separate the accounts. Cross size with whether the form represents an entity or a manipulating hand. A freely rolling toy could take H; a depiction of the hands pushing a car could instead select a handling configuration. Successful guessing can exploit resemblance without revealing the conventional contrasts or their distribution.'
    },
    {
      id:'lexicon', title:'Recognizing a lexical item across contexts',
      lead:'A form is historically related to a sequence of fingerspelled letters. Does that mean signers still produce and interpret it letter by letter?',
      text:`# Three forms of evidence
A manual alphabet associates hand configurations or movements with elements of a writing system. Alphabets differ across sign languages. ASL commonly uses a one-handed alphabet and BSL a two-handed one. Fingerspelling can introduce names, cite written forms or contribute to established vocabulary. A spelling origin is not a complete analysis of present structure.
In Q a written place name has four letters. In careful citation the corresponding sequence is F1 F2 F3 F4. In repeated reference the archive often shows F1 and F4 connected by a single path. The reduced form could be an established lexical item, a predictable fast sequence or a shorthand introduced for that conversation.
|Context|Reduced|Full
|First mention, slow|6|14
|First mention, fast|12|8
|Later mention, slow|15|5
|Later mention, fast|18|2
Both rate and prior mention matter in these counts. Reduction at a first slow mention weakens an account requiring prior local mention. It does not by itself prove a separate lexical entry. A conventionalized form might persist in careful citation, have a meaning different from the source or behave like other signs in morphological alternations.
# Glosses and lexical identity
An archive may assign the same English gloss to two unrelated regional signs. Conversely one sign may have several translations. Give a stable form identifier separately from its translation and keep the evidence used to group variants.`,
      task:'Calculate the change in reduction rate between first and later mention at each speed. Explain why a single pooled contrast could obscure an interaction. Propose a dictionary entry structure that keeps spelling origin, present form, distribution and translation separate.',
      key:'At slow speed the rate rises from 30% to 75%, a 45-point change. At fast speed it rises from 60% to 90%, a 30-point change. The contrast differs by 15 points. A pooled rate hides this dependence, and the table supplies no uncertainty by signer. Use separate fields for form ID, component description, source spelling, context, meanings, variants and evidence of conventional use.'
    },
    {
      id:'space', title:'Reference and direction in signing space',
      lead:'A signer associates two absent people with different locations. A later movement runs from one location to the other. What predicts its direction?',
      text:`# Q file 4: separate the person from the locus
A locus is a location associated with a discourse referent. Here a is to the signer’s left and b to the right. In the first exchange Ana is associated with a and Bo with b. In the second, the assignments reverse. No person physically changes location. The labels identify intended events independently of movement.
|Exchange|Event|Observed path
|1|Ana gives Bo a book|a to b
|1|Bo gives Ana a book|b to a
|2|Ana gives Bo a book|b to a
|2|Ana asks Bo for a book|a to b
|2|Ana knows Bo|No directional change
The first three records rule out a fixed direction for Ana. They fit a rule mapping the giver to the starting locus and the recipient to the end. But the fourth reverses the path relative to the grammatical initiator. The expected transfer of the book is from Bo to Ana. The last record cautions against assigning this pattern to every transitive predicate.
# Agreement or depiction?
An agreement analysis can associate a verb with argument indices and specify a reversed class. A transfer analysis can map movement to a conceptual source and goal. In ordinary giving events both predict the same direction. To separate them, seek a lexical class with a stable syntax but a different conceptual transfer, or a context where the physical route and the associated loci diverge.
Pointing to a locus can maintain a reference after the noun is no longer overt. An analyst should track who established the association, whether it persisted and whether perspective shifted. A leftward movement in a mirrored recording is not a stable grammatical code.`,
      task:'Predict the path when Bo asks Ana for a book in exchange 2 under a strict initiator-to-addressee account and a transfer account. Give an agreement analysis that accommodates the fourth record and name its cost. Explain why direction alone is insufficient to recover the intended sentence.',
      key:'Bo is at a and Ana at b. Initiator to addressee gives a to b. Anticipated transfer gives b to a. Agreement could mark ASK as lexically reversed, but this adds a class distinction requiring independent support. A path can occur with different predicates, role assignments and locus histories. It does not supply a complete clause.'
    },
    {
      id:'scope', title:'Test the scope of a negative construction',
      lead:'A headshake extends across two signs. Does it negate both events, or a claim that both occurred?',
      text:`# Separate timing, interpretation and acceptability
Consider a Q sequence labeled READ WRITE. In the affirmative it is true when both activities occurred. A negative token has a headshake across both signs. One hypothesis is that neither activity occurred. A second is that it is not the case that both occurred. These differ when exactly one activity occurred.
|Scene|Neither|Not both
|Read and wrote|False|False
|Read only|False|True
|Wrote only|False|True
|Did neither|True|True
A match with the last scene cannot distinguish the hypotheses. Suppose an existing annotation records the token as acceptable after reading alone, but a note says the signer corrected a claim about completing both tasks. That context specifically supports rejection of the conjunction. It does not show that every long headshake means not both.
# Compare marker combinations
Q also has a manual sign glossed NOT. In neutral contexts the sketch accepts a headshake alone and a headshake with NOT. It reports no example with NOT alone. Absence in a sample is not rejection. Doubling visible markers need not create two semantic negations. Test whether a positive scene is accepted before analyzing them as canceling each other.
Brows can also mark more than one function. A raised-brow span over an initial constituent may be associated with a topic or a conditional rather than a polar question. Compare position, discourse context and the kind of response that follows.`,
      practice:[['How many of the four scenes distinguish neither from not both?','2','Find the rows with different truth values.','The two one-activity scenes separate the readings.']],
      task:'Write a 600-word comparison of a timing-based account and a context-sensitive account. Give an interpretation test for the two-marker construction and a separate test of whether the manual marker is required. Explain why a statement about necessity cannot follow from its frequent occurrence.',
      key:'Hold the annotated span constant across the one-activity scenes and vary the preceding claim. A change in interpretation at fixed timing challenges a deterministic timing rule. If both markers occur when neither event occurred and the construction is rejected when both occurred, simple cancellation is a poor account. An accepted negative without NOT already challenges a general requirement for it. A narrower requirement in a particular construction remains possible.'
    },
    {
      id:'interaction', title:'Attention, repair and represented action',
      lead:'A hand remains in place while another participant looks away. Is the hold part of the sign, a way to preserve the turn or a response to lost attention?',
      text:`# Q file 5: interaction record
|Time ms|Signer A|Signer B
|0–400|Introduces a station|Looks toward A
|400–700|Begins a path|Looks toward a map
|700–1300|Holds the endpoint|Looks at map until 1200
|1300–1650|Repeats path|Looks toward A
|1650–1900|Lowers hands|Points at map and nods
A repair analysis relates the repetition to a possible problem in reception. The timing is suggestive: the repeat begins after B looks back. But B may have had peripheral access, and a repeated path could mark emphasis or repeated travel. A nod can acknowledge receipt without confirming agreement. The sequence is better evidence than one isolated frame.
# Whose perspective is represented?
In constructed action a signer uses body, face or movement to portray an individual’s conduct. A shift of torso followed by a startled expression might show a traveler reacting to the map. It need not be the narrator’s own reaction. Track the discourse introduction, direction of gaze and return to the prior posture. A body shift alone is not sufficient to identify quotation.
A transcript should keep separate tiers for observable action and proposed function. Write “B turns toward map” on one and “possible attention shift” on another. This leaves room for an analyst to challenge the inference without disputing the observed movement.`,
      task:'Compute how much of the endpoint hold overlaps the recorded look toward the map. Give two comparison sequences that would favor repair over event repetition. Explain why a transcript that simply says “B did not understand” loses evidence.',
      key:'The hold overlaps the map look from 700 to 1200, or 500 ms of 600. Repair gains support if repetitions follow attention shifts even for single events and disappear when B maintains attention during matched descriptions. A specific clarification request before repetition would strengthen the analysis. The proposed transcript turns an inference about comprehension into an observation and erases timing.'
    },
    {
      id:'contact', title:'Bilingual use and social variation',
      lead:'Speech and signing can overlap. A transcript that assigns each second to exactly one language will erase part of that activity.',
      text:`# A constructed bilingual record
A bimodal bilingual uses languages with different primary channels. A code-blend involves simultaneous material from both languages. A switch can instead involve a change from one to the other in sequence. In a fictional ten-second interval, speech occupies seconds 0–4 and 7–10. Signing occupies seconds 2–8. The overlap is 2–4 and 7–8. Adding the durations gives 13 seconds of channel activity, not 13 seconds of elapsed time.
Some mouth actions resemble components of a spoken word. Others contribute information not derived from a spoken equivalent. A visible mouth movement is not automatically a second language stream. In a study of blending, define the evidence for independently identifiable spoken material. Do not assume that every manual and oral contribution translates the other exactly.
# Apparent time and competing histories
In an invented lexical survey, younger signers use variant V in 36 of 60 eligible tokens and older signers in 12 of 60. But 50 younger tokens come from school network A and 50 older tokens from B. If A favors V, age and network are confounded. An apparent-time analysis interprets age differences as possible evidence of historical change. It must also consider age grading, where people change their usage over the life course.
Language policies can alter where signers meet and which variants circulate. A school history is a plausible account of contact, not proof of a particular direction of borrowing. Earlier records and the distribution of related forms are needed.`,
      task:'Partition the ten seconds into speech only, signing only, both and neither. Then construct a network explanation for the age difference using rates of 70% in A and 10% in B for both age groups. Show the four cell counts and explain what further evidence would be needed for change.',
      key:'Speech only occupies four seconds, signing only three, both three and neither zero. Younger A gives 35/50 and younger B 1/10. Older A gives 7/10 and older B 5/50. These yield 36 and 12 without an age difference inside either network. Matched earlier records or longitudinal evidence would help separate historical change from stable network differences.'
    },
    {
      id:'comparison', title:'Published evidence: compare two sign-language features',
      lead:'A typological database codes a language as having no question particle. Does that mean it has no way to mark a question?',
      text:`# Read the codebook before the numbers
Zeshan’s WALS feature 139A counts irregular negatives. These are special negative forms that cannot simply be predicted by applying the regular negative strategy. Feature 140A counts question particles, not every possible question signal. A language can lack a particle and still distinguish questions by nonmanual marking or other means. Neither feature measures the frequency of a construction in conversation.
# Selected atlas entries
|WALS ID|Language|Irregular negatives|Question particles
|ada|Adamorobe Sign Language|2–5|None
|asl|American Sign Language|More than 5|One
|aus|Auslan|More than 5|None
|bsl|British Sign Language|More than 5|None
|csl|Chinese Sign Language|More than 5|More than one
|kkl|Kata Kolok|One|None
|lse|Lengua de Señas Española|One|One
The entries are published classifications, not independent verification of every underlying description. For example, the Auslan record for 140A illustrates a confirmation tag. A sign asking for confirmation in a particular environment need not qualify as a general polar question particle. The distinction depends on distribution, not simply the English translation.
# Complete-case comparison
The extract has 40 identifiers with a value for at least one feature. Seven have only one feature. Joining on the same identifier and retaining both observed values gives this table. Rows count irregular negatives; columns count question particles.
|Irregular negatives|None|One|More than one
|One|2|1|0
|Two to five|7|2|0
|More than five|14|3|4
The first row is small. Combining it with the second can stabilize a descriptive proportion, but it changes the hypothesis. Related languages and contact networks also limit the independence of the rows. The database does not define a random sample of the world’s signing communities.`,
      task:'Write an 800-word replication note. Among complete records calculate the proportion with any particle in each row and the proportion with more than one particle overall. Test both directions of the implication relating multiple particles to more than five irregular negatives. Bound the overall multiple-particle rate if you knew only the complete table and the number omitted. Explain why those bounds are conservative.',
      key:'The row rates for any particle are 1/3, 2/9 and 7/21. Four of 33 have multiple particles. All four are in the highest irregular-negative category. The reverse fails: 17 of the 21 in that category have at most one particle. Auslan alone defeats the reverse universal as coded. With seven completely unresolved cases the bounds would be 4/40 to 11/40. Some omitted cases may already have a known particle value, so consulting the partial records can narrow these bounds. The observed implication does not establish a necessary connection.'
    },
    {
      id:'paper', title:'Final paper: does a visible signal determine its function?',
      lead:'An analyst claims that raised brows always mark questions and that the first and last frames of the movement identify the scope of the question. Evaluate the two claims separately.',
      text:`# Independent file R
These fictional records come from a different system. The annotation team used context and the next turn to assign a provisional function. The manual constituent X occupies 0–400 ms and Y occupies 400–1000 ms in each case. P is a separate manual element after Y where present. Its function has not been established.
|ID|Brows raised, ms|P|Context and next turn
|1|0–1000|No|Asked whether a journey happened; answer yes
|2|0–400|No|Introduced a place; continued describing it
|3|400–1000|Yes|Asked whether a journey happened; answer no
|4|None|Yes|Asked whether a parcel came; answer yes
|5|0–400|No|Set a condition; stated its consequence
|6|0–1000|No|Repeated another person’s question during a story
|7|None|No|Reported an arrival; listener nodded
|8|350–950|No|Context missing; recording ends
For the first calculation call only 1, 3 and 4 direct information requests. Treat 6 as represented discourse and set 8 aside. Then repeat with 6 counted as a question. The labels are an analytic choice, not judgments of grammaticality.
# Governance note
A proposed follow-up would publish face-blurred clips from a private archive whose permission covers local analysis only. The facial activity is also the primary evidence for the hypothesis. No clips are supplied or required.`,
      task:`Write 2,200–2,800 words. Test necessity and sufficiency with individual counterexamples and a two-by-two table. Compute precision and recall for “raised brows predict a direct request” under both codings. Compare 1 and 3, calculate the overlap in 8 with each constituent and state what remains unknown about scope. Give two analyses of P and a comparison that could distinguish them.
Connect the findings to the Q timing exercise and the WALS table without treating R as a real language. Include a revised annotation protocol, a decision about the proposed publication and a 150-word abstract. Defend the analysis against the objection that every apparent counterexample is a transcription error.`,
      key:`# Classification audit
With 8 excluded, 1 and 3 are true positives, 2, 5 and 6 false positives, 4 a false negative and 7 a true negative. Precision is 2/5 and recall 2/3. Counting 6 as a question changes precision to 3/5 and recall to 3/4. Record 4 challenges necessity. Records 2 and 5 challenge sufficiency under both definitions.
# Timing and interpretation
The two journey questions have different brow spans despite comparable reported functions. In 8 the overlap is 50 ms with X and 550 ms with Y. This does not identify an interpretation. Contrast whole-event and constituent questions in contexts where their answers differ. Vary the onset convention as in Q. P could be a general question particle or a confirmation marker limited to certain expectations. Compare neutral requests, confirmation contexts and nonquestions with similar manual content. Its presence in two records does not settle the classification.
# Limits and responsibilities
The atlas shows variation in particle inventories, not the interpretation of any R token. Check disputed annotations against independently defined criteria and report disagreement rather than excluding only inconvenient cases. Do not publish the clips. Blurring does not extend permission or guarantee anonymity and could remove the very evidence needed. Propose a fictional timing diagram for teaching and require appropriate community authority, consent and review before any change of use.
Award five points each for classification, timing analysis, competing accounts, cross-language reasoning and ethical reporting. Require a reproducible calculation or specific record for every finding. Revise claims about actual signing that go beyond the evidence supplied.`
    }
  ]
};

function tierLab() {
  return {
    html:`<figure id="tierLab"><figcaption>Q file 2 · Simultaneous activity</figcaption>
      <label>Headshake onset <select><option value="650">First departure, 650 ms</option><option value="800">First reversal, 800 ms</option></select></label>
      <svg viewBox="0 0 360 166" role="img" aria-label="Four timing tiers with a movable time cursor. The interval table above gives the first convention."></svg>
      <label>Time in milliseconds <input type="range" min="0" max="1190" step="10" value="700"></label>
      <p role="status"></p></figure>`,
    start(root) {
      const lab = root.querySelector('#tierLab');
      const onset = lab.querySelector('select');
      const cursor = lab.querySelector('input');
      function update() {
        const time = Number(cursor.value);
        const intervals = [[0,0,400,'BOX'],[0,400,900,'MOVE'],[0,900,1200,'STOP'],[1,200,1000,'Surface hold'],[2,100,1100,'Raised brows'],[3,Number(onset.value),1200,'Shake']];
        const active = [];
        const x = t=>12+t*0.28;
        const bars = intervals.map(([row,a,b,name])=>{
          const selected = a<=time && time<b;
          if (selected) active.push(name);
          return `<g transform="translate(${x(a)} ${row*34+4})"><rect width="${x(b)-x(a)-1}" height="29" fill="${selected?'#21443a':'#52695e'}"/><text x="6" y="20" fill="white">${name}</text></g>`;
        });
        lab.querySelector('svg').innerHTML = `<g font-size="14">${bars.join('')}${[0,400,800,1200].map(t=>`<text x="${x(t)}" y="156" text-anchor="middle">${t}</text>`).join('')}<path d="M${x(time)} 0v137" stroke="#e7b65b" stroke-width="3"/></g>`;
        lab.querySelector('p').textContent = `${time} ms: ${active.join(', ')}.`;
      }
      cursor.oninput = onset.onchange = update;
      update();
    }
  };
}
