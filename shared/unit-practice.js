// Practice for the unit kit (shared/unit-kit.js): exercises on the board for the whole class, as in Unit 11.
// A wrong answer only shakes and fades; the right one fills the gap and is read aloud.
// The unit's data.js gives EXERCISES = { id: { name, picture: card, book(), make(level), levels? } }:
// book() the fixed round (the book's own examples), make(level) a new round each time (Extra).
// An item is made with the helpers below:
//   chooseItem({ cards, lines, choices, answer, fill?, pictures?, talk?, keys?, say })
//     lines: what is on the board, one ___ is the gap; choices: words (or cards when pictures: true);
//     fill: the words that go in the gap (the answer by default); talk: 'anyone' / 'friends' / 'mum' / 'dad' / a speaker's id puts
//     it on the little stage with two speakers; keys: words painted in the pictures' colours on the stage;
//     say: the whole sentence, read aloud once it is solved.
//   orderItem(text, card): "Order the words"; the words are split at spaces, so . ? , ! are tiles too.

const LEVELS = { book: `${icon('words')} Book`, extra: `${icon('star')} Extra`, say: `${icon('dialogues')} Say it` };
const levelsOf = ex => EXERCISES[ex].levels || ['book', 'extra'];

const sentence = words => words.join(' ').replace(/ ([.?,!])/g, '$1');
const isMark = w => /^[.?,!]$/.test(w);
const noLabel = c => ({ ...c, label: '' });
const twoButtons = (a, b, right) => ({ choices: [a, b], answer: right ? 0 : 1, fill: right ? a : b });

// Take n from the list. keys() names what should not come twice: first all keys new, then only the
// first key new, then anything.
function varied(list, n, keys, seen = new Set()) {
  const out = [];
  [x => keys(x), x => keys(x).slice(0, 1), () => []].forEach(test => {
    for (const x of shuffle(list)) {
      if (out.length === n) return;
      if (out.includes(x) || test(x).some(k => seen.has(k))) continue;
      out.push(x);
      keys(x).forEach(k => seen.add(k));
    }
  });
  return out;
}

function chooseItem(item) {
  const fill = item.fill ?? (item.pictures ? item.choices[item.answer].label : item.choices[item.answer]);
  return { kind: 'choose', cards: [], keys: [], ...item, fill };
}

function orderItem(text, card) {
  const words = text.split(' ');
  let tiles;
  do { tiles = shuffle(words.map((_, k) => k)); }
  while (tiles.every((w, k) => words[w] === words[k]));      // never already in order
  return { kind: 'order', card: noLabel(card), words, tiles, say: sentence(words) };
}

// ── PLAYING ────────────────────────────────────────────────────
function startExercise(ex, level = 'book') {
  const items = level === 'book' ? EXERCISES[ex].book() : EXERCISES[ex].make(level);
  if (!items.length) return;       // pictures still loading: the next tap works
  items.forEach(castSpeakers);
  state = { screen: 'exercise', ex, level, items, i: 0, stars: 0, streak: 0 };
  history = [];
  freshItem();
  render();
}

function freshItem() {
  Object.assign(state, { solved: false, tried: [], used: [], placed: 0, shake: null, asked: false, missed: false, fingers: '' });
  if (typeof openTask === 'function') openTask(state.items[state.i]);
}

// ── STUDENT PICKER (shared/student-picker.js) ──────────────────
// The first Space on a new item picks who answers; that class's boys and girls take turns and
// students marked absent today (the pairs screen) never come. The class is chosen on the Practice screen.
const practiceClassKey = () => UNIT.key + '_practice_class';
let practiceClass = null;

function usePracticeClass(c) {
  practiceClass = CLASSES.includes(c) ? c : CLASSES[0];
  try { localStorage.setItem(practiceClassKey(), practiceClass); } catch (e) { /* lasts until reload */ }
  if (!window.studentPicker) return;
  const cfg = loadCfg(practiceClass);
  const away = load(storeKey('absent', practiceClass));
  studentPicker.setClass({
    name: UNIT.key + '_' + practiceClass, boys: cfg.boys, total: cfg.total,
    absent: away && away.date === today() ? away.list : [],
  });
}

function choosePracticeClass(c) {
  usePracticeClass(c);
  render();
}

function solve() {
  state.solved = true;
  const first = !state.tried.length && !state.missed;
  if (first) state.stars++;
  state.streak = first ? state.streak + 1 : 0;
  speak(state.items[state.i].say);
  cheer({ star: state.streak > 0 && state.streak % 3 === 0 });
  surpriseMaybe();
  setTimeout(solvedMotion, 0);
}

// shared/motion.js: the picture comes alive; three right answers in a row: the speakers give a high five
function solvedMotion() {
  if (typeof motionAlive !== 'function') return;
  const item = state.items[state.i];
  const pic = document.querySelector('.exercise .choice.pic.right img') || document.querySelector('.exercise .card img, .exercise .person-big');
  motionAlive(pic, item.say);
  if (state.streak && state.streak % 3 === 0) motionHighFive(document.querySelector('.speaker.left'), document.querySelector('.speaker.right'));
}

function choose(k) {
  const item = state.items[state.i];
  if (state.solved || state.tried.includes(k)) return;
  if (k === item.answer) solve();
  else { state.missed = true; state.tried.push(k); state.shake = k; state.streak = 0; uiSound.again(); }
  render();
  if (k !== item.answer && typeof motionWonder === 'function') motionWonder(document.querySelector('.speaker.right'));
}

function placeTile(t) {
  const item = state.items[state.i];
  if (state.solved || state.used.includes(t)) return;
  const tile = document.querySelector(`[data-act="tile"][data-t="${t}"]`);
  const from = tile && tile.getBoundingClientRect();
  if (item.words[item.tiles[t]] === item.words[state.placed]) {
    state.used.push(t);
    state.placed++;
    if (state.placed === item.words.length) solve(); else uiSound.step();
  } else { state.shake = t; state.missed = true; uiSound.again(); }
  render();
  const placed = document.querySelectorAll('.built');
  if (from && placed.length === state.placed && typeof motionFly === 'function' && !state.shake) motionFly(placed[placed.length - 1], from);
}

// Space: first the whole class shows fingers (shared/unit-fingers.js), then a student (the picker), then the next word or the right answer (so a clicker never gets stuck),
// and once the answer is there, the next item
function nextItem() {
  const task = typeof stepTask === 'function' && !state.solved ? state.items[state.i] : null;
  if (task && stepTask(task, true)) return;
  if (task && typeof stepFingers === 'function' && stepFingers(task)) return;
  if (!state.asked && !state.solved && window.studentPicker) {
    state.asked = true;
    if (studentPicker.autoPick()) return;
  }
  if (task && stepTask(task, false)) return;
  if (!state.solved) {
    const item = state.items[state.i];
    if (item.kind === 'order') {
      const t = item.tiles.findIndex((w, k) => !state.used.includes(k) && item.words[w] === item.words[state.placed]);
      if (t >= 0) placeTile(t);
    } else if (item.answer >= 0) choose(item.answer);
    return;
  }
  if (state.i < state.items.length - 1) {
    state.i++;
    freshItem();
    uiSound.next();
    render();
  } else {
    showScreen('exdone', { ex: state.ex, level: state.level, stars: state.stars, of: state.items.length });
    cheer({ big: true });
    if (typeof starJar === 'function') starJar(document.querySelector('.star-jar'));
  }
}

function speak(text) {
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/’/g, "'"));
    u.lang = 'en-GB';
    u.rate = 0.85;
    const voice = britishVoice();
    if (voice) u.voice = voice;
    speechSynthesis.speak(u);
  } catch (e) { /* no voice is fine */ }
}

// ── TALK EXERCISES: two speakers from the cast on a little stage ──
// A child on the left asks, someone on the right answers (docs/style-rules.md, 6). faces: which way the
// picture looks; a speaker that looks the wrong way for its side is mirrored. size: next to a grown-up (1).
const SPEAKERS = {
  sam:     { faces: 'right', size: .8, kid: true },
  alice:   { faces: 'left',  size: .8, kid: true },
  ben:     { faces: 'front', size: .8, kid: true },
  ruby:    { faces: 'front', size: .8, kid: true },
  zoe:     { faces: 'front', size: .8, kid: true },
  omar:    { faces: 'left',  size: .8, kid: true },
  sister:  { faces: 'right', size: .9, kid: true },
  brother: { faces: 'right', size: .95, kid: true },
  mum:     { faces: 'right', size: 1 },
  dad:     { faces: 'right', size: 1 },
  aunt:    { faces: 'front', size: 1 },
  uncle:   { faces: 'front', size: .95 },
  grandma: { faces: 'front', size: .88 },
  grandpa: { faces: 'front', size: .97 },
};
function speakerHtml(who, side) {
  const p = SPEAKERS[who];
  const mirror = p.faces !== 'front' && p.faces !== (side === 'left' ? 'right' : 'left');
  return `<img class="speaker ${side} ${mirror ? 'mirror' : ''}" style="--size: ${p.size}" src="${KIT_CAST}${who}.png" alt="">`;
}
// talk 'mum' / 'dad': that parent answers Sam or Alice; 'anyone': any child asks anyone turned to the side;
// 'friends': two children. Picked once per round, so a redraw keeps the same people.
const TURNED = Object.keys(SPEAKERS).filter(id => SPEAKERS[id].faces !== 'front');
const KIDS = TURNED.filter(id => SPEAKERS[id].kid);
// talk: the id of a speaker (Unit 12 "I'm washing the car": someone in the picture) keeps that one, and a child asks.
function castSpeakers(item) {
  if (!item.talk) return;
  if (item.talk === 'mum' || item.talk === 'dad') { item.asker = pickOne(['sam', 'alice']); return; }
  if (SPEAKERS[item.talk]) { item.asker = pickOne(KIDS.filter(id => id !== item.talk)); return; }
  // inPicture: who the question is about ("Are they hot?" is not asked by one of the two in the picture)
  const free = id => !(item.inPicture || []).includes(id);
  item.asker = pickOne(KIDS.filter(free));
  const others = (item.talk === 'friends' ? KIDS : TURNED).filter(id => id !== item.asker && free(id));
  item.talk = pickOne(others);
}
const ANSWER_MARKS = { 'Yes, it is.': 'yes', 'No, it isn’t.': 'no', 'Yes, they are.': 'yes', 'No, they aren’t.': 'no',
  'Yes, I am.': 'yes', 'No, I’m not.': 'no', 'Yes, he is.': 'yes', 'No, he isn’t.': 'no', 'Yes, she is.': 'yes', 'No, she isn’t.': 'no',
  'Yes, we are.': 'yes', 'No, we aren’t.': 'no', 'Yes, I can.': 'yes', 'No, I can’t.': 'no', 'Yes, he can.': 'yes', 'No, he can’t.': 'no',
  'Yes, she can.': 'yes', 'No, she can’t.': 'no', 'Yes, it can.': 'yes', 'No, it can’t.': 'no', 'Yes, they can.': 'yes', 'No, they can’t.': 'no' };
const answerMark = c => ANSWER_MARKS[c] || '';
// the words of the two pictures in the pictures' colours; each sentence on its own line
function paint(text, keys) {
  keys.forEach((w, k) => { text = text.replace(w, `<b class="k${k}">${w}</b>`); });
  return text.replace(/([.!?]) (?=\S)/g, '$1<br>');
}

// ── SCREENS ────────────────────────────────────────────────────
let practiceTab = null;
function renderPractice() {
  if (!practiceClass) {
    let saved = null;
    try { saved = localStorage.getItem(practiceClassKey()); } catch (e) { /* private window */ }
    usePracticeClass(room ? room.cls : saved);
  }
  const classes = CLASSES.map(c => `<button class="pclass ${c === practiceClass ? 'on' : ''}" data-act="pclass" data-c="${c}">${c}</button>`).join('');
  // tabs, when the unit has more exercises than fit on one screen; the last open one stays
  const tabs = [...new Set(Object.values(EXERCISES).map(e => e.tab).filter(Boolean))];
  if (tabs.includes(state.ptab)) practiceTab = state.ptab;
  if (!tabs.includes(practiceTab)) practiceTab = tabs[0];
  const tabRow = tabs.length ? `<div class="ptabs">${tabs.map(t => `<button class="tab ${t === practiceTab ? 'on' : ''}" data-act="ptab" data-t="${t}">${t}</button>`).join('')}</div>` : '';
  const shown = Object.entries(EXERCISES).filter(([, e]) => !tabs.length || e.tab === practiceTab);
  app.innerHTML = `
    <header>${where('Practice')}${tabRow}</header>${teacherBar(`<div class="pclasses">${classes}</div>${backButton}`)}
    <div class="splash"><div class="talks practice">${shown.map(([id, e]) => `<div class="practice-item">
      <button class="talk-card" data-act="exercise" data-id="${id}" data-level="book"><img src="${srcOf(e.picture)}" alt=""><span>${e.name}</span></button>
      <div class="level-row">${levelsOf(id).map(l => `<button class="level-btn ${l}" data-act="exercise" data-id="${id}" data-level="${l}">${LEVELS[l]}</button>`).join('')}</div>
      </div>`).join('')}</div></div>`;
}

function gapHtml(text, item) {
  const filled = `<b class="filled">${typeof inkHtml === 'function' ? inkHtml(item.fill) : item.fill}</b>`;
  return text.replace('___', state.solved ? filled : '<span class="gap">&nbsp;</span>');
}

function talkStageHtml(item, cards, buttons) {
  const said = t => paint(gapHtml(t, item), item.keys);
  const answer = item.lines.find(t => t.includes('___')) || item.lines[item.lines.length - 1];
  const asked = item.lines.filter(t => t !== answer).join(' ');
  return `<div class="talk-stage">
    ${speakerHtml(item.asker || 'sam', 'left')}
    <div class="talk-mid">
      ${cards ? `<div class="cards">${cards}</div>` : ''}
      ${asked ? `<div class="row s0"><div class="say">${said(asked)}</div></div>` : ''}
      <div class="row s1"><div class="say">${said(answer)}</div></div>
      <div class="choices answers ${item.pictures ? 'pictures' : ''} ${item.choices.length > 3 ? 'four' : ''}">${buttons}</div>
    </div>
    ${speakerHtml(item.talk, 'right')}
  </div>`;
}

// the answers: words or pictures
function buttonsHtml(item) {
  return item.choices.map((c, k) => {
    const how = state.solved && k === item.answer ? 'right' : state.tried.includes(k) ? 'wrong' : '';
    const m = item.talk && !item.pictures && answerMark(c);
    const inside = item.pictures ? pictureHtml(c) + (c.mark ? MARKS[c.mark] : '') : m ? `<span class="${m}">${MARKS[m]}</span><span>${c}</span>` : c;
    return `<button class="choice ${item.pictures ? 'pic' : ''} ${how} ${state.shake === k ? 'shake' : ''}" data-act="choose" data-k="${k}">${typeof fingerHtml === 'function' ? fingerHtml(item, k) : ''}${inside}</button>`;
  }).join('');
}
const choicesHtml = (item, buttons = buttonsHtml(item)) =>
  `<div class="choices ${item.pictures ? 'pictures' : ''} ${item.choices.length > 3 ? 'four' : ''}">${buttons}</div>`;

function chooseHtml(item) {
  const cards = item.cards.map(c => cardHtml(c, widest(item.cards))).join('');
  const buttons = buttonsHtml(item);
  if (item.talk) return talkStageHtml(item, cards, buttons);
  const lines = item.lines.map(t => `<div class="say">${gapHtml(t, item)}</div>`).join('');
  const choices = choicesHtml(item, buttons);
  // a person from the cast stands tall on the left, the words and the answers on the right
  if (item.cards[0] && item.cards[0].person) {
    const [person, ...rest] = item.cards;
    return `<div class="with-person"><img class="person-big" src="${srcOf(person)}" alt="${person.label}">
      <div class="person-side"><div class="person-name">${person.label}</div>
      ${rest.length ? `<div class="cards">${rest.map(c => cardHtml(c, widest(rest))).join('')}</div>` : ''}
      <div class="lines">${lines}</div>${choices}</div></div>`;
  }
  return `${cards ? `<div class="cards">${cards}</div>` : ''}<div class="lines">${lines}</div>${choices}`;
}

function orderHtml(item) {
  const built = item.words.map((w, k) => (k < state.placed
    ? `<span class="built ${isMark(w) ? 'mark-word' : ''}">${w}</span>` : '<span class="slot"></span>')).join('');
  const tiles = item.tiles.map((w, t) => `<button class="tile-word ${state.used.includes(t) ? 'used' : ''}
    ${state.shake === t ? 'shake' : ''}" data-act="tile" data-t="${t}">${item.words[w]}</button>`).join('');
  return `<div class="cards">${cardHtml(item.card)}</div><div class="build">${built}</div><div class="word-tiles">${tiles}</div>`;
}

function renderExercise() {
  const item = state.items[state.i];
  app.innerHTML = `
    <header>${where(`${EXERCISES[state.ex].name} · ${LEVELS[state.level]}`, bookmark(state.i + 1, state.items.length))}</header>
    ${teacherBar(`${typeof fingerSwitch === 'function' ? fingerSwitch(item) : ''}<button class="small-btn" data-act="quit">${icon('practice')} Exercises</button>`)}
    <section class="exercise ${item.kind} ${state.solved ? 'solved' : ''}">${{ order: orderHtml, choose: chooseHtml, ...(typeof TASK_HTML === 'object' ? TASK_HTML : {}) }[item.kind](item)}</section>
    <footer><span class="footer-left"></span><div class="splash-buttons">${typeof fingerBanner === 'function' ? fingerBanner() : ''}${state.solved ? `<button class="back" data-act="listen">${icon('listen')} Listen</button>` : ''}
      <button class="next ${state.solved ? 'ready' : ''}" data-act="next">Next ▶</button></div></footer>`;
  state.shake = null;
}

function renderExDone() {
  const again = state.level === 'book'
    ? `<button class="back" data-act="exercise" data-id="${state.ex}" data-level="book">${icon('new')} Book again</button>`
    : `<button class="back" data-act="exercise" data-id="${state.ex}" data-level="book">${LEVELS.book}</button>`;
  const sayIt = levelsOf(state.ex).includes('say') && state.level === 'extra'
    ? `<button class="back" data-act="exercise" data-id="${state.ex}" data-level="say">${LEVELS.say}</button>` : '';
  splash(`<div class="hosts"><img src="${KIT_CAST}sam.png" alt="">
      <div class="middle"><h1>${icon('star')} Well done! ${icon('medal')}</h1><div class="line">${EXERCISES[state.ex].name} · ${LEVELS[state.level]}</div>
        ${typeof starJarHtml === 'function' && state.of ? starJarHtml(state.stars, state.of) : ''}</div>
      <img src="${KIT_CAST}alice.png" alt=""></div>`,
    `${again}${sayIt}${nextButton({ book: `${icon('star')} Extra ▶`, extra: `${icon('star')} More Extra ▶`, say: `${icon('dialogues')} Say more ▶` }[state.level])}`,
    `<button class="back" data-act="quit-done">${icon('practice')} Exercises</button>`);
}
