const exam = [
  ['Sound and word structure', 'In constructed data the singular and plural pairs are [tap, tapi], [tik, tiki], [lum, lumu], [pon, ponu]. Segment each. Compare a rule based on the vowel with a rule based on the final consonant. Describe [k] and [m] by place, manner and voicing. Predict the plurals of [tam] and [luk] under both rules. Then consult the additional evidence.', 'The initial data support -i after [a i] and -u after [u o]. They also support -i after voiceless stops and -u after nasals. [k] is a voiceless velar stop and [m] a voiced bilabial nasal. The vowel account gives [tami, luku]. The consonant account gives [tamu, luki]. The new observations favor the consonant rule. They do not distinguish a rule based on manner from one based on voicing. Test a voiced stop such as [b].', 'The observed plurals are [tamu] and [luki]. What remains unresolved?'],
  ['Structure', 'The reporters who have arrived can interview the doctor from Lima. Form a yes/no question about ability and identify the two clause subjects. Show why the first auxiliary rule fails. Replace from Lima with in the lobby and give two attachments with different meanings.', 'Can the reporters who have arrived interview the doctor from Lima? The reporters who have arrived is the main subject. Who is the relative subject linked to reporters. Have belongs inside that relative. In [interview [the doctor in the lobby]], the PP identifies the doctor. In [[interview the doctor] in the lobby], the PP locates the interview. The doctor can be identified by an earlier location without the interview happening there.'],
  ['Interpretation', 'Each of three labs hired one intern, and each intern worked for just one lab. Evaluate the two readings of Every lab hired an intern. Does the sentence alone entail that exactly three interns were hired? Someone reports that some labs hired interns. Separate what the report entails from what it might suggest.', 'The lab-first reading is true. No shared intern exists, so the intern-first reading is false. In another situation one person could work for all labs, or a lab could hire several people. Exactly three does not follow. Some entails at least one lab. A knowledgeable speaker might suggest not all, but this inference is cancellable. The scenario makes it false.'],
  ['Variation and transmission', 'Fifteen of 25 respondents under 25 and 40 of 100 older respondents report daily use of a language. Compare the proportions with the counts. Give two explanations consistent with the pattern. What comparison over time would help? State one reason why a count of recorded stories is not an equivalent measure.', 'Younger respondents have a higher rate, 60% versus 40%, despite a lower count. Younger people may have gained new opportunities or people may reduce use at a particular life stage. Compare the same cohort across dates and a new young cohort under the same definitions. Migration can change the result. Archives measure documented materials, not ordinary daily interaction.'],
  ['Historical comparison', 'For three putative cognates, language X has [kala, kumi, taka] and Y has [hala, humi, taka]. Give two possible histories. What does the last pair rule out under a reconstruction using *k? Predict Y for *kika under that reconstruction. State a reason why contact matters.', 'Initial *k could become [h] in Y, or initial *h could become [k] in X while internal *k persisted. Taka contradicts unconditional replacement of every *k with [h] in Y. The initial-only change predicts [hika]. Loanwords could enter after a change and lack the expected correspondence. More inherited forms and an independent branch would help.'],
  ['Acquisition and modality', 'An invented visual system marks plural by repeating a movement. Learners repeat the movement on 18 of 20 familiar items and 13 of 20 new items. What claim does the novel condition test? Propose a control for imitation. Which features must an annotation preserve? Explain why this is not evidence for a universal plural rule in signed languages.', 'New items test generalization beyond whole-item recall. The rates are 90% and 65%. Use new singular models without repeated motion and compare requests for one versus several referents. Track handshape, orientation, location, movement, timing and relevant nonmanual behavior. A learner might repeat a gesture for reasons unrelated to number. The system is invented and provides no sample of natural signed languages.']
];

function examination() {
  main.innerHTML = `<article><div class="stamp">LING 101 / Independent assessment</div>
    <h1>Cumulative examination</h1>
    <p>Allow two hours. Work without the model answers on the first pass. All datasets are constructed. State your assumptions and show how you used the evidence.</p>
    ${exam.map(([title,prompt,answer,extra],i) => `<section><h2>${i+1}. ${title}</h2><p>${prompt}</p>
      ${extra ? `<details><summary>Additional evidence</summary><p>${extra}</p></details>` : ''}
      <label for="exam${i}">Your analysis</label><textarea rows="7" id="exam${i}"></textarea>
      <details><summary>Compare your reasoning</summary><p>${answer}</p></details></section>`).join('')}
    <h2>Revision</h2><p>For each answer, award one point for each criterion: accurate description, explicit analysis, a supporting comparison, and a justified limitation or alternative. Give credit for equivalent reasoning. A total out of 24 is a self-assessment, not an external grade.</p>
    <p>Choose your weakest answer. Write a 500-word revision that tests an alternative against at least one new example. Identify exactly which premise or prediction you changed.</p>
    <label for="essay">Revised argument</label><textarea id="essay" rows="12"></textarea>
    <p><button class="action" id="export">Download written work</button></p><a href="#desk">Return to contents</a><p>${link("LING-102","Next course: Phonetics")}</p></article>`;
  saveWriting();
  main.querySelector('#export').onclick = exportWork;
}

function exportWork() {
  downloadText('LING-101',foundationsText());
}

function foundationsText() {
  const entries = [['Evidence and explanation',state.analysis],['Morphology',state.draft],['Revision',state.revision],
    ...chapters.map(c => [c.title,state[c.id]]), ...exam.map(([title],i) => ['Exam: '+title,state['exam'+i]]), ['Final revision',state.essay]];
  return entries.filter(([,v])=>v).map(([t,v])=>`${t}\n\n${v}`).join('\n\n');
}

function downloadText(id,text) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([id+'\n\n'+text], {type:'text/plain;charset=utf-8'}));
  a.download = id+'.txt';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),10000);
}
