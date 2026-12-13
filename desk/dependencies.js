const dependencyModule = {
  id:'DEPTH-2', title:'Advanced Syntactic Theory II',
  goal:'Build a theory of long dependencies and try to break it. Separate what moves, what gets pronounced, what receives an interpretation and which positions remain accessible.',
  entry:'Bring the derivation ledger from DEPTH-1. Review LING-204 on islands and LING-205 on scope. English judgments here concern specified readings and can vary. Files M, W, S and K are invented tests of explicit grammars, not reports about speech communities.',
  sources:`<p>For reconstruction and interpretation: Fox (1999), Reconstruction, Binding Theory, and the Interpretation of Chains; Fox (2000), Economy and Semantic Interpretation. For locality: Rizzi (1990), Relativized Minimality; Chomsky (2001), Derivation by Phase; McCloskey (2002), Resumption, Successive Cyclicity, and the Locality of Operations.</p><p>For displacement and ellipsis: Mahajan (1990), The A/A-Bar Distinction and Movement Theory; Johnson (2009), Gapping Is Not (VP-) Ellipsis; Engdahl (1983), Parasitic Gaps. The analyses below are restricted teaching models. Distinguish their predictions from claims about the full theories in these works.</p>`,
  units:[
    {
      id:'lf',title:'An invisible operation needs visible consequences',
      lead:'A different order of interpretation may leave the spoken sentence unchanged. How can we tell whether a grammar needs that option?',
      text:`# A truth-conditional test
Consider “A technician checked every circuit.” In a two-person workshop, Ari checked only circuit 1 and Bo checked only circuit 2. There are no other circuits. A reading that requires one technician to have checked both is false. A reading that requires a technician for each circuit is true. The second reading does not require different technicians. If Ari also checked circuit 2, both readings would be true.
Logical Form, or LF, is the representation used for interpretation in the model below. In the first LF, a technician takes scope over every circuit. In the second LF, Quantifier Raising places every circuit above the subject at interpretation, leaving an individual variable in object position. Pronunciation uses the lower object position in both cases.
|Scope|Condition
|A above every|Some technician x is such that for every circuit y, x checked y
|Every above a|For every circuit y there is a technician x such that x checked y
Assume a fixed domain of technicians and circuits. The first condition entails the second: use the same witness for each circuit. The workshop shows why the reverse fails. A context that makes both true is a poor test of whether both readings are available.
# A genuine rival
A semantic rule could store the two quantifiers and retrieve them in either order without moving either phrase. To discriminate, give each account an independent constraint. Suppose movement cannot cross a finite clause but storage can retrieve across it. “A supervisor said that a technician checked every circuit” now tests the widest scope of every over a supervisor. Make sure each supervisor’s report concerns only one circuit. Do not infer a reading merely because a listener can imagine a related situation.`,
      practice:[['In the original workshop, how many technicians checked every circuit?','0','Intersect the two sets of checkers.','Ari and Bo checked disjoint sets. The inverse reading is still true.']],
      task:'Construct a three-circuit model where both readings hold and one where neither holds. Write a separate two-report scenario in which only the cross-clausal reading succeeds. Assume accurate, complete reports and state exactly what each supervisor asserted.',
      key:'Ari alone checking all three makes both true. Leaving the third unchecked makes both false. For two circuits, let supervisor A assert only that Ari checked 1 and supervisor B assert only that Bo checked 2. Each circuit has a supervisor who reported a check. Neither supervisor reported checks for both. The context separates truth conditions; a judgment about the sentence in that context is still needed.'
    },
    {
      id:'copies',title:'Reconstruction: where is a phrase interpreted?',
      lead:'In “Which of their articles did every author nominate?”, their can vary with the author even though the pronounced phrase precedes its proposed binder.',
      text:`# A chain has more than one occurrence
Represent the question as [which of their articles] [every author nominated ⟨which of their articles⟩]. Angle brackets mark an unpronounced occurrence. A covarying reading pairs each author with an article of that author. The subject c-commands the lower occurrence but not the higher one. Interpreting the nominal restriction at the lower position makes the binding relation possible. The question operator can still take scope at the top.
Do not move the whole question meaning down with the noun. Separate the instruction to ask for a value from the restriction on possible answers. Pronunciation, question scope and interpretation of descriptive content are three decisions.
# A cost of interpreting too much below
Compare “Which portrait of Lina₁ did she₁ buy?” In the lower occurrence the coindexed pronoun c-commands the name. Condition C from DEPTH-1 excludes that relation if the name is interpreted there. A grammar that can ignore the entire lower restriction freely predicts an escape. A grammar that must interpret it below predicts no escape. Compare the particular reading, not the acceptability of a string where she names somebody else.
A proposed alternative allows a modifier to attach to the higher occurrence after displacement. This is called late merger. It can protect a name inside that modifier. The proposal is useful only if it restricts what may attach late. Otherwise every unwelcome dependency can disappear after the fact.`,
      task:'File M stipulates that a selected complement must be present at first Merge but an optional modifier may attach late. M1 has a coindexed name inside the complement. M2 has it inside the modifier. The intervening subject is a pronoun with that index. Derive the Condition C predictions. Then place a variable requiring that subject as binder in the modifier instead.',
      key:'M1 contains the name below the subject from the start. Under obligatory lower interpretation of selected content, C fails. M2 can attach the modifier above the pronoun and avoid the violation. A variable in that late modifier loses access to the lower binder, so the covarying reading requires early attachment. First Merge alone does not force lower interpretation; the complement result needs both assumptions.'
    },
    {
      id:'edges',title:'The difference between a long chain and a long step',
      lead:'A question can connect positions several clauses apart even when each operation is local. Intermediate positions need independent evidence.',
      text:`# File M: a complementizer alternation
A complementizer heads a clause. In this constructed file, C is pronounced na in ordinary embedded statements. It is pronounced ke when a question phrase passes through its edge. An edge is a position outside the clause body but inside the full clause. The matrix question head is Q. Read the structures from the object gap outward.
|Row|Structure|Observed embedded markers
|1|A says [C B bought rice]|na
|2|What Q A says [C B bought __]|ke
|3|What Q A says [C B thinks [C D bought __]]|ke, ke
|4|What Q A put __ beside [C B bought rice]|na
In row 3 the object first reaches the innermost edge, then the next edge, then Q. Each step supplies one local relation. Row 4 has a matrix gap and an independent embedded statement. Its na matters: the mere presence of a question somewhere above C does not suffice.
# Avoid circularity
The alternation is evidence for intermediate positions only relative to a linking hypothesis. Suppose an alternative grammar passes a feature up the chain of clauses containing an unsatisfied gap. Each C bearing the feature spells out as ke. The rows do not distinguish feature transmission from intermediate copies. A binding relation available only at an intermediate occurrence could provide a second diagnostic.
Compare this logic with LING-204. Counting permitted crossings tells us whether a path is legal under a rule. It does not tell us why a particular position should exist.`,
      practice:[['In row 3 how many ke markers are predicted, excluding matrix Q?','2','Count the embedded edges along the path, not all words before the gap.','The chain uses both embedded edges.']],
      task:'Add a third embedded clause to row 3. Give the expected markers and the number of moves from the object to matrix Q, ignoring verb-phrase edges. Devise a branching example in which only one of two embedded clauses contains the gap. Compare path marking with a rule that marks every C below Q.',
      key:'Three ke markers accompany four moves: object to the lowest edge, two further embedded edges and then Q. In a schematic structure Q [A said [C B bought __] after [C D left]], path marking gives ke then na. The indiscriminate rule gives ke twice. This comparison does not eliminate the feature-transmission rival.'
    },
    {
      id:'search',title:'Superiority: which goal can a probe reach?',
      lead:'Compare “Who ordered what?” with “What did who order?” on an ordinary request for a list of people and their orders, not an echo question.',
      text:`# Distance is structural
Let Q search a clause containing a higher subject and a lower object. A probe is a head searching for a specified feature. A goal is an accessible expression that satisfies that search. Suppose Q attracts the closest eligible question phrase. With two bare question phrases the subject intervenes on the path to the object. Moving the object first violates the rule. This preference for the higher phrase is often called superiority.
A subject without the relevant feature is not an intervener for this probe. “What did Lina order?” is therefore not a counterexample. If the rule counted every higher DP, it would incorrectly exclude ordinary object questions.
# Change the eligible set
File W has bare question phrases marked Q and list-restricted ones marked Q plus D. D means selection from a previously established list. The higher phrase is bare; the lower phrase is list-restricted. A probe requiring Q alone stops at the higher phrase. A probe requiring both Q and D skips it and finds the lower phrase. If both phrases bear D, the higher wins again.
English list-restricted questions can behave differently from bare ones. That observation does not by itself establish a special syntactic probe. A salient list can also help a listener track alternatives. The constructed grammar predicts a precise interaction that a processing account need not share.`,
      task:'Write a 600-word comparison of a closest-DP rule, a closest-Q rule and a closest-Q-plus-D rule. Tabulate the winner when the higher phrase is ordinary, bare Q or Q plus D, keeping the lower phrase Q plus D. Include a no-match case. Explain why allowing the probe to change after observing the winner makes the exercise circular.',
      key:'Closest DP always finds the higher DP. Closest Q chooses lower, higher, higher. Closest Q plus D chooses lower, lower, higher. With two bare Q phrases the last probe finds nothing. A probe type must follow from an independent property of the construction, for example a distinct question head. Choosing it solely to produce the winning phrase removes the prediction.'
    },
    {
      id:'remnants',title:'Remnant movement: derive the order of operations',
      lead:'A fronted verb phrase can appear to exclude its own object. Did a smaller constituent move, or did the object leave first?',
      text:`# Record the intermediate structure
Start with [AUX [VP read the report]]. In a constructed grammar an object can move to a position between AUX and VP. The VP can then move to the left of AUX. Mark the lower object occurrence with brackets: [read ⟨the report⟩] AUX the report ⟨VP⟩. Pronouncing the highest occurrence of each chain in the order established by the two operations gives read AUX the report. The fronted VP is a remnant because its pronounced content excludes a former member.
An alternative moves just the head read. Both theories give the same three words. Add a VP-internal adverb after the object and hold its attachment fixed. If the adverb cannot leave VP independently, VP movement carries it with the verb while head movement leaves it behind.
# What rules out the reverse order?
Assume the grammar freezes a phrase once it moves: no subpart can be extracted from the moved occurrence. Also assume that a later operation cannot return to the unpronounced lower VP to extract the object. Fronting the full VP first now traps its object. Without those two assumptions, reverse order needs a separate argument.
There is a further problem for copy pronunciation. After VP movement the unpronounced object inside the fronted phrase precedes the independently moved object. A rule that pronounces the leftmost string of each kind gives the wrong result. Track the chains and the order in which their lower occurrences became silent.`,
      task:'Derive the two predictions for [AUX [VP read the report carefully]]. Use the same object landing position in both derivations. State a restriction that makes the comparison informative. Then give an alternative analysis of the remnant order if carefully could move freely.',
      key:'Evacuate the report, then front [read ⟨the report⟩ carefully]. The result is read carefully AUX the report. Moving only read to the left of AUX gives read AUX the report carefully. The adverb must be VP-internal and independently immobile. If it can front into a second position next to the verb, separate movements can mimic the remnant order.'
    },
    {
      id:'weak',title:'Weak islands and the features of an intervener',
      lead:'Some environments impair one dependency more than another. A rule that blocks every crossing makes a stronger prediction than a rule sensitive to the kind of phrase.',
      text:`# File W: a controlled contrast
A weak island is a domain that resists some extractions more than others. In W the lower clause is introduced by a declarative head or an interrogative head. Both permit an intermediate edge for this exercise. The question asks about the lower event, never the manner of the higher report.
|Target|Declarative|Interrogative
|Bare manner phrase|Pass|Fail
|List-restricted object|Pass|Pass
These are stipulated binary outcomes. The table confounds two factors: grammatical function and list restriction. A ban on manner extraction across an interrogative fits. So does a feature account on which the interrogative intervenes for a bare Q search but not for a Q plus D search. A blanket ban on crossing an interrogative loses the second row.
# Complete the design
Give a bare object and a list-restricted manner phrase the same two environments. Keep the event and intended attachment fixed. If a list of manners is necessary, establish it before both versions of the manner question. Otherwise a change in discourse context could be mistaken for a structural contrast.
Relativized Minimality is the idea that an intervening expression blocks a dependency relative to a relevant class. The restricted search rule here is one implementation, not the only version. A semantic rival might instead attribute the difficulty to which answers can be identified under an embedded question.`,
      task:'Predict the two missing interrogative cells for the function account and the feature account before reading the key. Then evaluate this extension: bare objects fail and list-restricted manners pass. Identify a condition under which those outcomes would still not settle the mechanism.',
      key:'The function account accepts bare objects and rejects list-restricted manners. The feature account predicts the reverse and fits the extension. The result selects between these two rules only. If a supplied list also makes unique answers easier to identify, a semantic or processing explanation remains. Compare equally salient alternatives while varying an independently marked syntactic feature.'
    },
    {
      id:'transfer',title:'Phase laboratory: accessible is not the same as closest',
      lead:'A search can fail because a nearer phrase intervenes or because the target is no longer available. These failures call for different repairs.',
      text:`# Define the timing before running the model
In this miniature grammar each embedded clause is a phase, a domain processed as a unit. The target begins in the body of the innermost clause. At each boundary it can move to the edge before Transfer. Transfer closes the body to subsequent operations. The edge stays accessible to the next higher operation. Skipping an edge therefore makes recovery impossible in this immediate-transfer model. Other theories delay Transfer. Do not use this timing as a definition of all phase theories.
The lab has two embedded clauses. The inner edge feeds the outer one. Both intermediate steps use a dedicated escape operation. Only the final matrix search has a competing goal. The target bears Q and D. The competitor, if present, is structurally higher than the outer edge and below matrix Q. It is never the target itself.
# Test two independent constraints
First hold the final search constant and skip an edge. Next restore both edges and add a higher bare Q phrase. Finally change the probe to require Q and D. Record the first point of failure. A more specific probe can bypass a bare competitor. It cannot retrieve a transferred target.
The trace follows the designated target. A failed target dependency does not mean the entire sentence must be impossible. A winning competitor may support a different question.`,
      lab:phaseSearchLab(),
      task:'Submit an 800-word laboratory report. Cross the four edge paths with the three competitor types and two probes. Count successful target dependencies and failures at each stage. Compare a rival that transfers only the inner body and leaves the outer body open through matrix search. Keep the competitor higher than both possible target positions. Which configurations separate the theories?',
      key:'There are 24 trials. Skipping the inner edge loses 12. Taking only the inner edge loses six at outer Transfer. With both edges, no competitor permits both probes, bare Q permits only the specific probe and Q plus D blocks both. Three succeed and three lose at search. Delaying outer Transfer rescues three inner-only paths: no competitor with either probe and bare Q with the specific probe. The other three inner-only paths still fail, but now because of intervention. The final outcome alone hides that change in explanation.'
    },
    {
      id:'pied',title:'Pied-piping: how much material travels?',
      lead:'“To which editor did Lina speak?” and “Which editor did Lina speak to?” ask for the same participant. The displaced phrases are different sizes.',
      text:`# Distinguish the goal from the moving phrase
In pied-piping a larger phrase moves with the expression that triggers a dependency. Begin with [PP to [DP which editor]]. If the DP alone moves, the preposition remains behind. This is preposition stranding. If the PP moves, the preposition precedes the DP at the clause edge. In both versions speak still combines with a to phrase at interpretation.
One grammar lets the relevant feature be visible on the containing PP. Another lets the probe find the DP but requires a larger constituent to move if extraction would strand an unlicensed preposition. These rules need different limits. Unrestricted feature visibility would permit ever larger phrases; unrestricted enlargement would make it difficult to explain why some material must remain behind.
# File S: the size problem
S has [VP speak [PP to [DP which editor]]]. Moving VP is independently forbidden in questions. Preposition A permits stranding and preposition B does not. Both permit fronting the whole PP. A rule that always moves the smallest eligible grammatical phrase predicts DP with A and PP with B. It misses the larger option with A.
A repair can make the minimum apply after a choice of feature host. If the PP carries the feature, PP is the smallest projection containing that host. Now ask how the grammar independently determines which hosts are available.`,
      task:'Draw the two English chains. For S list all six combinations of A or B with moving DP, PP or VP. Score a smallest-only rule and a rule allowing any constituent containing the question word, without extra restrictions. Supply a constrained alternative and a prediction for a third preposition that permits neither stranding nor feature visibility on PP.',
      key:'A permits DP and PP, B only PP. Neither permits VP. Smallest grammatical phrase alone misses A with PP. Unrestricted containment predicts the three prohibited cases as well. Allow DP and PP as hosts, require legal stranding for DP extraction and require independent feature visibility on the moving host. The third preposition leaves no legal question movement in this system. A different strategy such as an in-place question would require another rule.'
    },
    {
      id:'scrambling',title:'Does scrambling create a new binding position?',
      lead:'A displaced object may behave like an argument for one test and like a question phrase for another. Test the landing position rather than labeling the word order.',
      text:`# Two diagnostics
A-movement targets a position like a grammatical subject. A-bar movement targets a position such as a question or topic position. Scrambling is a descriptive term for displacement that changes the relative order of phrases. The surface order alone does not say which dependency type is involved.
In a simplified theory an A-position can supply a new binder for a pronoun inside a crossed subject. An A-bar position cannot supply this new binding relation in the diagnostic below. Assume further that only the A-bar chain licenses a secondary gap inside an adjunct. These are test assumptions, not universal definitions.
|File S order|New covarying reading|Secondary gap
|Object before local subject|Yes|No
|Object before higher subject across a clause|No|Yes
A uniform A analysis misses both long-distance results. A uniform A-bar analysis misses both local results. A mixed account assigns local scrambling an A landing position and the long chain an A-bar landing position. It must still say what forces that distribution.
A reconstruction alternative lets an object be interpreted low for some purposes even when pronounced high. If low interpretation is obligatory for the long chain, the object cannot bind into the higher subject. This accounts for one negative result without classifying the entire chain. It does not by itself license the secondary gap.`,
      task:'Write two bracketed structures with an object quantifier and a pronoun inside the crossed subject. Mark the position needed for covariance. Predict a new pattern if the long chain passes through a local A-position before moving to the higher A-bar position. Which subject can then contain the bound pronoun?',
      key:'A local high copy gives [every file]₁ [its₁ owner] checked ⟨DP⟩. For a long chain use [every file]₁ [its₁ owner] said [Lea checked ⟨DP⟩]. The matrix A-bar position cannot create the new binding relation under the test assumptions. An intermediate A-position above the embedded subject could bind into that embedded subject, but it is still below the matrix subject. A covarying reading confined to the embedded subject would support testing an intermediate position.'
    },
    {
      id:'silence',title:'Gapping and parasitic gaps: two kinds of silence',
      lead:'“Ari filed the letters and Bo the forms.” The second conjunct lacks a pronounced verb. In “Which forms did Bo file without reading?”, two verbs lack pronounced objects.',
      text:`# Gapping
The first sentence contrasts Ari with Bo and the letters with the forms. A deletion analysis constructs a second clause, moves the contrasting remnants out of a constituent containing filed, then suppresses pronunciation of that constituent. Simply erasing the verb between two DPs does not show that the intended deletion target forms a constituent. Give the intermediate positions.
A competing account coordinates smaller phrases and lets one predicate serve both. It must explain why the remnants receive the correct roles and how scope works. Consider a constructed reading with one negation taking scope over the entire coordination: not [A filed letters and B filed forms]. This permits A alone to have filed letters. Distributing negation independently as [not A] and [not B] does not. A shared high negation is one route to the first reading.
# Parasitic gaps
In the second sentence a question dependency connects which forms to the ordinary object position of file. The unpronounced object of reading is inside an adjunct. In the target construction this additional gap depends on the main dependency. Compare “Bo filed the forms without reading them.” For the diagnostic assume reading requires an overt or syntactically licensed object on the relevant interpretation. An independently available implicit object would weaken the test.
A null-operator account builds a local dependency inside the adjunct and links its operator to the main chain. A shared-structure account lets the same expression participate in two relations. Neither account follows just from counting silent positions.`,
      task:'Give a schematic movement-and-deletion structure for the gapping sentence. Use a truth assignment to separate shared negation from distributed negation. Design a four-cell test crossing a main question dependency with an overt versus silent adjunct object. Explain which cell is crucial and why lexical omission is a confound.',
      key:'A possible second conjunct is [Bo] [the forms] [silent clause ⟨Bo⟩ filed ⟨the forms⟩]. A theory must license both remnant moves. If A filed letters and B did not file forms, shared negation is true and distributed negation false. Compare a declarative and an object question, each with them or a gap after reading. A gap possible only with the question supports dependence. If the same interpretation is available in the declarative without an object, ordinary omission competes with the parasitic analysis.'
    },
    {
      id:'critique',title:'Final paper: when two locality theories agree',
      lead:'A short research note claims that a visible intermediate marker proves movement. Decide what the data establish and what a competing theory must explain.',
      text:`# File K: a fictional research note
“The object question phrase always crosses two embedded clauses. Each clause head shows k if the target reaches its edge and n otherwise. Since every successful question shows k twice, the grammar must move the object through both edges. Bare competitors are irrelevant because they do not refer to a fixed list.”
The first sentence about what k means is the author’s analysis, not an independent observation. The records below come from a derivation task in an invented grammar. Markers are reported even on unsuccessful attempts. A pass means that the designated list-restricted object becomes the matrix question target. The competitor sits above both clauses. A general probe seeks Q; a specific probe seeks Q plus D.
|Record|Inner, outer|Competitor|Probe|Result
|K1|k, k|None|General|Pass
|K2|k, n|None|General|Fail
|K3|n, n|None|Specific|Fail
|K4|k, k|Bare Q|General|Fail
|K5|k, k|Bare Q|Specific|Pass
|K6|k, k|Q plus D|Specific|Fail
Grammar E uses immediate Transfer at both clauses, with k reporting escape and n reporting no escape. Grammar F transmits a target feature through each head marked k and stops transmission at n. F has no intermediate phrase copies. Both use closest eligible search at the matrix head.
# Reserved evidence
Before continuing, predict K7 with k, n, no competitor and a specific probe. Predict K8 with k, k, a Q plus D competitor and a general probe. Save the predictions in your response.
K7 fails and K8 fails. K9 passes with k, k, no competitor and a specific probe. In K9 a pronoun inside the displaced phrase covaries with a quantifier. The quantifier c-commands the inner edge but not the outer edge or final position. A local binding restriction independently excludes interpreting the pronoun at its base. For this problem a bound pronoun requires an interpretable occurrence of its containing phrase in the binder’s domain.`,
      task:`Write a 2,200–2,800 word critical paper. Reconstruct the strongest version of the note. Derive K1–8 in both grammars, distinguish necessary from sufficient conditions and evaluate K9. Specify a repair to the weaker grammar and a fresh test that could challenge it. Compare one calculation with the laboratory and one argument with your DEPTH-1 ledger.
Close with a 400-word referee report. Quote one sentence from the fictional note, identify its evidential status and replace it with a claim the observations support. Do not attribute the note to a real author.`,
      key:`# Where the accounts tie
K1 has a complete path and no intervener. K2, K3 and K7 lose access or transmission at the first n. K4 loses to the bare competitor. K5 skips that competitor because it lacks D. K6 and K8 lose to a competitor bearing both features. Both grammars fit all eight. Two k markers are necessary in these successful records but not sufficient. K4 directly contradicts the author’s dismissal of bare competitors.
# What breaks the tie
In K9 the inner copy is below the binder and outside the forbidden base position. E must allow interpretation of the relevant content at that copy. F as specified has no occurrence there. It can transmit a richer representation containing interpretable descriptive material, but that changes the feature-only account. Ask whether a name in the transmitted material also triggers Condition C at the intermediate position. A repair that transmits only variables requires an independent distinction between variables and other content. If the base restriction is withdrawn, K9 may cease to discriminate.
# Assessment
Allow five points each for explicit mechanisms, coverage of the records, binding analysis, independent predictions and the referee report. To earn full credit, identify the assumption that gives K9 its force, state which observation would reverse your preference and distinguish the author’s interpretation of k from the recorded distribution. Revise the abstract so it reports a conditional result rather than a proof of movement.`
    }
  ]
};

function phaseSearchLab() {
  return {
    html:`<figure id="phaseSearch"><figcaption>Trace the target from the inner clause to the matrix probe</figcaption>
      <label>Inner boundary <select><option>Use edge</option><option>Skip edge</option></select></label>
      <label>Outer boundary <select><option>Use edge</option><option>Skip edge</option></select></label>
      <label>Higher competitor <select><option>None</option><option>Bare Q</option><option>Q plus D</option></select></label>
      <label>Matrix probe <select><option>Q</option><option>Q plus D</option></select></label>
      <ol></ol><p role="status"></p></figure>`,
    start(root) {
      const lab = root.querySelector('#phaseSearch');
      const [inner,outer,rival,probe] = lab.querySelectorAll('select');
      const trace = lab.querySelector('ol');
      function step(message) {
        const item = document.createElement('li');
        item.textContent = message;
        trace.append(item);
      }
      function derive() {
        for (const [name,choice] of [['Inner',inner],['Outer',outer]]) {
          if (choice.selectedIndex) {
            step(name+' body closes with target inside.');
            return name+' Transfer blocks access.';
          }
          step(name+' edge holds the target when the body closes.');
        }
        if (rival.selectedIndex) {
          if (rival.selectedIndex===2 || !probe.selectedIndex) {
            step('A nearer goal matches the probe.');
            return 'Competitor wins at matrix search.';
          }
          step('The bare competitor lacks D. Search continues.');
        }
        step('The target matches the probe.');
        return 'Target reaches matrix Q.';
      }
      function update() {
        trace.replaceChildren();
        lab.querySelector('p').textContent = derive();
      }
      lab.onchange = update;
      update();
    }
  };
}
