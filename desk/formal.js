const formalModule = {
  id:'LING-205', title:'Formal Semantics',
  goal:'Derive the interpretation of a sentence from its parts. Test the derivation in a model, then change the model to separate competing readings.',
  entry:'Review LING-106 on entailment and LING-204 on scope. Write the type beside each expression in your first four analyses. Keep the proof from section 5 and the model from section 10. All examples and finite models are constructed.',
  sources:`<p>For composition and binding: Heim and Kratzer (1998), Semantics in Generative Grammar. For determiners: Barwise and Cooper (1981), Generalized Quantifiers and Natural Language, Linguistics and Philosophy 4, 159–219. For plural individuals: Link (1983), The Logical Analysis of Plurals and Mass Terms.</p>
    <p>For modality: Kratzer (1981), The Notional Category of Modality. For questions: Hamblin (1973), Questions in Montague English, Foundations of Language 10, 41–53; Groenendijk and Stokhof (1984), Studies on the Semantics of Questions and the Pragmatics of Answers. For context: Kaplan (1989), Demonstratives. The simplified analyses here make different assumptions in different sections. State which ones you use.</p>`,
  units:[
    {
      id:'model', title:'Separate a sentence from its value',
      lead:'Suppose every baker sings and every singer bakes. Are the words baker and singer synonyms?',
      text:`# A small interpretation
A model specifies a domain of individuals and an interpretation for each basic expression. Let D = {a, b, c}. The names Ada, Bo and Cy denote a, b and c. In model M the bakers are {a, b}, the singers are {a, b} and the swimmers are {b, c}. These sets are extensions: they identify the individuals to whom the expressions apply in this model.
Write ⟦sings⟧ for the value assigned to sings. A convenient equivalent to the set is its characteristic function. This function returns 1 for a member and 0 otherwise. Thus ⟦sings⟧(b) = 1 and ⟦sings⟧(c) = 0. The statement Bo sings is true in M. The notation makes a distinction between the word, the function it denotes and the result of applying that function.
# Change one fact
Construct M′ by letting Cy join the singers without becoming a baker. In M′ the two predicates differ. Their extensions coincided in M, but that fact alone did not make them interchangeable in every possible circumstance.
An argument is valid relative to a class of models if no model in that class makes all its premises true and its conclusion false. A single favorable example cannot establish validity. A single countermodel can defeat it. When looking for one, keep the interpretation fixed throughout each argument: changing who Bo denotes between premise and conclusion would not be a countermodel.`,
      task:'In M evaluate “Every baker sings”, “Every singer swims” and “Some swimmer is a baker”. Test whether the first and third together entail the second. Then prove that the first and third together entail “Some swimmer sings” without relying on the names in M.',
      key:'The first and third are true. The second is false because Ada sings but does not swim. M itself defeats the first inference. For the other inference, choose the individual whose existence the third premise guarantees. That individual swims and bakes. By the first premise that same individual sings. This supplies a witness in any model satisfying both premises.'
    },
    {
      id:'types', title:'Types and the order of arguments',
      lead:'The words Ada and sings can combine. Two names do not automatically combine into a sentence. A type system states what each expression can take as an argument.',
      text:`# Read arrows from the right
Use e for individuals and t for truth values. A function of type e → t takes an individual and returns a truth value. An expression of type e → (e → t) takes an individual and returns a function that still needs an individual. We omit the right-hand parentheses when no ambiguity arises. A type tells us what can combine, not which individual is the actor.
Let R contain the ordered pairs (a,b), (b,c) and (c,b), with the sender first and the recipient second. Interpret the verb thanked as λy.λx.R(x,y). The symbol λ introduces a function. The variable after it names the argument and the dot begins the expression that gives the result. Here y is the object, even though the first coordinate of R is the subject.
# Build from the smallest constituent
In [Ada [thanked Bo]], first combine the verb with Bo. The result λx.R(x,b) has type e → t and extension {a,c}. Apply this function to Ada to get R(a,b), which is true. If we instead defined the verb as λx.λy.R(x,y) and still supplied the object first, we would test R(b,a), which is false. Both derivations are well typed. The data, not the type checker, expose the reversal.
A truth-value operator such as not can be represented by λp.¬p, of type t → t. This rule combines with a complete proposition evaluated in M. It cannot directly negate a property of type e → t without an additional composition rule.`,
      practice:[['How many individuals satisfy “thanked Bo” in this model?','2','Look for pairs whose second coordinate is b.','Ada and Cy both thanked Bo.']],
      task:'Give the extensions of thanked Ada and thanked Cy. Derive “Bo did not thank Cy”, treating did as semantically inert and negation as taking the completed clause. Define a property-level negation operator and give its type.',
      key:'No pair ends in a. Only (b,c) ends in c, so the extensions are the empty set and {b}. Application gives R(b,c) = 1 and negation returns 0. A property negator is λP.λx.¬P(x), of type (e → t) → (e → t). It returns the complement of the original extension relative to D.'
    },
    {
      id:'reduction', title:'Substitution without accidental binding',
      lead:'Replacing a variable by hand can silently change a sentence about two people into a sentence about a person thanking themselves.',
      text:`# Find the binder
In λx.R(x,y), x is bound by λx and y is free. An assignment g supplies a value for a free variable, for example g(y) = b. Applying the function to a gives R(a,y), evaluated as R(a,b) under g. Beta reduction substitutes the argument for the free occurrences of the function’s variable in its body.
Now apply (λx.λy.R(x,y)) to the free variable y. Mechanical replacement yields λy.R(y,y). That answer has lost the free occurrence of y. The inner binder captured the argument. First rename the bound y to a fresh z, changing its associated occurrences as well. This is alpha conversion. The application now reads (λx.λz.R(x,z))(y), which reduces to λz.R(y,z).
Under g(y) = b, the correct function returns 1 at c because R(b,c) holds in section 2. The captured version tests R(c,c) and returns 0. Renaming a bound variable consistently preserves meaning. Renaming a free variable without changing its assignment need not.
# A higher-order example
Let F = λP.λx.[P(x) ∧ swims(x)]. The symbol ∧ means both conditions must hold. Apply F to sings, yielding λx.[sings(x) ∧ swims(x)]. Apply the result to b. Both conjuncts are true in M. The function F takes a property and returns a property, so its type is (e → t) → (e → t).`,
      practice:[['After capture-free reduction of (λx.λy.R(x,y))(y), which variable remains free? Enter one letter.','y','Rename the inner binder before substituting.','The argument y remains dependent on the outside assignment.']],
      task:'Reduce (λP.λx.P(x))(λz.R(x,z)) without capturing x. Apply the result to c under g(x) = b. Show an incorrect reduction and explain why testing only at b would fail to reveal the error in the model of section 2.',
      key:'Rename the outer expression’s inner binder to u. The first reduction gives λu.(λz.R(x,z))(u), then λu.R(x,u). At c this returns R(b,c) = 1. The captured version λx.R(x,x) returns R(c,c) = 0. At b both versions happen to test R(b,b), so agreement on that argument is not evidence that the functions are identical.'
    },
    {
      id:'composition', title:'Modification and quantified objects',
      lead:'A red boat is red and a boat. A former teacher need not be a teacher. The same syntactic position does not guarantee the same composition rule.',
      text:`# Intersect two properties
When two expressions P and Q have type e → t, neither can take the other as its individual argument. Predicate modification produces λx.[P(x) ∧ Q(x)]. In M a singing baker has to belong to both sets. A swimming baker must be b. The rule predicts that every swimming baker is a baker. Former cannot use the same rule if a former teacher can have left teaching. One analysis lets former take a property and compare its extension at different times.
# Combine a determiner with a noun
Let every denote λP.λQ.∀x[P(x) → Q(x)]. Here ∀ means for every individual, and the arrow inside this formula means if the antecedent holds, the consequent must hold. The first property restricts the range, and the second supplies what is asserted of it. Every baker denotes λQ.∀x[baker(x) → Q(x)]. Its type is (e → t) → t. Apply it to swims. Ada provides a counterexample.
Some instead denotes λP.λQ.∃x[P(x) ∧ Q(x)]. The symbol ∃ requires at least one witness. Using implication instead of conjunction here would let a nonbaker satisfy the condition merely by failing to be a baker.
# The object mismatch
The verb in section 2 expects an individual as its first argument. Every baker is not an individual in this analysis. Abstract over the object position first: Ada thanked y gives λy.R(a,y). Feed that property to every baker. The result ∀y[baker(y) → R(a,y)] is false: Ada did not thank herself. This is the semantic step behind one movement analysis in LING-204.`,
      task:'Derive “Some swimmer thanked every baker” with the subject taking wider scope. Then derive the inverse order. Evaluate both in M. Change as few pairs as possible to make only the inverse reading true, without changing the sets of bakers and swimmers.',
      key:'Subject-wide: ∃x[swims(x) ∧ ∀y[baker(y) → R(x,y)]]. Inverse: ∀y[baker(y) → ∃x[swims(x) ∧ R(x,y)]]. Both fail because no one thanked Ada. Add (b,a). Bo now thanks Ada but not Bo, and Cy thanks Bo but not Ada. Each baker has a swimmer who thanked them, but neither swimmer thanked both bakers. One added pair suffices.'
    },
    {
      id:'inference', title:'Proof workshop: monotonicity and polarity',
      lead:'Every baker left entails every pastry baker left. Some baker left does not entail some pastry baker left. Which part of the sentence determines the direction?',
      text:`# Change one argument at a time
Let N be a narrow set included in a wider set W. A position is upward entailing if replacing N with W preserves truth. It is downward entailing if replacing W with N preserves truth. Hold the other argument fixed. Every is downward in its restrictor: if all W are in Q, all members of the subset N are in Q. It is upward in its scope: if all P are in N, they are also in W.
No P is Q means the two sets have no common member. Shrinking either set cannot introduce an overlap. Exactly one P is Q requires an intersection of size one. Shrinking can remove the only witness. Enlarging can introduce a second. Neither direction is safe in general.
# Search for countermodels
The lab lists all triples of sets on a small domain with N included in W. Equality is allowed. It tests the proposed premise and conclusion with the same fixed set F. For a restrictor test the sentence is D(N,F) or D(W,F). For a scope test the varying set comes second. A failure on two individuals refutes a universal rule. Success up to three individuals is not a proof for arbitrary domains.
# A linguistic prediction
Compare “No baker has ever complained” with the odd affirmative episodic reading of “Some baker has ever complained”. Ever in this use is a negative-polarity item. Downward entailment in the scope of no gives a first approximation to its distribution. Questions and other environments require additional analysis. Do not infer that every polarity item has exactly the same licensing conditions.`,
      lab:entailmentLab(),
      task:'Write a 700-word proof note. Classify both arguments of every, some, no and exactly one. Give a proof for each claimed direction and a concrete counterexample for each rejected direction. Explain why a one-individual search misclassifies exactly one. Predict the status of ever in “Every baker who has ever complained received a reply” under the downward-entailment account.',
      key:'Every is downward then upward. Some is upward in both arguments because a witness survives enlargement. No is downward in both. Exactly one is neither in either argument. For every, upward restriction fails with N={a}, W={a,b}, F={a}; downward scope fails with F={b}, W={a,b}, N={a}. For some, shrinking away the only witness defeats downward inference. For no, enlarging into the fixed set defeats upward inference. For exactly one use F={a,b}, enlarging {a} to {a,b}, or F={a} and shrinking {a} to the empty set. On one individual exactly one coincides with some. The relative clause restricts every, a downward position, so the simple account predicts licensing.'
    },
    {
      id:'definite', title:'Descriptions, relative clauses and pronouns',
      lead:'The baker who swims sings. Which part identifies the individual, and what happens if two people fit the description?',
      text:`# Build the restrictor first
Treat who swims as a property obtained by leaving its subject position open: λx.swims(x). Intersect this with baker to obtain λx.[baker(x) ∧ swims(x)]. In M only b qualifies. Write ιx.P(x) for the unique individual satisfying P when there is exactly one. On a partial analysis the description is undefined when there are none or several. Otherwise it has type e and can be supplied to sings.
An alternative Russellian analysis of “The P is Q” asserts that some x is P, every P is identical to x and x is Q. With two qualifying bakers it is false rather than undefined. Negating the whole Russellian assertion then yields true. Under a simple partial analysis, negating an undefined claim leaves it undefined. Always say whether the negation includes the uniqueness condition.
# Connect a pronoun to an assignment
For “Every baker thinks they won”, a bound reading makes the individual understood as they vary with the baker. In an extensional practice example, “Every baker thanked themselves” gives ∀x[baker(x) → R(x,x)]. Compare “Every baker thanked them” on a reading with a fixed person g(3) = c: ∀x[baker(x) → R(x,c)]. Both contain a pronoun, but only the first relation must be diagonal. Syntactic restrictions on pronouns are a separate issue.`,
      task:'Evaluate “The baker who swims does not sing” in M. Now add Ada to the swimmers. Compare the partial analysis with a Russellian analysis under both wide and narrow negation. Evaluate the two thanking formulas in the original M and add one pair that makes the fixed-person formula true while leaving the reflexive formula false.',
      key:'Bo is the unique swimming baker and sings, so the negative sentence is false. After Ada joins, the partial description is undefined. Negating the whole Russellian claim gives true because uniqueness fails. Asserting unique existence and negating only singing gives false. Both thanking formulas start false. Add (a,c). Bo already thanks Cy. Neither baker needs to thank themselves for the fixed-person reading to be true.'
    },
    {
      id:'plural', title:'Plural individuals and distributed predicates',
      lead:'Ada and Bo carried a piano upstairs. It might be the only piano in the building, and neither person could have moved it alone.',
      text:`# Build a domain of sums
A mereology describes parts and wholes. In a small model use nonempty sets of people as individuals. A singleton is an atom. Write a⊕b for the sum {a,b}. The sum operation is set union, so adding a twice does not create a second Ada. One individual is part of another when its set is a subset of the other’s. With three people there are three atoms, three two-person sums and one three-person sum.
For a noun baker whose atoms are a and b, its closure under sum contains a, b and a⊕b. In this exercise a plural definite the bakers selects the greatest sum of contextually relevant bakers. A plural indefinite such as two bakers instead requires a witness consisting of exactly two baker atoms. With three bakers the definite denotes the triple while the indefinite has three possible pair witnesses.
# Where to distribute
A distributive operator D applied to P holds of a sum X when P holds of each atomic part of X. If Ada and Bo sneezed, the ordinary reading calls for a sneeze by Ada and a sneeze by Bo. A collective predicate such as met in the hallway can apply to the pair directly. No meeting by Ada alone need follow.
For the piano example let carry(a⊕b,p) be true while carry(a,p) and carry(b,p) are false. The collective reading is true and distribution over the individual carriers is false. Changing the order of distribution and existential quantification can additionally change whether the piano must be the same.`,
      practice:[['With four distinct baker atoms, how many different two-baker sums exist?','6','Each pair is unordered. Count four choices times three, then divide by two.','The pairs are ab, ac, ad, bc, bd and cd.']],
      task:'Give a model where each baker carried a piano but there was no piano each baker carried. State the two formulas in words with explicit quantifier order. Explain why the model does not tell you whether the group also carried a third piano together.',
      key:'Let Ada alone carry p and Bo alone carry q, with no further atomic carrying events. For each baker there exists a piano carried by that baker. There does not exist a piano such that each baker carried it. Without an axiom linking atomic and group predication, the extension on sums is independent. One can add carry(a⊕b,r) without changing either distributed result.'
    },
    {
      id:'worlds', title:'Worlds, attitudes and the identity of a description',
      lead:'The winner is Ada. Bo believes the winner is Cy. A theory that substitutes Ada for the winner inside every sentence will lose a possible reading.',
      text:`# Intensions
Introduce type s for a possible world. A proposition of type s → t assigns a truth value to each world. A description can have an intension of type s → e, returning a different individual at different worlds. Keep the names Ada and Cy fixed throughout this model. Every world has a unique winner.
|World|Winner|Winner sings?|Ada sings?
|w0|Ada|yes|yes
|w1|Cy|yes|no
|w2|Cy|yes|yes
At w0 the winner and Ada have the same extension. Their intensions differ. Let Bo’s belief alternatives at w0 be {w1,w2}. For this exercise Bo believes a proposition p when p is true at every one of those alternatives. The actual world need not be among them. Belief therefore need not be true.
# Fix the individual or vary it
On the de dicto reading of “Bo believes the winner sings”, evaluate the description in each belief world. Cy wins and sings in both. On a de re reading about the actual winner, first find the winner in w0, then ask whether that individual sings throughout Bo’s belief alternatives. Ada does not sing in w1. The first reading is true and the second false.
This treatment deliberately idealizes belief. A set of possible worlds cannot distinguish two necessarily equivalent propositions. People may know one formulation without recognizing a logically equivalent one. A successful calculation in the model does not resolve that limitation.`,
      task:'Evaluate “Bo believes Ada won”, “Bo believes Cy won” and “Bo believes Ada sings” at w0. Change one singing fact to make the de re reading true without changing the de dicto reading. Give the two propositions as functions of w.',
      key:'The three values are false, true and false. Change Ada’s singing value in w1 to yes. The de dicto proposition is λw.sings(w,winner(w)). The de re proposition is λw.sings(w,winner(w0)). Since Cy is the winner in each belief world, the first proposition is unaffected by the change. The second is now true at both alternatives.'
    },
    {
      id:'conditionals', title:'Modal force and conditional restriction',
      lead:'If the gate is open, the train must be here. Does this say that the gate is open? Does it say the train is here in every possibility?',
      text:`# Choose an information state
For an epistemic reading, let the accessible worlds be those compatible with the evidence. Must p holds when p is true in every accessible world. Might p holds when at least one accessible world makes p true. The same quantificational pattern can be used with a different basis, such as permitted alternatives under a rule. Do not silently switch the basis during a proof.
|World|Gate open G|Train here T
|u|yes|yes
|v|no|yes
|z|no|no
Take all three worlds as accessible. Might T is true, must T is false and might not T is true. Now treat an if-clause as restricting the accessible set. For “If G, must T”, keep only G worlds. The remaining set is {u}, so the conditional holds. Neither G nor T needs to hold in the actual world z.
# Compare accounts
Material implication G → T at one world is false only when G holds and T fails there. At z it is true just because G is false. Add a new accessible world r with an open gate and no train. The restricted universal now fails, while the material implication at z stays true. This is a separating model.
A universal over an empty set is true under classical quantification. Natural-language conditionals with an antecedent ruled out by the evidence can instead seem infelicitous or invite a change in assumptions. Report what the rule predicts before proposing a nonemptiness requirement.`,
      task:'In the original model evaluate “If the train is here, the gate might be open” and “If the train is here, the gate must be open”. Remove u and evaluate “If G, must T” and “If G, might T”. Explain exactly why must no longer entails might on the restricted domain.',
      key:'Restricting to train worlds leaves u and v. One has an open gate, so might holds and must fails. After removing u there are no gate worlds. The universal then has no counterexample and the existential has no witness. Must entails might only when at least one relevant world is available. A presupposition that the restricted set is nonempty would change the status of both cases.'
    },
    {
      id:'questions', title:'What it takes to resolve a question',
      lead:'Knowing that Ada attended may be enough to name an attendee. It may not be enough to know who attended.',
      text:`# Alternatives and partitions
Let the only possible attendees be Ada and Bo. Four worlds cover all combinations. In n neither attends, in a only Ada attends, in b only Bo attends, and in d both attend. A proposition can be represented by the set of worlds where it is true. Ada attended denotes {a,d}. Its negation denotes {n,b}.
A polar question whether Ada attended separates the worlds into those two cells. A complete answer to who attended distinguishes all four attendance patterns. On a strongly exhaustive analysis, knowing who attended requires knowing the status of both people, including who stayed away. A mention-some interpretation instead may be satisfied by identifying one attendee, as in a request for someone who can help.
# Embed the question
Assume the actual world is a and Jo’s knowledge alternatives are {a,d}. We include the actual world because knowledge is factive in this model. Jo knows whether Ada attended: all alternatives lie within the actual polar answer cell. Jo does not know who attended in the exhaustive sense. World d differs about Bo. In a mention-some task Jo can identify Ada.
# Keep context distinct from evaluation
For “I attended”, the context supplies the speaker. Fix the speaker as Ada. The content is then the proposition {a,d}. Evaluating this content in a different possible world does not automatically change the speaker. A new utterance by Bo has different content, {b,d}. This distinction between a rule from context to content and a rule from world to truth value helps explain how one indexical can express different propositions.`,
      task:'With actual world d, list all knowledge states containing d in which Jo knows whether Ada attended but does not know who attended exhaustively. Then set the speaker to Bo. Evaluate “Jo knows whether I attended” in each of those states. Explain the difference between knowing whether and knowing that in a negative answer world.',
      key:'To know whether Ada attended at d, the state must be a subset of {a,d} containing d. Only {a,d} fails to resolve the full attendance pattern. For speaker Bo the polar partition separates a and d, so the embedded question is unresolved. At n a state {n,b} resolves whether Ada attended with a negative answer. It does not support knowledge that Ada attended.'
    },
    {
      id:'exam', title:'Examination: the archivists and the reports',
      lead:'Build one interpretation that supports a proof, a countermodel and an embedded question. Keep the actual world, the speaker and the assignment separate.',
      text:`# Examination file
The only archivists are Ada and Bo. The only reports are p and q. Names and domain membership are constant. Each pair lists a reader followed by a report. Unlisted pairs are false. Use w0 as the actual world. The speaker is Ada. Cy’s knowledge alternatives are w0 and w1. Cy’s evidence for the modals is also exactly those two worlds.
|World|Read pairs|Unique editor
|w0|(a,p), (b,q)|Ada
|w1|(a,p), (b,p), (b,q)|Bo
|w2|(a,p), (a,q)|Ada
Use the object-first lexical entry λy.λx.read(w,x,y). Assume the editor is uniquely defined in each world. For questions use the exhaustive partition unless instructed otherwise. For the group question, allow a collective reading relation whose value has not been supplied.
# Submission conditions
Work without the model answer first. Give intermediate types and reductions, not just truth values. Keep the original attempt and append a correction explaining the first step at which a wrong prediction arose.`,
      task:`A. Derive “Every archivist read a report” in both orders. Evaluate each at all three worlds and prove one direction of entailment. Give the converse countermodel.
B. Derive the property “archivist who read p”. Evaluate “The archivist who read p read q” at each world under the partial account. Compare the Russellian account.
C. Evaluate “Cy knows the editor read p” de re and de dicto. Replace p with q and repeat. State whether the two reports distinguish the readings. If not, change one pair to separate them.
D. Find the partition for “Who read p?” and evaluate “Cy knows who read p” and “Cy knows whether I read p”. Change the speaker to Bo. Evaluate “If Bo read p, Ada must have read p” on the restricted evidence.
E. Explain why the atomic table cannot settle whether the archivists read q together. Supply two extensions of the model that disagree. End with a proof or countermodel for downward entailment in the scope of “exactly one archivist”.`,
      key:`# A · Composition
Read takes e and returns e → t at a fixed world. Applying it to y and then x gives read(w,x,y) of type t. Abstracting over y yields a property for the object quantifier. Subject-wide gives ∀x[archivist(x) → ∃y[report(y) ∧ read(w,x,y)]]. Inverse gives ∃y[report(y) ∧ ∀x[archivist(x) → read(w,x,y)]]. The values in world order are true, true, false versus false, true, false. A common report supplies each archivist’s witness. The converse fails at w0.
# B · Uniqueness
λx.[archivist(x) ∧ read(w,x,p)] has extensions {a}, {a,b}, {a}. The partial results are false, undefined, true. Russellian uniqueness makes the middle result false instead.
# C · Attitudes
For p both readings are true. Ada reads p in both knowledge worlds and each local editor reads p. For q both are false because Ada fails at w0. Remove (a,p) from w1 alone. The current editor Bo still reads p there, but the actual editor Ada no longer does. De dicto stays true and de re becomes false. Restore the original file for D.
# D · Issues
The p-reader sets are {a}, {a,b}, {a}, giving cells {w0,w2} and {w1}. Cy does not know the full answer. Ada’s polar question is resolved positively, while Bo’s is not resolved. Restricting to worlds where Bo read p leaves w1 and Ada read p there, so the modal conditional holds.
# E · Limits
Add the pair (a⊕b,q) to the collective relation at w0 in one extension and omit it in another. Both preserve the atomic table. For downward scope, let both archivists be in the restrictor and only Ada satisfy a wide property. Shrink the property to the empty set. Exactly one becomes false.
Allow five points per part: two for the formal representation, two for the derivation or model calculation and one for a clear limit or contrast. Redo any part where the representation and the final answer disagree, even if the final truth value was right.`
    }
  ]
};

function entailmentLab() {
  const rules = {
    Every:(p,q)=>(p & q)===p,
    Some:(p,q)=>(p & q)!==0,
    No:(p,q)=>(p & q)===0,
    'Exactly one':(p,q)=>[1,2,4].includes(p & q)
  };
  return {
    html:`<figure id="entailmentLab"><figcaption>Finite countermodel search</figcaption>
      <label>Determiner <select>${Object.keys(rules).map(name=>`<option>${name}</option>`).join('')}</select></label>
      <label>Position <select><option>Restrictor</option><option>Scope</option></select></label>
      <label>Direction <select><option>Upward</option><option>Downward</option></select></label>
      <label>Individuals <select><option>1</option><option>2</option><option selected>3</option></select></label>
      <p role="status"></p></figure>`,
    start(root) {
      const lab = root.querySelector('#entailmentLab');
      const [det,position,direction,size] = lab.querySelectorAll('select');
      // Each bit records the membership of one individual in a set.
      const show = mask => '{'+['a','b','c'].filter((_,i)=>mask & (1<<i)).join(', ')+'}';
      function update() {
        const count = 2**Number(size.value);
        const test = rules[det.value];
        let failures=0, total=0, witness='';
        for (let n=0;n<count;n++) for (let w=0;w<count;w++) {
          if ((n & w)!==n) continue;
          for (let f=0;f<count;f++) {
            const holds = set=>position.selectedIndex ? test(f,set) : test(set,f);
            const [from,to] = direction.selectedIndex ? [w,n] : [n,w];
            total++;
            if (holds(from) && !holds(to)) {
              failures++;
              witness ||= `N = ${show(n)}, W = ${show(w)}, F = ${show(f)}. Premise true, conclusion false.`;
            }
          }
        }
        lab.querySelector('p').textContent = `${failures} countermodels in ${total} triples. ${witness || 'No failure at this size. Give a general proof or try a larger domain.'}`;
      }
      lab.onchange = update;
      update();
    }
  };
}
