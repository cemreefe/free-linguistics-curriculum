const grammar = [
  {
    id: 'constituents', title: 'Constituents and categories', sessions: '11–12',
    lead: 'The photographer saw the dancer with the telescope. Who had the telescope? The words arrive in one order. They can form two structures.',
    reading: `
# Distribution before definition
A noun need not name a physical thing. Silence and destruction can occur after the and before surprised us. Destroy cannot ordinarily occupy that position on its own. Distribution is the set of environments in which an expression occurs. Use several environments before assigning a category. In they photograph birds and the photograph faded, the same spelling has a different distribution.
A constituent is a group of words, or a single word, that behaves as a unit in a structure. A noun phrase (NP) can include a determiner, a noun and material modifying it. A prepositional phrase (PP) can contain a preposition and its object. A verb phrase (VP) contains a verb and its dependents. Some theories label the whole nominal expression DP rather than NP. We use NP consistently here so we can compare analyses.
# Tests as arguments
Try replacing the dancer with the telescope with her. The photographer saw her can preserve the reading where the object is a dancer identifiable by a telescope. To keep the reading in which the photographer used the telescope, substitute for the dancer alone: The photographer saw her with the telescope. Substitution supports a possible grouping. It does not force a single interpretation of the original.
Try a different construction. In answer to Who did the photographer see?, the dancer with the telescope works as a single answer. In answer to How did the photographer see the dancer?, with the telescope is a plausible answer. Moving the PP to the front also favors the instrument reading: With the telescope, the photographer saw the dancer. Ask which interpretation survives each test.
# Recording structure
Read a bracket pair as the boundaries of a constituent. The label after the opening bracket names the category. The same phrase can be nested inside another phrase of that category.
|Attachment|Predicate structure
|Noun|[VP saw [NP the dancer [PP with the telescope]]]
|Verb phrase|[VP [VP saw [NP the dancer]] [PP with the telescope]]
The lower PP in the first analysis describes the dancer. In the second it modifies the seeing event. This is structural ambiguity. A homonym like bank can give two interpretations without changing the brackets. A convincing account tells us where the ambiguity enters.
# What a grammar predicts
Consider rules S → NP VP, VP → V NP, NP → Det N, PP → P NP. Starting with S, replacing each label by its expansion yields a subject and a transitive predicate. These four rules cannot yet attach the PP anywhere in the sentence. Adding NP → NP PP and VP → VP PP makes both readings possible. Each new rule also allows repeated application. A photograph of a dancer with a telescope on a balcony now has several potential structures.
The rules overgenerate in another direction. If V permits both admire and disappear without qualification, the grammar predicts the child disappeared the book in the ordinary intransitive sense of disappear. A verb can constrain which complements it takes. A location is optional with sleep but normally required in put the key on the shelf. The requirement belongs to a particular use of a verb, not to all VPs.`,
    checks: [
      ['In I found it under the stairs, what does it replace on the location-of-finding reading of I found the box under the stairs?', 'the box', 'the box under the stairs', 0, 'The location remains outside the pronoun.'],
      ['Which addition permits several nested nominal modifiers?', 'VP → V NP', 'NP → NP PP', 1, 'The second expansion contains another NP and can apply again.']
    ],
    prompt: 'Give two bracketed structures for Maya photographed the visitor on the bridge. Paraphrase each. Construct a substitution and a question-answer test that support different attachments. Explain why an odd paraphrase alone would not rule out one structure.',
    answer: '[VP photographed [NP the visitor [PP on the bridge]]] identifies which visitor. [VP [VP photographed [NP the visitor]] [PP on the bridge]] locates the event. Who did Maya photograph? The visitor on the bridge supports the larger NP. Maya photographed her on the bridge leaves a separate location. In one context Maya was in a boat. In another she stood on the bridge. Context changes plausibility without requiring a change to the grammar.',
    source: 'Anderson et al., Essentials of Linguistics, 2nd ed., chapter 6. Carnie, Syntax: A Generative Introduction, 4th ed., chapters 3–4.'
  },
  {
    id: 'dependencies', title: 'Structure and dependency', sessions: '13–17',
    lead: 'In The child who is singing can swim, two auxiliaries precede verbs. Which auxiliary belongs at the start of a question about swimming ability?',
    reading: `
# Clauses inside clauses
An auxiliary is a verb such as can or have that combines with other verbal material. In The child can swim, the yes/no question Can the child swim? puts the auxiliary before the subject. A linear rule might say to front the first auxiliary. A structural rule specifies the auxiliary of the main clause.
Now extend the subject: [The child [who is singing]] can swim. The relative clause who is singing modifies child. Is belongs to that clause. Can belongs to the main clause. The structural account gives Can the child who is singing swim? The first-auxiliary account gives a sequence starting with Is the child who singing. The larger subject distinguishes the rules. A subject with only one word never could.
This operation depends on English clause type. We ask Can she swim? but say I wonder whether she can swim. The embedded question does not normally invert in this variety. In She swims, there is no separate auxiliary to move. Does she swim? introduces do and places tense and agreement on it. Predicting Does she swims? marks the agreement twice.
# Dependencies across a distance
Compare Mina borrowed the atlas and Which atlas did Mina borrow __? The blank marks the position where we interpret the object. The fronted phrase is a filler and the interpreted position is a gap. The dependency can cross a clause boundary: Which atlas did Jo think [Mina borrowed __]? Distance alone is not a sufficient limit.
Compare Who did Jo meet __? with Which atlas did Jo meet [the person who borrowed __]? Many speakers find the second question sharply degraded on the intended reading. The gap lies inside a relative clause. An island is a domain from which such dependencies are restricted. A fair test compares several matched examples. Long or implausible sentences can be difficult even in the absence of an island.
# Local interpretation
In Ana praised herself, the reflexive object refers back to Ana. In Ana said [Bea praised herself], the simple local reading connects herself to Bea, not Ana. In Ana said [Bea praised her], the pronoun can refer to Ana but normally cannot refer to Bea. Merely checking that a matching name appeared earlier will not capture this contrast.
A standard structural relation is c-command. In a simple branching tree, look at the first branching node above a constituent. The constituent c-commands its sister and what its sister contains, not the material inside itself. In [S [NP Ana] [VP praised herself]], the subject NP c-commands the object. In [S [NP Ana’s sister] [VP praised herself]], the whole subject does, but the possessor Ana inside it does not. The reflexive refers to the sister. These claims concern ordinary object reflexives in these clauses. Reflexives inside picture nouns and emphatic uses need separate treatment.
# A diagnostic habit
Draw brackets before deciding what a rule can see. Put a distracting auxiliary or possessor inside one constituent. If the analysis changes merely because a word is closer, it is probably using linear order where a structural relation was intended.`,
    checks: [
      ['The dogs that are barking have eaten. Start the main yes/no question.', 'Are', 'Have', 1, 'Have belongs to the main clause. Are stays in the relative clause.'],
      ['In Lea’s aunt introduced herself, who did the reflexive pick out?', 'the aunt', 'Lea', 0, 'The whole subject supplies the local antecedent, not the embedded possessor.']
    ],
    prompt: 'Form a direct yes/no question and an embedded question after I wonder whether from The teacher who has arrived will speak. Give a counterexample to a last-auxiliary rule using a relative clause in the object. Identify the subject of each clause.',
    answer: 'Will the teacher who has arrived speak? I wonder whether the teacher who has arrived will speak. The subject of speak includes the relative clause. Who is the relative subject linked to teacher. I is the subject of wonder. In The teacher will greet the visitor who has arrived, the final auxiliary has belongs to the relative clause inside the object. Will the teacher greet the visitor who has arrived? fronts will. The rule selects neither a fixed first nor a fixed last position.',
    source: 'Crain and Nakayama (1987), Structure dependence in grammar formation, Language 63, 522–543. Carnie, Syntax: A Generative Introduction, 4th ed., chapters 4–5.'
  },
  {
    id: 'semantics', title: 'Meaning and inference', sessions: '17–19',
    lead: 'Three people arrived does not tell us who they were. It still rules out many possible situations. We can study meaning by asking which situations a sentence rules out.',
    reading: `
# Truth conditions and entailment
To know the truth conditions of a declarative sentence is to know what a situation must be like for the sentence to be true. You can know these conditions without knowing whether the sentence is true. To test whether P entails Q, search for a situation where P is true but Q false. One such counterexample defeats entailment. One example where both are true cannot establish it.
Mira bought a red bicycle entails Mira bought a bicycle on the ordinary literal reading. The reverse fails in a situation where Mira bought only a blue bicycle. This direction matters. A contradiction cannot be true in any situation under the chosen interpretation, as in Asha left and Asha did not leave at the same time in the same sense.
# Composition in a small model
Let our domain consist of Ada, Ben and Cy. Interpret a one-place predicate as a set of individuals. The predicate slept denotes {Ada, Cy}. Student denotes {Ada, Ben}. The sentence Ada slept is true because Ada is a member of the first set. Ben slept is false. These are claims about an invented model, not about the names themselves.
The expression student who slept picks out the intersection {Ada}. Every student slept requires the student set to be a subset of the sleeper set. Ben is a counterexample. Some student slept requires a nonempty intersection. Ada is a witness. No student slept requires an empty intersection. That fails for the same reason. In this formalization, every student slept is true if the student set is empty. Ordinary conversation may suggest that there are students even when logic does not require it.
# Relations and argument order
An expression such as thanked denotes a set of ordered pairs. Let the set be {(Ada, Ben), (Cy, Ben)} with the thanker first. For each possible subject x, ask whether (x, Ben) is present. The phrase thanked Ben denotes {Ada, Cy}. Ben thanked Ada is false. Interchanging two names preserves the vocabulary but changes the truth conditions.
# Inference depends on position
Every student slept entails every first-year student slept because first-year students form a subset of students. But some student slept does not entail some first-year student slept. Our sole sleeping student could be in the second year. Moving from a larger set to a smaller one preserves truth in the restriction of every, not in the restriction of some.
Now change the second predicate. Every student ran quickly entails every student ran, assuming everyone who ran quickly ran. In the second position, enlarging the set preserves truth. A useful semantic description must therefore specify both the quantifier and the position being changed.`,
    checks: [
      ['In the model, which person disproves every student slept?', 'Ben', 'Cy', 0, 'Ben is in student but not in slept. Cy is not a student.'],
      ['Does no bird sang entail no sparrow sang if every sparrow is a bird?', 'No', 'Yes', 1, 'A singing sparrow would also be a singing bird.']
    ],
    prompt: 'Students are {Lin, Jo}. Musicians are {Jo, Sam}. Visited is {(Lin, Jo), (Sam, Lin)}. Evaluate Some student visited a musician, Every musician visited Lin and No student visited Lin. Give a witness or counterexample where possible. Add just one pair to make the second sentence true. What else changes?',
    answer: 'The first is true because Lin visited Jo. The second is false because Jo did not visit Lin, even though Sam did. The third is true because the only visitor to Lin is Sam, not a student. Adding (Jo, Lin) makes the second true. It also falsifies the third because Jo is a student. The first remains true.',
    source: 'Heim and Kratzer, Semantics in Generative Grammar (1998), chapters 1–3. Barwise and Cooper (1981), Generalized quantifiers and natural language, Linguistics and Philosophy 4, 159–219.'
  },
  {
    id: 'pragmatics', title: 'Scope and context', sessions: '20–21',
    lead: 'Every reader consulted a dictionary. Must there have been one dictionary that all the readers consulted?',
    reading: `
# Scope as a choice of order
Suppose Ada consulted only a French dictionary and Bo consulted only a Turkish one. Each reader found a dictionary, but there was no shared volume. The situation makes one reading true and the other false. The difference lies in which expression takes wider scope, meaning which operation applies outside the other.
Write ∀ for every and ∃ for at least one. Restrict r to readers and d to dictionaries. Read the symbols from the outside in. In ∀r ∃d consult(r,d), choose any reader first. Your dictionary choice may depend on that reader. In ∃d ∀r consult(r,d), choose a single dictionary first. The same choice must work for every reader.
The second formula entails the first. Reuse the shared dictionary for each reader. The split example shows why the first does not entail the second. These readings can differ in availability across contexts and speakers. Writing two formulas does not establish that a particular speaker accepts both for a given sentence.
# What a speaker commits to
Imagine a supervisor asks whether all the forms arrived. An assistant reports that some arrived. A listener can infer that not all arrived. Yet Some arrived, in fact all of them is coherent. Under the inclusive meaning of some, the added information cancels an inference rather than contradicting the words.
A conversational implicature is an inference drawn from why someone chose a particular utterance in context. If the assistant knows the full count, all would be more informative. If the assistant has opened just one envelope, ignorance is a better explanation. In either case a report that some arrived still rules out zero arrivals. Compare Some arrived, in fact none did.
# Background assumptions
Nora stopped commuting normally suggests that Nora used to commute. Nora did not stop commuting and Did Nora stop commuting? often carry the same background assumption. Persistence under negation and questioning is evidence for a presupposition. It differs from the main assertion: negating the sentence does challenge whether a stopping event occurred.
Projection is sensitive to context. If Nora used to commute, she has stopped commuting can supply the background inside the conditional rather than commit the speaker to Nora having commuted. Do not classify an inference just by whether it feels obvious. Compare its behavior in several constructions.
# Reference in use
I will bring it here tomorrow gives instructions for retrieving information. The speaker determines I, the utterance date determines tomorrow, and the conversation supplies a salient object and location. A recording played on Tuesday of a promise made on Sunday still concerns Monday. The time of playback is not automatically the time of utterance.`,
    checks: [
      ['Which reading requires a shared dictionary?', '∀r ∃d', '∃d ∀r', 1, 'The outside existential chooses one dictionary before readers vary.'],
      ['Some but not all is stronger than inclusive some. Can the not-all inference normally be cancelled?', 'Yes', 'No', 0, 'Some, indeed all is coherent under the inclusive semantics.']
    ],
    prompt: 'Two reviewers read different reports. One read only A and the other only B. Analyze Every reviewer read a report under two scopes. Then compare Some reviewers read A with Both reviewers read A. Which inferences depend on knowledge of the full situation? Change the scenario so both scope readings hold without making Both reviewers read A true.',
    answer: 'The reader-first reading is true. The shared-report reading is false. Some read A is true and both read A is false. In this model we know the second reviewer did not read A. The sentence with some alone does not entail that conclusion. Give the first reviewer access to B and stipulate that they read it too. Both now read B, while only the first reads A.',
    source: 'Grice (1975), Logic and conversation, in Syntax and Semantics 3, 41–58. Levinson, Pragmatics (1983), chapters 2–4.'
  }
];
