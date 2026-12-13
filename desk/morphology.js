const morphologyModule = {
  id:'LING-104', title:'Morphology I',
  goal:'Explain how the structure of a word reflects its meaning and its role in a sentence. Then design a problem that another analyst could solve.',
  entry:'Start after the morphology chapter in Foundations. Use Phonology I for feature notation and rule ordering. The named-language examples below illustrate restricted patterns. The other datasets are invented. For each analysis, record one form that your rule must not produce.',
  sources:`<p>For terminology see Anderson et al., <a href="https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/part/5-morphology/">Essentials of Linguistics, chapter 5</a>, and Haspelmath and Sims, Understanding Morphology (2010). For glosses see the <a href="https://www.eva.mpg.de/lingua/resources/glossing-rules.php">Leipzig Glossing Rules</a>.</p>
  <p>Language references: Zamenhof, Fundamento de Esperanto, Gramatiko; Göksel and Kerslake, Turkish: A Comprehensive Grammar (2005); Mohamed, Modern Swahili Grammar (2001); Durrell, Hammer’s German Grammar and Usage; RAE and ASALE, Nueva gramática de la lengua española (2009), chapter 16; Allan, Holmes and Lundskær-Nielsen, Danish: A Comprehensive Grammar (1995).</p>
  <p>For alignment see Dixon, Ergativity (1994). For the theoretical proposal in section 9 see Halle and Marantz (1993), Distributed Morphology and the Pieces of Inflection. These readings are optional. The activities are original, not UCSC assignments.</p>`,
  units:[
    {
      id:'order', title:'Finding structure inside a word',
      lead:'If you know what a word means, it is easy to draw plausible boundaries. The harder test is whether those boundaries predict other words.',
      text:`# A controlled comparison
Consider these Esperanto forms. The English translations describe uses in ordinary affirmative clauses. The labels subject and object identify positions in the examples, not definitions of case.
|Subject|Direct object|Meaning
|libro|libron|book
|libroj|librojn|books
|libreto|libreton|booklet
|libretoj|libretojn|booklets
|domo|domon|house
|domoj|domojn|houses
Start with a pair that differs in one respect. Libro and libron identify a final n in the object form. Compare libroj and librojn. The plural retains j before n. Now compare across roots: dom-o-j-n contains the same sequence. It would be possible to store four endings o, on, oj and ojn. The internal regularity of the endings gives a reason to factor them.
# A base is relative to an operation
The root libr- supplies the lexical core. The diminutive -et- changes the kind of object described. The noun ending -o follows that material. Number and case follow the noun ending. A base is whatever an operation takes as input. Libr- is the base for the diminutive. Libreto is the base for the plural. Both statements can be true.
In a gloss, put one label under each segment. For libr-et-o-j-n write book-DIM-N-PL-ACC. DIM means diminutive, N noun, PL plural and ACC accusative. A hyphen marks an internal boundary. The capitals identify grammatical functions, not sounds. The absence of an extra singular ending does not independently establish an invisible singular segment.
# Inflection and derivation
Different number and case values give forms of the same lexeme, an abstract vocabulary item. Derivation can give a new lexeme, even when it does not change the category. A booklet is still a noun. Compare English teacher, where the derivational ending changes a verb into a noun. A category change is useful evidence for derivation but cannot define it.`,
      practice:[['Write the Esperanto direct object “little houses”, with hyphens between all five parts.','dom-et-o-j-n','Start with dom and place the diminutive inside the noun ending.','Case follows number. The noun ending follows the diminutive.']],
      task:'In Esperanto bona means “good”, and bonaj libroj means “good books” in subject position. A direct object can be bonajn librojn. Segment both words. Replace books with little houses. Does the adjective carry a diminutive? Describe the evidence for agreement rather than two separate plural referents.',
      key:'Bon-a-j-n dom-et-o-j-n. The adjective ending is -a and the noun ending -o. Both words bear the plural and accusative markers. The diminutive is confined to the noun. One phrase denotes a single set of objects. To test agreement, vary number and case independently and check the adjective in all four combinations. Matching in one phrase alone would be weak evidence.'
    },
    {
      id:'harmony', title:'Predicting Turkish suffix vowels',
      lead:'A Turkish noun can select one of two plural vowels and one of four accusative vowels. What information passes from one suffix to the next?',
      text:`# The last vowel matters
The following nouns have consonant-final stems. The accusative forms suit a specific direct object. The letters ı and i represent different vowels. Turkish ı is high, back and unrounded. The front rounded vowels are ö and ü.
|Stem|Plural|Accusative|Plural accusative
|dal branch|dallar|dalı|dalları
|ev house|evler|evi|evleri
|yol road|yollar|yolu|yolları
|gül rose|güller|gülü|gülleri
Compare dal and yol. Both take -lar, yet their singular accusatives differ. Ev and gül both take -ler, but again the accusatives differ. The plural copies backness, not rounding. The high accusative vowel copies both. Uppercase A in -lAr abbreviates a choice of a or e. Uppercase I abbreviates ı, i, u or ü. These are not extra Turkish letters.
# Derive a form one operation at a time
Start from gül. The front vowel selects -ler. The last vowel of güller is now e. It is front and unrounded, so the accusative is i, giving gülleri. A rule that always consulted the root would wrongly predict güllerü. On ev the two algorithms make the same prediction. Rounded roots are the informative cases.
The regular spelling classes are back unrounded a, ı; front unrounded e, i; back rounded o, u; front rounded ö, ü. Restrict the rule here to regular stems. Loanwords and consonant alternations require additional evidence.`,
      practice:[['Give the accusative of göz “eye” without hyphens.','gözü','The high vowel must be front and rounded.','The stem vowel ö selects ü.'],['Give the plural accusative of göz.','gözleri','Recalculate rounding after the plural.','The plural e makes the next vowel unrounded.']],
      task:'An analyst treats -ları and -leri as indivisible plural accusative endings. Show why this fits the table. Now consider yol-lar-ım “my roads” and yol-lar-ım-ı “my roads” as an object. What changes when possession intervenes? Does this prove that no fused endings exist anywhere in Turkish?',
      key:'The four plural object forms all end in one of those strings. In yollarımı, plural -lar and accusative -ı occur on opposite sides of possessive -ım. Separate positions account for both the adjacent and interrupted cases. A fused analysis would need another strategy for the interrupted pattern. The evidence concerns these particular endings, not every part of the language.'
    },
    {
      id:'scope', title:'Order, scope and compound structure',
      lead:'A list of pieces tells us what is present. A structure tells us which pieces combine first.',
      text:`# Mapping structure onto order
Turkish ev-ler-im-de means “in my houses”. The sequence is house-PL-1SG.POSS-LOC, where POSS marks a possessor and LOC locative case. The number of houses and the number of owners are different variables. Ev-im-de is “in my house”. Ev-ler-imiz-de is “in our houses”. In these examples the case ending takes the entire possessed nominal as its base.
A language with long sequences of readily identifiable endings is often called agglutinative. That description concerns how transparently functions map onto forms. It does not imply that each grammatical feature gets a segment: the ending -imiz expresses first person and plural possessor together. Nor does it guarantee a single analysis of every long string.
# Test two structures with the same order
English unlockable can mean capable of being unlocked or impossible to lock. In the first reading the verb unlock supplies the base for -able. In the second, the negative prefix attaches to the adjective lockable. Write [[un-lock]-able] versus [un-[lock-able]]. The prefixes differ in function: one reverses an action and the other negates a property.
A compound combines lexical bases. A stone wall is a kind of wall, not a kind of stone. Wall is the semantic head under that reading. English plural marking on walls also identifies the right-hand member as important. In a redwood table, redwood is itself complex. Spacing alone is a poor guide to how many lexical bases are present.
# Look for an interpretation that rules out one structure
Consider a lock with no keyhole that cannot be locked at all. It may satisfy the negative reading without ever being in a state that someone could unlock. A context that makes both readings plausible is a poor diagnostic. Similar logic applies to morphology in unfamiliar languages: vary the meaning of one operator while keeping the others fixed.`,
      task:'Give two bracketings of English small animal hospital. Describe a hospital compatible with each but not the other. Then segment ev-imiz-de and ev-ler-im-de. Which contrast in the English translations is not a contrast in the number of houses? Design the missing fourth member of the Turkish comparison using ev-im-de as the first.',
      key:'[small [animal hospital]] can be a tiny clinic for elephants. [[small animal] hospital] can be a large hospital for hamsters. Ev-imiz-de is “in our house” and ev-ler-im-de “in my houses”. Owner number and house number vary independently. Alongside ev-im-de, ev-imiz-de and ev-ler-im-de, include ev-ler-imiz-de “in our houses”.'
    },
    {
      id:'classes', title:'Noun classes and agreement',
      lead:'Swahili uses several different singular and plural pairings. A prefix that identifies a noun class need not look like the agreement it controls.',
      text:`# Read across the phrase
Each row gives a noun, an adjective meaning good and a verb meaning fell. The hyphens show an analysis. The verb contains a subject marker, past -li- and the base anguka. Use these examples to identify agreement patterns, not as a complete description of Swahili.
|Noun|Adjective|Verb
|m-toto child|m-zuri|a-li-anguka
|wa-toto children|wa-zuri|wa-li-anguka
|m-ti tree|m-zuri|u-li-anguka
|mi-ti trees|mi-zuri|i-li-anguka
|ki-tabu book|ki-zuri|ki-li-anguka
|vi-tabu books|vi-zuri|vi-li-anguka
The two singular nouns beginning with m- look alike on the adjective too. Their verbs distinguish a- from u-. Their plurals also differ. If you grouped nouns solely by the first visible prefix, you would miss a contrast that matters elsewhere in the sentence.
# Controller and target
The noun phrase supplies values that other words reflect. We call the source the controller and the word displaying agreement a target. A controller can affect several targets. Represent the three pairings by the conventional classes 1/2, 3/4 and 7/8 respectively. The numbers name agreement patterns, not quantities. Class 7 does not mean seven objects.
A classifier based on meaning might assign humans to the first pairing and plants to the second. That fits two examples but predicts very little about other words. In Swahili, animate nouns can take human agreement despite their noun prefixes. Do not treat class, shape and animacy as interchangeable observations.`,
      practice:[['Supply the whole past verb “fell” after mi-ti. Omit hyphens.','ilianguka','Read the verb column, not the noun prefix.','The subject marker is i-, followed by -li- and anguka.']],
      task:'A new inanimate noun m-lima “mountain” has plural mi-lima. Predict the adjective “good” and the past verb “fell” in each number using the table. If you had only the singular adjective, which classification would remain ambiguous? Give a principled reason to test verbs rather than collect more adjectives of the same type.',
      key:'By the 3/4 pairing expect m-zuri and u-li-anguka in the singular, mi-zuri and i-li-anguka in the plural. In this sample m-zuri alone is compatible with classes 1 and 3. The verbal target makes a distinction that this adjective does not. Additional tokens of an uninformative target need not resolve a structural ambiguity.'
    },
    {
      id:'alignment', title:'Alignment changes across constructions',
      lead:'Before calling a prefix a subject marker, compare a one-participant clause with both participants of a two-participant clause.',
      text:`# Define roles independently of the markers
S is the sole argument of an intransitive predicate. A is the more agent-like argument of a canonical transitive predicate and P the more patient-like one. An accusative pattern groups S with A against P. An ergative pattern groups S with P against A. These are labels for a particular diagnostic, not predictions about every construction.
# A constructed paradigm
The following forms belong to an invented language. The symbols PF and IP stand for perfective and imperfective aspect. Perfective presents an event as a bounded whole. Imperfective presents an internal view. Neither label alone specifies past or present time.
|Meaning|PF|IP
|I run|na-lum-ka|mi-lum-ti
|you run|ta-lum-ka|si-lum-ti
|I see you|mi-ta-pel-ka|mi-ta-pel-ti
|you see me|si-na-pel-ka|si-na-pel-ti
Start with the transitive rows. When I am A the first prefix is mi-. When I am P the second prefix is na-. Now inspect S. Perfective uses na-, the marker shared with P. Imperfective uses mi-, the marker shared with A. The second person gives an independent replication within the system. The split affects the intransitive series even though the transitive series is stable.
# Limits of the inference
The person markers show one alignment pattern. We have not seen independent noun phrases, case suffixes or syntactic evidence about which arguments can be omitted. A language may group S with P in agreement and S with A in a different construction. The example is not a transcription of Chamorro or any other named language.`,
      task:'Add a third person with A marker ru- and P marker ko-. Give all forms for “she runs”, “I see her” and “she sees you” in both aspects. Then propose an alternative in which the choice of S marker depends on the verb rather than aspect. Explain how to test that proposal with a second verb.',
      key:'Ko-lum-ka and ru-lum-ti; mi-ko-pel-ka and mi-ko-pel-ti; ru-ta-pel-ka and ru-ta-pel-ti. A fixed lexical choice alone fails because lum changes within its own paradigm. A narrower rival says only lum alternates while other intransitives select a fixed series. Compare the same person on another intransitive stem in both aspects. A verb observed only in one aspect cannot decide the issue.'
    },
    {
      id:'syncretism', title:'Syncretism and the evidence for case',
      lead:'If a determiner does not change between two grammatical contexts, do those contexts require the same case? German provides a way to test that inference.',
      text:`# One form, several cells
A paradigm is an array of forms indexed by grammatical properties. Syncretism occurs when one form serves several distinct cells. Consider the German definite article in three cases. Gender columns refer to singular nouns. Plural articles here do not distinguish the three genders.
|Case|Masc.|Fem.|Neut.|Plural
|Nominative|der|die|das|die
|Accusative|den|die|das|die
|Dative|dem|der|dem|den
In Die Frau sieht den Mann, “the woman sees the man”, die Frau is nominative and den Mann accusative. Reverse the roles: Der Mann sieht die Frau. The masculine article changes. The feminine article stays die. The absence of a visible change on Frau does not remove the syntactic distinction.
# Diagnose a cell using another word
The preposition mit “with” takes the dative in these uses. Mit der Frau contains der, which also occurs with masculine nominatives. Gender and case together select a form. The string der on its own cannot specify both. Mit den Kindern additionally shows a plural dative ending on the noun. Several words may provide evidence about one case assignment.
# Ambiguity is not the same as absence
Die Mutter besucht die Tochter can have either noun phrase as subject in appropriate contexts. Both nouns are feminine singular and the verb does not distinguish them. A subject-first reading may be preferred, but a preference cannot identify the case in every context. Replace one phrase with a masculine singular phrase to make the contrast visible.`,
      task:'List every cell for den and die in the table. Give two German sentences starting with the mother and using the son (der Sohn) as the second noun phrase, with besucht “visits”. Use the article to switch who visits whom. Explain what would happen if both participants were plural.',
      key:'Den serves masculine singular accusative and plural dative. Die serves feminine singular nominative and accusative plus plural nominative and accusative. Die Mutter besucht den Sohn has the mother visiting. Die Mutter besucht der Sohn allows an object-first reading with the son visiting the mother. The latter needs a suitable discourse context. With two plurals, both articles are die and a plural verb agrees with either possible subject.'
    },
    {
      id:'clitics', title:'Pronouns between words and affixes',
      lead:'In Spanish, a pronoun interpreted as the object of an infinitive may appear next to a finite verb. Separate the word it attaches to from the predicate that assigns its role.',
      text:`# Compare two placements
In Lo quiero leer and Quiero leerlo, the meaning can be “I want to read it”. The masculine singular object pronoun lo refers to what is read. In the first version it precedes the finite verb quiero. In the second it attaches after the infinitive leer. The spelling changes, but neither spelling by itself proves a syntactic analysis.
A clitic depends prosodically on a host. Its choice of host and placement can reflect a larger syntactic domain than the selection of a typical derivational ending. The term clitic climbing describes the higher placement without settling whether movement is the best analysis. The example does not license climbing with every finite verb.
# A cluster has internal order
Me lo quiere dar and Quiere dármelo can both mean “he or she wants to give it to me”. Me marks the recipient and lo the theme, the thing given. Both precede the finite verb or both follow the infinitive. Within the cluster the recipient precedes the theme in either position. In the lower form the written accent maintains the stressed syllable.
Compare Le doy el libro “I give him or her the book” with Se lo doy “I give it to him or her”. Before lo, the third-person dative clitic appears as se instead of le. This se need not be reflexive. The change illustrates context-sensitive realization: the form of one item depends on another.
# Separate diagnostics
Record which predicate supplies the semantic role, which word hosts the pronoun, which side it occupies and whether the cluster moves together. If a proposed account merely lists positions, check whether it also predicts which combinations are excluded.`,
      task:'Use quiero dar “I want to give” with a third-person recipient and a masculine singular theme. Derive the two placements illustrated here. Explain why le lo quiero dar and lo quiero darle are not predicted by the sample grammar. What remains ambiguous in se?',
      key:'Se lo quiero dar and Quiero dárselo. The first rejected candidate fails the le-to-se alternation. The second splits the cluster. The sample does not identify recipient gender or number from se. These are claims about the simple clusters under discussion, not every possible sequence of Spanish pronouns.'
    },
    {
      id:'possessors', title:'Problem set: agreement and possession',
      lead:'The same prefix occurs on a noun and a verb. Decide whether it has a shared function or merely a shared sound.',
      text:`# A second constructed system
Treat all forms as complete words. There is no aspect split here. Hyphens have been omitted. Kin terms in this sample occur only in possessed forms. The sample is fictional and makes no claim about Tzotzil vocabulary.
|Form|Meaning
|kital|I arrive
|satal|you arrive
|otal|she arrives
|nusamir|I greet you
|takimir|you greet me
|rukimir|she greets me
|nuomir|I greet her
|nupa|my aunt
|tapa|your aunt
|rupa|her aunt
|numek|my sibling
|rumek|her sibling
|lom|basket
|nuilom|my basket
|tailom|your basket
# Reasoning from gaps
Compare nupa and numek with nuilom. One account inserts a linking vowel i for alienable possessions, things that are not inherently relational. A second account assigns two stem forms to basket. A third might insert i after certain possessors. Compare across persons before adopting the third option. You need additional nouns to choose between the first two.
Shared forms can motivate a common morphological series without proving a common syntactic structure. If a language marks possessors and A alike, call that a fact about the markers. The conclusion that possessors are literally agents requires independent evidence.`,
      practice:[['Predict “you greet her” without boundaries.','taomir','Use the A series first, then the P series.','Your A marker is ta-, her P marker is o-, and mir is the predicate.']],
      task:'Write a 700–900 word analysis. Segment all forms and provide a person table for S, A, P and possessor. Classify the alignment. Predict “she greets you”, “your sibling” and “her basket”. Give two explanations for the i and a test using a new noun. Would absence of unpossessed pa from this list justify marking it ungrammatical? Include one counteranalysis of the shared A and possessor series.',
      key:`The stems are tal, mir, pa, mek and lom. S and P use ki-, sa-, o- for first, second and third person respectively. A and possessors use nu-, ta-, ru-. The transitive order is A-P-mir. In order the verbal rows are ki-tal, sa-tal, o-tal, nu-sa-mir, ta-ki-mir, ru-ki-mir, nu-o-mir. The nominal rows are nu-pa, ta-pa, ru-pa, nu-mek, ru-mek, lom, nu-i-lom, ta-i-lom. This is ergative alignment in verbal marking. Predictions: rusamir, tamek, ruilom.
A general linker on nonkin possessions predicts i with a new object noun. A basket-specific possessed stem ilom need not. Control initial sound by testing another l-initial noun and a differently shaped one. Unattested bare pa is a gap, not a rejection. Homophonous series in separate verbal and nominal systems fit the data too. Shared irregular alternations would give a stronger reason to unite them.
Check segmentation against every row. Revise if you identified S by English word order alone, treated i as first person despite tailom, or assumed a general rule from the single basket stem.`
    },
    {
      id:'realization', title:'From grammatical features to forms',
      lead:'A theory of morphology must say when a grammatical distinction gets a pronunciation. One proposal builds the structure first and supplies forms later.',
      text:`# Compare two architectures
An account based on stored words might list went as the past of go and build walked by adding a regular ending. In Distributed Morphology, a syntactic structure can contain an abstract root, a category and grammatical features before all their sounds have been chosen. Late insertion supplies pronunciations at designated positions. This proposal makes the relation between structure and realization explicit. It does not remove the need to describe irregular items.
# A small competition
Consider an invented determiner with these entries. The notation ↔ means “can be pronounced as”. Only features stated in an entry must match. When several entries fit, choose the one matching the most specific compatible description here.
|Entry|Condition
|ri|plural and dative
|ra|plural
|tu|dative
|a|no condition
For a plural dative, all four entries are compatible. Ri wins because its condition includes the requirements of both ra and tu. For a singular dative, both plural entries are incompatible, leaving tu and the default a. Tu wins. The default needs no explicit list of every context where more specific entries fail.
# Find an unresolved competition
Remove ri. In the plural dative both ra and tu fit. Neither condition contains the other. A subset relation alone cannot choose the winner. You could specify priority, revise the feature representation or add a dedicated entry. These are different hypotheses. A rule that always chooses the first item printed in a table silently introduces an extra convention.
# One position or two?
An alternative places number and case on separate terminals, each with its own pronunciation. If plural gives ra and dative gives tu, a simple combination predicts ratu. A single form ri needs another mechanism, for example fusion of two positions before insertion. A table with one exponent per cell does not by itself tell you how many positions the syntax built.`,
      practice:[['With all four entries, which form realizes a plural nominative?','ra','The dative requirement cannot match.','The plural entry outranks the default.']],
      task:'Write out all six combinations of singular or plural with nominative, accusative or dative. Add an accusative entry ko. Which cell is now unresolved? Give two explicit resolutions and show a cell they leave unchanged. Explain what evidence could support a two-position account.',
      key:'Originally singular a, a, tu and plural ra, ra, ri in the stated case order. Adding ko gives singular accusative ko. Plural accusative matches ra and ko with incomparable conditions. Rank case above number to get ko or add a specific plural accusative form, say ke. Both leave plural dative ri under the more-specific-first convention. Independent number and case segments that recur on either side of intervening material would support separate positions.'
    },
    {
      id:'definite', title:'What selects a definite form?',
      lead:'Danish can express definiteness after a noun or before an adjective. The difference is not just a choice between two pronunciations of the same string.',
      text:`# Compare noun phrases
|Indefinite|Definite|Meaning
|en bil|bilen|car
|et hus|huset|house
|en stor bil|den store bil|big car
|et stort hus|det store hus|big house
In the simple singular phrases, common gender bil takes -en and neuter hus takes -et. With an attributive adjective, the definite element appears before the adjective as den or det. The noun in these modified examples lacks the suffix. The adjective also has a definite form store. These are ordinary descriptive uses, not a survey of demonstratives or special names.
# Change one property at a time
The contrast bilen versus det store hus changes gender, stem and modification together. Bilen versus den store bil keeps the stem and gender constant. Repeat the comparison on hus. The parallel alternation suggests a role for structure rather than an exceptional instruction tied to bil.
A descriptive rule could choose a suffix when a noun stands alone and a free form when a prenominal adjective occurs. Another theory could posit one definite position and allow the noun to combine with it only across a sufficiently local relation. The second theory needs a precise definition of locality. Does any intervening word block combination? Does a phrase after the noun count?
# Use a discriminating example
Bilen i garagen means “the car in the garage”. The phrase after the noun modifies the referent, yet the noun keeps its suffix. This example rejects a rule saying any modification requires the free form. It does not distinguish a rule specific to prenominal adjectives from one sensitive to structural intervention.`,
      task:'Analyze “the big house in the garage” as a formal combination of the given phrases, regardless of plausibility. Compare it with “the house in the garage”. Identify every visible definiteness-related change in the main noun phrase. Explain why the two gender pairs are not enough to prove a movement analysis.',
      key:'Det store hus i garagen versus huset i garagen. The modified head lacks -et, the free form det appears and the adjective has store rather than indefinite stort. The postnominal phrase stays fixed. A stored construction for adjective phrases predicts the same observed forms without moving anything. Further structural environments would need to separate its predictions from those of the movement account.'
    },
    {
      id:'design', title:'Final project: design a morphology problem',
      lead:'A good problem lets the reader discover why a tempting generalization fails. Its solution must account for more than the examples that inspired it.',
      text:`# Audit a draft before writing your own
A draft presents lum “boat”, lumak “boats”, ser “gate” and serik “gates”. Its key says the plural vowel copies the backness of the stem vowel. Another learner says that stems ending in m select ak and stems ending in r select ik. Both solutions fit. The original problem confounds vowel class with final consonant.
Add sum “tree” with sumak. This increases the number of examples but still leaves both accounts alive. Add lem “cloud” with lemik instead. Now the consonant account fails. A stronger design adds a back-vowel r stem too. Crossing the factors matters more than simply enlarging the list.
# Make the answer recoverable
Give each proposed morpheme at least two opportunities to occur where practical. To demonstrate an order restriction, include combinations, not just individual endings. To establish a zero contrast, show the same stem in contrasting contexts. To demonstrate agreement, vary a controller while retaining a target. Keep a separate list of what the evidence leaves unresolved.
Use original constructed data. Do not present invented forms as records of a named community. If you discuss a real pattern, cite a grammar and explain exactly how the exercise simplifies or departs from it.`,
      task:`Produce two documents in your response. First, a student handout with 16–24 labelled forms, one worked gloss, four withheld predictions and a question about a rival analysis. Include two interacting phenomena from this course. Second, write instructor notes with a full segmentation, an explicit grammar, derivations for the withheld forms, a counterexample to the rival and one ambiguity that survives.
Before opening the model, remove the best counterexample. Explain how that changes the problem. Restore it and write a revision note. Do not count a constructed paradigm as evidence about a real language.`,
      key:`# A model design
Use four stems: lum boat, lem cloud, sur net, ser gate. Present the four bare forms and these twelve translations in mixed order. Plurals: lumak, lemik, surak, serik. Singular objects: lumn, lemn, surn, sern. Plural objects: lumakn, lemikn, surakn, serikn. Give one gloss, lum-ak-n boat-PL-ACC. Supply two more bare stems, sum tree and ner bird, and request the plural and plural object of each.
# Instructor notes
Choose ak after u and ik after e in this sample. Add n outside number for objects. Predictions: sum-ak, sum-ak-n, ner-ik, ner-ik-n. Both final consonants occur with both plural vowels. Removing lem alone does not rescue the m/r account because sur and ser still conflict. Remove both crossed paradigms lem and sur and it becomes viable. The data do not decide whether other back vowels select ak. A separate plural-object ending could still be listed. A possession marker between plural and case would make the separate-position analysis more attractive.
# Self-assessment
Award up to four points each for recoverable contrasts, natural controls, coverage of all forms, independent predictions and a candid account of ambiguity. Give four only if a reader could reproduce the step without private knowledge of your invented language. For each criterion below three, change the handout or key and document why. The score guides revision, not certification.`
    }
  ]
};
