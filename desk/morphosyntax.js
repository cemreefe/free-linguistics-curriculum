const morphosyntaxModule = {
  id:'LING-203', title:'Morphosyntactic Analysis',
  goal:'Write a grammar from a small corpus. Use inflection, word order and clause structure to test one another. Then analyze a second system without carrying over the first grammar.',
  entry:'Review LING-104 and LING-105. Sections 1–10 form one connected file on K, a constructed language. Keep a running sketch in sections 3, 6 and 9. Treat the translations as evidence about meaning, not instructions about structure. No participant research is needed.',
  sources:`<p>For descriptive method: Payne (1997), Describing Morphosyntax, chapters 3–11; Schachter and Shopen (2007), Parts-of-Speech Systems, in Language Typology and Syntactic Description, volume 1. For notation: <a href="https://www.eva.mpg.de/lingua/resources/glossing-rules.php">Leipzig Glossing Rules</a>.</p>
    <p>For alignment and valence: Dixon (1994), Ergativity; Malchukov, Haspelmath and Comrie (2010), Ditransitive Constructions: A Typological Overview. For complex clauses: Keenan and Comrie (1977), Noun Phrase Accessibility and Universal Grammar, Linguistic Inquiry 8, 63–99; Aikhenvald (2018), Serial Verbs. Examples in both files are original teaching data, not quotations from these sources.</p>`,
  units:[
    {
      id:'gloss', title:'Keep the record separate from the analysis',
      lead:'If a word contains the same sequence of sounds as another word, when are you entitled to draw a morpheme boundary?',
      text:`# File K: first records
The first column gives stable identifiers. Later examples show proposed boundaries for convenience. Keep the original strings in your notes so that a reader can undo your decisions.
|ID|Record|Translation
|1|mira sola|The child sleeps.
|2|mirin? |Unresolved transcription
|3|miran sola|The children sleep.
|4|mira soltu|The child slept.
|5|luma sola|The teacher sleeps.
|6|luman soltu|The teachers slept.
Compare 1 with 3. Adding n correlates with a plural translation. Compare 1 with 4. The change from a to tu on the second word correlates with a time difference. Record 6 supports combining these changes on another noun. It does not tell us whether the final a of mira is a separate singular suffix. In fact the same vowel occurs before n in the plural. Keep mira intact until another contrast motivates a cut.
# Three lines of evidence
Write a segmented line, a gloss line and an idiomatic translation. For 6 these are luma-n sol-tu, teacher-PL sleep-PST and “The teachers slept.” A hyphen on the first line must have a matching hyphen on the gloss line. Uppercase abbreviations denote grammatical categories; lowercase words supply lexical glosses. The English article has no separately identified counterpart. Do not insert one into the gloss.
An unresolved record is neither a counterexample nor a license to correct the data silently. Keep 2 in the inventory but out of the analysis until its form and interpretation are known.`,
      practice:[['Predict the segmented form for “The children slept.” Use two words, lowercase, and hyphens.','mira-n sol-tu','Combine the plural from 3 and the verb from 4.','The two changes occur on different words.']],
      task:'Prepare three-line examples for 3 and 5. Give a provisional gloss for -a on a verb, a stronger interpretation that the sample does not establish, and an additional translation needed to distinguish them. Explain why sleep does not show a plural ending in 3.',
      key:'3: mira-n sol-a / child-PL sleep-NPST / “The children sleep.” 5: luma sol-a / teacher sleep-NPST / “The teacher sleeps.” NPST is a working label for nonpast. A strictly present reading and a broader nonpast reading both fit these examples. A future context would help. The verb has the same form in 1 and 3. This shows no visible number contrast in this pair, not the impossibility of agreement elsewhere.'
    },
    {
      id:'classes', title:'Define classes by their distribution',
      lead:'An English adjective translates a K word that takes the same endings as a verb. Which language should determine the category in your grammar?',
      text:`# Construct a distribution chart
|ID|Record|Translation
|7|mira dar-a|The child is tall.
|8|mira dar-tu|The child was tall.
|9|mira dar-ri sol-a|The tall child sleeps.
|10|mira sol-ri dar-a|The sleeping child is tall.
|11|mira-n dar-ri sol-tu|The tall children slept.
|12|mira luma e-tu|The child was a teacher.
The property word dar and the activity word sol can both carry -a or -tu in a main predicate. They can also carry -ri inside a phrase that identifies a participant. The noun luma in 12 instead occurs with e-tu, a separate form carrying tense. The translation contains “was” in both 8 and 12, but only one K example requires us to analyze a separate word there.
# Evaluate missing cells
A distribution chart puts forms in rows and environments in columns. Mark an observed combination with a plus. Mark an explicitly rejected combination with a minus. Use a question mark for an unobserved cell. This distinction matters because an analyst can always create a neater category system by treating missing examples as impossible.
A single broad class of predicates covers dar and sol for these tests. An alternative has two classes sharing the observed inflection but differing in some other construction. Test a construction such as degree modification or the expression of an ongoing event. Shared morphology is evidence for a grouping, not proof that no finer distinctions exist.`,
      task:'Make a chart for mira, luma, sol and dar with columns for plural -n, past -tu and modifier -ri attached directly. Predict “The sleeping teachers were tall.” Explain why the occurrence of -n on mira in 11 does not establish that every noun suffix must attach there.',
      key:'Both nouns have direct plural evidence and no recorded direct -tu or -ri. Both predicates have -tu and -ri but no direct plural evidence. Use question marks in the other cells. The predicted sentence is luma-n sol-ri dar-tu. The plural follows the noun even before a modifier, but case or another category might attach to the phrase edge instead. Each marker needs its own test.'
    },
    {
      id:'edges', title:'Sketch I: the phrase and its edges',
      lead:'An ending that follows a noun in one sentence follows a modifier in the next. Its position can tell us how much structure it belongs to.',
      text:`# Find the host
|ID|Record|Translation
|13|luma mira-ku ven-a|The teacher sees the child.
|14|luma mira-n-ku ven-a|The teacher sees the children.
|15|luma mira-n dar-ri-ku ven-a|The teacher sees the tall children.
|16|mira-n dar-ri luma-ku ven-a|The tall children see the teacher.
|17|mira-n dar-ri-ku luma ven-a|The teacher sees the tall children. (contrast on children)
Records 14 and 15 give a useful separation. Number remains next to mira while ku follows the final word of the phrase. Write [mira-n dar-ri]=ku as a working analysis. The equals sign marks a proposed clitic boundary. In later records we use it to make the hypothesis visible. An alternative would assign a case suffix to the final word through a phrase-level rule. These records identify placement more securely than phonological dependence.
# Order and interpretation
The order in 13–16 is actor, affected or perceived participant, predicate. Record 17 puts the perceived participant first without changing who sees whom. A parser that always assigns the first phrase to the perceiver therefore fails. A proposal that =ku marks the seen participant fits both orders, but it has only been tested with ven in one tense.
When describing a basic order, state the criterion. Frequency in a balanced corpus, use in a neutral context and structural simplicity may not agree. The examples were chosen for contrasts, so their relative counts do not estimate ordinary usage.`,
      task:'Draft 400 words on nouns and predicates. Include bracketed examples 15 and 17, a glossary and a rule for the placement of each marker. Translate “The tall teacher sees the sleeping children” in the order of 13. Give a phrase-edge prediction for a new modifier and one limitation of calling ku a clitic.',
      key:'15: [luma] [mira-n dar-ri]=ku ven-a. 17 reverses the two phrases but keeps =ku on the same constituent. The requested sentence is luma dar-ri mira-n sol-ri=ku ven-a. With another final modifier the edge account places ku after it. Evidence about stress, independent occurrence or permitted hosts would help distinguish a clitic from a phrase-final case suffix. Keep the generalization restricted to the observed tense.'
    },
    {
      id:'alignment', title:'Test alignment one construction at a time',
      lead:'The same noun can be unmarked when it sees someone and marked when it saw someone. An inventory of endings alone misses the generalization.',
      text:`# Add a second tense
S labels the sole core participant of an intransitive predicate. A labels the more agent-like participant of a canonical transitive clause and P the more patient-like one. We extend A and P to the corresponding arguments of see. These are comparison labels, not yet a claim about grammatical subjects.
|ID|Record|Translation
|18|mira sol-a|The child sleeps.
|19|mira luma=ku ven-a|The child sees the teacher.
|20|mira sol-tu|The child slept.
|21|mira=ka luma ven-tu|The child saw the teacher.
|22|luma mira=ka ven-tu|The child saw the teacher. (contrast on teacher)
|23|mira-n dar-ri=ka luma ven-tu|The tall children saw the teacher.
In the nonpast sample S and A are alike and P is distinct. Call this nominative–accusative flagging. In the past S and P are alike and A is distinct. Call this ergative–absolutive flagging. Flagging means marking on the argument phrase. An unmarked form is a real observation here. It does not mean that the analyst has independently located a silent suffix.
# Compare rival grammars
The tool below generates case predictions for one controlled pair of nouns. Select a grammar and change the tense. Use records 18–22 to reject grammars. The tool is a model, not an additional record. The sample confounds tense with any aspectual difference expressed by the same endings. It cannot prove that time rather than aspect drives the split.`,
      lab:caseLab(),
      task:'Give a table with S, A and P for each tense. Identify the smallest set of records that distinguishes the split from both uniform models in the tool. Explain why the same set cannot establish the complete alignment pattern by itself. Predict “The sleeping teachers saw the children.”',
      key:'Nonpast S and A have no overt flag; P takes =ku. Past S and P have no overt flag; A takes =ka. Records 19 and 21 suffice to distinguish the three programmed models, but without 18 and 20 we would not know how S patterns. The prediction is luma-n sol-ri=ka mira-n ven-tu. A statement that K is simply ergative would erase both the split and the restriction to this diagnostic.'
    },
    {
      id:'transfer', title:'Which participant behaves like an object?',
      lead:'A giving event involves a giver, a gift and a recipient. Compare their coding with a two-participant event before deciding which phrase is an object.',
      text:`# Keep the third participant visible
T is the transferred theme and R the recipient. In the records below, paku means parcel, and don means give. The translations use two English constructions. That difference does not establish two constructions in K.
|ID|Record|Translation
|24|luma paku=ku ven-a|The teacher sees a parcel.
|25|luma paku=ku mira=nu don-a|The teacher gives the child a parcel.
|26|luma=ka paku mira=nu don-tu|The teacher gave a parcel to the child.
|27|luma=ka mira-n dar-ri=nu paku don-tu|The teacher gave the tall children a parcel.
In 25 the T of give and the P of see both take =ku. In 26 T is unmarked like past P in 21. R takes =nu across both tenses. This grouping of P and T against R is called indirective alignment for this diagnostic. A secundative system would group P with R against T. A neutral system would treat all three alike.
# Do not transfer the result to another test
A construction might group T with P for case but permit only R to undergo some grammatical operation. Separate columns for case, indexing on the verb and access to a construction prevent the word “object” from masking such a mismatch. If there is no overt indexing contrast in the file, do not fill that column by copying the case pattern.`,
      practice:[['Which role, T or R, shares the visible nonpast P marker in 25?','T','Find =ku in 24 and 25.','The parcel is transferred and carries =ku.']],
      task:'Translate “The children gave the teacher parcels” in the order of 26. Now construct a hypothetical nonpast secundative system by exchanging the two non-actor flags in 25. What would its past counterpart look like if R always patterned with P and T retained =nu? Label the hypothetical examples clearly.',
      key:'K predicts mira-n=ka paku-n luma=nu don-tu. The invented comparison has luma paku=nu mira=ku don-a and luma=ka paku=nu mira don-tu. The recipient now follows the case pattern of P. These last two are deliberately not K records. Reordering without exchanging flags would not produce this change in alignment.'
    },
    {
      id:'voice', title:'Sketch II: when a participant changes status',
      lead:'Removing an actor from a translation does not show that the grammar has changed. Look for changes in what the remaining phrases can do.',
      text:`# A change in valence
Valence concerns the arguments licensed by a predicate. Here an oblique phrase is a participant expressed outside the ordinary set of core arguments. Compare a pair of active forms with a second construction.
|ID|Record|Translation
|28|luma mira=ku ven-a|The teacher sees the child.
|29|mira ven-im-a|The child is seen.
|30|mira luma=se ven-im-a|The child is seen by the teacher.
|31|mira luma=se ven-im-tu|The child was seen by the teacher.
|32|paku mira=nu don-im-a|A parcel is given to the child.
The patient of 28 loses =ku in 29. It now has the visible form of S. In 30 the perceiver can return with =se, not the form of an ordinary A. The new verbal marker -im occurs inside the tense ending. A passive analysis links all three changes: P becomes S, A is no longer an obligatory core phrase and the verb takes a special form.
# Which pair is informative?
In the past, an ordinary P is already unmarked. The lack of a case flag on mira in 31 cannot by itself establish promotion. The expression of the actor with =se instead of =ka supplies a separate contrast. Similarly, record 32 establishes a theme passive but cannot tell us whether a recipient passive is also possible.
An antipassive analysis would typically preserve the original A as S and omit or demote P. It predicts a different interpretation of the surviving phrase in 29. Do not identify a voice solely from how many words remain.`,
      task:'Expand your sketch by 600 words. Compare active, passive and hypothetical antipassive mappings for ven in both tenses. Derive “The tall children were seen by the teachers.” Explain which examples show T behaving like P and why the absence of an R passive in the sample is inconclusive.',
      key:'The requested form is mira-n dar-ri luma-n=se ven-im-tu. Compare 28 with 29–30 for the change in P marking and 21 with 31 for A marking, taking care to align the participants by role. In an antipassive the sole core phrase would be understood as the perceiver. Record 32, like 29, presents the original object-like participant without =ku. A missing alternative is not a rejection judgment.'
    },
    {
      id:'predication', title:'Location, existence and possession',
      lead:'The translations contain be, there is and have. How many distinct predicates does the K evidence require?',
      text:`# Change the question behind the utterance
|ID|Context|Record|Translation
|33|Where is the child?|mira tana=lo es-a|The child is at the house.
|34|What is at the house?|tana=lo mira es-a|There is a child at the house.
|35|What does the teacher have?|luma=lo paku es-a|The teacher has a parcel.
|36|Earlier possession|luma=lo paku-n es-tu|The teacher had parcels.
|37|Occupation|mira luma e-a|The child is a teacher.
A single locative predicate es and a marker =lo cover the first four records if possessors can be construed as locations. The translation “had” need not correspond to a separate transitive verb. In 36 there is no =ka on the possessor. Treating it as an ordinary past A would need an additional explanation.
# Competing constructions
One account treats possession as a contextual interpretation of location. Another treats the possessive construction as conventional and distinct, though it uses the same material. A parcel physically beside the teacher but owned by someone else would help separate proximity from ownership. Some uses of have describe temporary custody rather than ownership, so specify the intended relation in your comparison.
Records 33 and 34 fit an account in which a contextually established phrase precedes the information requested. They do not show that this order is obligatory. Record 37 also cautions against grouping all English translations with be under es.`,
      task:'Translate “There were teachers at the house” and “The children had a parcel.” Contrast the second with “The children saw a parcel” in the past. Write two short contexts that hold physical location constant but change ownership. Explain what result would support a conventional possession reading.',
      key:'tana=lo luma-n es-tu and mira-n=lo paku es-tu contrast with mira-n=ka paku ven-tu. Imagine the same parcel on a classroom table before and after legal transfer from the school to a child, with custody unchanged. If the possessor phrase can track the new owner independently of location, a purely spatial account needs enrichment. This still does not prove a distinct lexical entry for es.'
    },
    {
      id:'force', title:'Questions, negation and commands',
      lead:'The same negative marker appears in a question and a statement. A prohibition uses another form. Identify what stays constant before naming the constructions.',
      text:`# Sentence type and scope
|ID|Record|Translation
|38|mira na sol-a|The child does not sleep.
|39|mira na sol-a ha|Does the child not sleep?
|40|luma mi=ku ven-a|Whom does the teacher see?
|41|mi=ka mira ven-tu|Who saw the child?
|42|luma=ka mi na ven-tu|Whom did the teacher not see?
|43|sol-o|Sleep!
|44|ma sol-o|Do not sleep!
In 38–39 the final particle ha distinguishes a polar question from a statement with the same negative proposition. In 40–42 the unknown participant is represented by mi. Its flag follows the same split as the corresponding argument in a declarative. Record 40 places it after the actor. A compulsory rule putting all question words first would therefore fail.
In 43 and 44 the command ending -o occupies the position where tense appeared in other clauses. The negative form ma differs from declarative na. A rule that simply puts na before every negative predicate misses this contrast. Conversely, 42 shows that na is not confined to statements.
A negative polar question can carry expectations about the answer. The supplied translation and final particle do not identify those expectations. A claim about speaker bias would need contextual evidence, not just a syntactic parse.`,
      task:'Predict “Who sees the teacher?”, “Did the child not see the teacher?” and “Do not sleep!” State which forms contain overt A or P flags. Give two hypotheses for why ha is absent from 40–42 and one missing comparison that could distinguish them.',
      key:'mi luma=ku ven-a; mira=ka luma na ven-tu ha; ma sol-o. Only P is visibly flagged in the first and only A in the second. The command has neither overt phrase. Perhaps ha is restricted to polar questions, or perhaps it is optional in a wider range. Examples explicitly testing a content question with ha and a polar question without it would help. Three absences alone do not establish a ban.'
    },
    {
      id:'embedding', title:'Sketch III: identify the missing participant',
      lead:'A noun can have one role inside a relative clause and another in the main clause. Assigning both roles from its visible case can reverse the translation.',
      text:`# Reopen the modifier analysis
Brackets mark a proposed dependent clause. For this exercise, the transitive relatives follow the nonpast pattern inside the brackets. A missing argument has no pronounced flag. Read the marker after the closing bracket as a flag on the full noun phrase.
|ID|Record|Translation
|45|mira [luma ven-ri] sol-a|The child whom the teacher sees sleeps.
|46|mira [luma=ku ven-ri] sol-a|The child who sees the teacher sleeps.
|47|luma mira [paku=ku ven-ri]=ku ven-a|The teacher sees the child who sees the parcel.
|48|luma [mira sol-tu ke] sav-a|The teacher knows that the child slept.
|49|mira [luma=ka paku ven-tu ke] sav-a|The child knows that the teacher saw the parcel.
In 45 the remaining phrase luma lacks the P flag. It supplies A, leaving a P position interpreted through the head mira. In 46 the internal =ku identifies luma as P. Now mira supplies the interpretation of A. The main predicate sol takes the entire modified phrase as S in both. A one-word modifier in 10 can now be analyzed as a relative with no pronounced internal argument.
# Complements are not noun modifiers
The clause ending in ke expresses what is known. Its verb carries tense and its internal case pattern can differ from the main clause. Unlike the relatives, the complements in 48–49 contain all the overt arguments expected for their predicates. The absence of =ku after ke is a warning against assuming that a clausal complement has the same overt flag as a nominal P.`,
      task:'Add 500 words to the sketch. Give a full bracketed analysis of 47. Predict “The teacher saw the child whom the teachers see” and “The teachers know that the child saw a parcel.” Explain why a rule placing =ku on every noun translated as an English object would produce errors.',
      key:'47: [luma] [[mira] [[paku]=ku ven-ri]]=ku ven-a. The inner flag marks the parcel as P of the relative. The outer flag marks the modified child phrase as P of the main clause. Predictions: luma=ka mira [luma-n ven-ri] ven-tu and luma-n [mira=ka paku ven-tu ke] sav-a. Past P is unmarked. An understood relative argument has no separate overt phrase, and the complement in 48 does not carry =ku.'
    },
    {
      id:'sketch', title:'Language sketch: one clause or two?',
      lead:'A translation with two verbs could reflect a sequence of events, a single complex predicate or an embedded clause. The number of English verbs cannot decide.',
      text:`# Final K records
|ID|Record|Translation
|50|mira sol-tu|The child slept.
|51|luma=ka mira sol-is-tu|The teacher made the child sleep.
|52|luma mira=ku sol-is-a|The teacher makes the child sleep.
|53|luma=ka paku tal mun-tu|The teacher took the parcel away.
|54|luma paku=ku na tal mun-a|The teacher does not take the parcel away.
|55|luma=ka paku tal-tu|The teacher took the parcel.
|56|luma mun-tu|The teacher went away.
The causative -is adds a causer to an event. The old S appears with the coding of P in 52, while the causer has the coding of A in 51. The result differs from a complement of sav: there is no separate tensed sol clause or final ke. The data do not reveal how a causative built from a transitive verb would accommodate the extra participant.
In 53–54, tal and mun correspond to independently attested predicates. They share an actor, only the final verb carries tense and the translation in 54 puts the combination under one negation. A serial verb analysis treats the sequence as a single predicate made from multiple verbs without an overt linker. A competing analysis treats tal as a dependent verb lacking its own tense. Look for independent negation, separate time reference or interruption by a new subject. None has been tested here.
# Edit the complete sketch
Preserve an inventory of record IDs, a list of glosses and a distinction between recorded and predicted strings. Put generalizations before exceptions. For each proposed restriction identify a minimal contrast, a plausible alternative and one case the file does not settle.`,
      task:'Write a 2,200–3,000 word sketch using your three earlier drafts. Include at least twelve numbered examples with aligned morpheme boundaries and free translations. Cover classes, phrase structure, both alignment patterns, transfer, voice, nonverbal predication, clause types and embedding. End with a comparison of 51, 53 and 49. Flag two revisions made necessary by later records and supply four new predictions. Retain the draft history in your export.',
      key:'A defensible revision restricts the initial =ku generalization to nominal P in the nonpast and recognizes that -ri can end a multiword relative. A third revision distinguishes nominal predication with e from location with es. Compare 51’s one derived predicate, 53’s possible serial sequence with one tense marker and 49’s two independently tensed predicates. Predictions may include mira=ka luma sol-is-tu and luma paku=ku tal mun-a. Label them as predictions. Evaluate the sketch out of 20: four each for traceable examples, morphological segmentation, argument mapping, alternatives with new tests and revisions that cite specific evidence. A list of translations without a generative account cannot receive full credit.'
    },
    {
      id:'exam', title:'Take-home examination: a different split',
      lead:'File J is independent of K. Its markings resemble familiar patterns, but the conditioning factor has changed. Start with the translations.',
      text:`# Unsegmented records
Each spelling represents one word. Treat repeated stems as invariant unless the file forces another analysis. The pronoun translated as I or me is singular. All other participants here are singular too.
|ID|Record|Translation
|J1|sena lum|The fisher arrives.
|J2|sena lumi|The fisher arrived.
|J3|toko senaq pel|The guard greets the fisher.
|J4|sena tokoq peli|The fisher greeted the guard.
|J5|ni lum|I arrive.
|J6|ni lumi|I arrived.
|J7|niq sena pel|The fisher greets me.
|J8|toko nir peli|I greeted the guard.
|J9|sena nir pel|I greet the fisher.
|J10|niq toko peli|The guard greeted me.
|J11|sena tokoq pel|The fisher greets the guard.
|J12|toko senaq peli|The guard greeted the fisher.
Compare J3 with J7 carefully. In clauses with two lexical nouns, the first phrase is the greeter. In the recorded mixed clauses the first phrase is the person greeted. Do not assume that order and marking must be conditioned independently. The file does not include third-person pronouns or a clause with two speech-act participants.
# Reserve for prediction
Predict “The guard arrived”, “I greet the guard”, “The fisher greeted me” and “The guard greeted the fisher.” Then imagine an additional record with a third-person pronoun as A and a lexical P. Give contrasting predictions from a person account and a pronoun account.`,
      task:'Without importing K’s affixes, write a 1,200–1,600 word analysis. Segment J1–J12, give a role-by-form matrix, and test a tense-based explanation. Account explicitly for the missing marker on the lexical P in J8 and J9. Compare a rule conditioned by the presence of a pronoun with a rule conditioned by argument order. Supply the reserved predictions and one new contrast that would distinguish the accounts. State what you cannot determine about the category of q.',
      key:`# Audit the split
The roots are sena fisher, toko guard, ni first-person singular, lum arrive and pel greet. The past adds -i. In noun-only clauses S and A lack a flag and P takes -q. With ni, S is bare, ni as P takes -q, and ni as A takes -r. The lexical A is bare in J7 and J10. The lexical P is also bare in J8 and J9. Thus the mixed clause marks the pronoun differently for each role and leaves the lexical phrase bare. An account saying “all P take q” fails. Both mixed patterns occur in both tenses.
# Predictions and alternatives
Predictions are toko lumi; toko nir pel; niq sena peli; toko senaq peli. The last repeats J12 and is a consistency check rather than a novel prediction. An account extending the mixed pattern to all pronouns puts lexical P first and adds -r to a third-person pronominal A. A first-person-only account predicts the ordinary A-first pattern and -q on lexical P. These are extensions, not observed facts.
A position-based account can mark second-position P with -q and leave first-position P bare only if it also handles the first-position niq cases. A more successful rival associates P-first order with special marking on whichever argument is pronominal. To separate that account from a simple pronoun-conditioned rule, a mixed A-first clause is needed. No multiword noun phrase tests whether q attaches to a stem or follows a whole phrase.
Score five areas out of four: segmentation, complete role matrix, counterexamples to simpler accounts, controlled predictions and honest limits. For each point you lose, identify a specific record or comparison to revisit. Distinguish a missing test from a result that refutes a prediction.`
    }
  ]
};

function caseLab() {
  return {
    html:`<figure id="caseLab"><figcaption>Predicted flags for the child and the teacher</figcaption>
      <label>Grammar <select><option>Uniform accusative</option><option>Uniform ergative</option><option>Split</option></select></label>
      <label>Tense <select><option>Nonpast</option><option>Past</option></select></label>
      <label>Transitive order <select><option>Actor first</option><option>Patient first</option></select></label>
      <p role="status"></p></figure>`,
    start(root) {
      const lab = root.querySelector('#caseLab');
      const [grammar,tense,order] = lab.querySelectorAll('select');
      function update() {
        const past = tense.selectedIndex === 1;
        const ergative = grammar.selectedIndex === 1 || (grammar.selectedIndex === 2 && past);
        const args = ergative ? ['mira=ka','luma'] : ['mira','luma=ku'];
        if (order.selectedIndex) args.reverse();
        const ending = past ? 'tu' : 'a';
        lab.querySelector('p').textContent = `S: mira sol-${ending}. A and P: ${args.join(' ')} ven-${ending}.`;
      }
      lab.onchange = update;
      update();
    }
  };
}
