const prosodyModule = {
  id:'LING-202', title:'Phonology II: Prosodic Structure and Constraint-Based Analysis',
  goal:'Infer syllables, weight and feet from alternations. Compare grammars that predict the same familiar forms but disagree on new ones.',
  entry:'Review syllabification and weight in LING-103. Keep the ranking argument in section 4 and the stress analysis in section 8 for the final problem. Unless a language is named, all forms and measurements are constructed. A dot marks a syllable boundary, a plus marks a morpheme boundary and a colon marks vowel length.',
  sources:`<p>For syllable structure and stress: Blevins (1995), The Syllable in Phonological Theory; Hayes (1989), Compensatory Lengthening in Moraic Phonology, Linguistic Inquiry 20, 253–306; Hayes (1995), Metrical Stress Theory.</p>
    <p>For constraints: Prince and Smolensky (2004), Optimality Theory: Constraint Interaction in Generative Grammar; Pater (2009), Weighted Constraints in Generative Linguistics, Cognitive Science 33, 999–1035. For prosodic morphology: McCarthy and Prince (1993), Prosodic Morphology I.</p>
    <p>For articulatory timing: Browman and Goldstein (1988), Some Notes on Syllable Structure in Articulatory Phonology. For Italian clusters: Hermes, Mücke and Grice (2013), Gestural Coordination of Italian Word-Initial Clusters: The Case of “Impure s”, Phonology 30, 1–25. The exercises use independent examples, not measurements from these works.</p>`,
  units:[
    {
      id:'syllables', title:'Finding a boundary that is not in the signal',
      lead:'A recording gives you a sequence of gestures. It does not give you a dot between two syllables. What could justify writing one?',
      text:`# Structure and evidence
A syllable has a nucleus, usually a vowel, and may have consonants before it (the onset) or after it (the coda). The nucleus and coda together form the rime in one influential analysis. To motivate that constituent, look for a process that groups the nucleus with the coda to the exclusion of the onset. For example, if both a long vowel and a vowel followed by a coda attract stress, adding an onset to a short open syllable may still leave it unstressed.
In this first dataset, [a] becomes [e] before a coda but stays [a] elsewhere. Assume the rule was established independently from [pet] beside [pa.ta] for /pat/ and /pat+a/. The suffix supplies a vowel and the final consonant becomes its onset.
|Input|Output
|/apa/|[a.pa]
|/apra/|[a.pra]
|/arpa/|[er.pa]
|/apta/|[ep.ta]
The quality of the first vowel distinguishes [a.pra] from the unattested [ep.ra]. If /pr/ is an available onset, putting both consonants there lets us predict the vowel from the syllable structure. A rule that simply fronts /a/ before two consonants makes the wrong prediction for /apra/.
# Avoid a circular test
If we use fronting to infer every boundary and then cite those boundaries as the only evidence for fronting, the analysis explains little. A separate inventory of word-initial clusters includes [pra], [tra] and [pla], but no [rpa] or [pta]. This supports a possible onset distinction. The inference still assumes that initial and medial onsets obey the same conditions.`,
      task:'Predict /atra/, /apla/ and /alta/ assuming maximal legal onsets and no initial [lt]. Give a competing rule without syllables that fits the original medial examples. Propose a new environment where the competing rule could fail.',
      key:'The predictions are [a.tra], [a.pla] and [el.ta]. A segmental account could front before /rp/ and /pt/ and before a final consonant. That list predicts no fronting before /lt/. A new cluster tests whether the pattern extends to an unlisted environment. A more general segmental account might still succeed, so the result bears on specified alternatives rather than on every possible theory.'
    },
    {
      id:'onsets', title:'Onsets, glides and exceptional edges',
      lead:'English allows street but not every sequence of three consonants. What does the first consonant contribute to the analysis?',
      text:`# Sonority and its limits
Use the following working scale, from least to most sonorous: stops, fricatives, nasals, liquids, glides, vowels. A rising onset moves upward toward the nucleus. The /tr/ of tree rises, but the /st/ of stay begins with a fall. The scale is a proposal about classes, not a measurement of the loudness of each token. It also permits many sequences that particular languages exclude.
Suppose an onset has at most two positions. In a language with /str/ at the left word edge, either the limit is wrong or one segment is outside the ordinary onset. An appendix analysis attaches /s/ at a higher level, leaving /tr/ as a binary onset. That account needs a licensing condition. Simply calling each troublesome consonant an appendix makes the size limit untestable.
# Count peaks, not letters
A high vocoid can serve as the nucleus [i] or as the glide [j]. Compare [pi.a], [pja] and [pia̯]. The first has two nuclei. In the second [j] is part of the onset. In the third, [i] heads a one-syllable diphthong with a nonsyllabic offglide. The same number of syllables need not imply the same rime size. If all diphthongs are heavy and onsets add no weight, stress can distinguish the last two analyses.
An onsetless syllable may be represented with no onset node or with an empty position. A difference in notation becomes a substantive claim only if some process can distinguish the structures.`,
      practice:[['Under the proposed appendix analysis of /str/, how many consonants belong to the ordinary onset?','2','Set the edge /s/ aside.','The onset contains /tr/.']],
      task:'A constructed language admits initial /sta, stra, tra/ but only medial [a.tra], [as.ta] and [as.tra] for the corresponding sequences after a vowel. Compare a word-edge appendix with an unrestricted three-member onset. Predict the first vowel quality under section 1’s rule for /astra/. What independent evidence would weaken the appendix account?',
      key:'An appendix licensed only at the word edge leaves medial /s/ to close the previous syllable. This predicts [es.tra]. An unrestricted /str/ onset with maximal onset parsing predicts [a.stra]. Evidence that medial /str/ behaves as a unit and leaves the preceding syllable open would weaken the edge-only restriction. Initial occurrence alone does not decide the issue.'
    },
    {
      id:'constraints', title:'From separate repairs to a shared restriction',
      lead:'One system deletes a final consonant. Another supplies a vowel. A third preserves the coda. A theory needs to explain both the common pressure and the different outcomes.',
      text:`# A phonological conspiracy
When several processes converge on the same output property, phonologists sometimes call the pattern a conspiracy. A grammar could list a deletion rule and an insertion rule separately. A constraint account asks whether both repairs follow from avoiding a structure, with the choice between them determined by what else must be preserved.
In classical Optimality Theory, candidate outputs compete for the same input. A markedness constraint penalizes a property of the output. A faithfulness constraint penalizes a departure from the input. Here NOCODA assigns one violation per coda consonant, MAX one per deleted input segment and DEP one per inserted output segment. Assume exact correspondence for all retained segments. We restrict the competition to three candidates to isolate the logic.
|/pat/|NOCODA|MAX|DEP
|pat|1|0|0
|pa|0|1|0
|pa.ti|0|0|1
Read the columns from highest to lowest priority. NOCODA eliminates [pat]. MAX then eliminates [pa]. The remaining [pa.ti] wins even though it violates DEP. No number of lower-ranked violations can reverse a decision at a higher constraint. This is strict domination.
# Infer the ranking
To establish a ranking compare the intended winner to one rival at a time. Against [pat], [pa.ti] does better on NOCODA but worse on DEP. Therefore NOCODA must outrank DEP. Against [pa], it does better on MAX but worse on DEP. Therefore MAX must outrank DEP. Nothing here fixes the relation between MAX and NOCODA.`,
      task:'Derive both necessary comparisons for a deletion grammar. Give every complete ranking consistent with deletion. Then add a fourth candidate [pi.ta] with the same insertion count as [pa.ti], no deletion and no coda. Can these constraints distinguish them? Specify which correspondence assumptions matter.',
      key:'Deletion requires NOCODA above MAX and DEP above MAX. Either of the first two can rank highest. Under a correspondence preserving /p/, /a/ and /t/ but reversing the order of /a/ and /t/, [pi.ta] has the same three counts as [pa.ti]. A constraint against reversing the order of corresponding segments would distinguish them. A restricted candidate set had hidden this problem.'
    },
    {
      id:'ranking', title:'Ranking laboratory: alternatives and ties',
      lead:'How many distinct grammars do six rankings give us? The answer depends on what counts as a distinct prediction.',
      text:`# Factorial typology
A factorial typology compares predictions under all possible rankings of a fixed constraint set. Three constraints yield six total orders. If the only input is /pat/ and the candidates are those in section 3, each candidate violates just one constraint. The winner violates the lowest-ranked one. Two rankings therefore select each output. Two rankings that agree here might disagree in a larger system.
# Harmonic Grammar
In a weighted grammar, give each constraint a positive weight and multiply its violation count by that weight. We will minimize the sum of these costs. Some publications instead maximize a negative harmony score. The choice of sign does not change the prediction if applied consistently.
Consider a second input with two codas, /pan.tak/ in its faithful parse. For this exercise only, one competitor deletes both codas and the other inserts two vowels. A fourth deletes one and inserts one. The cost of this mixed repair equals the sum of the two faithfulness weights. It cannot be strictly cheaper than both uniform repairs: twice the smaller weight is at most the sum. A tie does not specify how often a form occurs.
# Test accumulation
The third competition is an abstract diagnostic. Candidate A has one violation of the highest constraint and B has two of a lower constraint. Strict domination favors B. Weights of 3 and 2 favor A because 3 is less than 4. This is a comparison of evaluation procedures, not a claim that every possible violation profile corresponds to a real phonological form.`,
      lab:rankingLab(),
      task:'Submit a ranking memo. List the six orders and group them by winner for /pat/. Determine all winners for the two-coda input with NOCODA = 5, MAX = 2 and DEP = 2. For the abstract competition, derive the inequality for A to win and give weights that produce a tie. Explain why the two-coda example alone does not establish a difference between ranking and weighting.',
      key:'With either order of the two higher constraints, lowest NOCODA gives retention, lowest MAX gives deletion and lowest DEP gives insertion. The two-coda costs are 10, 4, 4 and 4. All three repairs tie. In the abstract example A wins when the NOCODA weight is less than twice the MAX weight. Values 4 and 2 tie. With unequal positive weights, the cheapest uniform strategy in the two-coda competition wins, just as choosing the lowest constraint does in the ranked analysis. Equal costs do not by themselves demonstrate productive variation.'
    },
    {
      id:'moras', title:'Weight that survives segment loss',
      lead:'If deleting a consonant makes the preceding vowel long, what exactly disappeared?',
      text:`# Segment identity and quantity
A mora is a unit used to represent weight. In one system a short vowel is linked to one mora and a long vowel to two. An onset contributes none. A coda may receive a mora under a language-specific weight rule. This lets us ask whether a change removes a segment, a unit of weight or both.
|Stem|Before vowel /+a/|Before consonant /+ta/
|/las/|la.sa|la:.ta
|/mis/|mi.sa|mi:.ta
|/lan/|la.na|lan.ta
|/mi/|mi.a|mi.ta
For /las+ta/, syllabify [las.ta] and assign a mora to /a/ and another to coda /s/. Delink /s/ from its mora, leaving that mora available. Associate /a/ with both moras. The result [la:.ta] has lost a segment but retained the weight of the first syllable. This is compensatory lengthening. In [la.sa] the /s/ is an onset and the relevant coda condition never arises.
# A competing chronology
If /s/ disappeared before weight assignment, the resulting open syllable would normally receive only one mora. That order requires a separate instruction to lengthen. A direct rule replacing /Vs/ with [V:] before consonants fits these data too. The representational account gains support if several processes preserve the same quantity independently.
A geminate can involve a single consonantal melody linked across a coda and the following onset. Its duration alone does not prove this structure. A contrast in preceding syllable weight can help distinguish a moraic geminate from a long onset.`,
      practice:[['Under the weight-preserving account, how many moras belong to the first syllable of [mi:.ta]?','2','Count the original vowel mora and the reassociated one.','Lengthening preserves the original two units.']],
      task:'Predict /pus+a/, /pus+ta/ and /pun+ta/. A second dialect loses coda /s/ without lengthening, yet stress still treats surviving closed syllables as heavy. Give two possible derivations for this dialect. Explain why a heavy syllable need not have a long vowel.',
      key:'The predictions are [pu.sa], [pu:.ta] and [pun.ta]. The second dialect could delete /s/ before coda weight assignment, or delete both the segment and its mora later. Other codas still contribute weight. In [pun.ta] a short vowel and a coda supply one mora each. The observed surface forms do not locate deletion uniquely.'
    },
    {
      id:'domains', title:'When the word edge moves',
      lead:'A consonant appears before one vowel-initial ending but disappears before another. A purely local rule cannot tell the endings apart.',
      text:`# Compare attachment sites
A prosodic word is a unit within which certain sound patterns apply. It need not coincide with a space in writing or with every morphological constituent. In these data + marks a stem suffix and = marks a clitic, a dependent item pronounced with a host. The two endings happen to contain the same vowel.
|Stem|Alone|With +a|With =a
|/las/|la:|la.sa|la:.a
|/mis/|mi:|mi.sa|mi:.a
|/lan/|lan|la.na|la.na
The first analysis builds a prosodic word with the suffix included. At this stage coda /s/ disappears with compensatory lengthening. A clitic joins later. Surviving /n/ can become an onset before either vowel. A deleted /s/ cannot be recovered by later resyllabification.
# State the alternative precisely
A second analysis stores separate stem forms /las/ and /la:/ and selects the former before the suffix. This reproduces the observed alternation without a derivational stage. It needs a way to select the forms, and the cost of listing grows with the number of alternating stems. A productive alternation on a new stem would challenge a strictly enumerated list, but a productive allomorphy rule might still work.
Do not treat a plus sign as an acoustic observation. The morphological distinction here is supplied independently. If we introduced two boundary types only to save the sound rule, we would need further evidence that the same division matters elsewhere.`,
      task:'Show every stage for /mis+a/ and /mis=a/. Predict the behavior of /pus/ under the productive account. Now suppose a new clitic =i triggers [pu.si]. Give two revisions and an independent comparison that would distinguish them.',
      key:'The suffix joins before the word-level process, so [mi.sa] has no /s/ coda. For the clitic, [mis] becomes [mi:] before attachment yields [mi:.a]. The corresponding new forms are [pu.sa] and [pu:.a]. The new clitic might attach earlier, or /i/ might condition a separate exception. Compare other /i/-initial clitics and independent word-level processes affecting the same clitic.'
    },
    {
      id:'edges', title:'How heavy is a final consonant?',
      lead:'A long vowel shortens before a medial cluster but survives before a final consonant. Does the final consonant belong to the rime?',
      text:`# Three representations
Assume that an ordinary rime contains at most two moras. If a vowel has two and a coda must receive one, a long vowel plus coda exceeds the limit. One repair is shortening. Compare these outputs in a new system, independent of sections 5 and 6.
|Input|Output
|/pa:t/|pa:t
|/pa:t+a/|pa:.ta
|/pa:t+ka/|pat.ka
|/pi:n/|pi:n
|/pi:n+ka/|pin.ka
A final appendix analysis attaches the last consonant to the word outside the rime. A second analysis keeps the final consonant in the coda but assigns it no mora there. A third makes it the onset of a syllable whose nucleus has no audible vowel. All three can preserve the long vowel in [pa:t]. None follows from the spelling.
# Draw out the consequences
Suppose a separate rule changes /t/ to [d] in all codas irrespective of weight. The nonmoraic coda analysis predicts [pa:d]. The other two predict [pa:t] unless some additional rule applies. To separate the latter, consider a process that counts syllables. A silent nucleus matters only if the theory specifies which computations count it.
A rime limit defined in segments rather than moras makes different assumptions about long vowels. If a long vowel is one segment linked to two moras, a segment count of two would allow a long vowel plus consonant. Say what you count before you invoke binarity.`,
      task:'Predict /pu:k/, /pu:k+a/ and /pu:k+ta/ under the appendix analysis. If final consonants undergo exactly the same place neutralization as medial codas but fail to attract stress, which analysis offers a direct account? State one way to preserve a rival analysis.',
      key:'The appendix account gives [pu:k], [pu:.ka] and [puk.ta]. A nonmoraic final coda can share coda neutralization without adding weight. An appendix account could instead target all consonants not licensed by an audible following nucleus. That formulation needs independent tests, for instance in a complex onset where not every consonant is immediately adjacent to the vowel.'
    },
    {
      id:'feet', title:'Stress problem: direction and weight',
      lead:'A four-syllable word can hide the direction in which feet are built. A five-syllable word can reveal it.',
      text:`# Build and read a grid
A foot groups one or more syllables around a prominent member. A trochee has its head on the left and an iamb on the right in a two-syllable foot. Here L means a light syllable, H a heavy one. Positions start at 1. A grid puts one mark over each syllable on the bottom row, another over each foot head and a third over the word’s main stress. Secondary stresses have two marks, not three.
|Shape|All stressed positions|Main stress
|LLLL|1, 3|3
|LLLLL|2, 4|4
|LLLLLL|1, 3, 5|5
|LHLL|2, 3|3
|LLHLL|1, 3, 4|4
Consider a right-to-left parse with two-mora feet. A heavy syllable forms a foot by itself. Adjacent light syllables pair. A stranded light syllable remains unfooted. Every foot is left-headed and the rightmost foot provides the main stress. Thus LLLLL becomes L (L L) (L L). In LHLL we obtain L (H) (L L). The adjacent stresses are a prediction, not a typographical error.
# Alternatives
Left-to-right pairing also gives (L L) (L L) for four lights. It gives (L L) (L L) L for five, however. Extrametricality means excluding a designated edge constituent from a computation. Ignoring the first syllable in every word would shift the pattern even in the four-light case. A rule that ignores only a leftover syllable after pairing states a different claim.`,
      task:'Write a 600-word analysis. Show the parses and grid heights for LLLLL and LLHLL. Predict HLLL, LLLH and HLH. Compare the proposed analysis with one that always groups two syllables regardless of weight. Explain what the grammar still needs to say about a word consisting of a single L.',
      key:'LLLLL has heights 1, 2, 1, 3, 1. For (L L) (H) (L L) they are 2, 1, 2, 3, 1. The new parses are (H) L (L L), L (L L) (H) and (H) L (H), with main stress at 3, 4 and 3. A syllable-counting parse of LHLL predicts heads 1 and 3 rather than 2 and 3. A single L has no foot under the stated rules. A minimal word requirement, a special weak foot or lengthening could resolve that problem. The current data do not decide which.'
    },
    {
      id:'templates', title:'Morphology that counts prosodic units',
      lead:'A nickname contains two syllables in one case and just one in another. Is its size inconsistent, or are we measuring the wrong unit?',
      text:`# Compare templates
In this language, a long vowel has two moras and a short vowel one. All source forms consist of open syllables. The shortened name must preserve material from the left edge. Compare three candidate size limits: two segments, two syllables or one two-mora foot.
|Full name|Short name
|ma.li.ku|ma.li
|to:.na.ki|to:
|sa.ku.mi|sa.ku
|li:.pa|li:
The two-syllable analysis would retain [to:.na]. Counting two segments would truncate [ma.li] too far. The two-mora account captures both. But it does not decide whether copying can divide a long vowel. For [ma.li:.ku], copying whole syllables cannot reach exactly two moras without a repair.
# Truncation versus reduplication
Truncation replaces a larger base with a shorter output. Reduplication copies material while retaining a base. A prefix that copies one light syllable might produce [ma-ma.li.ku] and [to-to:.na.ki]. The copied vowel is short in the latter even though the base vowel is long. A size requirement conflicts with preserving length in the copy. State whether a faithfulness constraint compares the input to the base or the base to the copy.
A minimum size and a maximum size are distinct. A system that lengthens short words to two moras need not truncate longer words. Evidence for one boundary does not establish the other.`,
      task:'For [ma.li:.ku], give one nickname that preserves two moras by shortening and one that preserves whole syllables by exceeding the template. A second pattern gives [ma:-ma.li.ku] and [to:-to:.na.ki]. Propose a copy template and test it on [sa.ku.mi].',
      key:'[ma.li] shortens the second vowel. [ma.li:] keeps the two full syllables at the price of three moras. The second pattern copies the initial syllable and requires a bimoraic vowel in the copy, predicting [sa:-sa.ku.mi]. A bare two-mora prefix would also permit [sa.ku-] unless syllable count or another requirement selects the one-syllable copy.'
    },
    {
      id:'timing', title:'Testing a syllable analysis with articulatory timing',
      lead:'When a consonant joins an onset, does the original consonant stay in place relative to the vowel, or do the gestures reorganize?',
      text:`# Choose an anchor
An articulatory experiment can track movement landmarks rather than acoustic segment boundaries. In this constructed example each number is a consonant gesture midpoint in milliseconds relative to a fixed vowel landmark at zero. Negative values occur earlier. The consonant center here is the arithmetic mean of the listed midpoints. Other studies may use different landmarks.
|Sequence|First|Second|Third
|ta|−70|—|—
|pta|−100|−40|—
|spta|−155|−100|−40
For [ta] the consonant center is −70. For [pta] it is (−100 − 40)/2 = −70. The /t/ gesture moves closer to the vowel while the center stays stable. Such a pattern is called a C-center effect. It is consistent with coordination of an onset as a group. A competing right-edge account would predict stability of the last consonant instead.
# Compare a subset
The average for all three gestures in [spta] is about −98.3. The average for /pt/ remains −70. A word-edge /s/ outside the core onset is one interpretation. The timing data alone do not force a specific representation. Changes in overlap, rate or the choice of articulatory landmark can also affect the means. Italian initial clusters have motivated this kind of research question. These are not Italian measurements.`,
      task:'A second series gives [ka] −60, [pla] −105 and −45, and [la] −45. Compare [pla] to the appropriate singleton for the right-edge test. Why is [ka] a poor baseline? Propose a matched comparison to distinguish center stability from final-consonant stability. Use hypothetical records only.',
      key:'Compare [pla] with [la]. The final /l/ remains at −45 while the center shifts from −45 to −75. [ka] changes the consonant and articulator, so its timing is not the matched baseline. Compare repeated tokens of [la] and [pla] in the same vowel, prosodic position and rate for each speaker. Evaluate the variability of both differences. Equality of two summary means does not establish precise coordination in every token.'
    },
    {
      id:'exam', title:'Final analysis: where does the extra vowel belong?',
      lead:'A stem-final consonant seems to require a vowel. The stress facts suggest that some audible vowels do not count when feet are built.',
      text:`# New problem file
All vowels in this system are short. A dot marks a surface boundary. The stress column lists all stressed syllables, with main stress on the last listed head. Both endings +a and +ta attach inside the word. Assume no underlying final /i/ in the consonant-final stems.
|Input|Surface|Stress positions
|/mal/|ma.li|1
|/mal+a/|ma.la|1
|/mal+ta/|ma.li.ta|1
|/panuk/|pa.nu.ki|1
|/panuk+a/|pa.nu.ka|2
|/panuk+ta/|pa.nu.ki.ta|2
|/tamala/|ta.ma.la|2
|/tamala+ta/|ta.ma.la.ta|1, 3
For the segmental competition allow only a faithful parse with a coda, deletion of that coda or insertion of [i] after it. In the suffix +a forms the stem consonant can become an onset without repair. For stress compare right-to-left pairing of all surface vowels with pairing of only underlying vowels. Under the latter analysis a single eligible syllable receives stress by exception. Ignore consonant weight for this problem.
# Reserve these forms
Before consulting the model, predict the outputs and all stress positions for /lumatan/, /lumatan+a/ and /lumatan+ta/. Explain how to count positions when a vowel between two eligible nuclei is skipped.`,
      task:'Write a 1,500–2,000 word analysis. Give a tableau for /mal+ta/, the necessary ranking relations and a contrast where the same constraints fail to choose the inserted vowel quality. Derive all eight stress patterns. Test both timing accounts of insertion. Give a representation or explicit algorithm for stress across a skipped vowel. Compare an account that ignores all [i] with one that ignores only inserted [i]. Design a decisive new input and state the rival predictions. Include the three reserved forms and a revision of one claim from your earlier work.',
      key:`# Segmental argument
[mal.ta], [ma.ta] and [ma.li.ta] respectively violate NOCODA, MAX and DEP once. Both NOCODA and MAX outrank DEP. [ma.la.ta] with inserted [a] would tie [ma.li.ta] under those constraints. A separate vowel-quality condition or candidate restriction is needed.
# Metrical argument
List the eligible vowel indices, pair from the right, mark each pair’s first member and promote the rightmost head. For /mal/ the single eligible vowel is 1. For /mal+a/ the pair is (1,2). For /mal+ta/ the pair is (1,3). The /panuk/ forms give (1,2), then 1 (2,3), then 1 (2,4). The last two rows give 1 (2,3) and (1,2) (3,4). Surface pairing fails on [ma.li.ta], [pa.nu.ki] and [pa.nu.ki.ta]. Stress before insertion or later stress on a projection excluding inserted vowels fits the file. An ordinary contiguous surface foot spanning syllables 1 and 3 would require additional explanation.
# Predictions and limits
[lu.ma.ta.ni] stresses 2. [lu.ma.ta.na] stresses 1 and 3. [lu.ma.ta.ni.ta] stresses 1 and 3, with the final pair (3,5). An underlying /pamita/ would give stress 2 if only inserted vowels are invisible but stress 1 if all [i] are ignored. Use independent evidence for the underlying vowel before taking this as a test.
Award up to four points each for ranking evidence, complete stress derivations, a formal treatment of skipped positions, predictions on unseen forms and an explicit limitation with a new test. A correct output without a derivation is incomplete. If your analysis relies on a different candidate set, show what each added candidate costs.`
    }
  ]
};

function rankingLab() {
  const names = ['NOCODA','MAX','DEP'];
  const orders = ['012','021','102','120','201','210'];
  const sets = [
    [['pat',1,0,0],['pa',0,1,0],['pa.ti',0,0,1]],
    [['pan.tak',2,0,0],['pa.ta',0,2,0],['pa.ni.ta.ki',0,0,2],['pa.ni.ta',0,1,1]],
    [['A',1,0,0],['B',0,2,0]]
  ];
  return {
    html:`<figure id="rankingLab"><figcaption>Compare strict ranking and weighted costs</figcaption>
      <label>Input <select id="competition"><option>/pat/</option><option>/pantak/</option><option>Abstract</option></select></label>
      <label>Highest first <select id="priority">${orders.map(order=>`<option value="${order}">${[...order].map(i=>names[i]).join(' › ')}</option>`).join('')}</select></label>
      ${names.map((name,i)=>`<label>${name} weight <select>${[1,2,3,4,5,6].map(n=>`<option ${n===3-i?'selected':''}>${n}</option>`).join('')}</select></label>`).join('')}
      <div></div><p role="status"></p></figure>`,
    start(root) {
      const lab = root.querySelector('#rankingLab');
      const [input,order,...weights] = lab.querySelectorAll('select');
      function update() {
        const rows = sets[input.selectedIndex];
        let ranked = rows;
        for (const i of order.value) {
          const min = Math.min(...ranked.map(r=>r[1+Number(i)]));
          ranked = ranked.filter(r=>r[1+Number(i)]===min);
        }
        const costs = rows.map(row=>weights.reduce((sum,w,i)=>sum+Number(w.value)*row[i+1],0));
        const weighted = rows.filter((_,i)=>costs[i]===Math.min(...costs));
        const table = rows.map(([name,...counts],i)=>`|${name}|${[...order.value].map(k=>counts[k]).join('|')}|${costs[i]}`);
        lab.querySelector('div').innerHTML = reading([`|Form|${[...order.value].map(k=>names[k]).join('|')}|Cost`,...table].join('\n'));
        const forms = winners=>winners.map(r=>r[0]).join(', ');
        lab.querySelector('p').textContent = `Ranked: ${forms(ranked)}. Weighted: ${forms(weighted)}.`;
      }
      lab.onchange = update;
      update();
    }
  };
}
