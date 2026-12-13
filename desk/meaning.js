const meaningModule = {
  id:'LING-106', title:'Semantics and Pragmatics I',
  goal:'Determine what a sentence guarantees, what a speaker takes for granted and what a listener can reasonably infer.',
  entry:'Review chapters 7 and 8 of Foundations. Work through the model calculations before checking them. Section 5 ends with a midterm problem. Section 11 is a cumulative examination. All dialogues and records are constructed.',
  sources:`<p>For an introduction see Kroeger, <a href="https://doi.org/10.5281/zenodo.1164112">Analyzing Meaning</a> (2018). For quantification see Barwise and Cooper (1981), Generalized Quantifiers and Natural Language. For speaker reasoning see Grice (1975), Logic and Conversation, and Frank and Goodman (2012), Predicting Pragmatic Reasoning in Language Games.</p>
  <p>Further reading: Stalnaker (1974), Pragmatic Presuppositions; Kennedy (2007), Vagueness and Grammar; Austin (1962), How to Do Things with Words; Potts (2007), The Expressive Dimension. The exercises are independent of the Stanford assessments.</p>`,
  units:[
    {
      id:'entailment', title:'Truth across possible situations',
      lead:'A report says that Lena signed the contract and posted it. Which part of the report would you have to retract if she never posted anything?',
      text:`# Hold the interpretation fixed
A sentence entails another when every situation that makes the first true also makes the second true. Keep the time, referents and word senses fixed. If Lena signed and posted the contract, she signed it. The converse fails. Imagine she signed it and left it in a drawer. This is a counterexample because the proposed premise is true and the proposed conclusion false.
A case where both claims are true does not demonstrate entailment. A case where the premise is false cannot refute it. To show mutual entailment, establish both directions separately. To show incompatibility, show that the two statements cannot both be true. Two incompatible claims need not exhaust the possibilities: Exactly two people came and Exactly three people came can both be false.
# Names and reference
A model gives us a domain of individuals and an interpretation for expressions. Suppose the domain contains a person p and a person q. Lena and the pen name Ash both refer to p. The predicate arrived is true of p alone. Lena arrived and Ash arrived have the same truth value in this model. That need not make the two sentences equally informative to someone learning the identity.
In this simple account a name contributes its referent. Substitution inside a report of belief poses a problem. A reader can know that Ash wrote a novel without knowing the name Lena. Before treating substitution as a general law, distinguish a simple predication from a report of what someone believes.`,
      practice:[['To refute an entailment, what truth values must premise and conclusion have? Enter T or F for each, without spaces.','TF','The premise must hold in the counterexample.','Only a true premise with a false conclusion defeats entailment.']],
      task:'Compare A: Noor bought a red bicycle, B: Noor bought a bicycle, C: Noor did not buy a red bicycle. Assume the same time interval and an ordinary color reading. For each pair identify entailment, incompatibility or neither. Construct a situation where B and C hold together. Does replacing red with fake preserve the inference from A to B?',
      key:'A entails B, but a blue bicycle alone defeats the converse. A and C contradict one another under ordinary two-valued negation. B and C are compatible if Noor bought only a blue bicycle. Neither entails the other: buying only a red bicycle defeats B to C, buying nothing defeats C to B. A fake bicycle could be a stage prop, so the inference to a bicycle is no longer guaranteed.'
    },
    {
      id:'adjectives', title:'Combining properties',
      lead:'A wooden chair is wooden and a chair. A former chair of a committee need not currently be its chair. The same syntax does not guarantee the same operation on meanings.',
      text:`# Intersection
The extension of an expression is what it denotes in a given model. Let the extension of wooden be {a, c, d} and the extension of chair be {a, b, c}. Intersection keeps exactly the members common to both sets. The extension of wooden chair is {a, c}. An intersective adjective supports both inferences: this is a chair and this is wooden.
Intersection also predicts that if two nouns have the same extension in a model, combining either with the same fixed intersective adjective gives the same result. This prediction provides a stronger test than checking whether the result is a subset of the noun alone.
# When the noun supplies a standard
An excellent surgeon might be a poor violinist. Imagine that exactly the same three people are surgeons and violinists. One ranks first in surgery and last in music. Excellent surgeon and excellent violinist can differ even though the two nouns pick out the same individuals. A single fixed set of excellent people intersected with each noun cannot deliver that difference. A possible repair supplies a dimension of evaluation from the activity.
A subsective use guarantees membership in the noun extension without requiring an independent fixed adjective extension. Former behaves differently still. A former senator need not be a senator now. To interpret former, the account needs information about another time.`,
      task:'Suppose current senators are {a, b}, senators last year were {b, c}, and people wearing blue are {a, c}. Calculate blue senator now. Under a two-date simplification, define former senator and calculate blue former senator. Why does the past status of b not suffice? Give a limit of the two-date simplification.',
      key:'Blue senator now picks out a. Former senator here requires membership last year and nonmembership now, giving c. Intersect with current blue to retain c. Individual b still holds office. A two-date record misses a person who served between observations or earlier. A treatment of former blue senator would also need to specify when blue is evaluated.'
    },
    {
      id:'compounds', title:'Compounds and implicit relations',
      lead:'A glass factory need not be made of glass. A glass roof need not produce glass. The modifier and head do not name the relation between them.',
      text:`# Make the relation visible
On a common reading, a glass factory is a factory that produces glass. A glass roof is a roof made of glass. In each case the right member supplies a category. The first member helps restrict it. Represent the meaning as the entities x such that x is a head noun and x bears relation R to the modifier’s denotation. The formula is a starting point. It does not tell us which R to use.
A simple rule that always chooses made of fails on a brick factory that manufactures glass. A rule that always chooses produces fails on a roof made of glass. The typical function of a factory and the typical material of a roof make certain relations easy to recover. Those expectations can be overridden. At an architecture exhibition, the label glass factory might identify a model built entirely from glass rather than the material produced inside.
# Structure constrains interpretation
In school uniform shop the immediate constituents might be school uniform and shop. The result could be a shop selling school uniforms. With school modifying uniform shop, a school could operate the shop even if it sells work uniforms. Bracketing constrains which relation is resolved first. It does not uniquely determine the relation.
A compositional account says that a complex meaning depends on the meanings of the parts and their mode of combination. Allowing a contextual relation is compatible with that claim only if we say how context supplies the relation. Choosing a new relation after every counterexample risks making the account impossible to test.`,
      task:'Provide two contexts for paper cup factory. Write brackets and an explicit relation at each level. Give one context where the same bracketing admits two relations. Evaluate the claim that all noun modifiers denote material.',
      key:'[[paper cup] factory] can manufacture cups made of paper. At a miniature exhibition the same bracketing could identify a model factory constructed from paper cups. [paper [cup factory]] could instead describe a paper model of a factory making ceramic cups. The outer relation in the manufacturing reading is not material. Real-world plausibility changes which reading is accessible, so context is part of the evidence.'
    },
    {
      id:'composition', title:'A small semantic grammar',
      lead:'If Ari trusts Bo but Bo does not trust Ari, the grammar must retain argument order. A set of the people mentioned will not do.',
      text:`# Functions and arguments
Write e for the type of an individual and t for the type of a truth value. A predicate such as sleeps has type e → t. It takes one individual and returns true or false. A proper name supplies an individual. To evaluate Ari sleeps, apply the predicate to the individual denoted by Ari.
A transitive verb in our fragment combines with its object first. Give trusts the type e → (e → t). The first input supplies the object and the result is a predicate awaiting a subject. Write λy.λx.trust(x,y). Lambda introduces a variable whose value will be supplied later. The order of the two variables in trust(x,y) records subject first, even though y was supplied first.
# Evaluate a finite model
|Name|Individual|People trusted
|Ari|a|b, c
|Bo|b|c
|Cy|c|none
The relation is the set of ordered pairs {(a,b), (a,c), (b,c)}. Substitute b for y to get λx.trust(x,b). Only a satisfies that predicate. Apply it to a to obtain true. Reversing the names asks whether (b,a) is in the relation. It is not.
A small program can do the same work. In Python, with letters treated as strings, define pairs = {('a','b'), ('a','c'), ('b','c')}. Then trusts = lambda y: lambda x: (x,y) in pairs. The expression trusts('b')('a') returns True. No software is needed to evaluate the lookup by hand.`,
      practice:[['How many individuals satisfy trusts Cy? Enter a digit.','2','Find pairs ending in c.','Ari and Bo both occur as first members of pairs ending in c.']],
      task:'Derive Bo trusts Cy and Cy trusts Bo one argument at a time. List the extension of trusts Ari. A programmer writes lambda x: lambda y: (x,y) in pairs but still passes the object first. Which examples expose the bug? Which do not? Explain why a type check alone cannot catch it.',
      key:'Trusts Cy gives {a,b}, which contains b. Trusts Bo gives {a}, which excludes c. Trusts Ari is empty. The reversed program fails on every asymmetric pair, including both examples. Self-pairs always give the same result either way. If both directions are present or absent, that comparison also hides the bug. Each argument is type e, so the type signature permits the swap.'
    },
    {
      id:'quantifiers', title:'Quantification and countermodels',
      lead:'Every reviewer read a paper can be true even when no paper was read by every reviewer. Build a model where the readings separate.',
      text:`# Two sets as inputs
Let A be the reviewers and B the people who arrived. Every A is B means that A is a subset of B. Some A is B means that the intersection contains at least one individual. No A is B means that the intersection is empty. Most A are B means that more members of A are in B than outside B. This last definition assumes finite sets and a strict majority.
Changing the people outside A cannot change any of these results. This property is conservativity: Q(A,B) gives the same result as Q(A,A intersect B). It does not mean the two arguments can be exchanged. Two of three reviewers may be authors while only two of twenty authors are reviewers.
# Scope and witnesses
For each reviewer there is a paper they read: ∀x [reviewer(x) → ∃y (paper(y) and read(x,y))]. The symbol ∀ means for every and ∃ means there exists. The choice of y can depend on x. Reverse the scope: ∃y [paper(y) and ∀x (reviewer(x) → read(x,y))]. Now the same y must work for all reviewers. Call such a value a witness.
In the laboratory, each checked box records a reading relation. Look across rows for the first interpretation and down columns for the second. The domain contains exactly the three reviewers and two papers shown. Record the initial state before changing it.`,
      lab:scopeLab(),
      task:`# Midterm problem
Give three matrices: both readings true, only the reviewer-first reading true, both false. Prove why the fourth combination is impossible. Find the smallest number of links needed for each possible combination in this domain. Then consider an empty set of reviewers with one paper, and a domain with no reviewers and no papers. Use the formulas rather than intuitions about ordinary conversation.
Finally test the inference from Every reviewer read a paper to Some reviewer read a paper. State precisely what assumption makes it valid.`,
      key:`One full column gives both true with three links. Assign reviewers 1 and 2 to paper A and reviewer 3 to B for reviewer-first alone, again three links. Every row needs one link for that reading, so fewer cannot suffice. No links gives both false. A full column supplies a witness to each row, so paper-first alone is impossible.
With no reviewers, no reviewer violates the universal. With one paper, that paper also witnesses the paper-first formula. Without papers the existential fails while the outer universal remains true. The inference to some reviewer requires at least one reviewer. Ordinary conversation may suggest that reviewers exist, but the formula does not require it.
Award two points each for explicit matrices, lower bounds, the proof, empty-domain reasoning about the two sets and the inference restriction. Revise a missed point by writing out the relevant quantifiers in words.`
    },
    {
      id:'implicature', title:'What an informative answer suggests',
      lead:'Asked whether all the samples arrived, a colleague says, “Some arrived.” What would justify concluding that at least one did not?',
      text:`# Separate two conclusions
On an inclusive account, some means at least one. The sentence remains true if all arrived and there was at least one sample. Yet a listener can often infer not all. A conversational implicature is an inference supported by assumptions about the exchange rather than guaranteed by the sentence’s truth conditions.
Reconstruct the argument. The question makes all relevant. If the colleague knew that all arrived, a direct answer would have been available. Assume that the colleague aims to be informative, has no reason to withhold information and would use that answer when warranted. The weaker answer suggests that the colleague is not in a position to assert all. This is a conclusion about knowledge. To conclude not all, add that the colleague knows whether all arrived.
# Try to cancel the inference
Some arrived, possibly all fits a speaker who saw only part of the delivery. Some arrived, in fact all of them can correct an initial understatement. Compare Some arrived, in fact none did. The last continuation contradicts the existential content unless it retracts it. Cancellation is a diagnostic, not a mechanical test: a logically compatible continuation may still sound odd because the original answer was needlessly weak.
# Change the question
If someone asks whether there are enough samples to start a one-sample test, some arrived may settle the practical issue. The alternative all need not matter. Keep the facts fixed and vary the conversational goal to distinguish a change in inference from a change in literal truth.`,
      task:'A librarian says “I have read two of the reports.” Compare an exact numeral analysis with an at-least analysis plus pragmatic strengthening. Write a context favoring each and a continuation that tests the difference. Why does the some/all example not decide the semantics of numerals?',
      key:'For a request for the exact count, two naturally excludes three. At a threshold for permission to vote, I have read two, indeed three, can confirm eligibility. An exact account must explain the latter as correction or a shift of interpretation. A lower-bound account must explain strong exact readings where speaker reasoning seems weak. Numerals need not share the lexical entry or alternatives of some. One cancellation judgment does not settle the issue.'
    },
    {
      id:'reference', title:'Reference under uncertainty',
      lead:'A speaker says “blue” when two objects are blue. A listener can still have a reason to prefer one of them.',
      text:`# A fully specified display
|Object|Color|Shape
|A|blue|circle
|B|blue|square
|C|red|circle
Assume the intended object is equally likely to be A, B or C before anyone speaks. Only one-word descriptions are allowed. The available descriptions are blue, red, circle and square. A literal listener eliminates objects incompatible with the word. Hearing blue leaves A and B equally likely under the initial assumptions.
# Reason about alternatives
Suppose the speaker prefers a description that identifies exactly one object. For B, square is unique. For C, red is unique. For A, both descriptions are ambiguous. If the speaker always chooses a unique description when possible and otherwise chooses randomly between true words, the probability of saying blue is one half given A, zero given B and zero given C. Hearing blue now singles out A.
# Relax a strong assumption
Suppose instead that B elicits blue one time in five. Keep the other probabilities fixed. To infer a target from an utterance, multiply the initial probability of each target by the chance that it elicits that utterance. Then divide by the sum to make the probabilities add to one. The equal prior factors cancel. The weight for A is 0.5 and for B is 0.2. The posterior probability for A is 0.5/0.7, about 0.71. The word blue has not changed its extension.
This is a proposed decision rule, not a measurement of real listeners. The conclusion depends on the available descriptions, the speaker’s visual access and the initial distribution.`,
      practice:[['Under the strict speaker rule, which object is intended on hearing circle? Enter its capital letter.','A','What unique word could the speaker have used for C?','C has red available. A lacks a unique description.']],
      task:'Keep the relaxed rule. Prior probabilities are now A 0.2, B 0.7 and C 0.1. Compute the posterior after blue. What changes if square is not in the speaker’s vocabulary and B always elicits blue? State why using the old speaker rule after removing square is a mistake.',
      key:'The weights are 0.10 and 0.14, so A has 10/24 and B 14/24. The prior now reverses the preference. If B always elicits blue, the weights are 0.10 and 0.70, giving A 1/8 and B 7/8. A speaker cannot avoid blue by choosing an unavailable alternative. The model must specify which alternatives each participant can access.'
    },
    {
      id:'projection', title:'Presupposition and local context',
      lead:'“Has Mina stopped commuting?” need not assert that Mina once commuted. It nevertheless tends to treat her earlier commute as established.',
      text:`# A family of sentences
Compare Mina stopped commuting, Mina did not stop commuting, Has Mina stopped commuting? and Perhaps Mina stopped commuting. The earlier activity remains a natural background assumption across all four. In contrast, a positive claim that the activity ceased does not survive negation or questioning. This persistence is called projection.
A common-ground analysis treats a conversation as having a set of propositions the participants take for granted. A presupposition places a demand on that background. If a listener can reasonably accept the missing information, they may add it without explicit discussion. This accommodation is not proof that the information was already known.
# When an assumption stays local
Compare If Mina used to commute, she has stopped commuting with If Mina owns a bicycle, she has stopped commuting. In the first conditional, the antecedent supplies the needed background for interpreting the consequent. The whole utterance need not commit the speaker to a previous commute. Owning a bicycle does not supply the same information. A simple rule that every embedded trigger projects to the entire sentence predicts too much.
# Challenge the premise
A response such as Wait, she never commuted challenges the background rather than answering yes or no. A speaker can also explicitly reject a mistaken premise under negation. Use a family of tests and a stated context rather than assuming that every inference that survives one negative sentence is a presupposition.`,
      task:'Analyze Ravi returned to the island using an ordinary spatial reading. Construct a negative, a question and a conditional where the earlier visit is supplied locally. Compare with Ravi visited the island. State why being on the island before does not entail that Ravi was a tourist.',
      key:'Ravi did not return to the island and Did Ravi return to the island? normally retain the background of earlier presence. If Ravi was on the island before leaving for school, he may have returned to it supplies earlier presence locally. Visited need not carry that background. Return can describe a former resident, so an earlier tourist visit is too specific.'
    },
    {
      id:'context', title:'Vagueness and context dependence',
      lead:'Two speakers agree that a tower is 45 metres high. They disagree about whether it is tall. Disagreement about measurement is only one possible explanation.',
      text:`# Fix the comparison class
A simple degree analysis assigns a height to each object and a threshold to the context. In an exercise where tall means strictly above 30 metres among village towers, a 45-metre tower qualifies. With a 60-metre threshold among city towers it does not. The thresholds illustrate a model. They are not survey findings or dictionary definitions.
Changing the comparison class can change the standard. Even with the class fixed, speakers may hesitate about borderline cases. Context sensitivity and vagueness should therefore be separated. I changes referent with speaker, but once the speaker of an ordinary utterance is identified there need not be any borderline case of who I denotes.
# The small-step problem
Start with a tower everyone classifies as tall. Suppose removing one millimetre can never turn a tall tower into one that is not tall. Apply that assumption repeatedly and eventually a very short tower must count as tall. The reasoning is valid if the premises hold. A response needs to identify what goes wrong: perhaps the tolerance claim is not exceptionless, or the judgments do not behave like fixed binary values.
# Test an interval account
Instead of a fixed threshold, permit any threshold from 40 to 50 metres. On the strictly-above rule, 55 metres qualifies under every admissible choice. A 35-metre tower qualifies under none. At 45 metres some choices give true and others false. This represents indeterminacy without identifying the degree of truth with the proportion of voters saying yes.`,
      task:'Classify towers of 40, 50 and 50.1 metres under the interval account. Include both endpoints as admissible thresholds. Repeat with at least instead of strictly above. Which boundary cases change? Explain why a fixed threshold model and a survey of judgments need not yield the same curve.',
      key:'Strictly above: 40 fails throughout, 50 is mixed because it fails at 50, and 50.1 passes throughout. With at least, 40 is mixed, 50 passes throughout and 50.1 still passes. A population of speakers with different sharp thresholds can yield a smooth proportion of yes answers. This does not demonstrate that any one individual has a graded lexical meaning.'
    },
    {
      id:'acts', title:'Actions, authority and expressive meaning',
      lead:'The same words can describe a decision in a rehearsal and bring it into effect at a meeting. The difference lies partly in who is entitled to act.',
      text:`# Three levels of description
A speaker produces a meaningful expression, performs an act such as requesting or promising, and may cause an effect such as persuading someone. Austin called these locutionary, illocutionary and perlocutionary dimensions. In Can you close the window? the sentence asks about ability. In a cold room it can function as a request. The listener may understand the request perfectly and still leave the window open.
A felicity condition is a circumstance required for a speech act to succeed in the intended way. I adjourn the meeting requires an appropriate procedure, an ongoing meeting and an authorized speaker. An audience member repeating the words in a sound check does not normally adjourn anything. An unsuccessful attempt need not contain a false description.
# Attitude alongside description
Compare The printer jammed again with The damn printer jammed again. Both can report the same malfunction. The second also conveys an attitude. In Did the damn printer jam again? the malfunction is questioned while the attitude can persist. The earlier jam suggested by again can persist too. Persistence alone therefore fails to distinguish expressive content from background information.
In a direct quotation the attitude may belong to the quoted speaker. Register, social relationship and setting affect the force of an expletive. A word used affectionately in one exchange can be offensive in another. An analyst should identify the source of a judgment rather than infer a universal social value from a single occurrence.`,
      task:'A chair says “Could we end this meeting now?” A technician says the same words while reading a script. Compare the possible acts, effects and authority conditions. Then analyze “The damn meeting has started again” under negation and quotation. Keep the prior event and speaker attitude separate.',
      key:'The chair may propose adjournment or request agreement, but a question alone need not complete a formal procedure. The technician may perform a reading without a request. Either utterance might cause people to leave. The damn meeting has not started again can preserve irritation and the earlier start while denying a new start. In a quotation the irritation can be attributed to the quoted voice without the reporter sharing it. An earlier start is a claim about events, not about anyone’s attitude.'
    },
    {
      id:'exam', title:'Final examination: interpreting a report',
      lead:'Use a single report to test how far a model of truth can take you. Then identify which additional assumptions are needed for the rest.',
      text:`# Records
Three editors considered two manuscripts, X and Y. The table gives all approvals this month. Last month Ari approved X and the other two approved nothing.
|Editor|Approved this month|Senior editor
|Ari|X|yes
|Bo|Y|yes
|Cy|X and Y|no
At a meeting the director asks, “Did all the editors approve X?” An assistant answers, “Some editors approved X. Ari approved it again.” A visitor later reports, “Every editor approved a manuscript.” The chair asks, “Can we release the decisions now?”
Treat senior as a fixed employment category for this exercise. Approvals concern manuscripts, not each other. Assume ordinary affirmative readings unless a question explicitly asks for alternatives.`,
      task:`Allow two hours. Answer all five parts before reading the key.
1. Give the extension of senior editor and of approved X. Evaluate Most editors approved X and Most senior editors approved X. Is most upward monotone in its second argument? In other words, can enlarging the set of approvers turn truth to falsity with the first set fixed? Prove your answer.
2. Formalize both scope readings of the visitor’s report. Evaluate each. Change exactly one approval to make both true. Explain which entailment holds independently of these records.
3. Derive a possible not-all inference from the assistant’s first sentence. Repeat for an assistant who saw only Ari’s file. Distinguish what is true in the records from what the listener can infer.
4. Identify the background of again. Test it under negation and in a conditional. Compare with the expressive effect of adding damn before manuscript in the visitor’s report.
5. Analyze the chair’s question as an inquiry and as an indirect request. Give a response that satisfies only one purpose. End with a paragraph revising an overly strong claim you made in the first pass.`,
      key:`# Model analysis
Senior editors = {Ari, Bo}. Approved X = {Ari, Cy}. Two of three is a strict majority. One of two is not. Enlarging the second argument cannot reduce the number of successes among a fixed set of editors and cannot increase failures. A strict majority therefore remains one.
∀x [editor(x) → ∃y (manuscript(y) and approve(x,y))] is true. ∃y [manuscript(y) and ∀x (editor(x) → approve(x,y))] is false. No column is full. Add Bo’s approval of X or Ari’s approval of Y. A shared witness always supplies an individual witness for each editor. The original table defeats the converse.
Some establishes at least one approval of X. A fully informed cooperative assistant could have said all if it were true and relevant. Not doing so suggests not all. With access only to Ari’s record, a speaker could lack evidence for all even if all approved. The actual table makes not all true independently of this conversational reasoning.
Ari did not approve X again still suggests an earlier approval. If Ari approved X last month, she may have approved it again supplies the earlier event inside the conditional. Damn can express a negative stance without requiring an earlier event. Test attribution by placing the utterance in a direct quotation.
The chair might ask whether policy permits release or request immediate action. “Yes, the embargo expired” can settle the policy inquiry without releasing anything. Recognizing a request is not the same as carrying it out.
# Mark and revise
For each part award one point for a correct conclusion, one for explicit evidence, one for the reasoning connecting them and one for a relevant limitation or contrast. Rewrite the least supported part using a different model or dialogue. Record which assumption changed. A total out of 20 is a self-check, not an independent grade.`
    }
  ]
};

function scopeLab() {
  return {
    html:`<figure id="scopeLab"><figcaption>Who read which paper?</figcaption>
      ${[1,2,3].map(n=>`<fieldset><legend>Reviewer ${n}</legend>${['A','B'].map(p=>`<label><input type="checkbox" aria-label="Reviewer ${n} read paper ${p}" ${p===(n===3?'B':'A')?'checked':''}>Paper ${p}</label>`).join('')}</fieldset>`).join('')}
      <p role="status"></p><button class="secondary" type="button">Clear readings</button></figure>`,
    start(root) {
      const lab = root.querySelector('#scopeLab');
      const fields = [...lab.querySelectorAll('fieldset')];
      function evaluate() {
        const matrix = fields.map(f=>[...f.querySelectorAll('input')].map(c=>c.checked));
        const missing = matrix.flatMap((row,i)=>row.some(Boolean)?[]:[i+1]);
        const shared = ['A','B'].filter((_,i)=>matrix.every(row=>row[i]));
        lab.querySelector('[role=status]').textContent =
          'Reviewer first: ' + (missing.length ? 'false. Empty rows: '+missing.join(', ') : 'true. Every row has a mark') +
          '. Paper first: ' + (shared.length ? 'true. Shared: '+shared.join(', ') : 'false. No complete column') + '.';
      }
      lab.onchange = evaluate;
      lab.querySelector('button').onclick = () => {
        for (const box of lab.querySelectorAll('input')) box.checked = false;
        evaluate();
      };
      evaluate();
    }
  };
}
