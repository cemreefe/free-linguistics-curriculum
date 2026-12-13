function assignment() {
  main.innerHTML = `<article><div class="stamp">LING 101 / Written assignment</div>
    <h1>Evidence for allomorphy</h1>
    <p>Two hypotheses can account for the same observations and still make different predictions. In this assignment, identify what the initial data leave unresolved.</p>
    <p>The following forms are constructed. Assume that the plural adds a suffix without changing the root. In this system, <i>i, e</i> are front vowels and <i>u, o</i> are back vowels.</p>
    <table><thead><tr><th>Meaning</th><th>Singular</th><th>Plural</th></tr></thead><tbody>
    <tr><td>net</td><td>mip</td><td>mipet</td></tr>
    <tr><td>reed</td><td>sep</td><td>sepet</td></tr>
    <tr><td>boat</td><td>lun</td><td>lunot</td></tr>
    <tr><td>oar</td><td>ton</td><td>tonot</td></tr></tbody></table>
    <h2>Analysis</h2>
    <p>Write 250 to 400 words. Identify the plural suffixes. Give one rule based on the root vowel and another based on the final consonant. Show how each rule accounts for all four pairs.</p>
    <p>Predict the plurals of <i>lin</i> ‘rope’ and <i>tup</i> ‘hook’ under each rule. Explain why these two nouns provide a stronger test than another noun like <i>mip</i>.</p>
    <label for="draft">Initial analysis</label><textarea id="draft" rows="9"></textarea>
    <small>Stored in this browser only. Keep a separate copy of your work.</small>
    <details><summary>Additional evidence: open after recording your predictions</summary>
    <p>The observed plurals are <i>linet</i> and <i>tupot</i>. State which prediction fails. Name one question that the expanded dataset still cannot answer.</p>
    <label for="revision">Revised conclusion</label><textarea id="revision" rows="5"></textarea></details>
    <details><summary>Model analysis and criteria for revision</summary>
    <p>The contrast <i>mip / mip-et</i> isolates <i>-et</i>. Repeating this comparison gives <i>sep-et</i>, <i>lun-ot</i> and <i>ton-ot</i>. The suffixes mark the same grammatical distinction. I analyze them as two forms of the plural morpheme.</p>
    <p>In the first two nouns the vowel is front and the final consonant is <i>p</i>. In the last two the vowel is back and the consonant is <i>n</i>. Selecting <i>-et</i> after a front vowel and <i>-ot</i> after a back vowel fits all four pairs. Selecting <i>-et</i> after <i>p</i> and <i>-ot</i> after <i>n</i> fits them equally well. The two properties vary together.</p>
    <p>The new nouns separate the properties. The vowel rule predicts <i>lin-et</i> and <i>tup-ot</i>. The consonant rule predicts <i>lin-ot</i> and <i>tup-et</i>. The observations contradict both predictions of the consonant rule. The vowel rule accounts for all six pairs.</p>
    <p>Every root contains just one vowel. We cannot tell whether the first or last vowel controls the suffix in a longer word. A root such as <i>milun</i> would distinguish those accounts: <i>milun-et</i> under first-vowel control, <i>milun-ot</i> under last-vowel control.</p>
    <p>Check your draft for explicit boundaries, two rules, four predictions and a limit on your conclusion. Revise any claim that goes beyond the evidence. This comparison is for self-assessment, not a grade.</p></details>
    <p>${link("phonetics", "Continue to phonetics")}</p><p><a href="#desk">Return to contents</a></p></article>`;
  for (const field of main.querySelectorAll('textarea')) {
    field.value = state[field.id] || '';
    field.oninput = () => { state[field.id] = field.value; save(); };
  }
}
