// Native courses share the reader and the learner's local writing portfolio.
const modules = [phoneticsModule];
function courseList() {
  main.innerHTML = `<article><div class="stamp">Independent study</div><h1>Course directory</h1>
    <p>Start with Foundations. Each course includes a written assessment. Save your work before changing browsers.</p>
    <a class="row" href="#desk"><small>LING-101</small><span>Foundations of Linguistics</span> →</a>
    ${modules.map(m => `<a class="row" href="#${m.id}"><small>${m.id}</small><span>${m.title}</span> →</a>`).join('')}</article>`;
}
function moduleView(m, part) {
  const drafts = state.modules ||= {};
  const book = drafts[m.id] ||= {notes:{}};
  const unit = m.units.find(u => u.id === part);
  const href = u => `${m.id}/${u.id}`;
  if (!unit) {
    const target = m.units.find(u => u.id === book.last) || m.units[0];
    main.innerHTML = `<div class="hero"><div class="stamp">${m.id}</div><h1>${m.title}</h1>
      <p>${m.goal}</p>${link(href(target),book.last ? 'Resume reading' : 'Begin course')}</div>
      <article><p>${m.entry}</p>${m.units.map((u,i)=>`<a class="row" href="#${href(u)}"><small>${number(i)}</small><span>${u.title}</span><small>${book.notes[u.id] ? 'Draft saved' : ''}</small> →</a>`).join('')}
      <h2>Reading and evidence</h2>${m.sources}<p><button class="action" id="portfolio">Export written work</button></p>
      <a href="#courses">All courses</a></article>`;
    main.querySelector('#portfolio').onclick = () => {
      const text = m.units.map(u=>`${u.title}\n\n${book.notes[u.id] || ''}`).join('\n\n');
      downloadText(m.id,text);
    };
    return;
  }
  book.last = unit.id;
  save();
  const i = m.units.indexOf(unit);
  main.innerHTML = `<article><a href="#${m.id}">${m.id} · ${m.title}</a>
    <h1>${unit.title}</h1><p class="lead">${unit.lead}</p>${reading(unit.text)}
    ${unit.lab ? unit.lab.html : ''}
    <h2>Independent work</h2>${reading(unit.task)}
    <label for="response">Your evidence and analysis</label><textarea rows="10" id="response"></textarea>
    <small>Saved in this browser. Export your work from the course contents.</small>
    <details><summary>Compare your analysis</summary>${reading(unit.key)}</details>
    <p>${m.units[i+1] ? link(href(m.units[i+1]),m.units[i+1].title) : link(m.id,'Course contents and export')}</p>
    ${i ? `<a href="#${href(m.units[i-1])}">Previous section</a>` : ''}</article>`;
  const area = main.querySelector('#response');
  area.value = book.notes[unit.id] || '';
  area.oninput = () => { book.notes[unit.id] = area.value; save(); };
  unit.lab?.start(main);
}
