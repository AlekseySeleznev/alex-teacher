// The pair pool: who is here today, who talks with whom, and who comes next.
// A copy of ../who-works-where/pool.js (Unit 9); keep the pairing rules the same in both.
// Uses helpers from index.html (state, render, splash, startPair, shuffle, pluck, TALKS, talkId).

const CLASSES = ['2/1', '2/2', '2/3'];
const DEFAULT_CFG = { total: 33, boys: 15 };   // numbers 1..boys are boys, the rest girls

// "pairs_..." keys are the same as in ../pairs/index.html: class sizes and today's absent list are shared
const storeKey = (name, c) => 'pairs_' + name + '_' + c.replace('/', '_');
// one queue and "Done" marks per class: each pair chooses its dialogue when it is called
const poolKey = c => 'unit10_pool_' + c.replace('/', '_');

function load(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* the pool then lives until reload */ }
}

// absent students and the pool only live for one day
function today() {
  const d = new Date();
  return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
}

let room = null;   // { cls, cfg, absent: Set, list: [{ id, s: [numbers], done }] }

function loadCfg(c) {
  const v = load(storeKey('cfg', c));
  return v && v.total >= 2 && v.total <= 40 && v.boys >= 0 && v.boys <= v.total ? v : { ...DEFAULT_CFG };
}

function openClass(c) {
  const cfg = loadCfg(c);
  const away = load(storeKey('absent', c));
  const pool = load(poolKey(c));
  room = {
    cls: c, cfg,
    absent: new Set(away && away.date === today() ? away.list.filter(n => n <= cfg.total) : []),
    list: pool && pool.date === today() ? pool.list : [],
  };
  showScreen(room.list.length ? 'pool' : 'setup');
}

const savePool = () => save(poolKey(room.cls), { date: today(), list: room.list });
const saveAbsent = () => save(storeKey('absent', room.cls), { date: today(), list: [...room.absent] });

const isBoy = n => n <= room.cfg.boys;
const allNumbers = () => Array.from({ length: room.cfg.total }, (_, i) => i + 1);
const present = () => allNumbers().filter(n => !room.absent.has(n));

function toggleAbsent(n) {
  if (!room.absent.delete(n)) room.absent.add(n);
  saveAbsent();
  render();
}

function changeCfg(field, delta) {
  const cfg = room.cfg;
  if (field === 'total') cfg.total = Math.min(40, Math.max(2, cfg.total + delta));
  else cfg.boys = Math.max(0, cfg.boys + delta);
  cfg.boys = Math.min(cfg.boys, cfg.total);
  room.absent.forEach(n => { if (n > cfg.total) room.absent.delete(n); });
  save(storeKey('cfg', room.cls), cfg);
  saveAbsent();
  render();
}

// ── MAKING PAIRS (same rules as ../pairs/index.html) ─────────────────
// Boy–girl pairs first, then the bigger group among themselves.
// A single student left over goes LAST and chooses a partner.
function makeGroups(boys, girls) {
  const b = shuffle(boys), g = shuffle(girls);
  const mixed = Math.min(b.length, g.length);
  const out = Array.from({ length: mixed }, (_, i) => [b[i], g[i]]);
  const extra = (b.length > g.length ? b : g).slice(mixed);
  for (let i = 0; i + 1 < extra.length; i += 2) out.push([extra[i], extra[i + 1]]);
  const queue = shuffle(out);
  if (extra.length % 2 === 1) queue.push([extra[extra.length - 1]]);
  return queue;
}

const partnerKey = s => (s.length === 2 ? Math.min(...s) + '-' + Math.max(...s) : String(s[0]));

function makePool() {
  const here = present();
  if (here.length < 2) return;
  // of many random tries keep the one that repeats the fewest partners from last time
  const last = new Set(load(storeKey('last', room.cls)) || []);
  let best, bestScore = Infinity;
  for (let t = 0; t < 300 && bestScore > 0; t++) {
    const cand = makeGroups(here.filter(isBoy), here.filter(n => !isBoy(n)));
    const score = cand.filter(s => s.length === 2 && last.has(partnerKey(s))).length;
    if (score < bestScore) { best = cand; bestScore = score; }
  }
  save(storeKey('last', room.cls), best.filter(s => s.length === 2).map(partnerKey));
  room.list = best.map((s, id) => ({ id, s, done: false }));
  savePool();
  showScreen('pool');
  startReveal();
}

// ── THE QUEUE ──────────────────────────────────────────────────
const findPair = id => room.list.find(p => p.id === id);

function callPair(id) {
  const s = findPair(id).s;
  startPair(s.length === 2 ? s : [s[0], '?'], id);
  surpriseMaybe();     // a calm moment: the class waits for the pair
}

function callNext() {
  const next = room.list.find(p => !p.done);
  if (next) callPair(next.id); else showScreen('alldone');
}

function markDone(id) {
  findPair(id).done = true;
  savePool();
}

// not ready or out of the room: this pair goes to the end of the queue
function skipPair(id) {
  const pair = findPair(id);
  room.list = room.list.filter(p => p !== pair).concat(pair);
  savePool();
  callNext();
}

// ── CALM REVEAL (soft notes, nothing that excites the class) ───
const REVEAL_MS = 450;
const NOTES = [392.0, 440.0, 523.25, 587.33, 659.25];
let revealTimer = null;

function startReveal() {
  const tiles = [...document.querySelectorAll('.tile')];
  tiles.forEach(t => t.classList.add('pending'));
  let i = 0;
  revealTimer = setInterval(() => {
    if (i >= tiles.length) return stopReveal();
    tiles[i].classList.remove('pending');
    pluck([NOTES[(i * 2) % NOTES.length]], 0.05, 'sine');
    i++;
  }, REVEAL_MS);
}

function stopReveal() {
  clearInterval(revealTimer);
  revealTimer = null;
  document.querySelectorAll('.tile.pending').forEach(t => t.classList.remove('pending'));
}

// ── SCREENS ────────────────────────────────────────────────────
const pageHead = (title, info = '', teacher = backButton) =>
  `<header>${where(title, info ? `<span class="info">${info}</span>` : '')}</header>${teacherBar(teacher)}`;

function renderClasses() {
  // what the class is chosen for, above the title (the dialogue itself is chosen per pair)
  splash(`<div class="cover-unit">Dialogues in pairs</div><h1>Choose a class</h1><div class="class-row">${CLASSES.map(c =>
    `<button class="class-btn" data-act="class" data-c="${c}">${c}</button>`).join('')}</div>`,
    '', backButton);
}

function renderSetup() {
  const { cfg, absent } = room;
  const here = present();
  const boys = here.filter(isBoy).length;
  const stepper = (field, text) => `<div class="stepper"><span>${text}</span>
    <button data-act="cfg" data-f="${field}" data-d="-1">−</button><b>${cfg[field]}</b>
    <button data-act="cfg" data-f="${field}" data-d="1">+</button></div>`;
  app.innerHTML = `${pageHead(`${room.cls} · Who is absent today?`, `${here.length} here · ${boys} boys · ${here.length - boys} girls`)}
    <div class="page">
      <div class="steppers">${stepper('total', 'Students')}${stepper('boys', 'Last boy’s number')}</div>
      <div class="numbers">${allNumbers().map(n => `<button class="num ${isBoy(n) ? 'boy' : 'girl'} ${absent.has(n) ? 'away' : ''}"
        data-act="absent" data-n="${n}" aria-pressed="${absent.has(n)}">${n}</button>`).join('')}</div>
    </div>
    <footer><span></span><button class="next ${here.length > 1 ? 'ready' : ''}" data-act="make">Make pairs ▶</button></footer>`;
}

function renderPool() {
  const done = room.list.filter(p => p.done).length;
  const chip = n => `<span class="chip ${isBoy(n) ? 'boy' : 'girl'}">${n}</span>`;
  app.innerHTML = `${pageHead(`${room.cls} · Pairs`, `${done} of ${room.list.length} done`,
    `<button class="back" data-act="setup">Absent students</button><button class="back" data-act="make">New pairs</button>${backButton}`)}
    <div class="page">
      <div class="tiles">${room.list.map(p => `<button class="tile ${p.done ? 'done' : ''}" data-act="call" data-id="${p.id}">
        <small>${p.done ? '✓ Done' : p.id + 1}</small>
        <span>${chip(p.s[0])}${p.s.length === 2 ? chip(p.s[1]) : '<span class="chip">?</span>'}</span></button>`).join('')}</div>
    </div>
    <footer><span></span>
      <button class="next ready" data-act="next">${done === room.list.length ? 'All done ▶' : 'Call next pair ▶'}</button>
    </footer>`;
}

function renderCall() {
  const done = room.list.filter(p => p.done).length;
  const replay = findPair(state.pairId).done;
  const cards = Object.entries(TALKS).map(([id, t]) => `<button class="talk-card ${id === talkId ? 'on' : ''}"
    data-act="talk" data-id="${id}"><img src="${img(t.picture.group, t.picture.id)}" alt=""><span>${t.name}</span></button>`).join('');
  splash(`<div class="line">${replay ? 'Once more' : `Pair ${done + 1} of ${room.list.length}`}</div>
    <div class="called small">${badge(0)}${badge(1)}</div>
    <h1 class="choose-title">${state.students[1] === '?' ? 'Choose a partner, then a dialogue!' : 'Choose a dialogue!'}</h1>
    <div class="talks choose">${cards}</div>`,
    '<button class="next ready" data-act="next">Start ▶</button>',
    `<button class="back" data-act="back">${icon('pairs')} List</button>${replay ? '' : '<button class="back" data-act="skip">Later ⤵</button>'}`);
}

function renderAllDone() {
  splash(`<h1>${icon('party')} All pairs are done! ${icon('trophy')}</h1><div class="line">Great job, ${room.cls}!</div>`,
    '<button class="next ready" data-act="next">See the list ▶</button>');
}
