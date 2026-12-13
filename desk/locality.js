const localityModule = {
  id:'LING-204', title:'Syntax II: Locality and Scope',
  goal:'Explain why some dependencies cross several clauses while others fail inside one. Compare movement and interpretation rules by testing where their predictions differ.',
  entry:'Review questions in LING-105 and quantification in LING-106. Keep the experimental critique in section 5 and the two derivations in sections 9 and 10. English examples are constructed. Stars mark a disfavored reading in the working analysis, not the result of a survey. All numerical judgments are fictional.',
  sources:`<p>For movement: Ross (1967), Constraints on Variables in Syntax; Chomsky (1973), Conditions on Transformations; Huang (1982), Logical Relations in Chinese and the Theory of Grammar; Rizzi (1990), Relativized Minimality; Szabolcsi (2006), Strong vs. Weak Islands.</p>
    <p>For gradient evidence: Sprouse, Wagers and Phillips (2012), A Test of the Relation between Working-Memory Capacity and Syntactic Island Effects, Language 88, 82–123. For scope: May (1985), Logical Form; Cooper (1983), Quantification and Syntactic Theory; Heim and Kratzer (1998), Semantics in Generative Grammar. The small grammars below isolate specific proposals rather than reproducing any one publication.</p>`,
  units:[
    {
      id:'dependency', title:'Identify the dependency before measuring it',
      lead:'Which file did Jo say that Lee had copied? The phrase at the left tells us what Lee copied, not what Jo said. What makes that interpretation possible?',
      text:`# Record both ends
A filler is a pronounced phrase interpreted in relation to another position. A gap is the unpronounced position in the analysis. Use a matching number to identify the proposed link. Compare these constructed examples. Read the underscore as notation, not a pause.
|ID|Question
|A|Which file did Lee copy _?
|B|Which file did Jo say [that Lee copied _]?
|C|Which file did Jo say [that Pat thought [that Lee copied _]]?
|D|*Which file did Jo meet [the clerk who copied _]?
The verb copy selects an object in the intended interpretation. The answer “the blue file” identifies the object in every case. A possible reconstruction of B is Jo said that Lee copied the blue file. In D, Jo met a person. Putting the blue file after met instead would change the relation being questioned.
# Distinguish length from configuration
C contains more intervening clause boundaries than D but is often easier on the intended reading. A fixed upper limit on words between the filler and the gap is therefore a poor first theory. In D the gap is in a relative clause modifying a noun. A domain from which a dependency is restricted is called an island. Naming the domain is a description, not an explanation.
An overt pronoun can also pick out a file. Do not assume that “Which file did Jo meet the clerk who copied it?” has the same syntax as D. A pronoun can have an independent discourse referent. Part of the analysis is deciding whether a dependency is required.`,
      task:'For A–D, restore the blue file in a declarative and bracket the smallest clause containing it. Construct a short relative-clause example and a longer complement example with the same embedded verb. What additional controls would you need before arguing that structure alone caused a judgment difference?',
      key:'A gives [Lee copied the blue file]. In B and C that clause is a complement of say or think, possibly inside another complement. D gives Jo met the clerk [who copied the blue file]. Compare “Which note did Jo call the person who wrote _?” with “Which note did Jo say yesterday that Pat believed Lee wrote _?” Control lexical plausibility, referential context, embedding verbs and the difficulty of each structure without extraction. One pair is not a controlled experiment.'
    },
    {
      id:'cycle', title:'A long dependency built from short steps',
      lead:'If every step must be short, a long dependency requires intermediate positions. Where can those positions be?',
      text:`# A precise version of subjacency
Use CP for the clause layer containing a complementizer such as that, TP for the layer containing the subject and tense, and DP for a determiner phrase such as the claim that Lee left. In this exercise count TP and DP as bounding nodes. A single step may exit at most one such node. A CP edge sits above its own TP. The final destination is the matrix CP edge. These are assumptions of the exercise, not universal choices of bounding nodes.
For B in section 1, the path from the object outward is embedded TP, embedded CP edge, matrix TP, matrix CP edge. One direct step exits two TPs. With an intermediate stop at the embedded CP edge, each step exits exactly one. This use of successive local steps is called successive cyclic movement. The count starts again after a stop, not whenever the path merely passes a CP.
# A troublesome nominal boundary
Replace say with repeat the claim that. On the proposed path, the first step still exits the embedded TP. From that CP edge to the matrix edge the path exits the DP headed by claim and then the matrix TP. There is no intervening CP edge in the simplified structure. The second step fails. Allowing a stop at every DP edge would change this prediction.
The tool implements only this counting rule. It ignores subject restrictions, lexical selection and the possibility that an edge is already occupied. Its result is a prediction of a specified grammar, not an acceptability judgment.`,
      lab:boundaryLab(),
      practice:[['In C from section 1, how many steps are needed if each of the three TP boundaries is crossed in a separate step?','3','Include the step to the matrix edge.','Two intermediate stops divide the path into three steps.']],
      task:'List the boundaries crossed on every step in the three paths. In the three-clause path skip each intermediate edge separately. In the nominal path add a DP landing site on paper. Explain which property of the grammar now prevents or permits extraction.',
      key:'The two-clause complement gives TP / TP, the three-clause complement TP / TP / TP, and the nominal path TP / DP + TP. Skipping the inner stop yields two then one; skipping the outer gives one then two. With an added DP edge the nominal path becomes TP / DP / TP. The prediction depends on permitted stopping places as well as the list of bounding nodes.'
    },
    {
      id:'domains', title:'When counting boundaries is not enough',
      lead:'A selected complement and an optional time clause can each contain a TP and a CP. Why should extracting an object be harder in the time clause?',
      text:`# Compare attachment sites
|ID|Question
|E|Which draft did Jo say [that Lee revised _]?
|F|*Which draft did Jo leave [after Lee revised _]?
|G|*Which author did [a portrait of _] impress Jo?
|H|Which author did Jo buy [a portrait of _]?
The bracketed clause in E supplies the content of saying. The bracketed clause in F modifies the departure event. Lee revised a draft in both. Under the counting grammar with a usable CP edge in each, both yield TP / TP. The difference is a reason to revise that grammar rather than silently changing the count.
# A condition on extraction domains
A simplified Condition on Extraction Domains (CED) permits extraction through a selected complement but blocks escape from a subject or an adjunct. It licenses E over F. In G the phrase containing the gap is a subject. In H it is a complement of buy. Some speakers find even H difficult. Definiteness, noun choice and discourse can affect judgments. Use the G–H contrast as a hypothesis, not a categorical fact about every DP.
The counting rule presents a further problem: if both nominal paths exit a DP and a TP with no intervening landing site, it rejects both G and H. Adding the CED as a second ban cannot rescue H. One must revise the first restriction or the representation. A constraint that only rejects structures cannot restore a candidate already lost.`,
      task:'Construct a prediction matrix for E–H under the section 2 count alone, the simplified CED alone and both together. Propose a revision allowing an edge in a selected object DP. Check whether that revision also permits extraction from the claim example in section 2.',
      key:'The count permits E and F but blocks G and H. The CED permits E and H and blocks F and G. Their intersection permits only E. An object DP edge can rescue H. The claim DP is also an object, so the same revision threatens to rescue the nominal example. A narrower rule needs independent evidence distinguishing the internal complements or the nouns involved.'
    },
    {
      id:'coordinate', title:'Coordination and the number of gaps',
      lead:'One question phrase can appear to satisfy two verbs. The difference between one gap and two can determine whether the question is acceptable.',
      text:`# Match the intended readings
|ID|Question
|I|*Which report did Jo [file _] and [call Lee]?
|J|*Which report did Jo [call Lee] and [file _]?
|K|Which report did Jo [file _] and [later revise _]?
|L|*Which report did Jo file [the memo and _]?
The Coordinate Structure Constraint distinguishes moving a whole conjunct, as in L, from extracting only inside one conjunct, as in I or J. K shows why a blanket ban on any gap inside coordination will not do. The same report is interpreted as the object of both file and revise. This pattern is called across-the-board extraction.
# Implement a limited test
For the coordinated predicates in this exercise, require each conjunct to contain an open position for the same variable x. In K the two properties are “Jo filed x” and “Jo later revised x”. Conjoining them gives a property of one report. In I the second conjunct is already a complete claim about calling Lee. It does not supply the corresponding open position.
This analysis must specify more than the number of missing words. A verb such as eat can be used without an overt object. An independently omitted object need not share the filler’s interpretation. Also, coordination need not join identical phrase labels: Jo is [proud of the results] and [a careful scientist] can coordinate descriptions that serve the same predicative function.`,
      practice:[['In K, how many distinct report variables are needed on the shared-reading analysis?','1','Count interpretations, not gap sites.','The same x occupies two argument positions.']],
      task:'Compare “Which article did Jo recommend _ and Lee criticize _?” with “Which article did Jo recommend _ and Lee criticize the editor?” Give the property in each conjunct. Explain why interpreting the article as related to the editor is not equivalent to making it the object of criticize. Identify a case where a strict parallel-gap rule might need more work.',
      key:'The first pair gives recommend(Jo,x) and criticize(Lee,x). In the second pair the latter is criticize(Lee,the editor). Knowing that the editor handled the article does not create a missing syntactic argument. Apparent exceptions involving sequential events or verbs with implicit objects require an analysis of whether a true coordinate structure and shared dependency are present.'
    },
    {
      id:'evidence', title:'Methods paper: isolate the island penalty',
      lead:'A difficult sentence can contain a demanding structure and a long dependency. How much difficulty remains after accounting for each separately?',
      text:`# A two-by-two comparison
Each fictional mean is on a seven-point acceptability scale, higher meaning better. A short question targets the matrix subject. A long one targets the embedded object. Each column uses one type of embedded clause. These are illustrative frames, not a complete experiment.
|Dependency|Complement|Adjunct
|Short|Who said that Lee revised the draft?|Who left after Lee revised the draft?
|Long|What did Jo say that Lee revised _?|What did Jo leave after Lee revised _?
|Short mean|6.5|5.8
|Long mean|5.7|2.4
The length cost in the complement condition is 6.5 minus 5.7, or 0.8 points. The adjunct condition loses 3.4 points. The extra cost is 3.4 minus 0.8, or 2.6. Equivalently, subtract the complement length cost from the short adjunct mean. An additive model predicts 5.0 rather than 2.4.
# What the interaction can establish
This difference of differences measures an interaction on the chosen scale. The result conflicts with the particular additive model. It does not establish that speakers have a categorical constraint. A nonlinear relation between effort and ratings can produce an interaction. Here the verbs differ, the questions ask about different kinds of entities and the scale has endpoints. There is no information on variation among speakers or items.
A useful design distributes multiple item sets over lists so that a reader does not see all four versions of one story. The design must still expose each condition to comparable groups. This course uses only supplied fictional means.`,
      practice:[['For short and long complement scores 6 and 5, and short and long adjunct scores 5 and 3, give the extra length cost in points.','1','Subtract the complement loss from the adjunct loss.','The losses are 1 and 2; the extra cost is 1.']],
      task:'Write 700 words comparing the displayed means with a second file: short complement 6.2, long complement 5.0, short adjunct 5.2, long adjunct 4.0. Calculate both interactions. Explain why the long adjunct being worst is insufficient. Give one item-level and one participant-level alternative explanation, and state what information is missing for an uncertainty estimate.',
      key:'The first interaction is 2.6. In the second file each length cost is 1.2, so the interaction is zero. Both files put the long adjunct last. Different verb plausibility across item sets could selectively hurt one long condition. A few readers might strongly reject one construction while others show little difference. Means alone omit counts, dispersion and repeated-measure structure. A fair report distinguishes a descriptive interaction from evidence for a particular mechanism.'
    },
    {
      id:'intervention', title:'Weak islands and competing explanations',
      lead:'Which draft did Jo wonder whether Lee revised? Compare that with How did Jo wonder whether Lee revised the draft? The second question has a possible interpretation that can hide the problem.',
      text:`# Fix the interpretation
In the first question the answer might be “the blue draft”. For the second, require a manner of revising, such as “by hand”. An answer such as “with growing concern” can describe Jo’s wondering instead. That higher attachment would not test a dependency crossing whether. A judgment about the string without a specified reading is ambiguous evidence.
A weak island selectively restricts some dependencies more than others. An embedded question can make extraction of a manner expression especially difficult while some speakers permit a discourse-linked nominal such as which draft. A strong island, in the descriptive contrast, resists a broader range. Neither label supplies a mechanism.
# Two proposals
A minimality account restricts movement past an intervening element of a relevant type. If whether and every question phrase count as exactly the same type, the proposal blocks both examples. To separate them it needs a feature distinction, such as a nominal restriction present in which draft. State the features before testing new forms.
A semantic account asks whether the meanings of the possible answers can be combined coherently with the embedded question. For a short list of drafts, each draft determines a yes/no issue: did Lee revise that one? An unrestricted request for a manner may be harder to organize into a comparable set of alternatives. A context supplying exactly two methods tests a simple version of that account. It is not a complete semantic theory of islands.`,
      task:'Write contexts for “how” with an unrestricted answer and with a choice between pencil and stylus. Keep the syntax identical and exclude a matrix manner reading. Compare the predictions of a fixed feature ban and a proposal based solely on a finite list of alternatives. Why would substituting “which method” be a weaker test?',
      key:'Both contexts can ask for Lee’s revision technique while explicitly stating that Jo wondered silently in the same way throughout. A fixed syntactic ban predicts no rescue from the list alone. A finite-alternatives account predicts improvement when only two methods are live. Changing to “which method” changes the internal syntax as well as the discourse restriction. An improvement could reflect processing or pragmatic support without eliminating a grammatical constraint.'
    },
    {
      id:'insitu', title:'What moves when the question word stays put?',
      lead:'An English question begins with what. A Mandarin question can leave its counterpart after the verb. Both can ask for an object.',
      text:`# Compare form and interpretation
The following Mandarin examples are simplified illustrations in pinyin. In the gloss, 2SG means second-person singular and PFV marks perfective aspect.
|Form|Word gloss|Interpretation
|Nǐ mǎi-le shénme?|2SG buy-PFV what|What did you buy?
|Nǐ shuō tā mǎi-le shénme?|2SG say 3SG buy-PFV what|What did you say that they bought?
On the second reading, the answer identifies the item bought. The pronounced position is inside the reported clause. The question takes scope over the whole utterance. This is called wh-in-situ: the question phrase appears where an ordinary object could appear. Do not infer that Mandarin is English with silent pronunciation of the same derivation.
# Competing analyses
One analysis moves the expression at a level that determines interpretation but not pronunciation. If this operation uses the same landing sites and restrictions as overt movement, it predicts matching locality patterns, all else equal. Another analysis lets the object introduce alternatives, such as tea, rice and fruit. The embedded clause supplies alternatives “they bought tea”, “they bought rice” and so on. The higher verb maps each into “you said they bought tea”, and a question operator collects the results.
The second account avoids moving an object phrase through each boundary. It still needs conditions on where alternatives can propagate. If any intervening question operator collects all alternatives, a lower operator can interrupt the dependency even without movement. A locality effect alone therefore does not prove a movement derivation.`,
      task:'Write out all three complete alternatives for the second example. In a fictional language, an in-situ object can take matrix scope out of an adjunct but a fronted object cannot. Which version of the covert movement hypothesis would that challenge? Give one way each approach could accommodate the difference and the cost of doing so.',
      key:'The alternatives are that you said they bought tea, rice or fruit, with a separate full proposition for each item. A shared path with identical restrictions and no other difference predicts the wrong symmetry. A movement theory could assign different restrictions to overt and covert steps, but must motivate them independently. An alternative theory could allow alternatives through adjuncts while overt displacement obeys the CED. It must still explain where propagation stops. The fictional contrast is not a claim about Mandarin.'
    },
    {
      id:'command', title:'Scope, c-command and a countermodel',
      lead:'A student read every article. If each article had a different reader, has the sentence been made true?',
      text:`# Interpret determiners as relations
Let S be the students and A the articles. A student has a property when at least one member of S has it. Every article has a property when A is a subset of the things with that property. In this analysis the complete quantified phrase takes a property as its argument. It does not simply name an individual.
For the subject-wide reading, find one student x such that for every article y, x read y. For the object-wide reading, check each article y for at least one student x who read y. The second procedure allows a different student for each article. It never requires different students.
|Reader|Article 1|Article 2|Article 3
|Ada|yes|yes|no
|Bo|no|no|yes
No row contains three yes entries, so subject-wide scope is false. Each column contains a yes, so object-wide scope is true. If a single row had all three, both readings would be true. The readings are not logical opposites.
# A structural relation
Use the binary tree [TP [DP a student] [T' T [VP read [DP every article]]]]. In this exercise a node c-commands its sister and everything its sister contains. The subject DP c-commands the object DP. The object DP c-commands the verb in the simplified VP, but not the subject. A rule that gives wider scope to the c-commanding DP therefore derives only one reading on this tree. A theory of the other reading must add something.`,
      task:'Add the minimum number of reading events needed to make subject-wide scope true. Prove that no positive reading matrix makes subject-wide true and object-wide false. For “[A colleague of every editor] reviewed a book”, does the embedded editor DP c-command the object under this definition? Distinguish precedence from c-command.',
      key:'Add Ada reading Article 3. If any one student reads all the articles, use that same student as a witness for each article. This proves the entailment. The editor DP is inside the subject and its sister is internal to that phrase. Although it precedes the object, it does not c-command the object. The containing subject DP does.'
    },
    {
      id:'raising', title:'Quantifier Raising and the interpretation of copies',
      lead:'A movement analysis can change the order in which quantifiers are interpreted while leaving every spoken word in place.',
      text:`# Derive the inverse reading
Quantifier Raising (QR) is a proposed operation that places a quantified expression in a higher interpretive position. Use x for a student and y for an article. Start with the relation read(x,y). For a fixed y, combine the student quantifier with the property of reading y. The result says that some student read y. Now let every article apply to the property of being a y such that some student read y.
Write the result as [every article] y [a student] x [x read y]. Here a variable following a bracketed DP labels the position it binds. The outer quantifier has wider scope. Its variable in the lower clause preserves the object role. Moving an expression without keeping that link would not tell us who read what.
# A restriction with consequences
For comparison, adopt a toy grammar in which a quantifier can raise within its finite clause but cannot cross a finite CP. It generates both orders for A student read every article. In A student said [that Jo read every article], it does not allow every article to take scope over a student by QR. This is a hypothesis about the operation, not a claim that every natural language interpretation obeys the same boundary.
A grammar that allows overt wh-dependencies across finite clauses cannot simply ban all movement across CP to get this result. It needs different licensing for the two operations or another source of the scope restriction. The stepping stones of section 2 matter only if the grammar makes them available.`,
      task:'Derive both orders for “A critic praised every film”. Give a two-film countermodel. Then show the blocked order for “A critic said that Jo praised every film”. Specify whether different critics could support different film reports on that blocked reading. Explain why the countermodel alone cannot tell us whether movement occurred.',
      key:'Subject-wide: [a critic] x [every film] y [x praised y]. Inverse: [every film] y [a critic] x [x praised y]. If critic A praised only film 1 and B only film 2, inverse alone is true. The toy grammar blocks [every film] y [a critic] x [x said that Jo praised y]. That interpretation permits a different critic for each report. A truth table distinguishes interpretations, not the operations that generated them.'
    },
    {
      id:'storage', title:'Derive scope without moving a phrase',
      lead:'Two theories can produce identical truth conditions. The informative question is where one theory permits an interpretation that the other excludes.',
      text:`# A small storage grammar
Build the clause with variables in place. Keep a list of pending quantifiers, each paired with its variable. For A critic praised every film the core is praised(x,y). The store contains (x, a critic) and (y, every film). Retrieval binds a variable in the current expression and removes its entry from the store. The last quantifier retrieved ends up outermost.
Retrieve y first. The result is “for every film y, x praised y”. Retrieve x next. The entire result says that one critic praised every film. Reverse the retrievals. Now the first result is “some critic x praised y” and the second says that every film has a critic who praised it. No syntactic phrase had to move in this implementation.
# Avoid free variables and excess readings
A complete interpretation must have an empty store and no unbound variable. These requirements ensure that every participant receives an interpretation. They do not impose locality. If any pending entry can pass through a finite CP, the storage grammar generates the cross-clause reading excluded by section 9.
One amendment requires retrieval of all locally introduced entries before leaving each finite clause. That creates a scope boundary without a ban on movement. If the two grammars then agree on every supplied example, choosing between them requires another prediction. Counting unpronounced operations in one theory while ignoring bookkeeping in the other would not be a fair comparison.`,
      practice:[['For the object-wide reading with subject x and object y, which variable must be retrieved first? Enter x or y.','x','The last retrieval supplies the widest scope.','Retrieve the subject first so that the object wraps around it.']],
      task:'Show all intermediate expressions for “Every critic praised a film” under both retrieval orders. Describe a world where only the subject-wide reading is true. Compare the direction of entailment with section 8. What happens if an entry is dropped without retrieval?',
      key:'Starting with praised(x,y), retrieving y gives “x praised some film”; retrieving x gives “every critic praised some film”. Retrieving x first gives “every critic praised y”; retrieving y gives “some film was praised by every critic”. If two critics each praised a different film and nothing else, only the first is true. The common-witness reading still entails the distributed one, but now the common witness is the object. Dropping an entry leaves an unbound variable even if the store is empty.'
    },
    {
      id:'final', title:'Final paper: do the same boundaries matter twice?',
      lead:'An invented grammar permits long questions but restricts wide scope. Decide which parts of a locality theory can be shared across the two constructions.',
      text:`# New file
Treat the English strings as translations of forms in a miniature system. The file explicitly specifies readings; do not replace them with your judgments of English. Assume a fixed set of two maps, two guides and a single auditor. Reports are sincere but need not be true. Evaluate reported content, not actual inspections.
|Record|Form or reading|Status
|1|Which map did a guide say [that the auditor inspected _]?|Available
|2|Which map did a guide leave [after the auditor inspected _]?|Unavailable
|3|A guide inspected every map: one guide for all|Available
|4|A guide inspected every map: potentially different guides|Available
|5|A guide said [that the auditor inspected every map]: one guide reports the whole claim|Available
|6|Same string: for each map some guide reports its inspection|Unavailable
Assume that complement and adjunct clauses both have CP edges for the initial counting grammar. For the report example distinguish saying the entire universal proposition from making separate reports about individual maps. Do not assume that saying distributes over conjunction. For the countermodel let neither guide make any report except the ones you explicitly specify.
# Compare three implementations
M uses successive cyclic movement for questions with the simplified CED, and clause-bounded QR for scope. S uses the same question grammar and unrestricted quantifier storage. T uses the same question grammar and storage with mandatory local retrieval at finite CP. All allow both retrieval orders or both QR orders within a clause.`,
      task:'Write 1,800–2,400 words. First test counting alone against records 1–2, then add the CED. Draw both interpretive orders for 3–4 and give a countermodel. Construct a distinct reporting situation that separates 5 and 6. Give a six-row prediction matrix for M, S and T. Trace the fate of the map quantifier at the embedded edge in each. Propose an additional construction where a specified amendment would make two grammars diverge. End by revising a claim from section 5 about what the data establish.',
      key:`# Movement evidence
The two question paths each permit TP / TP if both CP edges are usable. Counting alone therefore overgenerates 2. The CED blocks escape from the adjunct, preserving 1. This does not require banning extraction from all finite clauses.
# Interpretive evidence
For 3 use [a guide] x [every map] y [x inspected y]. For 4 reverse the quantifiers, retaining x and y in their roles. Let each guide inspect only a different map. Reading 4 is true and 3 false. In a separate world guide A reports inspection of map 1 only and guide B reports inspection of map 2 only. Neither reports the universal claim. Reading 6 would be true and 5 false. Lack of an available reading is a property of the stipulated grammar, not the same thing as falsity in this world.
# Model comparison
In record order M predicts yes, no, yes, yes, yes, no. S predicts yes, no, yes, yes, yes, yes. T agrees with M. M disallows QR of the map DP across finite CP. S can retain the map entry until after retrieving the guide. T must retrieve it inside the reported clause. The file rejects unrestricted S, not all theories without movement.
One possible extension adds a DP island for QR but no retrieval boundary at DP. A quantifier inside a nominal could then remain pending in T but not raise out in the amended M. This is a prospective distinction conditional on the added restriction. A successful test must specify the nominal interpretation and exclude independent sources of wide scope.
Allow four points each for path calculations, explicit variable binding, separating worlds, complete predictions and a new falsifiable comparison. For full credit explain where the grammars remain indistinguishable. A fictional categorical file does not erase the measurement problems raised by gradient ratings.`
    }
  ]
};

function boundaryLab() {
  const paths = [ [['TP'],['TP']], [['TP'],['TP'],['TP']], [['TP'],['DP','TP']] ];
  return {
    html:`<figure id="boundaryLab"><figcaption>Count bounding nodes per step</figcaption>
      <label>Path <select><option>Two clauses</option><option>Three clauses</option><option>Nominal complement</option></select></label>
      <div></div><p role="status"></p></figure>`,
    start(root) {
      const lab = root.querySelector('#boundaryLab');
      const selector = lab.querySelector('select');
      const controls = lab.querySelector('div');
      function evaluate() {
        const stops = controls.querySelectorAll('input');
        const steps = [];
        let crossed = [];
        paths[selector.selectedIndex].forEach((group,i)=>{
          crossed.push(...group);
          if (i === stops.length || stops[i].checked) {
            steps.push(crossed);
            crossed = [];
          }
        });
        const failed = steps.findIndex(step=>step.length>1);
        const result = failed<0 ? 'Permitted by the count.' : `Step ${failed+1} exits ${steps[failed].length} bounding nodes. Blocked.`;
        lab.querySelector('p').textContent = steps.map(s=>s.join(' + ')).join(' / ') + '. ' + result;
      }
      function reset() {
        controls.innerHTML = paths[selector.selectedIndex].slice(1).map((_,i)=>
          `<label><input type="checkbox" checked> Stop at ${i ? 'outer' : 'innermost'} embedded CP</label>`).join('');
        evaluate();
      }
      selector.onchange = reset;
      controls.onchange = evaluate;
      reset();
    }
  };
}
