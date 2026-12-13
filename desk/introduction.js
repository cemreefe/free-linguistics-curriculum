function introduction() {
  main.innerHTML = `<article>
    <div class="stamp">LING 101 / Chapter 1</div>
    <h1>Evidence and explanation</h1>
    <figure class="agreement-study">
      <svg viewBox="0 0 420 124" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
        <defs>
          <g id="brass-key">
            <path fill="#f5cb77" d="M48 25H128V46H117V37H109V46H99V35H48A24 24 0 1 1 48 25Z"/>
            <circle cx="19" cy="30" r="7" fill="#e2eadc"/><path d="M54 30H123M31 12Q43 16 44 25"/>
          </g>
          <g id="cabinet" fill="#faf8ef">
            <path d="M0 12L15 3H75V98L60 108H0Z"/><path fill="#b6cbb7" d="M60 12L75 3V98L60 108Z"/>
            <path d="M0 12H60V108M6 19H54V100H6Z"/><path d="M30 19V100M24 53V66M36 53V66"/>
          </g>
        </defs>
        <use href="#brass-key" x="45" y="32"/>
        <use href="#brass-key" x="45" y="64" visibility="hidden"/>
        <use href="#cabinet" x="249" y="6"/>
        <use href="#cabinet" x="331" y="6"/>
      </svg>
      <div class="example-line" aria-live="polite" aria-atomic="true">The <strong>key</strong> to the cabinets <strong>is</strong> missing.</div>
      <div class="count-switches">
        <button type="button" aria-pressed="false">Two keys</button>
        <button type="button" aria-pressed="true">Two cabinets</button>
      </div>
      <figcaption>Change one noun at a time. Which change turns <i>is</i> into <i>are</i>?</figcaption>
    </figure>
    <p>You can choose the right verb without knowing why. To explain your choice, you need a rule that works on new sentences too.</p>

    <h2>1.1 What a grammar describes</h2>
    <p>A <b>grammar</b> is the system of patterns that connects forms to meanings. We also use the word for a linguist’s account of that system.</p>
    <div class="evidence-pair">
      <div><b>Prescriptive</b><p>“Write <i>To whom did you speak?</i> in a formal letter.”</p>Advice about what to use.</div>
      <div><b>Descriptive</b><p>“Many speakers say <i>Who did you speak to?</i> in conversation.”</p>A claim about what people use.</div>
    </div>
    <p>We can check the second claim against conversations. An editor’s preference cannot settle it. Usage varies across communities. Signed languages have grammars too.</p>

    <h2>1.2 What counts as evidence?</h2>
    <blockquote class="example-line">The seventh violinist misplaced a jar of saffron.</blockquote>
    <p>Have you heard that sentence before? Does it sound like English? Your answers can differ.</p>
    <div class="evidence-pair">
      <div><b>Frequency</b><p>How often does it occur?</p>Count examples in a <b>corpus</b>, a collection of language samples.</div>
      <div><b>Acceptability</b><p>How natural does it sound?</p>Consider the context. An unlikely event can make a sentence sound odd.</div>
    </div>
    <p>A count of zero does not make a sentence impossible. Perhaps nobody in the sample had reason to mention saffron. And if a sentence is hard to follow, try shortening it before blaming the grammar.</p>

    <h2>1.3 Two rules that fit</h2>
    <p>In these examples, the verb changes between <i>is</i> and <i>are</i> to match a noun in number. Linguists call this <b>agreement</b>. Which noun matters?</p>
    <figure class="rule-paths">
      <figcaption>The label on the bottle <i>is</i> faded.</figcaption>
      <div><span>A · Nearest noun</span><b>bottle</b><span aria-hidden="true">→</span><i>is</i></div>
      <div><span>B · Head of subject</span><b>label</b><span aria-hidden="true">→</span><i>is</i></div>
    </figure>
    <p>Rule A looks back from the verb to the first noun it finds. Rule B looks at the whole subject. Its central noun, the <b>head</b>, is <i>label</i>. The words <i>on the bottle</i> tell us which label.</p>
    <p>Make both nouns plural: <i>The labels on the bottles are faded.</i> Both rules still work. To tell them apart, change just one noun.</p>

    <section>
      <div class="stamp">Prediction</div>
      <p>The labels on the bottle ___ faded.</p>
      <p>Which form does <em>Rule A</em> predict? Apply the rule literally, even if the result sounds wrong.</p>
      <button class="action" type="button" data-form="is">is</button>
      <button class="action" type="button" data-form="are">are</button>
      <p role="status"></p>
    </section>

    <h2>1.4 A controlled comparison</h2>
    <p>Compare the two rules with the usual form in standard written English. The shaded rows show where the predictions differ. These are constructed examples, not counts of real speech.</p>
    <table class="agreement-table"><thead><tr><th>Subject</th><th>A</th><th>B</th><th>Usual</th></tr></thead><tbody>
      <tr><td>The label on the bottle</td><td>is</td><td>is</td><td>is</td></tr>
      <tr><td>The label on the <b>bottles</b></td><td>are</td><td>is</td><td>is</td></tr>
      <tr><td>The <b>labels</b> on the bottle</td><td>is</td><td>are</td><td>are</td></tr>
      <tr><td>The labels on the bottles</td><td>are</td><td>are</td><td>are</td></tr>
    </tbody></table>
    <p>Changing <i>bottle</i> to <i>bottles</i> leaves the verb alone. Changing <i>label</i> to <i>labels</i> changes the verb. That favors Rule B.</p>
    <p>But if we call a noun the head just because it agrees, Rule B can never fail. Can we find the head without looking at the verb?</p>
    <figure class="rule-paths">
      <figcaption>Remove part of the subject</figcaption>
      <p>The label <s>on the bottle</s> → still a label</p>
      <p><s>The label</s> on the bottle → a location</p>
    </figure>
    <p>Only the first cut preserves what the subject names. That gives us an independent reason to treat <i>label</i> as the head.</p>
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
  const study = main.querySelector('.agreement-study');
  const switches = [...study.querySelectorAll('button')];
  const objects = study.querySelectorAll('use');
  switches.forEach(button => {
    button.onclick = () => {
      button.setAttribute('aria-pressed', button.getAttribute('aria-pressed') !== 'true');
      const [keys, cabinets] = switches.map(b => b.getAttribute('aria-pressed') === 'true');
      objects[0].setAttribute('y', keys ? 3 : 32);
      objects[1].setAttribute('visibility', keys ? 'visible' : 'hidden');
      objects[2].setAttribute('x', cabinets ? 249 : 290);
      objects[3].setAttribute('visibility', cabinets ? 'visible' : 'hidden');
      study.querySelector('.example-line').innerHTML =
        `The <strong>${keys ? 'keys' : 'key'}</strong> to the ${cabinets ? 'cabinets' : 'cabinet'} <strong>${keys ? 'are' : 'is'}</strong> missing.`;
    };
  });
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
