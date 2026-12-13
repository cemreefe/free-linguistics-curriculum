const chapters = [...sound, ...grammar, ...language];
const reference = [
  ['intro','Acceptability','How natural a linguistic example seems in context.'],
  ['assignment','Allomorph','One of several forms of the same morpheme.'],
  ['phonetics','Formant','A concentration of acoustic energy associated with a vocal tract resonance.'],
  ['phonology','Allophone','A phonetic realization of a phoneme.'],
  ['phonology','Minimal pair','Different expressions distinguished by a single contrast in matching surroundings.'],
  ['constituents','Constituent','A structural unit that can contain other units.'],
  ['dependencies','Island','A structural domain that restricts extraction.'],
  ['semantics','Entailment','A relation in which the first statement cannot be true while the second is false.'],
  ['pragmatics','Scope','The part of an interpretation affected by an operator.'],
  ['variation','Token','One occurrence of a form in a sample.'],
  ['history','Cognate','A form related by inheritance from a common ancestor.'],
  ['transmission','Domain','A recurring context of language use.'],
  ['acquisition','Productivity','The ability to extend a pattern to new instances.'],
  ['sign','Nonmanual marking','Linguistically relevant actions of the face, head or body beyond the hands.']
];

function contents() {
  return `<div class="line"><h2>Sound, structure and meaning</h2></div>` +
    chapters.map((c,i) => `${i === 6 ? '<div class="line"><h2>Language in context</h2></div>' : ''}
    <a class="row" href="#${c.id}"><small>${number(i+2)}</small><span>${c.title}</span>
    <small>${state[c.id] ? 'Draft saved' : 'MIT ' + c.sessions}</small> ↗</a>`).join('') +
    `<a class="row" href="#final"><span>Cumulative examination</span><small>Self-assessment</small> ↗</a>`;
}

function saveWriting() {
  for (const area of main.querySelectorAll('textarea')) {
    area.value = state[area.id] || '';
    area.oninput = () => { state[area.id] = area.value; save(); };
  }
}

// The notation below is for trusted chapter text only. Drafts never enter HTML.
function reading(text) {
  let table = false;
  let result = '';
  for (const line of text.trim().split('\n')) {
    if (line.startsWith('|')) {
      const cell = table ? 'td' : 'th';
      if (!table) result += '<table>';
      table = true;
      result += '<tr>' + line.slice(1).split('|').map(x => `<${cell}>${x}</${cell}>`).join('') + '</tr>';
      continue;
    }
    if (table) result += '</table>';
    table = false;
    if (line.startsWith('# ')) result += `<h2>${line.slice(2)}</h2>`;
    else if (line === '!audio') result += soundLab();
    else if (line === '!vowels') result += vowelMap;
    else result += `<p>${line}</p>`;
  }
  return result + (table ? '</table>' : '');
}

function chapter(c) {
  const i = chapters.indexOf(c);
  const next = chapters[i+1];
  main.innerHTML = `<article><div class="stamp">Chapter ${i+3} / MIT topics ${c.sessions}</div>
    <h1>${c.title}</h1><p class="lead">${c.lead}</p>${reading(c.reading)}
    <h2>Check your understanding</h2>
    ${c.checks.map(([q,a,b],j) => `<section><p>${q}</p>
      <button class="secondary" data-choice="0">${a}</button>
      <button class="secondary" data-choice="1">${b}</button>
      <p role="status" id="result${j}"></p></section>`).join('')}
    <h2>Written analysis</h2><p>${c.prompt}</p>
    <label for="${c.id}">Your response</label><textarea id="${c.id}" rows="8"></textarea>
    <details><summary>Compare with a model analysis</summary><p>${c.answer}</p>
    <p>Revise one claim. Cite the observation that supports it and state what would count against it.</p></details>
    <details><summary>Further reading</summary><p>${c.source}</p></details>
    <p>${next ? link(next.id, next.title) : link('final','Cumulative examination')}</p>
    <a href="#${i ? chapters[i-1].id : 'assignment'}">Previous reading</a></article>`;
  saveWriting();
  for (const button of main.querySelectorAll('[data-choice]')) {
    button.onclick = () => {
      const status = button.parentElement.querySelector('[role=status]');
      const [,a,b,correct,why] = c.checks[Number(status.id.slice(6))];
      status.textContent = (Number(button.dataset.choice) === correct ? 'Correct. ' : `Compare with ${[a,b][correct]}. `) + why;
    };
  }
  for (const button of main.querySelectorAll('[data-tone]')) {
    button.onclick = () => playTone(button);
  }
}

const vowelMap = `<figure><svg viewBox="0 0 340 195" role="img" aria-label="Selected vowels: i high front, u high back, schwa central, epsilon mid front, ash near low front, open a low back">
  <path d="M65 38 H294 V163 H164 Z M98 80H294 M131 122H294 M180 38L229 163" fill="none" stroke="#97ab9d"/>
  <g font-size="15" fill="currentColor"><text x="50" y="18">Front</text><text x="275" y="18">Back</text><text x="6" y="44">High</text><text x="6" y="170">Low</text></g>
  <g font-size="23" fill="currentColor"><text x="50" y="48">i</text><text x="303" y="45">u</text><text x="98" y="120">ɛ</text><text x="122" y="158">æ</text><text x="208" y="107">ə</text><text x="300" y="171">ɑ</text></g></svg>
  <figcaption>Selected IPA vowel qualities. The horizontal axis represents frontness, not time. This diagram is not a cross-section of a mouth.</figcaption></figure>`;
const tones = [[300,2200],[700,2200],[300,900]];
function soundLab() {
  return `<figure>${tones.map(([f1,f2],i) => `<button class="secondary" data-tone="${i}">Play ${'ABC'[i]} · ${f1} / ${f2} Hz</button>`).join('')}
    <figcaption>F1 / F2 in Hz. The fundamental frequency stays at 100 Hz.</figcaption><small role="status"></small></figure>`;
}
let audioContext, source;
async function playTone(button) {
  const status = button.parentElement.querySelector('[role=status]');
  try {
    audioContext ||= new AudioContext();
    const ctx = audioContext;
    await ctx.resume();
    if (source) source.stop();
    const [f1,f2] = tones[button.dataset.tone];
    // Sum harmonics of 100 Hz with two broad peaks and a gentle onset/offset.
    const buffer = ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let f = 100; f <= 3500; f += 100) {
      const peak = (center,width) => 1/(1+((f-center)/width)**2);
      const amplitude = 0.06*(peak(f1,60)+0.4*peak(f2,100)+0.02);
      for (let n=0;n<samples.length;n++) samples[n] += amplitude*Math.sin(2*Math.PI*f*n/ctx.sampleRate);
    }
    for (let n=0;n<samples.length;n++) samples[n] *= Math.min(n/1500,(samples.length-1-n)/1500,1);
    source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start();
    status.textContent = `Selected: ${f1} / ${f2} Hz`;
  } catch { status.textContent = 'Audio unavailable. Compare the printed frequencies instead.'; }
}
