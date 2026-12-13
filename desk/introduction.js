function introduction() {
  main.innerHTML = `<article>
    <div class="stamp">LING 101 / Chapter 1</div>
    <h1>Evidence and explanation</h1>
    <p class="lead">The key to the cabinets <i>is</i> missing. Why does the verb take the singular form when the word immediately before it is plural?</p>
    <p>You probably chose <i>is</i> without having to reason about it. Now imagine writing instructions for someone who has never encountered this pattern. What information must they keep track of? Which words can they ignore? How could you tell if they had learned the wrong rule?</p>
    <p>By the end of this chapter, you should be able to state two explanations for a pattern, design a comparison that separates them, and explain what your evidence leaves open.</p>

    <h2>1.1 What a grammar describes</h2>
    <p>In linguistics, a <b>grammar</b> is a system of patterns that relates linguistic forms to their interpretations. The term also refers to an account of that system. A speaker can use a pattern reliably without being able to state it. A linguist can state a rule precisely and still get it wrong.</p>
    <p>Consider the advice to avoid ending an English sentence with a preposition. An editor who recommends <i>To whom did you speak?</i> over <i>Who did you speak to?</i> is making a <b>prescriptive</b> judgment about which form to use. The observation that many speakers use the second form in conversation is <b>descriptive</b>. We can investigate the circumstances in which each form occurs. The editor's preference cannot settle that question.</p>
    <p>A grammar describes a particular language variety. A construction can be ordinary in one community and unfamiliar in another. Signed languages also have grammars. The examples here come from written English for convenience, but writing is only one way to represent language.</p>

    <h2>1.2 What counts as evidence?</h2>
    <p>A <b>corpus</b> is a collection of language samples. A corpus of conversations can tell us which forms occurred, how often and in what contexts. If a sentence never occurs in the sample, it might be impossible in that variety. It might also describe an event that nobody happened to discuss.</p>
    <p>For example, you probably have not heard <i>The seventh violinist misplaced a jar of saffron</i> before. Yet you can interpret it. A judgment about how natural an example sounds is a different kind of evidence from a count of how often it occurs.</p>
    <p>Linguists call this perceived naturalness <b>acceptability</b>. It can depend on context, memory, and familiarity as well as grammar. If a long sentence is hard to follow, shorten it before concluding that the construction is impossible. If the sentence describes something implausible, try a more ordinary situation.</p>
    <p>The examples below are constructed comparisons, not measurements of how often people use either form. We will account for a common agreement pattern in standard written English.</p>

    <h2>1.3 Two rules that fit</h2>
    <p>English distinguishes singular and plural in the present tense of <i>be</i>. With the third-person subjects here, the choice is between <i>is</i> and <i>are</i>. This dependence of the verb form on another expression is an example of <b>agreement</b>.</p>
    <ol><li>The label on the bottle <i>is</i> faded.</li><li>The labels on the bottles <i>are</i> faded.</li></ol>
    <p>Rule A: choose the verb form that matches the nearest preceding noun in number. In (1) that noun is <i>bottle</i>. In (2) it is <i>bottles</i>. This rule only needs to track the order of words.</p>
    <p>Rule B: choose the form that matches the central noun, or <b>head</b>, of the subject. The subject of (1) is the whole phrase <i>the label on the bottle</i>. Its head is <i>label</i>. The words <i>on the bottle</i> help identify which label. In (2) the head is <i>labels</i>.</p>
    <p>Both rules predict both observations. Adding a hundred more examples in which the two nouns match in number would still leave the choice open. We need a case where the rules disagree.</p>

    <section>
      <div class="stamp">Prediction</div>
      <p>The labels on the bottle ___ faded.</p>
      <p>Which form does <em>Rule A</em> predict? Apply the rule literally, even if the result sounds wrong.</p>
      <button class="action" type="button" data-form="is">is</button>
      <button class="action" type="button" data-form="are">are</button>
      <p role="status"></p>
    </section>

    <h2>1.4 A controlled comparison</h2>
    <p>Keep the head plural. Change only the number of the noun after <i>on</i>. Then repeat the comparison with a singular head. Read each row as a prediction about the same missing verb.</p>
    <table><thead><tr><th>Subject</th><th>A</th><th>B</th><th>Target</th></tr></thead><tbody>
      <tr><td>The label on the bottle</td><td>is</td><td>is</td><td>is</td></tr>
      <tr><td>The label on the bottles</td><td>are</td><td>is</td><td>is</td></tr>
      <tr><td>The labels on the bottle</td><td>is</td><td>are</td><td>are</td></tr>
      <tr><td>The labels on the bottles</td><td>are</td><td>are</td><td>are</td></tr>
    </tbody></table>
    <p>Only the middle rows distinguish the rules. Compare the first two rows: changing <i>bottle</i> to <i>bottles</i> leaves the target verb unchanged. Compare the first and third: changing <i>label</i> to <i>labels</i> changes the verb. The evidence favors Rule B over Rule A.</p>
    <p>There is a trap here. If we define the head as whatever agrees with the verb, Rule B cannot fail. We need independent evidence for the grouping. Try removing the phrase introduced by <i>on</i>. The shorter subject still identifies the same kind of thing: a label. Try removing <i>the label</i> instead. <i>On the bottle</i> cannot serve as the subject with the same interpretation. This asymmetry supports treating the two nouns differently.</p>
    <p>People sometimes produce sentences in which a nearby plural interferes with agreement. Researchers call this effect <i>agreement attraction</i>. A model of how people produce sentences must account for those errors too. The table describes a target pattern, not every utterance a speaker will produce.</p>

    <h2>1.5 Written analysis</h2>
    <p>A third proposal fits every row: match the <i>first noun in the subject</i>. Test this proposal against Rule B. Consider the following sentences about ownership.</p>
    <ol><li>The drivers' route ___ long.</li><li>The driver's routes ___ long.</li></ol>
    <p>Write 150 to 250 words. Identify the head in each subject without using the missing verb as evidence. Give both rules' predictions for both sentences. State which rule you prefer and why. Finally, construct another pair that separates the two rules.</p>
    <label for="analysis">Your analysis</label>
    <textarea id="analysis" rows="8" aria-describedby="storage"></textarea>
    <small id="storage">Saved in this browser only. Keep a separate copy for your records.</small>
    <details><summary>Compare with a model analysis</summary>
      <p>In the first subject, <i>drivers'</i> identifies the owners. The entire expression denotes one route. I can replace the possessive expression with <i>their</i> to give <i>their route</i>. In the second, the same substitution with <i>their</i> gives <i>their routes</i>. The contrast between one route and several survives the substitution. I therefore take <i>route</i> and <i>routes</i> as the heads.</p>
      <p>The first-noun rule predicts <i>are</i> for the plural owners in (1) and <i>is</i> for the singular owner in (2). Rule B predicts the reverse. The target sentences are <i>The drivers' route is long</i> and <i>The driver's routes are long</i>. Only Rule B also covers the earlier label examples without modification.</p>
      <p>For another test, compare <i>The students' apartment is empty</i> with <i>The student's apartments are empty</i>. Both examples distinguish the rules. A pair such as <i>the student's apartment</i> and <i>the students' apartments</i> would not. The number of owners and apartments would change together.</p>
    </details>
    <details><summary>Criteria for revision</summary><ul>
      <li>Did you identify the owners and the things owned independently of agreement?</li>
      <li>Did you state all four predictions, including the ones that fail?</li>
      <li>Does your new comparison force the two rules to disagree?</li>
      <li>Does your conclusion distinguish support for one rule from proof that no other rule could work?</li>
    </ul></details>
    <h2>From sentences to words</h2>
    <p>The difference between <i>driver</i> and <i>drivers</i> matters to agreement. So does the difference between <i>route</i> and <i>routes</i>. In the next chapter, we turn this observation into a question: what is the evidence that these pairs share a unit of meaning smaller than a word?</p>
    <details><summary>Sources and further reading</summary>
      <p>Original instructional examples. For description and grammaticality, see Anderson et al., <a href="https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/">Essentials of Linguistics</a>, second edition, chapters 1 and 6.</p>
      <p>For experimental evidence on agreement errors, see Kathryn Bock and Carol A. Miller (1991), <a href="https://doi.org/10.1016/0010-0285(91)90003-7">Broken agreement</a>, <i>Cognitive Psychology</i> 23, 45-93.</p>
    </details>
    <p>${link(0, 'Continue to morphology')}</p>
  </article>`;
  const draft = main.querySelector('#analysis');
  draft.value = state.analysis || '';
  draft.oninput = () => { state.analysis = draft.value; save(); };
  for (const button of main.querySelectorAll('[data-form]')) {
    button.onclick = () => {
      main.querySelector('[role=status]').textContent = button.dataset.form === 'is'
        ? 'Yes. Bottle is singular. The fact that this prediction sounds wrong is evidence against Rule A.'
        : 'Are fits the sentence, but Rule A ignores labels. Find the noun closest to the blank and try again.';
    };
  }
}
