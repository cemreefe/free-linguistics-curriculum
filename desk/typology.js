const typologyModule = {
  id:'LING-301', title:'Linguistic Typology and Diversity',
  goal:'Build a comparative grammar, test a proposed universal against published language records and defend the limits of your sample.',
  entry:'Review LING-203 on alignment, LING-206 on shared innovations and LING-208 on sampling. Keep a coding sheet for the constructed variety T throughout the course. The atlas lab uses published data. All other field notes and numerical exercises are invented and do not describe actual communities.',
  sources:`<p>Atlas data: Matthew S. Dryer, Order of Object and Verb (83A) and Order of Adposition and Noun Phrase (85A), in Dryer and Haspelmath, eds. (2013), The World Atlas of Language Structures Online. The <a href="https://github.com/cldf-datasets/wals/tree/81298aa26d01fdc11b769bcc7fa87ad9e43d7ccd">CLDF edition</a> is licensed under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. The offline extract selects two features, joins them to names, families and macroareas, and marks missing entries with zero. The analysis and teaching examples are our own.</p>
    <p>Further reading: Haspelmath (2010), Comparative Concepts and Descriptive Categories in Crosslinguistic Studies, Language 86, 663–687; Dryer (1992), The Greenbergian Word Order Correlations, Language 68, 81–138; Keenan and Comrie (1977), Noun Phrase Accessibility and Universal Grammar, Linguistic Inquiry 8, 63–99; Zeshan, ed. (2006), Interrogative and Negative Constructions in Sign Languages. For broader coverage: Velupillai (2012), An Introduction to Linguistic Typology.</p>`,
  units:[
    {
      id:'concepts', title:'What counts as the same construction?',
      lead:'Two grammars use the term adjective. One describes words that take tense. The other describes words that agree with nouns in gender. How should an atlas compare them?',
      text:`# Two kinds of category
A descriptive category groups forms because of how they behave in a particular language. A comparative concept is a criterion an investigator applies across descriptions. Instead of counting chapters titled “Adjectives”, ask how a language expresses size in a noun phrase and how it predicates size of an individual. This fixes a meaning and two environments without assuming a word class.
# T, records 1–4
|ID|Form|Translation
|1|pala|a canoe
|2|pala mi|a large canoe
|3|pala mi-ta|The canoe was large.
|4|pala sul-ta|The canoe moved.
Both mi and sul take the past ending -ta in predicates. Only mi has been shown modifying a noun directly. The evidence is compatible with a broad predicate class and with two classes sharing tense marking. A translation using English was need not correspond to a separate word in T.
# Define the scope of a universal
An absolute implication “if X, then Y” fails with a single secure X without Y. Neither a language lacking X nor a language with Y but not X refutes it. A statistical claim instead compares frequencies. If Y occurs in 95% of languages with X but also in 95% without X, the first percentage alone supplies no evidence of association.
Distinguish an explicit rejection in a specified context from an example missing in a short sketch. Use separate codes for attested, rejected, unknown and not applicable. A question about the position of adpositions is not applicable if the description establishes that the language lacks adpositions.`,
      task:'Enter records 1–4 in a coding sheet with separate columns for form, function, evidence and confidence. Write the missing comparison for sul. Suppose an editor claims that every tense-bearing predicate can modify a noun without extra marking. Specify a counterexample and explain why record 4 alone is not one.',
      key:'Record 2 establishes direct modification for mi. Records 3 and 4 establish past marking in predicates. The expression pala sul in the sense “a moving canoe” remains untested. A clear rejection of that pattern alongside an accepted marked modifier and attested sul-ta would challenge the universal. A grammar that merely lacks the expression leaves the relevant cell unknown.'
    },
    {
      id:'inventory', title:'Why inventory sizes depend on the analysis',
      lead:'A language has six vowel qualities and two lengths. Must an atlas list twelve vowels?',
      text:`# T, records 5–10
In these phonetic records a colon marks extra duration. The six short qualities are i, e, a, o, u and ə. The inventory statement comes from a sketch, not just the words below.
|ID|Form|Meaning
|5|pit|cord
|6|pi:t|shell
|7|kat|sand
|8|ka:t|bark
|9|sut|mist
|10|su:t|rope
The pairs support contrastive duration in at least three qualities. They do not show whether e, o and ə contrast for length. Even with six complete pairs, a phonologist might analyze the long members as two timing units linked to one vowel quality. Another might posit sequences of identical vowels. A database counting vowel qualities answers a different question from one counting contrastive nuclei.
# Test an implication
In an invented sample, 18 inventories contrast nasal vowels and all 18 have oral vowels. Another 42 have only oral vowels. A nineteenth grammar reports surface nasalization before nasal consonants and nowhere else. Adding it to the nasal-contrast class would confuse predictable realization with a contrast. Ask whether oral and nasal vowels distinguish words in the same environment.
# Compare across modalities
A spoken segment inventory and a signed handshape inventory both abstract away from variation, but handshape is only one dimension of sign structure. Location, orientation and movement can overlap in time. A pair of signs differing only in location supplies evidence for a location contrast, not another handshape. Counting handshapes against whole spoken syllables silently changes the unit.`,
      practice:[['How many distinct quality-and-length combinations are supported by the six short qualities and records 5–10 together?','9','Count all short qualities and only the long ones attested.','Six short and three long combinations have evidence. This is a lower bound.']],
      task:'An atlas uses “more than eight vowels” to define a large inventory. Give two defensible codings of T under different definitions and an explicit missing-data rule. What evidence would help distinguish long vowels from sequences? Design an analogous contrast test for handshape without assuming that signs consist of strings of consonants.',
      key:'Counting qualities gives six, below the threshold. Counting distinct quality-and-length nuclei gives at least nine if the long forms are single nuclei. Leave the second code uncertain if nuclear status is required but unresolved. Syllable-sensitive stress, permissible sequences across boundaries or independent timing evidence could help. For handshape, compare signs with the same movement, location, orientation and relevant nonmanual features while changing only handshape. A text gloss alone cannot establish those controls.'
    },
    {
      id:'morphology', title:'Measure synthesis separately from fusion',
      lead:'A word can contain many easily separated pieces. A shorter word can express several categories in a single ending.',
      text:`# T, records 11–14
Hyphens mark proposed boundaries. A space separates words under the sketch writer’s analysis. The free form na means “I”. The possessive prefix na- indexes a first-person singular possessor. The ending -ki marks plural and -tu marks location.
|ID|Form|Translation
|11|pala-ki|canoes
|12|na-pala-ki|my canoes
|13|na-pala-ki-tu|in my canoes
|14|na sul-ta|I moved.
A simple synthesis index divides morpheme tokens by word tokens. Here there are 2 + 3 + 4 + 3 morphemes in five words. The result is 2.4 for this selected sample. It would be misleading to present it as an estimate for conversation. We deliberately selected examples showing multiple endings.
# A comparison paradigm
In variety U the same root appears as pal for one canoe, pal-en for several, pal-u for location in one and pal-is for location in several. There is no recurrent plural piece inside -is on this evidence. One ending realizes a combination of values. This is cumulative exponence. Counting it as two morphemes merely because the translation requires two grammatical labels would inflate a segmentation-based index.
In T the possessor is indexed on the possessed noun. In a phrase with a separate possessor carrying a genitive marker, the dependent would carry the relation. A construction may mark both head and dependent or neither. The locus of marking is separate from how many pieces a word contains.`,
      task:'Recalculate the index for records 11–13 only. Then treat na- as a separate word in 12 and 13 while preserving the morpheme count. Give both the new three-record index and the new four-record index. State one diagnostic for word status and a reason not to label either whole language “agglutinative” or “fusional” from this sample.',
      key:'The first three contain nine morphemes in three words, giving 3. With separate na they contain nine in five, giving 1.8. All four then give 12/7, about 1.71. Stress domains, host flexibility or intervention can help test the boundary. The data concern selected possessive and nominal forms. A tense paradigm in the same language might package features differently.'
    },
    {
      id:'alignment', title:'Map roles before naming an alignment',
      lead:'Calling a language ergative can conceal the part of the grammar where the pattern actually occurs.',
      text:`# T, records 15–20
Use S for the sole argument of an intransitive predicate, A for the agent-like argument of a basic transitive predicate, and P for its patient-like argument. These are comparison labels, not conclusions about subjecthood. Here mir means see. The present has no tense suffix.
|ID|Form|Translation
|15|lina sul|Lina moves.
|16|lina pala-m mir|Lina sees the canoe.
|17|lina sul-ta|Lina moved.
|18|lina-n pala mir-ta|Lina saw the canoe.
|19|toma lina-m mir|Toma sees Lina.
|20|toma-n lina mir-ta|Toma saw Lina.
Compare the same name in several roles. Present Lina is bare as S and A, but takes -m as P. Past Lina is bare as S and P, but takes -n as A. The nominal marking pattern is accusative in the present and ergative in the past. Bare forms are observations about overt marking, not proof of a silent case suffix.
# Extend the comparison cautiously
A different system might mark all three roles differently, a tripartite pattern. Another could use the same form throughout. A split within S is also possible: the sole argument of run might resemble A while the sole argument of fall resembles P. A single intransitive verb cannot resolve that question. Nor do these records establish which argument controls a missing argument in a following clause.`,
      practice:[['Predict “Lina saw Toma” using record 20 as a frame. Keep the hyphens.','lina-n toma mir-ta','Mark past A, not past P.','Lina is A and takes -n. Toma is bare.']],
      task:'Build a two-by-three tense and role table. Compare the evidence for a tense split with an alternative based solely on the animacy of P. Name two unexamined domains that could follow different alignment patterns and give a minimal comparison for each.',
      key:'Present S/A/P: bare, bare, -m. Past: bare, -n, bare. Both the canoe and Lina occur as marked present P and bare past P. Animacy alone cannot account for the shift. Pronouns could have different case forms; compare one pronoun in all three roles at a fixed tense. For coordination, compare possible interpretations of an omitted second subject after an initial transitive clause. Neither pattern follows from the nouns alone.'
    },
    {
      id:'voice', title:'Passive and antipassive as changes in argument structure',
      lead:'A missing participant is not by itself evidence of a change in voice. Speakers can leave a familiar referent unspoken.',
      text:`# T, records 21–25
The sketch reports that -su introduces an optional peripheral phrase and that the derived predicates below take a single core noun phrase. The translations show the intended participants, not independent evidence for the analysis.
|ID|Form|Translation
|21|lina pala-m mir|Lina sees the canoe.
|22|pala lina-su mir-e|The canoe is seen by Lina.
|23|pala mir-e|The canoe is seen.
|24|lina-n pala mir-ta|Lina saw the canoe.
|25|lina pala-su mir-o-ta|Lina did some looking at the canoe.
In 22, the former P loses -m and the former A can be omitted or expressed peripherally. The derived predicate has -e. This combination supports a passive analysis. In 25 the former A loses -n and the former P is peripheral. This supports an antipassive analysis of -o. Both reduce the number of core arguments, but they preserve different participants as the sole core argument.
# Seek a contrast that can fail
A passive in the past would leave the canoe bare, just as in the basic past clause. That is weak evidence for a role change by itself. Conversely, present A is already bare. Choose the tense in which overt case distinguishes the old role from S. Independent evidence could come from agreement or access to a construction restricted to S.
Do not equate antipassive with an English translation using an indefinite object. Changes in aspect, discourse prominence and specificity may accompany a construction without defining its argument structure.`,
      task:'Predict the past passive with Lina omitted and the present antipassive with the peripheral canoe overt. State which assumptions go beyond the records. A new form lina-n mir-ta means “Lina saw it.” Does this establish another antipassive? Give a 350-word argument.',
      key:'The predictions are pala mir-e-ta and lina pala-su mir-o. They assume both suffixes extend to the other tense and that -e precedes past -ta like -o. In lina-n mir-ta, Lina retains past A marking and there is no -o. An ordinary transitive clause with an unspoken P fits the form. A second antipassive would require evidence that the remaining argument behaves like S despite the retained marker.'
    },
    {
      id:'atlas', title:'Atlas laboratory: test a word-order implication',
      lead:'If a language places the object before the verb, must it also place an adposition after its noun phrase? A published dataset lets you look for counterexamples.',
      text:`# Decide what enters the comparison
An adposition relates a noun phrase to another expression. English in the canoe has a preposition. A corresponding expression canoe in would have a postposition. A locative suffix like T -tu need not be a separate adposition. Do not infer adposition order from nominal case alone.
The lab uses Matthew Dryer’s WALS features 83A and 85A. OV and VO describe dominant orders of object and verb. They do not say whether the subject comes first. “No dominant order” is a positive classification, not missing data. Inpositions occur inside the noun phrase. The extract includes every language with at least one of the two features. The comparison includes only records with both an OV or VO value and a preposition or postposition value.
# Two ways to weight a sample
Suppose nine members of one family use postpositions and the sole member of another uses prepositions. Equal language weights give 9/10 postpositional. Equal family weights give (1 + 0)/2. In the lab the second calculation averages family proportions separately within each order. The represented families can differ between the rows. Counts always refer to languages.
Related languages can inherit the same pattern. Unrelated neighbors can converge through contact. A macroarea is a broad geographical grouping, not a model of contact. Neither changing the weights nor filtering the map turns the atlas into a random sample. The lab recalculates the overlap of the two features, not a third published feature.`,
      lab:atlasLab(),
      task:'Write a 900-word replication note. Give the inclusion rule and counts for each combination. Compute the difference in postposition percentages between OV and VO, first by language and then by family. Repeat for Africa. Identify a counterexample by name and ID. Separate an absolute implication, a descriptive tendency and a proposed causal explanation. Save these results for the final report.',
      key:'Of 1,582 records, 981 enter the comparison. OV has 472 postpositional and 14 prepositional languages; VO has 41 and 454 respectively. The rates are 97.1% and 8.3%, about 88.8 percentage points apart. Family weighting gives about 97.6% and 18.3%, a gap of 79.2 points before rounding. In Africa 228 records qualify. The counts are 46/4 and 15/163, giving rates of 92.0% and 8.4%. Family weighting gives 96.7% and 24.5%. Iraqw (irq) is coded OV with prepositions. It challenges necessity without erasing the association. These distributions cannot tell us which order changed first or why.'
    },
    {
      id:'relatives', title:'Relative clauses and accessibility',
      lead:'A language may allow a gap in one relative clause but require a pronoun in another. Counting both simply as “has relatives” loses the generalization.',
      text:`# T, records 26–30
Brackets delimit a modifier. The head follows the bracket. The final ke marks the modifier. The pronoun i takes the same endings as a noun. The sketch explicitly rejects record 30 in the intended sense.
|ID|Form|Meaning
|26|[sul ke] lina|Lina who moves
|27|[pala-m mir ke] lina|Lina who sees the canoe
|28|[lina mir ke] pala|the canoe that Lina sees
|29|[lina i-tu sul ke] pala|the canoe in which Lina moves
|30|[lina sul ke] pala|intended: the canoe in which Lina moves
Record 28 lacks an overt P inside the bracket. Record 29 has a locative pronoun referring to the head. In this context the pronoun is called resumptive. Treating the English word which as the translation of ke would obscure the fact that ke appears with both strategies.
# A hierarchy is a prediction about strategies
A simplified accessibility scale orders subject, direct object, indirect object, oblique, possessor and object of comparison. One classic prediction concerns continuity: a strategy reaching a lower position should not skip an intervening position within its range. Before testing this, define what counts as the same strategy and how the positions are identified. T has not supplied an indirect object example. The status of possessors is also unknown.
If ordinary discourse permits object omission, the absence of a noun in 28 does not itself prove movement. The typological comparison can record a gap in the overt string while remaining neutral about that derivation.`,
      task:'For T list head position, overt marking and strategy for every tested role. Variety V permits a gap for subject, direct object and oblique but explicitly rejects a gap for indirect object, where only a pronoun works. Explain why this is a stronger challenge to continuity than T. What must be checked before accepting it?',
      key:'T has a following external head and ke in each accepted example. S, A and P have gaps; the tested locative requires an overt pronoun. Indirect objects are untested. V reports an actual gap in the range of the gap strategy. Verify that the indirect object is a distinct core role, that the oblique really lacks a resumptive element, and that animacy, discourse conditions and construction type are comparable.'
    },
    {
      id:'scale', title:'Comparison and causation without translation shortcuts',
      lead:'A phrase that translates as “than Lina” can have the same marking as a source of motion. That does not mean the language lacks a comparative construction.',
      text:`# T, records 31–36
|ID|Form|Translation
|31|toma lina-sa mi|Toma is larger than Lina.
|32|lina toma-sa mi|Lina is larger than Toma.
|33|lina pala-sa sul|Lina moves away from the canoe.
|34|pala sul-ta|The canoe moved.
|35|lina-n pala sul-ka-ta|Lina made the canoe move.
|36|toma-n lina-su pala mir-ka-ta|Toma made Lina see the canoe.
In 31 the comparee is Toma, the standard is Lina and the property is size. The standard has the marker used for a spatial source in 33. No extra comparative suffix on mi is visible. Another language could use a verb meaning exceed or two contrasting clauses. Define the comparison by the ordered relation between degrees, not by the presence of an equivalent of English -er.
# Follow the old arguments into the new clause
A causative adds a causer to an event description. In 35 the original S becomes the P-like bare argument of the past transitive clause. In 36 the former A becomes a peripheral causee marked by -su while the original P stays bare. The new causer bears -n in both. The suffix -ka precedes tense. One shared suffix does not entail one fixed marking for the causee.
The compact form alone cannot tell us whether the causer physically moved the canoe, ordered someone else to do it or allowed it to move. Comparing direct and indirect causation requires independent descriptions of the events and the available alternatives.`,
      task:'Translate toma lina-m sul-ka using the present case pattern. Predict a present form for record 36. Contrast a rule “mark every causee with -su” with one sensitive to the original argument structure. Why is the present counterpart of 35 a better test of P status than 35 itself?',
      key:'Toma makes Lina move. For 36 predict toma lina-su pala-m mir-ka. A uniform -su rule fails on 35. The analysis distinguishes a causee from an intransitive base, which takes the P pattern, from one introduced above an existing P. Past P and S are both bare, whereas present -m would distinguish P from S. The new forms are predictions, not further observations.'
    },
    {
      id:'modality', title:'Questions, negation and pointing across modalities',
      lead:'A question can be marked over a whole clause without an extra final word. How can a coding scheme record both sequence and overlap?',
      text:`# T, records 37–41
|ID|Form|Translation
|37|lina pala-m mir ha|Does Lina see the canoe?
|38|lina ku-m mir|What does Lina see?
|39|lina pala-m nu mir|Lina does not see the canoe.
|40|lina pala-m nu mir ha|Does Lina not see the canoe?
|41|di pala / da pala|this canoe / that canoe
The polar question in 37 adds final ha. The content question leaves ku in the observed P position with -m. Record 40 allows the negative marker and the polar marker together. These positive examples do not show that alternatives are impossible. For 41 the sketch describes di near the speaker and da far from both participants. It says nothing about a referent near the addressee alone.
# A constructed signed comparison, Sg
The following notation represents invented time intervals, not a transcription of a named sign language. Manual signs occupy successive intervals: PERSON from 0 to 300 ms, CANOE from 300 to 600 and SEE from 600 to 900. In a polar question raised brows span 0–900. In a negative statement a headshake spans 300–900. In a negative polar question both occur with their original spans. In a neutral assertion neither occurs.
A one-dimensional string cannot show that the two nonmanual signals overlap on CANOE and SEE. Record articulator, start, end and function on separate tiers. A position code “final question particle absent” is compatible with systematic question marking. It is not evidence of an unmarked question. The observed duration of a signal is not by itself the semantic scope of an operator.
Pointing can locate a visible referent or refer back to a location established in discourse. A gloss meaning THAT does not tell us whether a form encodes distance, discourse status or a location associated with an absent individual.`,
      practice:[['For how many milliseconds do both nonmanual signals overlap in the negative polar question?','600','Start at the later onset and end at the earlier offset.','The shared interval is 300 to 900 ms.']],
      task:'Design a cross-modal coding sheet for negative polar questions. Fill it for record 40 and Sg. Give a case that would separate addressee proximity from distance to the speaker. Explain why counting a headshake as a word immediately after SEE would corrupt both the timing and the order analysis.',
      key:'Code the two functions separately. T has preverbal nu and clause-final ha, with no timing record. Sg has nonmanual negation overlapping the object and verb and a question signal spanning all three signs. Manual question-particle position is not applicable to this example. Compare referents equally far from the speaker, one near the addressee and one far from both. A postverbal token would invent a sequential slot where the evidence instead shows simultaneous articulation.'
    },
    {
      id:'report', title:'Language report: defend a coding decision',
      lead:'An editor wants to add T to the atlas. Decide which claims the grammar supports and which would require more evidence.',
      text:`# Supplement to the T sketch
A count of independent affirmative transitive clauses with full nominal objects gives 72 OV and 18 VO. In a separate set of contrastive object corrections there are 2 OV and 18 VO. The groups do not overlap. In 24 spatial phrases the sketch records 14 examples with -tu attached to a noun, six with -sa attached to a noun and four with a separate form rem after a noun phrase. Rem also occurs as an independent noun meaning “back”. The sketch gives no constituency tests.
For this report use a local dominance rule: the more frequent order must occur at least twice as often as the other. This explicit classroom rule is not a claim about how every WALS contributor coded dominance. Compare the ordinary clauses alone with the pooled genres. A 50:50 mixture of genres is a third target, not a correction that is automatically preferable.
# A counteranalysis
One analyst calls rem a postposition. Another treats it as the possessed head of a phrase like “the canoe’s back”. The free noun use is compatible with either a single noun analysis or a grammatical use alongside a noun. Evidence for possessive marking, possible modifiers, distribution with pronominal complements and independent stress could help. The order tendency in the atlas cannot decide the category for T. Using the tendency to fill the cell and then counting T as confirmation would be circular.`,
      task:'Write a 2,000–2,600 word grammar profile with a coding appendix keyed to T record numbers. Cover inventory, morphological boundaries, role marking, voice, relatives, comparison, causatives and clause type. Compute all three order estimates. Decide whether to include T in the atlas comparison. Give a three-minute oral defense or a 400-word written equivalent answering the rem objection. Include a cross-modal limitation from Sg.',
      key:`The ordinary set gives 72/90 = 80% OV. The pooled set gives 74/110, about 67.3%, just above twice as many OV as VO. Equal genre weights give (80% + 10%)/2 = 45% OV, with neither order dominant. State the target before choosing a result. Under an ordinary-clause definition T qualifies as OV, but the adposition cell remains unresolved. A bound location marker is not enough, and the four rem tokens do not decide the category. Do not add fictional T to the published counts.
A defensible report distinguishes observed contrasts from predicted paradigms. Cite records 15–20 for the split rather than calling T uniformly ergative. Keep the unattested indirect-object relative separate from rejected 30. Contrast the use of -su in 22, 25 and 36 without assuming a single grammatical role. Acknowledge that T lacks the timing evidence supplied for Sg.
Award five points each for traceable examples, accurate analysis, alternative analyses, sampling calculations and the defense. For full credit in each category, identify an observation that would change your conclusion.`
    },
    {
      id:'exam', title:'Take-home examination: an independent comparison',
      lead:'A new survey claims that object order determines adposition order and that any apparent exception reflects a bad grammar. Test the claim without using it to repair the records.',
      text:`# New survey, independent of the atlas
Each row represents several invented varieties with the same coding. Post and Pre are confirmed free adpositions. Unknown means no analysis is available. Each variety belongs to one family and one region.
|Family|Region|Order|Adposition|Count
|F|West|OV|Post|12
|G|West|OV|Pre|1
|H|East|VO|Pre|8
|J|East|VO|Post|2
|K|East|OV|Unknown|4
# A sketch from G
In G the separate word po precedes the entire nominal phrase and introduces a location. It does not attach to a single noun. The following case and valency examples use a new vocabulary. The marker -li occurs on the sole core argument of every independent intransitive clause in the sketch. A dash inside a form is a morpheme boundary.
|Form|Translation
|aru-li nen|Aru sleeps.
|aru-li bel-ko dap|Aru carries the basket.
|bel-li aru-ri dap-u|The basket is carried by Aru.
|bel-li dap-u|The basket is carried.
|aru-li po dom nen|Aru sleeps in the house.
|mei-li aru-ko nen-i|Mei makes Aru sleep.
The records are positive examples. The sketch supplies no pronoun paradigms and no relative clauses. Do not import T’s case rules.`,
      task:'Write a 1,200–1,600 word examination without consulting the earlier keys. Compute the postposition rates by order under equal language and equal family weights, excluding unknowns. Bound the OV rate if K later proves entirely prepositional or entirely postpositional. Explain the geographic confound and propose a sampling repair. Analyze G’s role marking, voice and causative, predict “Aru makes Mei sleep” and explain what would refute the survey’s absolute claim. End with a comparison to your atlas results.',
      key:`Among known cases OV gives 12/13 postpositional, about 92.3%. VO gives 2/10, or 20%. Giving each represented family equal weight within order gives 50% in each group. The language-weighted OV bounds are 12/17 and 16/17, about 70.6% and 94.1%. All known OV cases are western and all known VO cases eastern. Seek both orders in multiple unrelated families in both regions. Resolving K would help but not complete this design.
In G, S and A take -li, P takes -ko. In dap-u the basket receives -li and Aru is optional with -ri, supporting a passive analysis. In nen-i the original S takes -ko and the causer -li. Predict aru-li mei-ko nen-i. The location phrase po dom is consistent with the independently confirmed preposition. The OV and Pre combination is a counterexample even if uncommon. Neither missing pronouns nor lack of relative-clause evidence tells us anything about adposition order.
Score five points each for weighting, uncertainty and sampling, argument structure, and evaluation of the universal. Check that the report separates the atlas tendency, the invented sample’s dependence on family size and the logical force of a confirmed counterexample.`
    }
  ]
};

function atlasLab() {
  const areas = [...new Set(walsOrders.map(row=>row[3]))].sort();
  const order = ['Missing','OV','VO','No dominant order'];
  const position = ['Missing','Postpositions','Prepositions','Inpositions','No dominant type','No adpositions'];
  return {
    html:`<figure id="atlasLab"><figcaption>WALS Online · Dryer, features 83A and 85A</figcaption>
      <label>Macroarea <select><option value="">All areas</option>${areas.map(a=>`<option>${a}</option>`).join('')}</select></label>
      <label>Rate weighting <select><option>Languages</option><option>Families</option></select></label>
      <p role="status"></p><div></div>
      <label>Inspect records <select><option>OV with prepositions</option><option>VO with postpositions</option><option>Excluded records</option><option>All records</option></select></label>
      <label>Find by name, ID or family<input type="search" autocomplete="off"></label>
      <p></p><ul></ul></figure>`,
    start(root) {
      const lab = root.querySelector('#atlasLab');
      const [area,weight,subset] = lab.querySelectorAll('select');
      const search = lab.querySelector('input');
      const [status,found] = lab.querySelectorAll('p');
      const eligible = r=>[1,2].includes(r[4]) && [1,2].includes(r[5]);
      function update() {
        const all = walsOrders.filter(r=>!area.value || r[3]===area.value);
        const sample = all.filter(eligible);
        status.textContent = `${sample.length} of ${all.length} records qualify. ${all.length-sample.length} excluded. Counts are languages; rates weight ${weight.value.toLowerCase()} equally.`;
        const rows = [1,2].map(code=>{
          const group = sample.filter(r=>r[4]===code);
          const post = group.filter(r=>r[5]===1).length;
          const families = new Map();
          for (const r of group) {
            const pair = families.get(r[2]) || [0,0];
            pair[0] += Number(r[5]===1);
            pair[1]++;
            families.set(r[2],pair);
          }
          const rate = weight.selectedIndex ? [...families.values()].reduce((s,[p,n])=>s+p/n,0)/families.size : post/group.length;
          return `|${order[code]}|${post}|${group.length-post}|${families.size}|${group.length ? (100*rate).toFixed(1)+'%' : 'Undefined'}`;
        });
        lab.querySelector('div').innerHTML = reading(['|Order|Post|Pre|Families|Post rate',...rows].join('\n'));
        const query = search.value.trim().toLowerCase();
        const hits = all.filter(r=>[r[4]===1 && r[5]===2,r[4]===2 && r[5]===1,!eligible(r),true][subset.selectedIndex] && r.slice(0,3).some(s=>s.toLowerCase().includes(query)));
        found.textContent = `${hits.length} matches.` + (hits.length>12 ? ' Showing the first 12. Narrow the search to see other records.' : '');
        lab.querySelector('ul').replaceChildren(...hits.slice(0,12).map(([id,name,family,region,a,b])=>{
          const li = document.createElement('li');
          li.textContent = `${name} (${id}), ${family}, ${region}: ${order[a]}, ${position[b]}.`;
          return li;
        }));
      }
      lab.onchange = update;
      search.oninput = update;
      update();
    }
  };
}
