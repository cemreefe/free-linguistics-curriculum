const historicalModule = {
  id:'LING-206', title:'Historical Linguistics and Language Change',
  goal:'Reconstruct an earlier language from recurring correspondences. Test the history against unseen forms and distinguish inheritance from contact, analogy and chance.',
  entry:'Review LING-103 on rule order and LING-107 on variation. Keep a record of every exception, including the ones your analysis cannot explain. All numbered files, dates and counts are constructed. Named-language illustrations are separate from these files.',
  sources:`<p>For the comparative method and changes in grammar: Campbell (2020), Historical Linguistics: An Introduction, 4th edition, chapters 2–11. For analogy: Hock (1991), Principles of Historical Linguistics, 2nd edition.</p>
    <p>For regularity and social transmission: Labov (1981), Resolving the Neogrammarian Controversy, Language 57, 267–308; Labov (2007), Transmission and Diffusion, Language 83, 344–387. For remote comparison: Campbell and Poser (2008), Language Classification: History and Method. For Indo-European reconstruction: Fortson (2010), Indo-European Language and Culture, 2nd edition. These readings offer further evidence; none is needed to recover the exercise data.</p>`,
  units:[
    {
      id:'records', title:'What survives in a historical record?',
      lead:'A spelling disappears from letters written after 1700. Did a sound disappear, did a convention change, or did someone select a different set of letters?',
      text:`# Identify the witness
A dated document establishes that a form was written by a certain time, subject to the reliability of its date. It does not usually establish the date of the first spoken use. A copy made in 1700 of a text composed in 1500 can preserve older spellings, introduce newer ones or contain both. Record the date of composition, the date of the surviving witness and the date of any editorial intervention separately.
# File 1: two spellings of one word
Each cell counts the spelling tan out of all instances of tan or than for the same meaning. No sound values for the spellings have been supplied. The same two genres survive at each date, but in different proportions.
|Date|Accounts|Personal letters
|1650|8/80|16/20
|1700|2/20|64/80
The pooled rate rises from 24% to 66%. Within accounts the rate stays at 10%. Within letters it stays at 80%. A corpus made mostly of accounts at the earlier date and mostly of letters at the later date can create an apparent historical change without any shift inside either genre.
# Look for independent evidence
A spelling manual can date a prescription. A rhyme can support shared pronunciation if the verse otherwise requires close sound matches. A loan transcribed in another writing system can supply another clue if that system distinguishes the relevant sounds. Each source has its own assumptions. Two editions based on the same manuscript do not supply independent witnesses.`,
      practice:[['Weight the two genres equally at 1700. What percentage uses tan? Enter digits only.','45','Average the two within-genre rates.','The average of 10 and 80 is 45. The same result holds at 1650.']],
      task:'Write a catalogue note for a manuscript copied in 1700 from an undated exemplar and printed in a normalized edition in 1900. Only the printed edition uses tan. Give the strongest claim you can make about its date and propose one test of the pronunciation hypothesis.',
      key:'The spelling appears in the 1900 edition. If the manuscript lacks it, the edition cannot establish that this spelling occurred in the 1700 witness or in its exemplar. The spelling change could be editorial. A contemporary description of articulation or a set of rhymes that distinguishes two previously distinct classes would be more informative about speech. Neither the first printed occurrence nor the last surviving older spelling gives an exact sound-change date.'
    },
    {
      id:'chronology', title:'Relative chronology: which change came first?',
      lead:'An earlier consonant can change in an environment that later disappears. A form that looks irregular today may preserve the clearest evidence for the order of events.',
      text:`# File 2: two dated stages
The strings in this file represent sounds, not historical spellings. Each letter is one segment. Assume that the same lexical items were transmitted across the interval and that the early records have been independently verified.
|Early|Late|Meaning
|pati|pad|bank of a river
|lati|lad|branch
|pata|pada|rope
|tani|tan|dust
|anta|anta|shore
|pat|pat|leaf
The pairs pata : pada and anta : anta support a change of t to d between vowels rather than after any segment. The pair pat : pat shows retention at the word edge. In pati, t stood between vowels at the earlier stage. Voicing followed by loss of final i derives pati, padi, pad. Reversing the changes gives pati, pat, pat. The loss of i obscures the original context of voicing.
# Establish what the order depends on
Only items where the two changes interact discriminate between orders. In tani the initial t is never between vowels. Both orders yield tan. Do not count every correct output as independent support for the ordering claim. In the laboratory both changes apply once to all eligible segments at their stage, and the proposed vowel inventory is a, e, i, o, u.
A relative chronology gives an order, not the number of years between events. If the input pati were itself a reconstruction rather than a record, the argument would also depend on the evidence for its final vowel.`,
      lab:chronologyLab(),
      task:'Record both derivations for each form. Identify all rows that decide between the orders. Predict the late reflexes of early nati, ati, anti and nat. Give a rival account that uses final voicing and explain which control defeats it.',
      key:'Only pati and lati require voicing before loss among the six records. The new predictions are nad, ad, ant and nat. In anti the preceding segment is n. A process voicing every final t after vowel loss predicts pad from original pat as well as from pati. The distinct late forms pat and pad would have to be explained by some further distinction.'
    },
    {
      id:'loans', title:'Loanwords as evidence and sources of error',
      lead:'A word that violates a sound correspondence may have entered the language after the change. Calling it a loan does not establish that history.',
      text:`# File 3: compare two entry periods
A coastal language has dated records of a change from initial p to f between 1300 and 1450. Its inland neighbor retained p. The table reports selected coastal records. A dash means the archive has no surviving example, not that the word was absent.
|Meaning|Coast 1300|Coast 1450|Coast 1700|Inland 1600
|foot|pan|fan|fan|pan
|fog|pil|fil|fil|pil
|port fee|—|—|paku|paku
|stamp|—|—|pira|pira
|net|pala|fala|fala|pala
The last two p-initial coastal forms in the 1700 column name institutions introduced by an inland trading office in 1620. Their form, meaning and historical setting support borrowing after the change. Late first attestation alone would be weaker: a small early archive can miss ordinary vocabulary.
# Test the direction
If the inland form contains a productive inland suffix that has no separate function on the coast, this is evidence for transmission toward the coast. A coastal pronunciation adapted to inland phonotactics would instead need careful interpretation. A third language could also have supplied both words. Distinguish evidence for contact from evidence for a particular donor.
English father and paternal illustrate why a single language can preserve different histories for related material. The inherited Germanic word and the learned word of Latin origin did not travel through all the same sound changes. Comparing their first consonants without their transmission histories would misrepresent the pattern.`,
      task:'A sixth word, coastal pima meaning mist, first appears in 1700 and has no inland counterpart in the surviving archive. Classify its status. Give two histories compatible with the record and specify what could distinguish them. Why would removing every initial p before testing the sound change bias the analysis?',
      key:'Pima is unresolved. It could be a late borrowing from a different source, or an older local form whose history requires a narrower environment or another change. A secure pre-1300 occurrence with the same sound and meaning would weaken a simple late-entry account. A dated donor form with additional distinctive correspondences would favor contact. Discarding all recalcitrant forms by definition would protect the proposed change from falsification.'
    },
    {
      id:'analogy', title:'When a paradigm changes the outcome',
      lead:'A sound change can make a paradigm less uniform. Later speakers can extend one stem across the paradigm without undoing the sound change everywhere.',
      text:`# File 4: a three-stage comparison
At stage II, t becomes d between vowels. The plural suffix is -a. At stage III no general sound change is independently documented. The last row is a word with no plural in this file.
|Meaning|Stage I|Stage II|Stage III
|leaf|pat / pata|pat / pada|pat / pata
|cloth|mit / mita|mit / mida|mid / mida
|stone|kan / kana|kan / kana|kan / kana
|water|lata|lada|lada
In leaf the singular pat can supply the stem of the new plural. The pattern kan : kana = pat : X gives pata. In cloth the plural stem mid- can instead supply a new singular. Both cases reduce alternation. This is analogical leveling. The direction cannot be read off the sound change alone.
# Distinguish extension from reversal
A reversal of intervocalic voicing would predict lata and mita at stage III. Neither is observed. A later rule changing every final t to d would incorrectly change pat. Referring to paradigm membership therefore makes predictions that the two simple sound rules do not.
An analogical extension can also create an alternation in a formerly uniform paradigm. Suppose speakers use pat : pada as a model at stage II and extend it to a newly borrowed singular sut. The prediction suda may coincide with a productive phonological rule. A loan ending in a different consonant or an independently dated loss of the rule can help distinguish the accounts.`,
      practice:[['Use the stage III leaf pattern to form the plural of a new singular lut. Enter the unsegmented form.','luta','Keep the singular stem unchanged.','The singular stem lut plus a gives luta.']],
      task:'Reconstruct the two proportional arguments for the stage III changes. A newly discovered stage III paradigm is sat / sada. Explain why it challenges an obligatory leveling rule but not the possibility of leveling elsewhere. What would you need to support an explanation based on frequency?',
      key:'For leaf, kan : kana = pat : pata. For cloth, kana : kan = mida : mid. The unchanged sat : sada pattern shows that alternation could persist. Rates of singular and plural use before leveling, drawn from comparable contexts across several lexical items, could test whether the more frequent cell tended to supply the base. The surviving outcome alone does not reveal earlier frequency.'
    },
    {
      id:'comparative', title:'Comparative workshop: reconstruct an inventory',
      lead:'A correspondence is a repeated relation among positions in related forms. It is not an instruction to choose whichever sound appears most often.',
      text:`# File 5: three varieties
Assume independent evidence that A, B and C are related. The rows are candidate cognate sets: groups of words proposed to descend from a common earlier word. For now align each initial consonant with the other initial consonants and each final vowel with the other final vowels. Treat all letters as sound symbols. The spelling sh below denotes one fricative.
|ID|Meaning|A|B|C
|1|leaf|pa|fa|pa
|2|stone|pi|fi|pi
|3|ash|pu|fu|pu
|4|path|ta|ta|ta
|5|tooth|ti|ti|shi
|6|bone|tu|tu|tu
|7|salt|mi|mi|mi
|8|skin|ma|ma|ma
|9|seed|si|si|si
|10|rain|sa|sa|sa
Write an asterisk before an unattested reconstructed form. For rows 1–3, *p with a change to f in B is economical. But *f with a change to p in a common ancestor of A and C could also require one event. Do not use the proposed sound history to assume a subgroup and then cite that same subgroup as independent proof of the sound history.
# Compare environments
The sets t : t : t and t : t : sh occur before different vowels in this file. A single *t with a change before i in C could account for both. Changing the place and manner of a consonant before a high front vowel is phonetically plausible. Only one root shows the proposed innovation, so this part needs replication. Row 9 prevents us from treating every fricative before i in C as the result of the same change.
A reconstruction is a hypothesis about earlier contrasts. The notation *p does not recover a recording of its exact release, timing or voice quality. A forward derivation for every row is a stronger test than a list of starred forms.`,
      task:'Write an 800-word reconstruction. Give the correspondence sets, proposed inventory, ten reconstructed forms and branch changes. Predict the reflexes of *tima and *pitu assuming the changes operate word-initially. Then consider a new set A tin, B tin, C shin. State what it confirms and what it leaves open. Keep this analysis for section 6.',
      key:'One analysis reconstructs *pa, *pi, *pu, *ta, *ti, *tu, *mi, *ma, *si and *sa. It needs initial *p, *t, *m, *s and the three vowels *a, *i, *u. B changes initial *p to f. C changes initial *t to sh before i. Predictions in A/B/C order are tima/tima/shima and pitu/fitu/pitu. The new set supplies a second root supporting the C change. It does not show whether medial t changes or prove that every original *ti survived as shi. A different reconstruction must explain the conditioned distribution and the retained s series.'
    },
    {
      id:'subgroups', title:'A tree is a claim about innovations',
      lead:'Two varieties keep the same old sound. Does that place them on a branch together? Only if something more than retention connects them.',
      text:`# Extend file 5
An independently established outside relative O preserves the ancestral state for the following features in this exercise. The historical direction comes from an earlier record as well as comparison. The last row is a trade expression first documented much later in neighboring B and C.
|Feature|O|A|B|C
|Initial consonant of leaf|p|p|f|p
|Plural ending|-na|-ri|-na|-ri
|Past of go|lum|dek|lum|dek
|Trade term|—|—|savo|savo
A and C retain p. That fact alone is compatible with any branching order in which B innovates independently. The new plural ending and the replacement past stem, however, are possible shared innovations. If both arose once and were transmitted vertically, they support a common A–C stage after separation from B. A replacement with no transparent connection to the present stem may be less likely to recur independently than a frequent phonetic change.
# Compare tree and wave accounts
A tree represents descent through branching. A wave model represents the spread of features across adjacent communities, possibly crossing branches. The late trade term could spread between B and C without changing their ancestry. A map boundary separating different forms is an isogloss. Several coincident boundaries can reflect a shared history, but a single social network may spread several forms together.
Counting rows can overstate support. If the new plural and past were both part of a single borrowed inflectional package, they would not be two independent histories. Ask which parts of the grammar changed together, when and in what contact setting.`,
      task:'Draw a rooted tree for A, B and C with O outside. Map the p change, both grammatical innovations and the later trade term. Revisit the alternative *f from section 5. What additional history does it now require? Explain why a majority vote among modern varieties is not equivalent to this analysis.',
      key:'A possible representation is (O,(B,(A,C))). Put p to f on B, the two grammatical innovations on the A–C branch and a later contact link between B and C. With ancestral p independently established, an *f stage for the ingroup requires a change to f followed by a return to p in A–C, rather than one change in B. The same number of modern p forms could have arisen by expansion of one branch. Descendants are not independent votes.'
    },
    {
      id:'internal', title:'Reconstruct from a single language',
      lead:'Without relatives or early records, an alternation may preserve evidence of a lost contrast. It cannot reveal every contrast that has disappeared.',
      text:`# File 6: a new system
The forms are modern. The second column gives bare nouns. The third contains a suffix -a. There is no evidence in this file for the voicing rule of section 4. Do not import it without testing it.
|Meaning|Bare|With -a
|roof|tak|taga
|bridge|lok|loga
|seed|pak|paka
|ridge|suk|suka
A proposed earlier system distinguishes stem-final *g in *tag and *log from *k in *pak and *suk. A change of final *g to k makes the bare forms converge, while the suffix protects the contrast. This is internal reconstruction: earlier differences are inferred from patterns inside one language.
# Compare with conditioned voicing
A general rule voicing every k between vowels would derive taga and loga from tak and lok. But it would also give paga and suga. The pair taga and paka is particularly useful because both have the local sequence a, consonant, a. A lexical class restriction could save the voicing account at the cost of stating which stems belong to that class.
An analysis of the modern grammar and an account of historical change are different claims. Speakers might store two forms per stem even if a sound change originally produced them. Conversely, a productive modern alternation may have developed through several historical steps.`,
      task:'A new bare noun mek is discovered without a suffixed form. List its possible earlier stems and predicted suffixed forms. A relative shows dag, log, pak, suk and meg in the same meanings and order, including the new noun last. What independent discrepancy remains? What can you infer about mek?',
      key:'Both *mek and *meg give modern mek; the possible suffix forms are meka and mega. The related final g supports *meg and therefore mega, provided the final correspondences apply. The first consonant of dag differs from t in tak. A single d : t example does not establish a regular initial correspondence. Track that discrepancy separately rather than silently treating the entire word as identical.'
    },
    {
      id:'regularity', title:'Regular sound change and lexical diffusion',
      lead:'A change affects every eligible sound in one account and spreads from word to word in another. What would an archive have to preserve to distinguish them?',
      text:`# Separate acoustic movement from lexical participation
A strict regularity hypothesis predicts that a sound change applies throughout its phonetic environment in the relevant speech community, barring interference such as later borrowing or analogy. A lexical diffusion account allows individual lexical items to enter a change at different times. A word count alone may conceal a gradual pronunciation change within every word.
File 7 gives the percentage of tokens classified as the newer variant under a fixed threshold. Each cell has 20 tokens. The four words have the same adjacent segments but differ in frequency and typical context.
|Word|1900|1930|1960
|A|0|95|100
|B|0|90|100
|C|0|10|100
|D|0|5|100
The overall rate in 1930 is 50%. The words do not look alike at that date. One explanation is lexical diffusion. Another is that A and B mostly occur in a style or speaker group that leads the change. A third is that all four have shifted by the same continuous amount but started at different distances from the threshold.
# Transmission and diffusion across communities
A child acquiring a local system can reproduce a complex pattern of constraints. Adult contact across communities may spread a salient outcome without every original conditioning factor. This distinction between transmission and diffusion motivates tests, not a rule that identifies anyone’s learning history from a single form. Compare the pattern of conditioning across communities, not only the overall rate.`,
      practice:[['How many tokens of the newer variant occur across all four words in 1930?','40','Each row contributes twenty tokens.','The counts are 19, 18, 2 and 1.']],
      task:'Write a 500-word methods critique. Compare the 1930 file with one where every word has ten new tokens out of twenty. Name a distribution of speakers that could create the original pattern without a word effect. Specify what continuous evidence would test the threshold explanation. Do not collect recordings.',
      key:'Both files have 40 of 80 new tokens, but the second lacks the large differences between words. If nearly all A and B tokens came from innovators and nearly all C and D tokens from conservative speakers, speaker composition alone could generate the contrast. Matched speakers, contexts and distributions of the original continuous measure at all three dates would help. A common shift with different baselines could produce different rates of crossing the cutoff.'
    },
    {
      id:'reanalysis', title:'From a path of travel to a future event',
      lead:'A construction can acquire a new analysis before its outward form changes. What kind of example would make the new analysis necessary?',
      text:`# Use a bridging context
English be going to illustrates how a motion expression and a prospective construction can overlap. “I am going to visit the archive” can describe purposeful travel or a plan. “The roof is going to collapse” does not normally report a roof traveling in order to collapse. This kind of inanimate subject supplies stronger evidence for a nonmotion interpretation than an ambiguous first-person example.
A proposed reanalysis changes the structure assigned to a string. A motion verb followed by a purpose phrase can be reinterpreted as part of a future-oriented marker followed by a predicate. Grammaticalization describes the development of more grammatical functions. Semantic change, a broader range of subjects and reduced pronunciation can accompany it. Their relative dates must be established rather than assumed.
# File 8: constructed analogue
In an unrelated invented language, va originally means walk. The construction va plus predicate has the following distribution. The archive contains no evidence about pronunciation.
|Date|Travel contexts|Ambiguous plans|Immobile subjects with predicted events
|1500|35|5|0
|1600|25|20|5
|1700|20|15|25
The earliest unambiguous prospective uses in this sample occur by 1600. Motion examples persist. Calling the new construction a replacement for all uses of walk would miss this coexistence.
A word can also change without developing a grammatical function. A term meaning a particular woven container might broaden to include containers of any material. That changes the set of referents. It need not create a new clause structure.`,
      task:'Compute the proportion of diagnostic nonmotion examples at each date. Explain why the ambiguous examples cannot all be counted as confirmed prospective uses. Compare semantic broadening with a syntactic reanalysis and propose evidence for increased morphological dependence of va.',
      key:'The proportions are 0/40, 5/50 and 25/60, or 0%, 10% and about 41.7%. The ambiguous examples are compatible with both analyses. A broadened motion verb might retain ordinary verbal inflection and argument structure. A new fixed position, loss of independent inflection or attachment to a predictable host would support a change in grammatical status. The table does not establish phonological reduction.'
    },
    {
      id:'prehistory', title:'How far can a reconstruction reach?',
      lead:'A proposed ancient relationship rests on a handful of similar short words. A proposed homeland rests on a reconstructed word for a tree. Each argument needs more than a plausible story.',
      text:`# The cost of searching widely
Suppose two artificial lists use ten equally likely initial consonants. If the initial sounds of unrelated words are independent, a preselected meaning has probability 1/10 of an exact initial match. Across 100 fixed meaning pairs the expected number is ten. If an analyst compares every word in one list with every word in the other, there are 10,000 comparisons and the expected number of initial matches is 1,000. The expectations follow by adding the probabilities. They are not estimates for actual languages.
Allowing several possible translations, loose sound equivalences and multiple neighboring languages creates more opportunities to find resemblances. Record rejected comparisons and state the matching criteria before inspecting the test data. Recurring correspondences in a reserved list and shared irregular morphology would be more informative than the best-looking pairs selected after a search.
# What a reconstructed word can tell us
The comparison of English father, Latin pater and Sanskrit pitar- belongs to a larger body of evidence for Indo-European inheritance. The recurrent relation between Germanic f and p elsewhere matters more than resemblance in one kinship term. The forms also differ in vowels and endings. A complete reconstruction must account for those differences, not just the first consonant.
A proposed Proto-Indo-European vocabulary for wheeled transport has implications for chronology only if the relevant forms are inherited at the proposed stage, the reconstructed meanings refer to that technology and independent archaeological dates are appropriate. Borrowing across early branches or a later shift from a more general meaning changes the inference. A reconstructed vocabulary does not identify a modern ethnicity, a single archaeological population or a precise homeland.`,
      task:'A proposed proto-word means pine in one branch, timber in a second and mast in a third. Give two possible earlier meanings with different implications for geography. Describe three independent checks before using the word to locate a homeland. Explain why absence of a reconstructed word for boats is not decisive evidence for an inland population.',
      key:'An earlier species name could have shifted to the material and then its use. A general word for wood could instead have narrowed locally to pine. Verify the sound correspondences and subgroup distribution, investigate borrowing and semantic history, and compare independently dated ecological ranges rather than only modern maps. Absence of a reconstruction could reflect lexical replacement, sparse records or failure to identify cognates. It does not establish lack of boats.'
    },
    {
      id:'exam', title:'Final dossier: reconstruct a lost conditioning vowel',
      lead:'A new family has two different final consonants where another variety has just one. Determine whether the distinction is older than the branch that preserves it today.',
      text:`# Independent file 9
A, B and C here are new labels, not the varieties in file 5. O is a related outside variety. For this exercise earlier records support using O as a conservative guide to the vowels and consonants shown. A and B share a newly formed irregular plural absent from O and C. Assume the words are inherited except where a separate contact history is supplied.
|ID|Meaning|O|A|B|C
|1|river|pati|bad|pad|pati
|2|ash|lati|lad|lad|lati
|3|ridge|pat|bat|pat|pat
|4|thread|pata|bada|pada|pata
|5|reed|anti|ant|ant|anti
|6|seed|tani|tan|tan|tani
|7|hill|puna|buna|puna|puna
|8|seal fee|—|pati|pati|—
The earliest records in A and B already show the outcomes in rows 1–7. Two centuries later a merchant register introduces row 8 with the spelling and pronunciation pati. An unrelated trading language has a documented word pati with the same specialized meaning before the register was compiled.
# Reserve before checking the model
Write predictions in A, B and C for *piti, *pant, *lata and *tati. A newly found entry with O mati has A mat, B mad and C mati. No independent contact evidence accompanies it. Preserve your predictions before discussing this discrepancy.`,
      task:`Write a 1,800–2,300 word historical argument. Reconstruct rows 1–7, state every change with its environment and draw a subgroup tree. Show two rival chronologies on every informative row and identify changes whose mutual order is unresolved. Explain why inherited *pat and *pati matter together. Give the reserved predictions and a separate accounting for rows 8 and the new mati set.
End with an audit: distinguish an observed correspondence from a reconstructed segment, a shared innovation from a shared retention, and a documented opportunity for borrowing from proof of direct transmission. Propose a new comparison for the unexplained entry without silently adding a word-specific rule.`,
      key:`# Reconstruction and chronology
A conservative reconstruction gives *pati, *lati, *pat, *pata, *anti, *tani and *puna. On a shared A–B branch, t becomes d between vowels, then word-final i disappears. A also changes initial p to b. C retains the listed forms. One possible tree is (O,(C,(A,B))). The independent plural innovation strengthens the case for an A–B grouping. The shared phonetic developments could otherwise be parallel or diffused.
Rows 1 and 2 require *pati to become padi then pad and *lati to become ladi then lad before the A-specific change is considered. Loss first gives pat and lat, with no voicing environment. Row 3 shows an original final t that remains voiceless. Row 4 shows voicing without loss. Row 5 protects t after n. Row 6 retains initial t. Row 7 tests initial p without the other environments. The initial change commutes with the other two in these strings. Its placement on a later branch follows the proposed tree, not an interaction of the rules.
# Reserved tests
In A/B/C order: bid/pid/piti, bant/pant/pant, lada/lada/lata and tad/tad/tati. Row 8 retains initial p in A, intervocalic t and final i. A late loan fits all three departures and the independent register. The evidence does not establish whether both borrowed directly or one passed it to the other.
The proposed history predicts mad in A as well as B for *mati. The A form mat is a genuine problem. Look for other stems with initial m and the same vowel pattern, other paradigm cells with an original final t, and independent witnesses to the transcription. A new conditioning rule requires new support. Do not mark the form as a loan merely because it fails.
# Review
Allow four points each for correspondence coverage, explicit chronology, subgroup argument, predictions and exception handling. Full credit requires giving the losing derivation and retaining at least one stated uncertainty. Revise the first unsupported inference rather than adjusting the final tree alone.`
    }
  ]
};

function chronologyLab() {
  const records = [['pati','pad'],['lati','lad'],['pata','pada'],['tani','tan'],['anta','anta'],['pat','pat']];
  const voice = word=>word.replace(/([aeiou])t(?=[aeiou])/g,'$1d');
  const lose = word=>word.replace(/i$/,'');
  return {
    html:`<figure id="chronologyLab"><figcaption>Test the two histories against file 2</figcaption>
      <label>First change <select><option>Intervocalic voicing</option><option>Final vowel loss</option></select></label>
      <div></div><p role="status"></p></figure>`,
    start(root) {
      const lab = root.querySelector('#chronologyLab');
      const order = lab.querySelector('select');
      function update() {
        const [first,second] = order.selectedIndex ? [lose,voice] : [voice,lose];
        const errors = [];
        const rows = records.map(([early,late])=>{
          const stage = first(early);
          const result = second(stage);
          if (result!==late) errors.push(early);
          return `|${early}|${stage}|${result}|${late}`;
        });
        lab.querySelector('div').innerHTML = reading(['|Early|After first|Predicted|Recorded',...rows].join('\n'));
        lab.querySelector('p').textContent = errors.length ? `Mismatches: ${errors.join(', ')}.` : 'All six predictions match. Which rows also match in the other order?';
      }
      order.onchange = update;
      update();
    }
  };
}
