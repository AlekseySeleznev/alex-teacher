// The unit kit: one lesson app for a grade 2 unit, the same screens as Unit 11 (cover, Words, Practice,
// Dialogues in pairs with the copy panel, the team Quiz), made from the unit's data.js and the word bank.
// Units 12–15 use it; Units 9–11 still have their own copies (apps/who-works-where, unit-10-talk, unit-11-wear).
//
// How to make a unit: README.md, "A new unit from the kit". apps/unit-12-doing/ is the example.
//
// The unit's data.js gives:
//   UNIT = { number, title, key, cover: [4 srcs], quizTitle, pictures: () => [srcs to fetch first],
//            words: { tab: { name, list: () => [{ picture, name }], columns } }   (optional: the bank's groups) }
//            key: the start of every localStorage key of the unit ('unit12'): never change it once used.
//   TALKS = { id: { name, picture: card, deal(boy), steps(deal) } }  the pair dialogues (as in Unit 11):
//            a step is { say: [line(who, text, tone)], cards: [card], act: [emoji, words] }
//   EXERCISES = { id: { name, picture: card, book(), make(level), levels?, tab? } }  Practice (shared/unit-practice.js,
//            more kinds of tasks in shared/unit-tasks.js); tab: the Practice tab it is on, at most six on one tab
//   QUIZ_KINDS = { id() → a question of shared/quiz.js or null }
//   COPY_DIALOGUES = [() → { cards, lines: [A(…), B(…)] } or null]  the copy panel (shared/copy-panel.js)
// A card is { src, label, scene?: (shared/scene.js, in place of src), mark?: 'yes' | 'no', person?: true, photo?: true (taped in like an old photo), times?, scale? }.
//
// Load order in index.html: picture-book, motion, lesson-kit, surprises, cheer, season, bank.js and the unit's
// bank file, pair-pool, word-review, quiz, copy-panel, british-voice, ui-sounds, student-picker (data-hidden),
// unit-kit, unit-practice, unit-tasks, unit-fingers, data.js, then <script>startUnit()</script>, then menu-button.

const KIT_ROOT = (document.currentScript?.src || '').replace(/shared\/unit-kit\.js.*$/, '') || '../../';
const KIT_CAST = KIT_ROOT + 'bank/images/cast/';

// ── SMALL HELPERS FOR data.js ──────────────────────────────────
const pickOne = list => list[Math.floor(Math.random() * list.length)];
// the list, or the fallback while fewer than n of its pictures have loaded
const atLeast = (n, list, fallback) => (list.length >= n ? list : fallback);
const line = (who, text, tone = '') => ({ who, text, tone });
const fillIn = (frame, values) => frame.replace(/\{(\w+)\}/g, (_, k) => values[k]);

// the unit in the word bank (bank/units/unit-NN.js) and its words: { 'make a cake': { en, image } }
const bankUnit = n => (window.BANK ? BANK.units.find(u => u.number === n && u.grade === 2) : null);
function bankWords(n) {
  const out = {};
  (bankUnit(n)?.groups || []).forEach(g => g.words.forEach(w => { out[w.en] = w; }));
  return out;
}
const bankSrc = path => KIT_ROOT + path;
// a cast picture (bank/images/cast/<id>.png) as a card
const castCard = (id, label, extra = {}) => ({ src: KIT_CAST + id + '.png', label, person: true, ...extra });

// ── PICTURES ───────────────────────────────────────────────────
// Every picture is fetched at the start; only cards whose picture has loaded are used where data.js asks
// (ready), so a picture that is not drawn yet is simply left out.
const srcOf = c => c.src;
const loaded = new Set();
function loadPictures(srcs) {
  srcs.forEach(src => {
    const picture = new Image();
    picture.onload = () => loaded.add(src);
    picture.src = src;
  });
}
const ready = c => loaded.has(srcOf(c));

// acting cues: drawn ones in shared/cues/, the others keep their emoji (a cue to draw: README, "missing pictures")
const CUES = {
  'Look!': 'look', 'Thumbs up!': 'thumbs-up', 'Nod your head!': 'nod', 'Shake your head!': 'shake-head',
  'Think…': 'think', 'Wave goodbye!': 'wave',
};
const cueHtml = ([emoji, text]) => (CUES[text] ? `<img class="cue" src="${KIT_ROOT}shared/cues/${CUES[text]}.png" alt="">` : `<i>${emoji}</i>`);

// ── WORDS (shared/word-review.js) ──────────────────────────────
// UNIT.words, or one tab for each group of the unit in the bank
let WORD_TABS = {}, WORD_COLUMNS = {}, WORD_LISTS = {};
function setUpWords() {
  const tabs = UNIT.words || Object.fromEntries((bankUnit(UNIT.number)?.groups || []).map((g, k) => ['g' + k, {
    name: g.name, list: () => g.words.filter(w => w.image).map(w => ({ picture: bankSrc(w.image), name: w.en })),
  }]));
  Object.entries(tabs).forEach(([id, t]) => {
    WORD_TABS[id] = t.name;
    WORD_LISTS[id] = t.list;
    if (t.columns) WORD_COLUMNS[id] = t.columns;
  });
}
const wordList = tab => WORD_LISTS[tab]().filter(w => !w.picture || loaded.has(w.picture) || !loaded.size);

// ── THE PAIR POOL (shared/pair-pool.js) ─────────────────────────
const poolKey = c => UNIT.key + '_pool_' + c.replace('/', '_');
const poolFor = () => 'Dialogues in pairs';
const poolInfo = () => '';

function renderCall() {
  const done = room.list.filter(p => p.done).length;
  const replay = findPair(state.pairId).done;
  const cards = Object.entries(TALKS).map(([id, t]) => `<button class="talk-card ${id === talkId ? 'on' : ''}"
    data-act="talk" data-id="${id}"><img src="${srcOf(t.picture)}" alt=""><span>${t.name}</span></button>`).join('');
  splash(`<div class="line">${replay ? 'Once more' : `Pair ${done + 1} of ${room.list.length}`}</div>
    <div class="called small">${badge(0)}${badge(1)}</div>
    <h1 class="choose-title">${state.students[1] === '?' ? 'Choose a partner!' : 'Your dialogue'}</h1>
    <div class="talks choose">${cards}</div>`,
    '<button class="next ready" data-act="next">Start ▶</button>',
    replay ? '' : '<button class="back" data-act="skip">Later ⤵</button>', wayOut('Pairs', 'back'));
}

// ── THE COPY PANEL (shared/copy-panel.js) ──────────────────────
const COPY_KEY = c => UNIT.key + '_copy_' + c.replace('/', '_');
// three different dialogues from the unit's templates
function makeCopySet() {
  const out = [];
  for (let guard = 0; out.length < 3 && guard < 40; guard++) {
    const d = pickOne(COPY_DIALOGUES)();
    if (d && !out.some(o => JSON.stringify(o.lines) === JSON.stringify(d.lines))) out.push(d);
  }
  return out;
}

// ── THE QUIZ (shared/quiz.js) ──────────────────────────────────
// 10 questions: the kinds take turns in a new order each round, so every kind comes up
function makeQuiz() {
  const out = [];
  let kinds = [];
  for (let guard = 0; out.length < QUIZ_LENGTH && guard < 60; guard++) {
    if (!kinds.length) kinds = shuffle(Object.keys(QUIZ_KINDS));
    const q = QUIZ_KINDS[kinds.pop()]();
    if (q && !out.some(o => o.ask === q.ask && JSON.stringify(o.pics) === JSON.stringify(q.pics))) out.push(q);
  }
  return out;
}
function openQuiz() {
  showScreen('quiz');
  startQuiz({ title: UNIT.quizTitle || 'Quiz', make: makeQuiz, exit: () => showScreen('start') });
}

// ── WHICH DIALOGUE ─────────────────────────────────────────────
// The dialogues go round the pairs: the 1st pair gets the 1st dialogue, the 2nd the 2nd, the 4th the 1st again.
// It goes by how many pairs have talked, so a pair sent to the end of the queue leaves no gap.
let talkId = null;
function nextTalk() {
  const ids = Object.keys(TALKS);
  return ids[room.list.filter(p => p.done).length % ids.length];
}
// Space starts the pair's own dialogue; a tap on another card starts that one instead
function startTalk(id) {
  remember();
  talkId = id;
  state.turn = 0;
  state.deals = [TALKS[talkId].deal(answersBoy(0))];
  showStep(0);
}

// ── STATE ──────────────────────────────────────────────────────
// start -> classes -> setup (absent) -> pool
// then for each pair in the queue: call (the pair and its dialogue) -> talk (one press, one step)
// -> the same dialogue again, roles swapped, a new deal -> finish.
let state = { screen: 'start' };
let history = [];       // snapshots for the Back button inside one pair's talk
const remember = () => history.push(JSON.stringify(state));

function showScreen(screen, extra = {}) {
  state = { screen, ...extra };
  history = [];
  render();
}

function startPair(students, pairId) {
  talkId = nextTalk();
  state = {
    screen: 'call', step: 0, turn: 0, pairId,
    students: students[1] === '?' ? students : shuffle(students),   // who starts is random
    deals: [],
  };
  history = [];
  render();
}

const stepsNow = () => TALKS[talkId].steps(state.deals[state.turn]);

function showStep(step) {
  Object.assign(state, { screen: 'talk', step });
  const now = stepsNow()[step];
  uiSound[now.surprise ? 'open' : now.say.some(l => l.tone === 'good') ? 'right' : 'next']();
  render();
}

// Space, the wheel button, a click or Next
function forward() {
  const s = state.screen;
  if (s === 'start') return showScreen('classes');
  if (s === 'words') return showWord(state.tab, 0);
  if (s === 'word') return stepWord(1);
  if (s === 'classes' || s === 'setup' || s === 'practice') return;
  if (s === 'exercise') return nextItem();
  if (s === 'exdone') return startExercise(state.ex, state.level === 'say' ? 'say' : 'extra');
  if (s === 'pool') return revealTimer ? stopReveal() : callNext();
  if (s === 'alldone') return showScreen('pool');
  if (s === 'finish') return leaveFinish();
  if (s === 'call') return startTalk(talkId);
  remember();
  if (state.step < stepsNow().length - 1) return showStep(state.step + 1);
  if (state.turn === 0) return secondRound();
  state.screen = 'finish';
  render();
  cheer({ big: true });
}

// is the student who answers in this round a boy? a partner not chosen yet ('?') counts as a boy
function answersBoy(turn) {
  const n = state.students[(1 + turn) % 2];
  return typeof n !== 'number' || isBoy(n);
}

// the same dialogue again, a new deal, roles swapped
function secondRound() {
  state.deals[1] = TALKS[talkId].deal(answersBoy(1));
  state.turn = 1;
  showStep(0);
}

function leaveFinish() {
  markDone(state.pairId);
  callNext();
}

function back() {
  if (history.length) {
    state = JSON.parse(history.pop());
    return render();
  }
  const s = state.screen;
  if (s === 'classes' || s === 'words' || s === 'practice') showScreen('start');
  else if (s === 'exercise' || s === 'exdone') showScreen('practice');
  else if (s === 'word') stepWord(-1);
  else if (s === 'setup') showScreen(room.list.length ? 'pool' : 'classes');
  else if (s === 'pool') showScreen('classes');
  else if (s === 'alldone') showScreen('pool');
  else if (s !== 'start') showScreen('pool');
}

// ── SCREENS ────────────────────────────────────────────────────
// role 0 asks; in round 2 the other student does. The colour goes with the role: teal asks, tomato answers.
const student = role => (role + state.turn) % 2;
const roleOf = i => (i + state.turn) % 2;
const badge = i => `<div class="who s${roleOf(i)}">${label(state.students[i])}</div>`;

function lineHtml({ who, text, tone }) {
  const side = who === 'both' ? 'both' : `s${who}`;
  return `<div class="row ${side}"><div class="say ${tone || ''}">${text.replace(/___([.?!,]?)/g, '<span class="gap-end"><span class="gap">&nbsp;</span>$1</span>')}</div></div>`;
}

// the widest word on the cards, in em: the names shrink just enough for it to fit its card, all in a row alike
const ruler = document.createElement('canvas').getContext('2d');
function widest(cards) {
  ruler.font = '900 100px Nunito, "Arial Rounded MT Bold", sans-serif';
  return Math.max(1, ...cards.flatMap(c => (c.label || '').split(' ').map(w => ruler.measureText(w).width / 100)));
}
// times: the picture n times (three cows); scale: smaller than the picture beside it
// scene: a little stage in place of the picture (shared/scene.js)
function pictureHtml(c) {
  if (c.scene) return sceneHtml(c.scene);
  if (c.times > 1) return `<div class="many" style="--cols: ${c.times > 3 ? Math.ceil(c.times / 2) : c.times}">${`<img src="${srcOf(c)}" alt="">`.repeat(c.times)}</div>`;
  return `<img src="${srcOf(c)}" alt="" ${c.scale ? `style="scale: ${c.scale}"` : ''}>`;
}
function cardHtml(c, wide = widest([c])) {
  return `<div class="card ${c.mark || ''} ${c.person ? 'person' : ''} ${c.photo ? 'photo' : ''}" style="--wide: ${wide.toFixed(2)}">
    ${pictureHtml(c)}${c.label ? `<span>${c.label}</span>` : ''}${c.mark ? MARKS[c.mark] : ''}</div>`;
}

function renderTalk() {
  const steps = stepsNow();
  const now = steps[state.step];
  const swap = state.turn === 1 && state.step === 0;
  const speaks = role => now.say.some(l => l.who === role || l.who === 'both');
  const actor = role => `<div class="actor s${role} ${speaks(role) ? 'on' : 'off'}">
      <div class="who s${role}">${label(state.students[student(role)])}</div><span>${role === 0 ? 'asks' : 'answers'}</span></div>`;
  app.innerHTML = `
    <header>${wayOut('Pairs', 'leave')}${where(TALKS[talkId].name, bookmark(state.turn * steps.length + state.step + 1, 2 * steps.length))}</header>
    <section class="stage ${now.surprise ? 'surprise' : ''}">
      ${actor(0)}
      <div class="scene">
        <div class="lines">${now.say.map(lineHtml).join('')}</div>
        <div class="cards">${now.cards.map(c => cardHtml(c, widest(now.cards))).join('')}</div>
      </div>
      ${actor(1)}
    </section>
    <footer><div class="act">${swap ? icon('new') + ' Swap roles!' : cueHtml(now.act) + now.act[1]}</div><div class="splash-buttons">${backButton}${nextButton('Next ▶')}</div></footer>`;
  standActors();
}

function renderCover() {
  const pics = UNIT.cover.map(src => `<img src="${src}" alt="">`).join('');
  app.innerHTML = `<div class="cover">
    <img class="host" src="${KIT_CAST}sam.png" alt="Sam">
    <div class="cover-middle">
      <div class="cover-unit">Unit ${UNIT.number}</div>
      <h1 class="cover-title">${UNIT.title}</h1>
      <div class="cover-pics">${pics}</div>
      <nav class="chapters">
        <button class="chapter" data-act="words">${icon('words')}<span>Words</span></button>
        <button class="chapter" data-act="practice">${icon('practice')}<span>Practice</span></button>
        <button class="chapter" data-act="next">${icon('dialogues')}<span>Dialogues</span><small>in pairs</small></button>
        <button class="chapter" data-act="quiz">${icon('trophy')}<span>Quiz</span><small>in teams</small></button>
      </nav>
    </div>
    <img class="host" src="${KIT_CAST}alice.png" alt="Alice">
  </div>`;
}

// a function, so the screens of shared/unit-practice.js (loaded after this file) are found
const SCREENS = () => ({
  start: renderCover, classes: renderClasses, setup: renderSetup, pool: renderPool, call: renderCall, alldone: renderAllDone,
  words: renderWords, word: renderWord, talk: renderTalk,
  practice: renderPractice, exercise: renderExercise, exdone: renderExDone, quiz: renderQuiz,
});

function render() {
  if (revealTimer) stopReveal();
  if (typeof drawFingers === 'function') drawFingers();
  // a redraw of the same screen (a tap, a wrong answer) does not replay its entrance animations
  sameScreen([state.screen, state.ex, state.level, state.i, state.step, state.solved, state.pairId, state.tab, state.turn, state.phase]);
  document.body.classList.toggle('in-game', state.screen !== 'start');
  const split = Boolean(room) && ['pool', 'call', 'talk', 'finish', 'alldone'].includes(state.screen);
  document.body.classList.toggle('split', split);
  if (split) renderCopyPanel();
  if (window.studentPicker) studentPicker.show(['practice', 'exercise', 'exdone'].includes(state.screen));
  const screen = SCREENS()[state.screen];
  if (screen) return screen();
  splash(`<div class="hosts"><img src="${KIT_CAST}sam.png" alt="">
      <div class="middle"><h1 class="stamp-title">Great talking!</h1><div class="line">${badge(0)} ${badge(1)}</div></div>
      <img src="${KIT_CAST}alice.png" alt=""></div>`,
    backButton + nextButton('Next pair ▶'), '', wayOut('Pairs', 'leave'));
}

// ── INPUT ──────────────────────────────────────────────────────
const CLICK_ANYWHERE = ['start', 'word', 'call', 'talk', 'finish'];
const MIDDLE_GOES_ON = ['word', 'call', 'talk', 'finish', 'exercise'];

function onMouse(e) {
  const middle = e.button === 1;
  const el = middle && MIDDLE_GOES_ON.includes(state.screen) ? null : e.target.closest('[data-act]');
  if (!el && !CLICK_ANYWHERE.includes(state.screen)) return;
  if (!el && e.target.closest('#copy-panel')) return;
  const act = el ? el.dataset.act : 'next';
  if (act === 'absent') return toggleAbsent(Number(el.dataset.n));
  if (act === 'cfg') return changeCfg(el.dataset.f, Number(el.dataset.d));
  if (act === 'tile') return placeTile(Number(el.dataset.t));
  if (tooSoon()) return;
  if (typeof TASK_ACTS === 'object' && TASK_ACTS[act]) TASK_ACTS[act](el);
  else if (act === 'next') forward();
  else if (act === 'back') back();
  else if (act === 'home') showScreen('start');
  else if (act === 'talk') startTalk(el.dataset.id);
  else if (act === 'words') showWords();
  else if (act === 'practice') showScreen('practice');
  else if (act === 'ptab') showScreen('practice', { ptab: el.dataset.t });
  else if (act === 'quiz') openQuiz();
  else if (act === 'exercise') startExercise(el.dataset.id, el.dataset.level);
  else if (act === 'pclass') choosePracticeClass(el.dataset.c);
  else if (act === 'quit-done') showScreen('practice');
  else if (act === 'copyprev') stepCopy(-1);
  else if (act === 'copynext') stepCopy(1);
  else if (act === 'copyanswer') toggleCopyAnswer();
  else if (act === 'newcopy') { if (confirmed(el, 'Tap again: new')) newCopySet(); }
  else if (act === 'choose') choose(Number(el.dataset.k));
  else if (act === 'listen') speak(state.items[state.i].say);
  else if (act === 'quit') { if (confirmed(el, 'Tap again to leave')) showScreen('practice'); }
  else if (act === 'tab') showWords(el.dataset.t);
  else if (act === 'word') showWord(state.tab, Number(el.dataset.i));
  else if (act === 'grid') showWords(state.tab);
  else if (act === 'class') openClass(el.dataset.c);
  else if (act === 'setup') showScreen('setup');
  else if (act === 'call') callPair(Number(el.dataset.id));
  else if (act === 'skip') skipPair(state.pairId);
  else if (act === 'make') {
    // new pairs wipe the "Done" marks, so ask first if somebody has already talked
    if (!room.list.some(p => p.done) || confirmed(el, 'Tap again: erase ✓')) makePool();
  } else if (act === 'leave') {
    if (state.screen === 'finish') { markDone(state.pairId); showScreen('pool'); }     // this pair has talked
    else if (confirmed(el, 'Tap again to leave')) showScreen('pool');
  }
}

// ── START ──────────────────────────────────────────────────────
function startUnit() {
  document.title = `Unit ${UNIT.number} ${UNIT.title}`;
  document.body.dataset.home = `Unit ${UNIT.number}`;     // on the way out (wayHome)
  setUpWords();
  const pictures = UNIT.pictures();
  loadPictures(pictures);
  cheerPictures(() => pictures.filter(src => loaded.has(src) && !src.includes('/cast/')));

  document.addEventListener('click', e => { if (e.button === 0) onMouse(e); });
  document.addEventListener('auxclick', e => { if (e.button === 1) { e.preventDefault(); onMouse(e); } });
  document.addEventListener('mousedown', e => { if (e.button === 1) e.preventDefault(); });
  document.addEventListener('keydown', e => {
    const ahead = [' ', 'Enter', 'ArrowRight', 'PageDown'].includes(e.key);
    const behind = ['ArrowLeft', 'Backspace', 'PageUp'].includes(e.key);
    if (!ahead && !behind) return;
    e.preventDefault();
    if (e.repeat || tooSoon()) return;
    if (ahead) forward(); else back();
  });
  document.addEventListener('keyup', e => { if (e.key === ' ') e.preventDefault(); });
  render();
}
