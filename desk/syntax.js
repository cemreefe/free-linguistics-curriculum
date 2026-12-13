const syntaxModule = {
  id:'LING-105', title:'Syntax I',
  goal:'Build a grammar that accounts for a set of sentences. Show how a change in structure can change an interpretation or rule out a prediction.',
  entry:'Review chapters 5 and 6 of Foundations. Use the tree editor in section 3 to test your notation. Sections 5 and 11 are written assessments. This course uses one introductory analysis of English. Distinguish the predictions of that analysis from judgments about your own variety.',
  sources:`<p>For a second account of constituency, movement and argument structure see Anderson et al., <a href="https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/part/6-syntax/">Essentials of Linguistics, chapter 6</a>. For more problems see Carnie, Syntax: A Generative Introduction, 4th ed. (2021). For comparisons with a descriptive analysis see Huddleston and Pullum, The Cambridge Grammar of the English Language (2002), chapters 4, 11 and 16.</p>
  <p>The examples and assessments are original. The teaching order is specific to this workbook. S and NP below are deliberately simple labels. Later analyses may use TP for a tensed clause and DP for a phrase headed by a determiner.</p>`,
  units:[
    {
      id:'classes', title:'Distribution and grammatical function',
      lead:'In The cooks cook, two forms of the same apparent word occupy different positions. How would you classify them without referring to food?',
      text:`# Distribution over meaning
A category is a class of expressions that can occur in similar environments. Try the frame The ___ resigned. Cooks, director and committee all fit in suitable contexts. The frame They will ___ admits cook, resign and wait. Some strings fit both frames. That is evidence about their uses in those frames, not a reason to collapse the categories.
Use several independent tests. A regular count noun can contrast singular with plural. A verb can occur after a modal such as will and can have a past form. The final s in The cook cooks marks agreement on the verb. The s in The cooks cook marks plural number on the noun. The endings are not interchangeable. Compare The cook will cook, where the modal prevents agreement marking on the following verb.
# From category to function
A noun phrase (NP) is a unit organized around a noun in the convention used here. In The new cook greeted the director, both the new cook and the director are NPs. The first functions as subject and the second as object. In The director greeted the new cook their functions reverse. The category label alone does not predict who greeted whom.
# A control for judgments
Compare The chef admires the idea with The idea admires the chef. The second is hard to interpret literally because an idea is unlikely to have attitudes. Yet its agreement and phrase order are ordinary. A story in which ideas speak makes it easier to interpret. By contrast, in the variety under discussion, The chef will admires the idea remains problematic even in that story. An asterisk before a sentence marks a judgment under a specified interpretation and variety. It does not mean the sentence is false.`,
      task:'Classify each use of light in The light failed, They light candles and A light suitcase fell. Give two tests for each. Then compare The old cook left and The old cook rice. Identify a reading of the second in which cook is a verb. Explain how a reader could initially choose the wrong category.',
      key:'The light can alternate with the lights and occurs as subject. In They light candles, light can follow will and alternate with lit. In a light suitcase it modifies a noun and permits very light or lighter on the weight reading. In The old cook rice, the old can denote older people and cook is a plural-subject verb. In The old cook left, old modifies the noun cook. The same early string supports two partial analyses. A delay in finding the second one need not imply a grammatical defect.'
    },
    {
      id:'tests', title:'Constituency as a hypothesis',
      lead:'A constituent is the material below a single node in a phrase marker. We cannot see the nodes in a recording. We must infer them from patterns of behavior.',
      text:`# Converging tests
Start with Mira placed the small vase on a shelf. Replace the small vase with it: Mira placed it on a shelf. Ask What did Mira place on a shelf? The small vase is a natural answer. In a contrastive context we can also say The small vase, Mira placed on a shelf, but the large one she kept. Three different operations target the same span.
The tests license an inference to a grouping. They do not all identify the same category. A fragment answer can be a place phrase, a noun phrase or something larger. A pronoun replacement usually gives more information about the kind of expression replaced. Always state precisely which material disappeared and which remained.
# Interpret a failed test
Try substituting it for on a shelf. The result Mira placed the small vase it is poor for the intended location. Substitution with there works. A failed replacement may show a mismatch between the type of substitute and the target, not an absence of structure. English fronting is also sensitive to discourse: an isolated example can sound forced until a contrast is supplied.
# Coordination needs a control
The phrase the small vase and the wooden bowl provides evidence for two possible NP conjuncts. But compare Mira ordered tea and Jo coffee. The second stretch appears without an audible verb. Analyses that allow omitted material can explain why apparent conjuncts sometimes look unlike ordinary phrases. One coordination example cannot settle every disputed boundary.`,
      practice:[['In Mira placed it there, which exact words of the original sentence does there replace?','on a shelf','Include the preposition.','The substitute expresses the whole location.']],
      task:'Analyze The guide described the path near the lake. Test the path near the lake as one constituent and the path as a smaller object. Give a context for each. Explain why replacing the object can accidentally change your interpretation of the location.',
      key:'If there are several paths, Which path did the guide describe? can elicit The path near the lake. The guide described it can retain that referent. If there is one path and two possible lecture sites, The guide described it near the lake can locate the description. Removing a modifier can force the listener to recover another referent or attach the surviving phrase to the event. The two judgments need not concern a single tree.'
    },
    {
      id:'trees', title:'Writing and reading trees',
      lead:'A tree is a set of commitments. Every branch specifies a grouping. Every pair of sister nodes states which units combine directly.',
      text:`# A small grammar
The left side of a rule names a parent. The right side lists its immediate children in order. A vertical bar in ordinary rule notation separates alternatives. Here each alternative gets its own row. S means sentence, VP verb phrase, PP preposition phrase, D determiner, N noun, V verb and P preposition.
|Parent|Children|Example yield
|S|NP VP|the dogs chased a cat
|NP|D N|a cat
|NP|NP PP|a cat in the yard
|VP|V NP|chased a cat
|VP|VP PP|chased a cat in the yard
|PP|P NP|in the yard
The yield of a node is the sequence of words below it, read left to right. A node dominates everything below it. Two nodes with the same immediate parent are sisters. In [NP [D a] [N cat]], D and N are sisters. Neither dominates the other. The letters NP label the group and do not contribute a word to the yield.
# Turn a bracket into a branch
Open a bracket at the beginning of a constituent and close it after the last child. The example in the editor attaches in the yard inside the object NP. Find that NP and its two children. To attach the PP to VP instead, place a VP bracket around chased a cat and make that VP a sister of PP inside the larger VP. The words must stay in the same order.
The editor checks this exercise’s six rules and tiny lexicon, not the grammar of English. A rejection means the proposed tree violates that model. It cannot decide which reading a speaker intended. Copy the bracketed versions into your response to include them in your exported work.`,
      lab:syntaxTreeLab(),
      task:'Supply both trees. List the yield of every VP in each. Which tree has a node whose yield is exactly a cat in the yard? In which tree can a cat alone also be an NP? Explain why the last question is a weak diagnostic.',
      key:`Object attachment: [S [NP [D the] [N dogs]] [VP [V chased] [NP [NP [D a] [N cat]] [PP [P in] [NP [D the] [N yard]]]]]]. One VP covers chased a cat in the yard.
Event attachment: [S [NP [D the] [N dogs]] [VP [VP [V chased] [NP [D a] [N cat]]] [PP [P in] [NP [D the] [N yard]]]]]. The lower VP covers chased a cat and the larger VP covers chased a cat in the yard. Only the first tree contains the entire string a cat in the yard as an NP. Both contain the smaller NP a cat under these rules. Testing only that smaller span cannot choose between them.`
    },
    {
      id:'selection', title:'Selection and argument structure',
      lead:'A grammar that permits a verb followed by any number of phrases will generate the sentences we want. It will also predict many combinations that fail.',
      text:`# What the verb requires
Compare Mina slept, Mina admired the statue and Mina put the statue on a cart. For the ordinary placement sense, Mina put the statue sounds incomplete outside a special context. Mina admired the statue on a cart does not require a location. If we treat every PP as optional, we miss the difference.
A subcategorization frame records the kinds of complements a head permits or requires. In this fragment sleep takes no object, admire takes an NP and put takes an NP plus a location. A PP can express the location, but so can there. A rule requiring a preposition specifically would exclude Mina put it there. We can use a broader locative category or allow several realizations of one requirement.
# Optional does not mean unrelated
Mina ate and Mina ate a pear both work. The object is optional, yet it represents the thing consumed. A time phrase such as after lunch modifies a wide range of events without naming a participant selected by eat. Compare two tests: whether the head restricts the type or interpretation of the phrase, and whether a comparable phrase can recur freely. Neither test reduces the distinction to mere presence or absence.
# Keep roles apart from positions
The person acting intentionally is often called an agent. A theme is an entity moved or located. An experiencer perceives or feels. In The music startled Mina, Mina is an object and an experiencer. In Mina feared the music the experiencer is the subject. A grammar that labels every subject agent would miss this recurring relation between the examples.`,
      task:'Give frames for rely in Sam relied on Pat, meet in Sam met Pat and send in Sam sent Pat a letter and Sam sent a letter to Pat. Try replacing on with beside. Compare the recipient and theme positions across the two send frames. State a limit of using a single example to infer a requirement.',
      key:'For these uses rely selects an on-PP, meet an NP, and send permits NP recipient plus NP theme or NP theme plus to-PP recipient. Beside does not express the selected relation with rely. The roles in the two send frames remain stable although the first postverbal NP changes role. Some contexts permit unexpressed participants and some verbs have several senses. One attested sentence establishes a possibility, not an obligation.'
    },
    {
      id:'attachment', title:'Coursework I: build a fragment',
      lead:'Two grammars can agree about which strings occur but disagree about how many interpretations each string has.',
      text:`# Data for analysis
Use only the following vocabulary and the ordinary literal senses. A star records a judgment for a complete declarative clause, not a headline, fragment or quotation.
|Item|Sentence
|A|the curator smiled
|B|a visitor noticed the painting
|C|the curator noticed a visitor in the gallery
|D|the curator smiled in the gallery
|E|a visitor put the painting in the gallery
|F|*a visitor put the painting
|G|*the painting smiled a visitor
|H|*noticed a visitor the painting
The lexical categories are D, N, P and V. Start with the rules from the editor. Add one intransitive frame and a placement frame. Annotate the V positions with requirements on verb choice. You may assume the PP in E expresses a destination. A location in C can identify a visitor or locate the noticing event.
# Separate generation from interpretation
A derivation starts with S and expands one category at a time. To show that a sentence cannot be generated, identify the first requirement that no derivation can meet. Showing one failed attempt is not enough if another rule could rescue it. Check especially whether the recursive VP rule could build the placement predicate out of an incomplete VP.`,
      task:`Submit a grammar, two labelled trees for C and an 800-word defense. For A–H, identify a successful frame or explain why none works. Compare your grammar with one that permits any V in any frame. Give a new sentence accepted by both and one on which they disagree. Finally assess the prediction for the curator put a visitor in the gallery in the morning after adding morning to the noun list.`,
      key:`Keep S → NP VP, NP → D N or NP PP, and PP → P NP. Permit VP → V with smile, VP → V NP with notice and VP → V NP PP with put. Permit VP → VP PP for event modifiers. Supply the observed past forms in the lexicon. A uses the first frame, B the second, D adds a PP to the first and E uses the third. F lacks the placement PP. G lacks a transitive use of smile. H lacks the initial NP. Recursion adds a PP only to a complete VP, so it cannot make a bare put plus NP complete.
C has subject [NP [D the] [N curator]]. Its predicate is either [VP [V noticed] [NP [NP [D a] [N visitor]] [PP [P in] [NP [D the] [N gallery]]]]] or [VP [VP [V noticed] [NP [D a] [N visitor]]] [PP [P in] [NP [D the] [N gallery]]]]. Both grammars accept a visitor smiled. Only the unrestricted rival accepts a visitor noticed with no object in this fragment.
The placement frame plus a VP modifier admits the temporal extension. The rules also admit a structure with in the gallery inside the NP and in the morning as the placement complement. Category PP alone does not enforce location. State a semantic restriction or a more specific complement type.
Evaluate rule coverage, tree accuracy, rejection arguments and the treatment of overgeneration separately. Revise any judgment that depends on plausibility alone.`
    },
    {
      id:'embedding', title:'Clauses inside clauses',
      lead:'A clause can occupy a position that another verb selects. A sentence can therefore contain several subjects and several finite verbs.',
      text:`# Find the boundaries
Compare Jo believes the report and Jo believes that the editor resigned. The verb believe allows an NP or a declarative clause. In the second version that introduces the clause. Call this element a complementizer (C) and the group it heads CP. Extend the fragment with CP → C S and VP → V CP for a suitable verb.
A simplified tree is [S [NP Jo] [VP [V believes] [CP [C that] [S [NP the editor] [VP resigned]]]]]. We now permit names as NPs and abbreviate some internal structure. The lower S has a subject of its own. The editor is not a second object adjacent to believes. The entire CP supplies the content of the belief.
# Reuse the rule
Add Kim suspects that before the original sentence. The resulting structure contains an S inside a CP inside another S, and the same pattern recurs. A finite list of rules can describe sentences of unbounded depth. This property does not predict that people can readily process every depth. Working memory can make a licensed sentence difficult.
# Relative clauses are different
In The report that the editor filed disappeared, the subordinate clause helps identify the report. File has an understood object associated with report. Compare The report that the editor resigned disappeared. On a reading where the report contains news of a resignation, resigned is complete without an object. The same introductory word does not guarantee the same relation. Look for a missing participant and for the interpretation of the noun.`,
      practice:[['How many finite clauses occur in Kim suspects that Jo believes that the editor resigned? Enter a digit.','3','Count the finite predicates, including suspects.','Each of suspects, believes and resigned heads a separate predication.']],
      task:'Compare The claim that the coach denied shocked us and The claim that the coach resigned shocked us. Identify the main subject and the predicate of each embedded clause. Which clause has a gap? Show how replacing the main subject with it tests a boundary without distinguishing the two clause types.',
      key:'The main subjects are the whole strings beginning with The claim and ending at denied or resigned. The embedded subject is the coach. In the relative reading the coach denied __, with claim supplying the missing object. In the content reading the coach resigned lacks no required object. It shocked us works in both, identifying the large NP but not the internal dependency.'
    },
    {
      id:'auxiliaries', title:'How auxiliaries select forms',
      lead:'In The manuscript may have been revised, each auxiliary restricts the form of the next verb. The main verb does not independently choose its ending.',
      text:`# A chain of local conditions
|Element|Next form|Example
|Modal|plain|may leave
|Perfect have|past participle|has left
|Progressive be|present participle|is leaving
|Passive be|past participle|is examined
Start with examine. Passive be requires examined. Progressive be requires the next verb to end in -ing, giving being examined after the progressive auxiliary. Perfect have requires the next verb to be a past participle, giving been being examined. A modal takes plain have. The sequence may have been being examined is possible but difficult to process. Compare the shorter may have been examined to see which meaning the progressive adds.
Only the first element in this finite chain carries the clause’s finite marking. The report has been examined contrasts with The reports have been examined. Been and examined do not change. Irregular verbs make selection visible: They have gone contrasts with They went. Regular verbs often hide the difference because past and participle coincide.
# Negation and support
In The editor has not arrived, not follows a finite auxiliary. In The editor did not arrive, do supplies the finite position and arrive is plain. Compare The editor arrived. In standard English the lexical verb in this example does not normally precede not by itself. Be behaves differently: The editor is not ready needs no extra do.
The rule concerns the verb’s use, not just its spelling. Have in They have finished is perfect. Have in They have a car expresses possession. Many speakers use They do not have a car, while other varieties permit alternatives.`,
      practice:[['Supply the missing form of write: The letters may have been __ by hand.','written','Passive be selects a participle, not the simple past.','Written is the past participle. Wrote is the simple past.']],
      task:'Analyze The reports were being read and The reports have been read. Label each auxiliary and identify what selects each nonfinite form. Make the subject singular. Then explain two distinct errors in The report did not went missing and The report has went missing.',
      key:'Were is finite progressive be and selects being, the present participle of passive be. Passive be selects read, pronounced like red here. In the second, finite perfect have selects been, passive be again selects read. Singular gives was being read and has been read. Did requires plain go. Perfect has requires gone. Both errors use went, but the remedies differ.'
    },
    {
      id:'passive', title:'Passive clauses and argument positions',
      lead:'The letter did not change its role in the event when it became the subject of The letter was delivered.',
      text:`# Track the participants
The courier delivered the letters and The letters were delivered by the courier describe a similar event. In the active, the courier is subject and the letters object. In the passive, the letters controls plural agreement on were. The courier can appear in a by-phrase or remain unexpressed. The agent is not necessarily absent from the interpretation when the phrase is omitted.
A movement analysis represents the theme in a lower position associated with the verb and a higher subject position. Use a shared index: [the letters]1 were delivered __1 by the courier. The two positions describe one participant, not two deliveries. The lower position preserves the relationship with deliver. The higher one accounts for agreement and clause position.
# Evidence beyond order
Compare They praised her and She was praised by them. The pronoun forms reflect the new grammatical positions. Compare also The letter was delivered and The letters were delivered. Agreement follows the promoted phrase rather than the number of couriers. Neither observation alone shows that the grammar must literally move an expression instead of relating two frames in the lexicon.
# Not every past participle identifies an event
The door was closed can report a closing event or a state. The door was being closed by a caretaker favors an event. The door remained closed favors a state. A test that looks only for be followed by a participle will group these together. Specify the interpretation before assigning structure.`,
      task:'Change The two editors have rejected it into a passive with an overt agent. Explain the form of every verb and pronoun. Compare Someone slept with the intended personal passive *Was slept by someone. Identify the missing resource in this fragment. State one reason not to generalize the English rule to all languages.',
      key:'It has been rejected by the two editors. It is the singular subject, so perfect have appears as has. Its participle complement is been, and passive be selects rejected. It has the same visible form in both positions, unlike her and she. In the simple intransitive use, sleep supplies no object for promotion. Some languages allow impersonal passives without such a promoted object. The account is a restriction on this fragment.'
    },
    {
      id:'questions', title:'Inversion depends on structure',
      lead:'The first auxiliary in a sentence need not be the auxiliary of its main clause. A controlled example can force two question rules to disagree.',
      text:`# Two algorithms
Rule L: place the leftmost auxiliary before the subject. Rule H: place the finite auxiliary of the main clause before its subject. For The guests have arrived, both yield Have the guests arrived? The example fits both accounts. Repeating the test with a different noun will not change that fact.
Consider [The guest who has called] will arrive. L selects has inside the subject and leaves who called, changing the relative clause. It predicts *Has the guest who called will arrive? H selects will and preserves the entire subject: Will the guest who has called arrive? The crucial property is the location of the first auxiliary inside a phrase.
# Represent the landing position
In a common analysis the main finite auxiliary moves to a clause-edge C position. Write [CP [C will] [S [NP the guest who has called] __ arrive]]. If there is no suitable auxiliary, use do: The guest arrived gives Did the guest arrive? The past marking appears on did, not twice.
# Embedded questions
Contrast Will the guest arrive? with I wonder whether the guest will arrive. In this standard English pattern an embedded whether question retains subject-before-auxiliary order. A rule applying inversion to every interrogative clause predicts too much. Embedded inversion occurs in some varieties and contexts. Record the judgment and construction you intend to analyze.`,
      practice:[['Which auxiliary fronts in a main yes/no question from The assistants who can edit have arrived? Use lowercase.','have','Find the end of the subject NP.','Can belongs to the relative clause. Have is the main finite auxiliary.']],
      task:'Derive a yes/no question from The editor who is on duty checked the pages. Compare the predictions of L and H, including do-support. Embed the successful question after They asked whether. Then construct a subject relative for which both algorithms choose the same auxiliary.',
      key:'L incorrectly selects is. H finds no main auxiliary, inserts did and leaves plain check: Did the editor who is on duty check the pages? The embedded version is They asked whether the editor who is on duty checked the pages. In The editor who resigned will return, the relative contains no auxiliary, so both algorithms select will. This agreement makes the example a control rather than a decisive test.'
    },
    {
      id:'gaps', title:'Fronting, questions and gaps',
      lead:'Which article did Noor say the editor rejected? The first phrase is interpreted as an object several words later. Identify the position before naming the dependency.',
      text:`# Recover the simple order
Begin with Noor said the editor rejected the article. Replace the article with which article and place the whole NP at the front. The main clause also needs inversion and do-support. The result is [Which article]1 did Noor say the editor rejected __1? The lower verb remains finite. A rule that changed every verb to the plain form would lose the embedded past.
In a movement account the fronted phrase occupies a position above the main subject and before the inverted auxiliary. The gap records the lower grammatical function. Reinstating the phrase at the gap is a useful diagnostic for interpretation, not an instruction to pronounce both copies.
# Compare a subject question
Who rejected the article? has no ordinary do-support. The question asks for the subject. Who did the editor reject? asks for the object. Both begin with who, but the lower function differs. Emphatic Who DID reject the article? needs a context such as correcting a denial. Exclude that reading before formulating a rule about neutral questions.
# Fronting without interrogative force
In a contrastive discussion a speaker can say This article, Noor said the editor rejected __. This is topicalization. The dependency resembles the one in the question but the main clause does not invert. A rule requiring inversion whenever any phrase appears at the front would wrongly predict a question-like order.`,
      task:'From The assistants said that Mira had filed the forms, construct a question about the forms, a neutral question about the assistants and a topicalization of the forms. Mark each lower function and the tense-bearing element of each clause. Explain why fronting forms without the determiner would be a different analysis.',
      key:'Which forms did the assistants say that Mira had filed __? The object gap belongs to filed. Did and had bear tense. Who said that Mira had filed the forms? The unknown phrase is the main subject. Said and had bear tense. The forms, the assistants said that Mira had filed __. Said and had remain. Moving only the noun would strand the determiner or require changing the structure of the original NP. The evidence supports moving a phrase rather than a bare word.'
    },
    {
      id:'assessment', title:'Coursework II: test a grammar of questions',
      lead:'Write a single account of auxiliary placement and missing arguments. A successful rule must survive the cases in which it should do nothing.',
      text:`# Data
Use neutral readings in the standard English variety described above. The star marks the intended judgment in that variety.
|Item|Sentence
|A|The reviewer who has complained will examine the files.
|B|Will the reviewer who has complained examine the files?
|C|*Has the reviewer who complained will examine the files?
|D|Which files will the reviewer who has complained examine?
|E|Which reviewer has examined the files?
|F|I wonder which files the reviewer has examined.
|G|*I wonder which files has the reviewer examined.
|H|Which files did Jo say the reviewer had examined?
|I|The files, Jo said the reviewer had examined.
|J|Which files were examined by the reviewer?
All items are constructed. In J, files is plural. Compare the singular by replacing which files with which file. Do not assume that the position of an auxiliary immediately after a question phrase establishes inversion.`,
      task:`Write 1,000–1,300 words. State your categories and your assumptions about copies or gaps. Draw labelled brackets for B, D, H and J. Keep relative clauses inside their heads’ noun phrases. Explain C and G with explicit restrictions. Compare H with I and E with J. Identify which verbs supply thematic roles and which bear tense.
Test your account on two unseen items: The reviewer who will resign examined a file, questioned about the file; and I wonder whether the files were examined. Give a competing rule and one new decisive pair. End by specifying a limitation of the dataset.`,
      key:`# Structure and dependencies
Abbreviate the subject of A–D as R = [NP the reviewer [relative who has complained]]. B is [CP [C will] [S R __ [VP examine [NP the files]]]]. D is [CP [NP which files]1 [C will] [S R __ [VP examine __1]]]. In both, has remains finite inside R. C chooses the wrong clause. H is [CP [NP which files]1 [C did] [S Jo __ [VP say [S the reviewer had [VP examined __1]]]]]. A silent complementizer is possible in the lower clause. In I the same lower object is topicalized but no interrogative inversion applies. Said rather than did carries matrix past.
F contains an embedded question with a fronted object and no inversion. G fails that restriction. In E the question concerns the subject. In J use [S [NP which files]1 were [VP examined __1 [PP by the reviewer]]], showing the passive link and leaving any additional subject wh position implicit. Examine assigns the theme role. The plural subject controls were, singular was. These subject questions do not independently demonstrate movement of an auxiliary to C. The participle examined bears no finite tense in J.
# Predictions and evaluation
Which file did the reviewer who will resign examine? A leftmost-auxiliary rule would take will. I wonder whether the files were examined retains embedded order. A decisive control pair could compare The reviewer will resign with The reviewer who can swim will resign. Both main questions begin with will. The leftmost rule predicts can for the second. The sample does not settle whether all English varieties restrict embedded inversion or whether every dependency uses the same mechanism.
Use five criteria worth four points each: readable labelled structures, correct mapping of roles to gaps, explicit restrictions on inversion, predictions that separate rival rules, and a supported limit. Give full credit only when a claim cites a form or a structural relation. Revise the lowest-scoring criterion with a fresh example.`
    }
  ]
};

function syntaxTreeLab() {
  const initial = '[S [NP [D the] [N dogs]] [VP [V chased] [NP [NP [D a] [N cat]] [PP [P in] [NP [D the] [N yard]]]]]]';
  return {
    html:`<figure><label for="brackets">Tree for “the dogs chased a cat in the yard”</label>
      <textarea id="brackets" rows="5" maxlength="900" spellcheck="false">${initial}</textarea>
      <button class="secondary" id="drawTree">Check tree</button>
      <button class="secondary" id="resetTree">Restore example</button>
      <p role="status" id="treeResult"></p><div id="treeDiagram"></div></figure>`,
    start(root) {
      const input = root.querySelector('#brackets');
      const status = root.querySelector('#treeResult');
      const diagram = root.querySelector('#treeDiagram');
      function draw() {
        diagram.replaceChildren();
        try {
          const tree = parseSyntaxTree(input.value);
          const render = node => {
            const li = document.createElement('li');
            li.textContent = node.word ? `${node.label}: ${node.word}` : node.label;
            if (!node.word) {
              const list = document.createElement('ul');
              list.append(...node.children.map(render));
              li.append(list);
            }
            return li;
          };
          const list = document.createElement('ul');
          list.className = 'phraseTree';
          list.append(render(tree));
          diagram.append(list);
          status.textContent = tree.children[1].children[0].label === 'V'
            ? 'Valid NP attachment. The location identifies the cat.'
            : 'Valid VP attachment. The location describes the chase.';
        } catch (error) { status.textContent = error.message; }
      }
      input.oninput = () => { diagram.replaceChildren(); status.textContent = 'Check the edited tree to redraw it.'; };
      root.querySelector('#drawTree').onclick = draw;
      root.querySelector('#resetTree').onclick = () => { input.value = initial; draw(); };
      draw();
    }
  };
}

function parseSyntaxTree(text) {
  const rules = new Map([['S',['NP VP']],['NP',['D N','NP PP']],['VP',['V NP','VP PP']],['PP',['P NP']]]);
  const lexicon = new Map([['D',['the','a']],['N',['dogs','cat','yard']],['V',['chased']],['P',['in']]]);
  const tokens = text.match(/\[|\]|[^\s\[\]]+/g) || [];
  const words = [];
  let index = 0;
  function parse(depth) {
    if (depth > 12) throw Error('Too many levels for this sentence. Check the closing brackets.');
    if (tokens[index++] !== '[') throw Error('Start each constituent with [ and its label.');
    const label = tokens[index++];
    const node = {label, children:[]};
    if (lexicon.has(label)) {
      node.word = tokens[index++];
      if (!lexicon.get(label).includes(node.word)) throw Error(`For ${label}, choose from: ${lexicon.get(label).join(', ')}.`);
      words.push(node.word);
    } else {
      if (!rules.has(label)) throw Error('Use S, NP, VP, PP, D, N, V or P after each opening bracket.');
      while (tokens[index] === '[') node.children.push(parse(depth+1));
      const expansion = node.children.map(child => child.label).join(' ');
      if (!rules.get(label).includes(expansion)) throw Error(`${label} needs ${rules.get(label).join(' or ')} as immediate children. Check the boundary.`);
    }
    if (tokens[index++] !== ']') throw Error(`Expected ] after the contents of ${label}.`);
    return node;
  }
  const tree = parse(0);
  if (tree.label !== 'S' || index !== tokens.length) throw Error('Enclose the whole sentence in exactly one S.');
  if (words.join(' ') !== 'the dogs chased a cat in the yard') throw Error('Keep every word in the original order.');
  return tree;
}
