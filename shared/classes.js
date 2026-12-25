// The teacher's classes: their names, how many children, who is absent today, and which class is here now.
// Every class tool uses this file, so a child marked absent in one app is absent in all of them.
//   Classes.list()            [{ id, name, total, boys }]        Classes.current()   the class that is here now
//   Classes.use(id)           another class comes in             Classes.absent(id)  a Set of numbers, only for today
//   Classes.setAbsent(id, set)                                   Classes.setSize(id, { total, boys })
//   Classes.open({ again })   the window "Who is here today?"; again = what "Start with everybody again" does
// Every change sends the event 'classes:changed' to the document (detail: the class now).
// Which grade: <script src="../../shared/classes.js" data-grade="1">, or ?grade=1 in the address; otherwise grade 2.
// Grade 1 classes can be renamed, added and taken away; the names of the grade 2 classes stand in many apps, so they stay.
// Saved under the names Pair Maker has always used (pairs_cfg_…, pairs_absent_…): never rename them.
(() => {
  const script = document.currentScript;
  const grade = script.dataset.grade || (new URLSearchParams(location.search).get('grade') === '1' ? '1' : '2');
  const g1 = grade === '1';
  const NOW = g1 ? 'grade1_class' : 'random_class', NAMES = 'grade1_classes', SIZE = { total: 33, boys: 15 };
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private window: it lasts until reload */ } };
  const key = (what, id) => `pairs_${what}_${id.replace('/', '_')}`;
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };

  const FIRST = g1 ? [1, 2, 3].map(n => ({ id: `g1-${n}`, name: `Class ${n}` })) : ['2/1', '2/2', '2/3'].map(name => ({ id: name, name }));
  let names = g1 ? read(NAMES) : null;
  if (!Array.isArray(names) || !names.length || !names.every(c => c && c.id && c.name)) names = FIRST;
  const size = id => { const v = read(key('cfg', id)); return v && v.total >= 2 && v.total <= 40 && v.boys >= 0 && v.boys <= v.total ? { total: v.total, boys: v.boys } : { ...SIZE }; };
  const list = () => names.map(c => ({ ...c, ...size(c.id) }));
  const known = id => names.some(c => c.id === id);
  let now = known(read(NOW)) ? read(NOW) : names[0].id;
  const current = () => list().find(c => c.id === now);
  const tell = () => document.dispatchEvent(new CustomEvent('classes:changed', { detail: current() }));

  function use(id) { if (!known(id)) return; now = id; write(NOW, id); tell(); }
  function absent(id = now) {
    const v = read(key('absent', id)), { total } = size(id);
    return new Set(v && v.date === today() && Array.isArray(v.list) ? v.list.filter(n => n <= total) : []);
  }
  function setAbsent(id, set) { write(key('absent', id), { date: today(), list: [...set] }); tell(); }
  function setSize(id, { total, boys }) {
    total = Math.max(2, Math.min(40, total));
    write(key('cfg', id), { ...read(key('cfg', id)), total, boys: Math.max(0, Math.min(total, boys)) });
    tell();
  }
  const saveNames = () => { if (g1) write(NAMES, names); tell(); };

  // ── the window ──
  let box = null, editing = false, armed = null, extra = {};
  const css = `
  .cl-box { width: min(94vw, 130vh); max-height: 94vh; margin: auto; padding: 3vh 3vw; border: .4vh solid #2b2118; border-radius: 3vh; background: #fffaf0; color: #2b2118;
    font: 800 clamp(15px, 2.6vh, 30px)/1.3 "Nunito", "Arial Rounded MT Bold", system-ui, sans-serif; overflow: auto; }
  .cl-box::backdrop { background: rgba(43, 33, 24, .45); }
  .cl-box h2 { font-size: 1.6em; font-weight: 900; } .cl-box p { color: #64533f; font-weight: 700; margin: .3em 0 .7em; }
  .cl-box button { min-height: 44px; padding: .35em .9em; border: .3vh solid #2b2118; border-radius: 99px; background: #fff; color: inherit; font: inherit; cursor: pointer; }
  .cl-box button:hover { background: #fdf0cf; } .cl-box :focus-visible { outline: .5vh solid #23746f; outline-offset: .3vh; }
  .cl-box .cl-row { display: flex; flex-wrap: wrap; gap: .5em; align-items: center; margin: .6em 0; } .cl-box .cl-end { justify-content: space-between; margin: 1em 0 0; }
  .cl-box .cl-on { background: #2b2118; color: #fff; }
  .cl-box .cl-main { background: #f6c457; box-shadow: 0 .5vh 0 #b67d0c; font-size: 1.15em; font-weight: 900; }
  .cl-box .cl-quiet { border-color: transparent; background: none; text-decoration: underline; text-underline-offset: .2em; }
  .cl-box .cl-armed { background: #b53a24; color: #fff; }
  .cl-grid { display: grid; grid-template-columns: repeat(11, minmax(0, 1fr)); gap: .4em; }
  .cl-box .cl-grid button { padding: 0; min-height: max(44px, 6.4vh); border-radius: .5em; font-size: 1.25em; font-weight: 900; border-color: #2e6bd6; }
  .cl-box .cl-grid .cl-girl { border-color: #d6336c; } .cl-box .cl-grid .cl-away { border: .3vh dashed #8d7c66; background: none; color: #8d7c66; text-decoration: line-through; }
  .cl-edit { display: grid; gap: .6em; } .cl-edit > div { display: flex; flex-wrap: wrap; align-items: center; gap: .5em 1em; padding: .5em .8em; border: .3vh solid #dccfb4; border-radius: .7em; background: #fff; }
  .cl-edit input { width: 8em; min-height: 44px; padding: 0 .5em; border: .3vh solid #2b2118; border-radius: .5em; font: inherit; color: inherit; background: #fff; user-select: text; }
  .cl-edit span { display: inline-flex; align-items: center; gap: .35em; white-space: nowrap; } .cl-edit span button { width: 44px; padding: 0; } .cl-edit span b { min-width: 1.6em; text-align: center; }
  @media (max-width: 900px) { .cl-grid { grid-template-columns: repeat(7, minmax(0, 1fr)); } }`;
  const safe = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const button = (act, text, cls = '', more = '') => `<button type="button" data-cl="${act}" class="${cls}" ${more}>${text}</button>`;
  const arm = (act, text, sure, cls = '') => button(act, armed === act ? sure : text, armed === act ? 'cl-armed' : cls);

  function draw() {
    const c = current(), gone = absent();
    const stepper = (id, what, n, label) => `<span>${label} ${button(`${what}-:${id}`, '−', '', `aria-label="${label}: one less"`)}<b>${n}</b>${button(`${what}+:${id}`, '+', '', `aria-label="${label}: one more"`)}</span>`;
    box.innerHTML = editing ? `<h2>${g1 ? 'Your classes' : 'How many children?'}</h2><p>Boys have the first numbers in the list, girls have the next ones.</p>
      <div class="cl-edit">${list().map(x => `<div>${g1 ? `<input value="${safe(x.name)}" maxlength="12" data-name="${x.id}" aria-label="Name of the class">` : `<b style="min-width:3em">${safe(x.name)}</b>`}
        ${stepper(x.id, 'total', x.total, 'Children')} ${stepper(x.id, 'boys', x.boys, 'Boys')}
        ${g1 && names.length > 1 ? arm(`remove:${x.id}`, 'Remove', 'Click again to remove', 'cl-quiet') : ''}</div>`).join('')}</div>
      <div class="cl-row cl-end">${g1 && names.length < 12 ? button('add', '+ Add a class') : '<i></i>'}${button('done-edit', 'Done', 'cl-main')}</div>`
      : `<h2>Who is here today?</h2><p>Choose the class. Then click the numbers of the children who are absent.</p>
      <div class="cl-row">${names.map(x => button(`use:${x.id}`, safe(x.name), x.id === now ? 'cl-on' : '', `aria-pressed="${x.id === now}"`)).join('')}${button('edit', g1 ? 'Change names and numbers' : 'Change the numbers', 'cl-quiet')}</div>
      <div class="cl-grid">${Array.from({ length: c.total }, (_, i) => i + 1).map(n => button(`n:${n}`, n, (n > c.boys ? 'cl-girl' : '') + (gone.has(n) ? ' cl-away' : ''), `aria-pressed="${gone.has(n)}" aria-label="${n}${gone.has(n) ? ', absent' : ''}"`)).join('')}</div>
      <p style="margin-top:.7em">${c.total - gone.size} children are here${gone.size ? `, ${gone.size} absent` : ''}.</p>
      ${extra.auto ? `<div class="cl-row">${button('auto', `Choose a child before each question: ${extra.auto() ? 'yes' : 'no'}`, extra.auto() ? 'cl-on' : '', `aria-pressed="${extra.auto()}"`)}</div>` : ''}
      <div class="cl-row cl-end">${extra.again ? arm('again', 'Start with everybody again', 'Click again to start again', 'cl-quiet') : '<i></i>'}${button('done', 'Done', 'cl-main')}</div>`;
  }
  function act(what) {
    const [name, id] = what.split(/:(.*)/), was = armed;
    armed = null;
    if (name === 'use') use(id);
    else if (name === 'n') { const set = absent(), n = Number(id); if (set.has(n)) set.delete(n); else set.add(n); setAbsent(now, set); }
    else if (name === 'edit') editing = true;
    else if (name === 'done-edit') editing = false;
    else if (name === 'done') { box.close(); return; }
    else if (name === 'auto') extra.setAuto(!extra.auto());
    else if (name === 'again') { if (was === what) extra.again(); else armed = what; }
    else if (name === 'add') { let n = 1; while (known(`g1-${n}`)) n++; names = [...names, { id: `g1-${n}`, name: `Class ${n}` }]; saveNames(); }
    else if (name === 'remove') { if (was !== what) armed = what; else { names = names.filter(c => c.id !== id); if (now === id) { now = names[0].id; write(NOW, now); } saveNames(); } }
    else { const s = size(id), step = name.endsWith('+') ? 1 : -1; setSize(id, name.startsWith('total') ? { ...s, total: s.total + step } : { ...s, boys: s.boys + step }); }
    draw();
    box.querySelector(`[data-cl="${CSS.escape(what)}"]`)?.focus({ focusVisible: false });
  }
  function open(options = {}) {
    extra = options; editing = Boolean(options.edit); armed = null;
    if (!box) {
      document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
      box = Object.assign(document.createElement('dialog'), { className: 'cl-box' });
      box.setAttribute('aria-label', 'Who is here today?');
      document.body.append(box);
      box.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('[data-cl]'); if (b) act(b.dataset.cl); else if (e.target === box) { const r = box.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) box.close(); } });
      box.addEventListener('change', e => { const c = names.find(x => x.id === e.target.dataset.name); if (c && e.target.value.trim()) { names = names.map(x => (x === c ? { ...x, name: e.target.value.trim() } : x)); saveNames(); } else draw(); });
      for (const kind of ['keydown', 'keyup']) box.addEventListener(kind, e => e.stopPropagation());   // Space belongs to this window, not to the app behind it
    }
    draw();
    box.showModal();
  }
  window.Classes = { grade, list, current, use, absent, setAbsent, size, setSize, open };
})();
