const main = document.querySelector('main');
const key = 'flc.morphology.v1';
const state = { solved: {}, due: {}, last: 0 };
try { Object.assign(state, JSON.parse(localStorage.getItem(key))); }
catch { document.querySelector('#warning').hidden = false; }
function save() {
  try { localStorage.setItem(key, JSON.stringify(state)); }
  catch { document.querySelector('#warning').hidden = false; }
}
const done = i => state.solved[i] === lessons[i].tasks.length;
const due = () => lessons.findIndex((_, i) => state.due[i] <= Date.now());
const number = i => String(i + 1).padStart(2, '0');
const link = (hash, label) => `<a class="action" href="#${hash}">${label} <span>→</span></a>`;

function home() {
  const remaining = lessons.filter((_, i) => !done(i)).length;
  const next = done(state.last) ? lessons.findIndex((_, i) => !done(i)) : state.last;
  const review = due();
  const lesson = lessons[next];
  const active = chapters.find(c => c.id === state.current);
  const resume = next === state.last && state.started && !done(next);
  const pending = Object.values(state.due);
  const date = new Date(Math.min(...pending)).toLocaleString(undefined, {dateStyle:'medium', timeStyle:'short'});

  main.innerHTML = `<div class="hero">
    <div class="stamp">LING 101 &nbsp; / &nbsp; Independent study</div>
    <h1>Foundations of Linguistics</h1>
    <p>How do linguists decide between two explanations of the same data? Study agreement in English, then apply the method to word structure.</p>
    ${active ? link(active.id, 'Resume: '+active.title) : state.current === 'final' ? link('final','Resume examination') : state.current === 'assignment' ? link('assignment','Resume written assignment') : !state.started ? link('intro', state.analysis ? 'Resume chapter 1' : 'Read chapter 1') : lesson ? link(next, `${resume ? 'Resume' : 'Read'} section ${number(next)}`) : link('assignment', 'Written assignment')}
  </div>
  ${review >= 0 ? `<a class="notice" href="#r${review}">Ready for review: ${lessons[review].title} →</a>` : ''}
  <div class="line"><h2>1. Evidence and explanation</h2></div>
  <a class="row" href="#intro"><span>Agreement and hypothesis testing</span><small>${state.analysis ? 'Draft saved' : 'Reading and analysis'}</small> ↗</a>
  <div class="line"><h2>2. Morphology</h2><small>${lessons.length - remaining} of ${lessons.length} complete</small></div>
  ${lessons.map((l, i) => `<a class="row" href="#${i}"><small>${number(i)}</small><span>${l.title}</span><small>${done(i) ? '✓ Done' : state.solved[i] ? 'Resume' : l.minutes + ' min'}</small> ↗</a>`).join('')}
  <a class="row" href="#assignment"><small>W1</small><span>Written analysis: Evidence for allomorphy</span><small>${state.draft ? "Draft" : "250–400 words"}</small> ↗</a>
    <p class="note">${pending.length && review < 0 ? `Next review: ${date}` : remaining ? 'Review questions are available 24 hours after each section.' : ''}</p>${contents()}`;
}

function glossary() {
  main.innerHTML = `<article><h1>Glossary</h1>${reference.map(([id,name,definition])=>`<p><a href="#${id}">${name}</a> · ${definition}</p>`).join('')}<h2>Morphology</h2>${lessons.flatMap((lesson,i) => lesson.body
    .filter(p => p.includes('<b>')).map(p => `<section><a href="#${i}">Lesson ${number(i)} · ${lesson.title} ↗</a><p>${p}</p></section>`)).join('')}</article>`;
}

function study(i, reviewing) {
  const l = lessons[i];
  if (!reviewing && !done(i)) {
    Object.assign(state, { last:i, started:true });
    save();
  }
  const [head, ...rows] = l.data;
  main.innerHTML = `<article><div class="stamp">${reviewing ? 'Review' : 'Lesson ' + number(i)} / Morphology</div>
    <h1>${l.title}</h1>
    ${reviewing ? '' : `<p class="lead">${l.lead}</p>
    <table><thead><tr>${head.map(x => `<th>${x}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row => `<tr>${row.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>
    ${l.body.map(p => `<p>${p}</p>`).join('')}`}
    <section id="practice"></section></article>`;
  const box = document.querySelector('#practice');
  const tasks = reviewing ? [l.review] : l.tasks;
  let index = reviewing || done(i) ? 0 : state.solved[i] || 0;
  function ask() {
    const [prompt, answer, clue, reason] = tasks[index];
    box.innerHTML = `<div class="stamp">Practice ${index+1} / ${tasks.length}</div><form>
      <label for="answer">${prompt}</label><input id="answer" required autocomplete="off" spellcheck="false" autocapitalize="off">
      <button class="action">Check answer</button> <button type="button" id="hint">Hint</button>
      <div role="status"></div></form>`;
    const field = box.querySelector('input');
    const status = box.querySelector('[role=status]');
    box.querySelector('#hint').onclick = () => { status.textContent = clue; field.focus(); };
    box.querySelector('form').onsubmit = event => {
      event.preventDefault();
      const value = field.value.trim().normalize().toLowerCase().replace(/[‐‑–—]/g, '-').replace(/\s*-\s*/g, '-');
      if (value !== answer) {
        status.innerHTML = `Try again. ${clue}<details><summary>See worked answer</summary><b>${answer}</b>. ${reason}</details>`;
        field.select();
        return;
      }
      index++;
      if (reviewing) delete state.due[i];
      else if (!done(i)) {
        state.solved[i] = index;
        if (done(i)) state.due[i] = Date.now() + 86400000;
      }
      save();
      const next = reviewing ? due() : lessons.findIndex((_, j) => !done(j));
      const destination = next < 0 ? (reviewing ? link('desk', 'Back to study desk') : link('assignment','Written analysis')) : reviewing ? link('r'+next, 'Next review') : link(next, `Lesson ${number(next)}`);
      box.innerHTML = `<div class="stamp">Correct${index === tasks.length && !reviewing ? ' · Lesson complete' : ''}</div><p><b>${answer}</b>. ${reason}</p>
        ${index < tasks.length ? '<button class="action">Next question →</button>' : destination}`;
      const button = box.querySelector('button');
      if (button) button.onclick = () => { ask(); box.querySelector('input').focus(); };
      box.querySelector('.action').focus();
    };
  }
  ask();
}

function render() {
  const hash = location.hash.slice(1);
  const route = /^(r?)(\d+)$/.exec(hash);
  const current = chapters.find(c => c.id === hash);
  if (current || ['final','assignment','intro'].includes(hash) || (route && !route[1])) {
    state.current = hash;
    save();
  }
  const [course, part] = hash.split('/');
  const module = modules.find(m => m.id === course);
  if (hash === 'courses') courseList();
  else if (module) moduleView(module, part);
  else if (current) chapter(current);
  else if (hash === 'final') examination();
  else if (route && lessons[Number(route[2])]) study(Number(route[2]), Boolean(route[1]));
  else if (hash === 'intro') introduction();
  else if (hash === 'assignment') assignment();
  else if (hash === 'terms') glossary();
  else home();
  document.title = main.querySelector('h1').textContent + ' · Study desk';
  main.focus({preventScroll:true});
  window.scrollTo(0,0);
}
window.addEventListener('hashchange', render);
render();
