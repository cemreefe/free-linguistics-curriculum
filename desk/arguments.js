const argumentModule = {
  id:'DEPTH-1', title:'Advanced Syntactic Theory I',
  goal:'Explain why an expression can behave like the subject of one predicate while receiving its interpretation from another. Compare movement, grammatical relations and functional descriptions on the same evidence.',
  entry:'Review LING-105 on phrase structure and LING-204 on c-command. Keep a derivation ledger: lexical requirements, initial structure, operations, interpretation and one prediction that could fail. English examples illustrate specified readings. The numbered language files are constructed, not field reports.',
  sources:`<p>For the competing architectures: Perlmutter (1978), Impersonal Passives and the Unaccusative Hypothesis; Bresnan, Asudeh, Toivonen and Wechsler (2016), Lexical-Functional Syntax, 2nd edition; Chomsky (1995), The Minimalist Program. For argument structure: Burzio (1986), Italian Syntax; Belletti and Rizzi (1988), Psych-Verbs and Theta-Theory; Larson (1988), On the Double Object Construction.</p><p>For alternative analyses of control: Landau (2000), Elements of Control; Hornstein (1999), Movement and Control. For head movement: Pollock (1989), Verb Movement, Universal Grammar, and the Structure of IP. The workbook defines small test grammars rather than reproducing any author’s full system.</p>`,
  units:[
    {
      id:'structure',title:'Which part of a tree does the work?',
      lead:'“The editor of the journals is ready.” The nearest noun is plural. A successful account must say why it does not normally control the verb.',
      text:`# Make two grammars disagree
Grammar L copies the number of the last noun before the finite verb. Grammar S copies the number of the head of the subject phrase. Both predict is for “The editor of the journal is ready.” Reverse the number of each noun independently. The two mixed cases are informative because the grammars choose different controllers.
|Subject|L|S
|The editor of the journal|is|is
|The editor of the journals|are|is
|The editors of the journal|is|are
|The editors of the journals|are|are
A production slip consistent with L need not mean that L is the speaker’s grammar. Revisit the interference analysis in LING-207. A grammatical account predicts licensing; a processing account must also specify when a licensed dependency is hard to recover.
# State the representation
Use DP for a nominal phrase headed by a determiner, NP for the noun projection and PP for a prepositional phrase. In [DP the [NP editor [PP of [DP the journals]]]], the inner DP belongs to the PP. Assume that the noun supplies the number of its NP and the determiner shares it. The larger DP is therefore singular. Drawing a bracket around the subject without stating how number is inherited would not derive the result.
A projection is a structure that inherits properties of a head. A complement is selected by a head; a modifier adds information. A phrase can sit close to a noun without being selected by it. Agreement here distinguishes the controller, not the complement status of every PP.`,
      task:'Build a third grammar that chooses the first noun in the sentence. Test it on the four subjects and on “Near the windows, the editor is waiting.” Give the structure of the latter example. Why does failure of the first and last noun rules not prove that the exact DP analysis is unique?',
      key:'The first-noun rule agrees with S in all four original cases. The initial [PP near [DP the windows]] precedes the separate subject [DP the editor]. First noun predicts are; subject agreement predicts is. A grammar using a subject function without a DP layer could predict the same result. The contrast motivates distinguishing subject from linear position, not every detail of the proposed tree.'
    },
    {
      id:'binding',title:'Binding: structural access and local domains',
      lead:'In “Mira’s brother criticized himself”, both Mira and her brother precede the reflexive. Precedence alone does not identify its antecedent.',
      text:`# A restricted theory
For the simple argument positions in this exercise, X c-commands Y if neither contains the other and the first branching node above X contains Y. X binds Y if X c-commands Y and the two carry the same index. Treat the smallest finite clause containing the dependent as its local domain in the examples below. This shortcut will need revision for infinitives.
Condition A requires a reflexive to be bound locally. Condition B requires an ordinary pronoun to be free locally. Condition C requires a referential expression such as a name to be free throughout the structure. An index represents a proposed dependency. It is not a label assigned permanently to a person.
# Work a contrast
In [Mira₁ said [Lea₂ criticized herself₂]], Lea binds the reflexive in the embedded clause. Substituting index 1 on the reflexive leaves only a nonlocal binder. For her₁ in the same position, the nonlocal relation does not violate B. For her₂ the local relation does. In [She₁ said [Mira₁ resigned]], the higher pronoun binds the name, violating C on that indexing.
In [[Mira₁’s sister]₂ criticized herself₁], the possessor does not c-command the object. The first branching node above Mira is inside the subject. The entire subject does c-command the object. The contrast survives even when both candidates match in person, gender and number.
# Binding versus accidental reference
“Every editor said that she was tired” permits a reading on which the value of she varies with each editor. That is stronger evidence for a dependency than two names referring to the same individual in a story. Keep the intended interpretation explicit when comparing judgments.`,
      practice:[['In Mira₁ said Lea₂ criticized herself, which index licenses the reflexive under this grammar?','2','Find a c-commanding binder inside the smaller finite clause.','Lea is the embedded subject. Mira is outside the domain.']],
      task:'Draw trees for “Her₁ editor said Mira₁ resigned” and “She₁ said Mira₁ resigned.” Locate the first branching node above the pronoun in each. Then analyze “Every editor₁ said that the assistant praised her₁.” State what the theory permits rather than predicting which reading a listener prefers.',
      key:'The possessive pronoun is inside the subject DP and cannot bind Mira across its boundary. C permits the intended coreference. The standalone subject pronoun c-commands Mira, so C blocks that indexing. Every editor c-commands the embedded object but is outside its local domain. B permits a covarying interpretation. Permission is not a guarantee of salience or processing ease.'
    },
    {
      id:'raising',title:'Raising: one argument in two positions',
      lead:'“The parcels seem to have arrived.” Arrival involves the parcels. Does seeming assign them another participant role?',
      text:`# Separate role from position
A thematic role describes a participant relation to a predicate. Arrive introduces an arrival theme. In the raising analysis seem selects a proposition but assigns no role to its surface subject. Build [arrive the parcels] first. In a simplified representation the DP appears in the lower subject position and then the higher one: [the parcels seem [⟨the parcels⟩ to have arrived ⟨the parcels⟩]]. Angle brackets mark unpronounced copies of one chain, not three parcels.
A-movement places a phrase in an argument position, such as the subject position of a finite clause. Here finite T, the head carrying tense, licenses the pronounced subject and agrees with it. Infinitival to in this construction cannot license an independent overt nominative subject. The raised plural controls seem rather than seems even though the lower predicate supplies its role.
# Use a subject without a participant role
In “There seems to be a problem”, existential there fills a grammatical position without naming a participant in seeming. In “It seems to be raining”, weather it is not someone who seems. A theory that always gives the higher subject an intentional role needs extra machinery for these cases.
An idiomatic interpretation provides another test. “The cat seems to be out of the bag” can concern a revealed secret. A lower copy allows the pieces of the idiom to be interpreted together. A rival theory could preserve the same lower relationship by sharing a grammatical function rather than moving a phrase.`,
      task:'Compare “The parcels seem to have arrived”, “It seems that the parcels have arrived” and “The parcels hope to arrive” on a literal, nonpersonified reading. List the roles, subject positions and agreement relations. Explain why substituting a human subject weakens the diagnostic.',
      key:'The first has one theme chain and plural matrix agreement. In the finite complement the parcels receive their own lower licensing and agree with have; matrix it controls seems. Hope requires an experiencer capable of hoping, which ordinary parcels cannot supply. A human can both hope and arrive, so semantic compatibility alone no longer separates the structures.'
    },
    {
      id:'licensing',title:'Licensing laboratory: why some chains fail',
      lead:'An overt subject can occur before an infinitive in “We expect them to leave” but not in “It seems them to leave” in the target variety. The infinitive alone cannot explain the difference.',
      text:`# A miniature Case system
Abstract Case is a licensing relation in this model. Visible pronoun forms provide a partial diagnostic: they is nominative and them accusative. An ordinary overt DP needs one structural license per chain. A finite T can license its subject. The infinitival T here cannot. An active exceptional Case marking verb, abbreviated ECM, can license the overt subject of its infinitival complement as accusative. Passive removes this option.
In “We expect them to leave”, we receives nominative from matrix T. Them receives the leaver role from leave and accusative from the higher active predicate. In “They are expected to leave” the lower accusative source is absent. Raising supplies access to matrix nominative. The relation to leave survives.
# Test a deliberately small grammar
The laboratory tracks just the embedded participant. Assume an independent matrix subject for the active ECM frame and a placeholder subject when a nonraising option leaves a position empty. A finite complement licenses its own subject and blocks the A-chain modeled here. In active ECM, moving over the independent matrix subject is blocked. Treat the result as a licensing test, not a complete acceptability judgment.
A failed derivation can violate more than one requirement. Keep structural accessibility separate from the number of available licenses. Merely finding a nominative head somewhere higher in the clause does not make it accessible.`,
      lab:caseChainLab(),
      task:'Write a 700-word derivation memo. Tabulate the six infinitival combinations. For the passive frame, compare an overt lower them with a raised they. Change the complement to finite and explain why a lower subject is now possible but raising is not. Give a grammatical example with an active finite complement and an ungrammatical pronoun choice predicted by your model.',
      key:'Infinitival seem and passive expected supply no lower license. Staying fails; raising accesses matrix nominative. Active expect licenses the lower subject as accusative. Raising across its independent subject fails. Finite T licenses a lower nominative in all three frames of this exercise and the finite boundary blocks raising. “We expect that they will leave” fits; replacing they by them fails. In the passive infinitive the raised DP receives one role below and one Case above, not a new role at each copy.'
    },
    {
      id:'voice',title:'Passive and unaccusative subjects',
      lead:'“The gate was opened”, “The gate opened” and “The keeper laughed” each have one overt DP. They need not begin with the same structure.',
      text:`# Introduce the external argument separately
Use Voice for a head that can introduce an external participant, and VP for the verb with its internal argument. An active causative structure is [VoiceP the keeper [Voice [VP open the gate]]]. In the passive, no external DP occupies that position and the internal DP raises. An optional by-phrase can identify an implicit participant. In the intransitive change-of-state reading of “The gate opened”, no external participant need be represented in the same way.
An unaccusative predicate has a sole argument that begins internally in this model. An unergative has a sole argument introduced externally. The distinction concerns structural origin, not whether the subject is alive. A person can arrive without being introduced as an external agent of arrival.
# Constructed file U
In U a result marker R requires an internal argument in the initial structure. A purpose phrase P requires an understood intentional initiator. The table records availability in the supplied contexts.
|Construction|R|P
|Keeper opened gate|Yes|Yes
|Gate was opened|Yes|Yes
|Gate opened by itself|Yes|No
|Keeper laughed|No|Yes
The passive and spontaneous change pattern together for R but separate for P. The two diagnostics do different jobs. An account with just a count of overt arguments predicts no difference among the last three rows.
The stipulated diagnostics in U are not universal tests for English. A purpose phrase may pragmatically introduce an intention, and a result predicate may be restricted by event meaning. An independent check must vary those factors.`,
      task:'Draw the initial and final positions for the four U subjects. A new verb has R and lacks P. Classify it provisionally. Show how a purely semantic rule for R could imitate the structural result, and design a comparison that separates them.',
      key:'The keeper starts externally in the active and in laughing. The gate starts internally in both the passive and spontaneous change and becomes the finite subject. R without P fits the unaccusative pattern. A rule allowing R only with a change of state would reproduce much of the table. A nonchanging internal theme or an independently established external actor undergoing a change could separate the accounts. The diagnostics must not be defined solely by the labels they purport to test.'
    },
    {
      id:'architectures',title:'Three accounts of the same passive',
      lead:'A theory can represent the fact that the subject of a passive corresponds to the object of an active without putting a silent copy inside VP.',
      text:`# Keep the explanandum constant
Compare “The reviewers rejected the proposal” with “The proposal was rejected by the reviewers.” The proposal retains its role, changes its agreement relation and can appear without an overt agent in the passive. A comparison of theories should derive these same observations rather than count unfamiliar symbols.
In a movement account, the internal DP combines with reject, lacks the ordinary active accusative source and raises to finite subject position. The chain connects interpretation and licensing. The by-phrase does not compete for the subject position.
# Relational Grammar
In a simplified relational analysis, 1 means subject and 2 means direct object. At the initial level the reviewers bear 1 and the proposal bears 2. Passive advances the 2 to 1. The initial 1 loses its core relation and is called a chômeur. The final 1 controls agreement. The analysis states a change in grammatical relations; it does not require the same phrase-marker copies as the movement account.
# Lexical-Functional Grammar
Constituent structure records phrase grouping. Functional structure records attributes such as SUBJ, OBJ and grammatical features. In a simplified passive mapping, REJECT maps the theme to SUBJ and suppresses the agent as a core function. The agent can be expressed as an oblique. A passive structure with SUBJ = proposal and no OBJ is complete because the passive mapping no longer requires a separate object.
Completeness demands the governed functions required by a predicate. Coherence excludes extra governed functions not licensed by it. These checks concern grammatical functions, not every optional modifier. A passive with an added core OBJ would fail coherence in this restricted entry.`,
      practice:[['In the relational account, what initial relation advances to 1 in the ordinary passive? Enter a digit.','2','Identify the initial relation of the proposal.','The direct object is initially 2.']],
      task:'Write three analyses of “Two proposals were rejected.” Name the source of plural agreement in each. In the functional account diagnose an active REJECT requiring SUBJ and OBJ with just SUBJ, then a passive REJECT with both functions. Why does the passive pair alone not decide among the theories?',
      key:'The movement chain reaches finite subject position. Relational Grammar assigns final 1 to the initial 2. The passive functional mapping gives plural SUBJ to the theme. All predict plural agreement. The deficient active lacks OBJ and fails completeness. The passive with an extra governed OBJ fails coherence. A choice among accounts requires predictions where their independent constraints diverge, not just three notations for the same alternation.'
    },
    {
      id:'control',title:'Control, silent subjects and the promise problem',
      lead:'“Lina persuaded Tomas to leave” and “Lina promised Tomas to leave” put the same person next to the infinitive. Who is understood to leave?',
      text:`# A silent subject analysis
For the intended readings, persuade selects a persuader and a person persuaded. The latter controls the silent subject PRO of leave: Lina persuaded Tomas₁ [PRO₁ to leave]. Promise in the relevant use selects a promiser, an addressee and a commitment. Lina₁ promised Tomas [PRO₁ to leave]. The nearest overt nominal is therefore not always the controller.
Control differs from raising because the controller is independently selected by the higher predicate. A person can be persuaded even if the departure never occurs. A raised subject of seem need not participate in a separate act of seeming. Expletive there is therefore an especially useful diagnostic: “There seems to be a delay” contrasts with the intended personal-control reading of “There tried to be a delay.”
# Competing mechanisms
In the PRO account, controller and silent subject occupy distinct argument positions. A dependency identifies their reference. A movement theory of control instead allows one chain to acquire more than one thematic role. This requires revising the one-role-per-chain assumption used for raising. The theory must explain why the chain can cross an intervening addressee with promise but not freely bypass the object of persuade.
A null subject in a finite clause is a separate problem. In an invented language, the finite ending -mi identifies a first-person singular subject even without a pronounced pronoun. That possibility does not make the subject dependent on a higher controller. Do not call every missing subject PRO.`,
      task:'Compare “Lina seems to leave”, “Lina tries to leave”, “Lina persuaded Tomas to leave” and “Lina promised Tomas to leave”. Give the number of roles received by the understood leaver across predicates, the controller if any, and one challenge for each architecture. Add a finite -mi example in schematic notation.',
      key:'With seem the leaver has one role and there is no independent controller. With try the leaver is also the trier. With persuade Tomas is both the person persuaded and the leaver. With promise Lina is promiser and leaver. PRO distributes those roles over two linked positions and needs a rule for controller choice. Movement must permit multiple roles and constrain intervention. A standalone [leave-mi] with an understood speaker needs no matrix antecedent.'
    },
    {
      id:'heads',title:'Verb placement and displaced arguments',
      lead:'An adverb divides a finite verb from an infinitive in one language. Did the verb move, or did the adverb attach in a different place?',
      text:`# Constructed file H
S is a subject, O an object and ADV a frequency adverb. The independent evidence assumed here places ADV above VP and below T. AUX is a finite auxiliary. The stems in rows 1 and 2 are identical apart from finiteness.
|Row|Order
|1|S V-fin ADV O
|2|S AUX ADV V-inf O
|3|S AUX NEG ADV V-inf O
|4|S V-fin NEG ADV O
In a head-movement analysis V starts next to O. With no auxiliary it raises to T, crossing the adverb position. When AUX occupies T the infinitive stays low. Rows 3 and 4 provide a second landmark. If NEG is itself an intervening head, a strictly local theory needs an intermediate step or a different structural analysis. The strings alone do not locate every head.
# Alternative derivations
A grammar could place finite verbs high directly and link them to their selected objects through a functional description. Another could move a phrase containing V after first moving O out. That second option is remnant movement: the moved phrase contains an unpronounced position left by an earlier operation. It makes extra predictions about what can travel with the verb.
# Word order and hierarchy
Suppose a different language freely permutes case-marked nouns but the same argument consistently controls agreement. A flat structure and a hierarchy with displacement can both produce several orders. Independent evidence from binding, scope and constituency must decide whether all the orders share one underlying hierarchy. Free order does not mean an absence of grammatical relations.`,
      task:'Derive rows 1 and 2 from [TP S T [ADV [VP V O]]]. Add a VP-internal particle next to V and state a condition under which head movement and remnant VP movement predict different particle placement. Explain why letting ADV attach anywhere weakens the original test.',
      key:'In 1 move V to T and pronounce only the upper V. In 2 merge AUX in T and leave V next to O. If the particle is an independent VP constituent that cannot evacuate, remnant VP movement carries it across ADV while head movement of V alone leaves it low. Free attachment of ADV can reproduce the orders without displacement, so the adverb position needs independent support.'
    },
    {
      id:'objects',title:'Double objects and asymmetric dependencies',
      lead:'“The librarian showed each child their photograph.” Can the first object bind into the second merely because it comes first?',
      text:`# Compare two structures
Let R stand for a recipient and T for a theme. In a flat structure [V R T], the two DPs are sisters. Under the definition in section 2 each c-commands the other. In [V [R [X T]]], R c-commands T but T does not c-command R. X stands for a lower relational head. Both structures give the same order.
Consider the covarying reading of “The librarian showed each child₁ their₁ photograph.” Compare “The librarian showed its₁ owner each photograph₁”, intending a different owner for each photograph. The second reading is difficult for many speakers. A higher recipient can bind into the lower theme, while a lower theme cannot bind into the recipient. A precedence requirement would also favor the first direction, so the contrast does not by itself settle hierarchy.
# Separate order from structure
Constructed file D has an independently established fronting process. In ordinary R T order a quantificational R can bind a possessive inside T. In fronted T R order that reading remains possible. A quantificational T still cannot bind inside R on the target reading. A grammar that checks only pronounced precedence now fails. A grammar that interprets the fronted phrase in its lower position preserves the asymmetry.
The English prepositional alternative “show a photograph to a child” need not have the identical structure with a silent to. Differences in possession, affectedness and idiomatic combinations can constrain the alternation.`,
      task:'Give predictions for both binding directions in each D order under three accounts: surface precedence, flat symmetric command and asymmetric structure with lower interpretation. State what independent evidence is needed to call T R fronting rather than a different lexical entry.',
      key:'Precedence allows R into T only in R T and T into R only in T R. Flat symmetric command in the interpreted base allows both. Asymmetric R over T with lower interpretation permits only R into T in both orders. Independent evidence for fronting could include the same discourse restriction and landing position as another established displacement, preservation of selection and the absence of a new argument meaning.'
    },
    {
      id:'psych',title:'Experiencers, causes and agreement probes',
      lead:'“The children fear the noise” and “The noise frightens the children” describe related reactions. Reversing the nouns does not preserve every aspect of meaning.',
      text:`# Keep event structure visible
The experiencer is the participant whose mental state is described. In fear it is the subject. In frighten it is the object. A stimulus can be the object of a state or the cause of a change. A sudden event can frighten someone who does not habitually fear it. A rule that merely swaps two grammatical positions misses that difference.
In one analysis an eventive frighten introduces a causing layer above a state involving the experiencer. A stative fear need not have that layer. A competing lexical account stores different mappings from roles to functions. To choose between them, look for independent consequences of a cause position, not just different surface subjects.
# A small Minimalist derivation
External Merge combines two independently available objects. Internal Merge combines a larger structure with a phrase already inside it, yielding another occurrence. In the following model a finite T has an unvalued number feature and searches its domain for the closest accessible DP with a valued number feature. T is the probe; that DP is its goal. Agree copies the value. A separate edge requirement attracts the goal to subject position.
For [T [VoiceP the noise [V frighten the children]]], T first meets singular the noise. It receives singular, not plural. In a passive without the higher DP the children is the nearest eligible goal. T receives plural and the children raises. This derives a change in agreement without changing the experiencer. It does not decide whether the higher DP is an intentional agent.`,
      task:'Build active and passive derivation ledgers for “The bells frightened the child.” Name the closest goal before movement and give a present-tense or auxiliary contrast that makes number visible. A proposed grammar forces every experiencer to be the highest DP. Identify its failed prediction and a possible repair.',
      key:'In the active, plural bells is closest and controls frighten in the present. In the passive, singular the child is closest and controls is in “The child is frightened by the bells.” The past lexical form frightened alone does not display number. An invariant highest experiencer would predict the wrong active controller unless the cause crosses it or the experiencer is ineligible. Either repair needs independent constraints.'
    },
    {
      id:'squib',title:'Final squib: one chain or two arguments?',
      lead:'A squib is a short research paper built around a narrow problem. Your task is to find the smallest contrast that distinguishes two explicit grammars.',
      text:`# File Z: unfamiliar predicates
In Z, -s and -p mark singular and plural agreement on finite predicates. The suffix -k marks accusative. Bare finite subjects are nominative. Infinitival verbs end in -i. The record gives the intended dependency rather than a word-for-word translation. E is a nonreferential existential placeholder licensed with exist. The sketch independently establishes that E cannot bear a participant role.
|ID|String|Interpretation or judgment
|1|children lum-p arrive-i|It appears that children arrive
|2|E lum-s exist-i problem|It appears there is a problem
|3|children dar-p arrive-i|Children attempt to arrive
|4|E dar-s exist-i problem|Rejected
|5|editor ven-s children-k arrive-i|Editor expects children to arrive
|6|children ven-pass-p arrive-i|Children are expected to arrive
|7|editor tal-s children-k arrive-i|Editor persuades children to arrive
|8|editor ven-s E exist-i problem|Accepted; E has invariant form
|9|editor tal-s E exist-i problem|Rejected
For this file assume no silent matrix subject in 1–4 or 6 and no agreement with an embedded object. In a new record, children tal-pass-p arrive-i is accepted with the meaning “Children are persuaded to arrive.” Write your predictions for this record before consulting the analysis.
# Competing grammars
G1 treats every overt nominal before an infinitive as a raised lower subject, with no higher participant role. G2 distinguishes raising and ECM from subject and object control. Implement G2 with PRO, then ask what would have to change to express it in a movement theory of control.`,
      task:`Write 2,000–2,600 words. Give a lexical entry for each predicate, bracket 1, 3, 5, 6 and 7, and show the licensing and agreement steps. Explain 2, 4, 8 and 9 without using their translations as the sole evidence. Compare the two passive chains and supply a functional alternative for 6. Include one observation that neither the passive nor the agreement facts decide.
End with a 300-word response to a reviewer who argues that every plural agreement marker proves raising. Revise one claim after checking the model.`,
      key:`# Predicate classes
Lum selects a proposition and permits E. Dar selects an intentional participant and a controlled predicate, excluding E. Ven licenses an embedded subject without giving it a matrix participant role. Tal selects an independent object that controls the lower subject. The 8–9 contrast makes a uniform treatment costly even though both ordinary objects show -k.
# Derivations
In 1 children starts as the arrival argument, agrees with finite T and raises. In 3 children is the matrix attempter and controls [PRO arrive-i]. In 5 the editor controls matrix agreement and ven licenses lower children as accusative. In 6 passive removes that source and the matrix external argument; children raises to matrix subject. In 7 the editor persuades children, which has an independent matrix role and controls PRO. Passive tal promotes that object while its control relation remains. Passive ven instead promotes the embedded subject. Both yield plural agreement.
A functional analysis can share the passive matrix SUBJ with the open complement’s SUBJ in 6. A movement theory of control needs chains with multiple roles and a reason why E cannot enter such a chain. Agreement identifies the final controller here, not the number of thematic positions. The data alone do not settle whether a silent PRO or a lower copy represents the understood leaver in control.
# Assessment
Allow five points each for lexical constraints, derivations, expletive evidence, cross-theory comparison and the reviewer response. Full credit requires an explicit failed prediction, a repair with a stated cost and a surviving uncertainty. Preserve the ledger for Advanced Syntactic Theory II.`
    }
  ]
};

function caseChainLab() {
  return {
    html:`<figure id="caseChain"><figcaption>Case and access for the lower participant</figcaption>
      <label>Matrix frame <select><option>Seem</option><option>Active expect</option><option>Passive expected</option></select></label>
      <label>Complement <select><option>Infinitival</option><option>Finite</option></select></label>
      <label>Participant position <select><option>Stay below</option><option>Raise to matrix subject</option></select></label>
      <p role="status"></p></figure>`,
    start(root) {
      const lab = root.querySelector('#caseChain');
      const [frame,clause,position] = lab.querySelectorAll('select');
      function update() {
        const active = frame.selectedIndex===1;
        const finite = clause.selectedIndex===1;
        const raised = position.selectedIndex===1;
        const lower = finite ? 'Lower T supplies nominative.' : active ? 'Active expect supplies accusative.' : 'No lower license.';
        let verdict;
        if (!raised) verdict = finite || active ? 'Licensed below.' : 'Fails: unlicensed overt subject.';
        else if (finite) verdict = 'Fails: finite boundary blocks raising.';
        else if (active) verdict = 'Fails: independent matrix subject intervenes.';
        else verdict = 'Licensed above: matrix T supplies nominative.';
        lab.querySelector('p').textContent = lower+' '+verdict;
      }
      lab.onchange = update;
      update();
    }
  };
}
