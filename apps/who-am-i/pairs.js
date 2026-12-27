// Who Am I? in pairs: the dialogue, as in Unit 11. A class, its pairs by number (shared/pair-pool.js), then for each pair:
// call -> four questions, one on each screen (the question, the answer with a gap, their pictures) -> the guess ->
// the character -> the same again with the roles swapped and a new character -> finish -> the next pair.
// Space, the wheel button, a click or Next goes on.
// Uses shared/lesson-kit.js, shared/pair-pool.js and, from index.html: suspectsFor, suspectCards, aName, iAm, showSpot, closeSpot, setMode.

const poolKey = c => 'whoami_pool_' + c.replace('/', '_');      // the queue and the "Done" marks (never rename)
const poolFor = () => 'Who Am I? · In pairs';
const poolInfo = () => '';

const GUESS = TIMES.length, SHOWN = GUESS + 1;                  // the steps after the four questions
const ROUND_SCREENS = GUESS + 1;                                // on the bookmark the guess and its answer are one screen

let state = { screen: 'classes' };
let history = [];       // snapshots for the Back button inside one pair's talk
const remember = () => history.push(JSON.stringify(state));

function showScreen(screen) {
  state = { screen };
  history = [];
  render();
}

function startPair(students, pairId) {
  state = { screen: 'call', step: 0, turn: 0, pairId, deals: [],
    students: students[1] === '?' ? students : shuffle(students) };     // who starts is random
  history = [];
  render();
}

// a secret character and the file it is in; every character comes once before any comes again
function deal() {
  const who = draw('characters', CHARACTERS.map((_, i) => i));
  return { who, suspects: suspectsFor(who) };
}
const character = () => CHARACTERS[state.deals[state.turn].who];

function startRound(turn) {
  Object.assign(state, { screen: 'talk', turn, step: 0 });
  state.deals[turn] = deal();
  uiSound.next();
  render();
}

function forward() {
  const s = state.screen;
  if (s === 'classes' || s === 'setup') return;
  if (s === 'pool') return revealTimer ? stopReveal() : callNext();
  if (s === 'alldone') return showScreen('pool');
  if (s === 'finish') { markDone(state.pairId); return callNext(); }
  remember();
  if (s === 'call') return startRound(0);
  if (state.step < SHOWN) {
    state.step++;
    uiSound[state.step === SHOWN ? 'right' : 'next']();
    render();
    if (state.step === SHOWN) {
      showSpot(character());
    }
    return;
  }
  if (state.turn === 0) return startRound(1);
  state.screen = 'finish';
  render();
  cheer({ big: true });
}

function back() {
  if (history.length) { state = JSON.parse(history.pop()); return render(); }
  const s = state.screen;
  if (s === 'classes') setMode('clues');
  else if (s === 'setup') showScreen(room.list.length ? 'pool' : 'classes');
  else if (s === 'pool') showScreen('classes');
  else showScreen('pool');
}

// ── SCREENS ────────────────────────────────────────────────────
// role 0 (teal, left) asks, role 1 (tomato, right) is the secret character; in round 2 the students change places
const student = role => (role + state.turn) % 2;
const badge = i => `<div class="who s${(i + state.turn) % 2}">${label(state.students[i])}</div>`;

function renderCall() {
  const done = room.list.filter(p => p.done).length;
  const replay = findPair(state.pairId).done;
  splash(`<div class="line">${replay ? 'Once more' : `Pair ${done + 1} of ${room.list.length}`}</div>
    <div class="called small">${badge(0)}${badge(1)}</div>
    <h1>${state.students[1] === '?' ? 'Choose a partner!' : 'Who Am I?'}</h1>`,
    nextButton('Start ▶'),
    replay ? '' : '<button class="back" data-act="skip">Later ⤵</button>', wayOut('Pairs', 'back'));
}

const GAP = '<span class="gap">&nbsp;</span>';
const CUE = '../unit-11-wear/images/cues/';
const note = (cue, text) => `<div class="act">${cue ? `<img class="cue" src="${CUE}${cue}.png" alt="">` : ''}${text}</div>`;

// what is on the screen: the two lines, the pictures under them, the note at the bottom
function stepNow() {
  const ch = character(), { who, suspects } = state.deals[state.turn];
  if (state.step < GUESS) {
    const t = TIMES[state.step], verb = ch.clues[t.id];
    return {
      ask: `What do you do ${t.phrase}?`, answer: `I ${GAP} ${t.phrase}.`,
      cards: `<div class="cards"><div class="card time-card">${picTag(t.pic)}</div><div class="card">${picTag(actionPic(verb))}<span>${verb}</span></div></div>`,
      act: state.turn === 1 && state.step === 0 ? note('', `${icon('new')} Swap roles!`) : note('', 'Act it out!'),
    };
  }
  const shown = state.step === SHOWN;
  return {
    ask: `Are you ${GAP}?`,
    answer: shown ? `Yes! ${iAm(ch)}` : TIMES.map(t => picTag(actionPic(ch.clues[t.id]))).join(''),
    tone: shown ? 'good' : 'said',
    cards: `<div class="suspects">${suspectCards(suspects, shown ? who : -1, aName)}</div>`,
    act: shown ? note('thumbs-up', 'Thumbs up!') : note('think', 'Think…'),
  };
}

function renderTalk() {
  const now = stepNow();
  const actor = role => `<div class="actor s${role} on"><div class="who s${role}">${label(state.students[student(role)])}</div><span>${role === 0 ? 'asks' : 'answers'}</span></div>`;
  const screen = state.turn * ROUND_SCREENS + Math.min(state.step, GUESS) + 1;
  app.innerHTML = `
    <header>${wayOut('Pairs', 'leave')}${where('Who Am I?', bookmark(screen, 2 * ROUND_SCREENS))}</header>
    <section class="stage">
      ${actor(0)}
      <div class="scene">
        <div class="lines"><div class="row s0"><div class="say">${now.ask}</div></div><div class="row s1"><div class="say ${now.tone || ''}">${now.answer}</div></div></div>
        ${now.cards}
      </div>
      ${actor(1)}
    </section>
    <footer>${now.act}<div class="splash-buttons">${backButton}${nextButton(state.step === GUESS ? 'Reveal ▶' : 'Next ▶')}</div></footer>`;
  standActors();
}

function renderFinish() {
  splash(`<div class="hosts"><img src="../../bank/images/cast/sam.png" alt="">
      <div class="middle"><h1 class="stamp-title">Great talking!</h1><div class="line">${badge(0)} ${badge(1)}</div></div>
      <img src="../../bank/images/cast/alice.png" alt=""></div>`, backButton + nextButton('Next pair ▶'), '', wayOut('Pairs', 'leave'));
}

const SCREENS = { classes: renderClasses, setup: renderSetup, pool: renderPool, call: renderCall, alldone: renderAllDone,
  talk: renderTalk, finish: renderFinish };
function render() {
  closeSpot(true);
  if (revealTimer) stopReveal();
  // the reveal is the same screen with the answer: nothing enters a second time
  sameScreen([state.screen, state.pairId, state.turn, Math.min(state.step || 0, GUESS)]);
  SCREENS[state.screen]();
}

// ── INPUT ──────────────────────────────────────────────────────
const CLICK_ANYWHERE = ['call', 'talk', 'finish'];      // here a click on empty space also goes on

function onPairMouse(e) {
  if (mode !== 'dialog' || e.target.closest('.spot')) return;
  const el = e.button === 1 && CLICK_ANYWHERE.includes(state.screen) ? null : e.target.closest('[data-act]');
  if (!el && !CLICK_ANYWHERE.includes(state.screen)) return;
  const act = el ? el.dataset.act : 'next';
  if (act === 'absent') return toggleAbsent(Number(el.dataset.n));
  if (act === 'cfg') return changeCfg(el.dataset.f, Number(el.dataset.d));
  if (tooSoon()) return;
  if (act === 'next') forward();
  else if (act === 'back') back();
  else if (act === 'home') setMode('clues');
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
document.addEventListener('click', e => { if (e.button === 0) onPairMouse(e); });
document.addEventListener('auxclick', e => { if (e.button === 1 && mode === 'dialog') { e.preventDefault(); onPairMouse(e); } });
document.addEventListener('mousedown', e => { if (e.button === 1 && mode === 'dialog') e.preventDefault(); });

document.addEventListener('keydown', e => {
  if (mode !== 'dialog' || e.metaKey || e.ctrlKey || e.altKey) return;
  const ahead = [' ', 'Enter', 'ArrowRight', 'PageDown'].includes(e.key);
  const behind = ['ArrowLeft', 'Backspace', 'PageUp'].includes(e.key);
  if (!ahead && !behind) return;
  e.preventDefault();
  if (e.repeat || tooSoon()) return;
  if (spot) return closeSpot();       // the first press puts the big character back into its card
  if (ahead) forward(); else back();
});
// a focused button must not be "clicked" a second time when Space is released
document.addEventListener('keyup', e => { if (e.key === ' ' && mode === 'dialog') e.preventDefault(); });

// every picture up front, so nothing pops in during the lesson
[...TIMES.map(t => t.pic), ...Object.keys(ACTIONS).map(actionPic), ...CHARACTERS.map(characterPic)].filter(Boolean).forEach(src => { new Image().src = src; });
