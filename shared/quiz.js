// Quiz: a short whole-class quiz on the projector, in teams. Used by Unit 9 and Unit 10 (a "Quiz" chapter
// on the cover); each unit's quiz.js makes the questions from its own words and rules.
//
// How it goes: the teacher picks the teams (the whole class together, or 2–4 colour teams), then
// 10 questions come one by one. The answers are numbered 1–4, so the class shows the answer on their
// fingers. The teacher clicks the answer the class chose (or presses 1–4): a right one turns green and
// gets a cheer, a wrong one fades and the class can try again. Space shows the answer, Space again goes on.
// After the answer the teacher clicks the teams that got it right (+1; a second click takes it back).
// The whole class plays as one team: a right answer on the first try gives the point by itself (a click on
// the chip still takes it back or gives it). At the end: the scores, the winner gets the trophy, and confetti.
//
// A question: { ask, pics: [src …], options: [{ text } or { pic, label }], answer, fixed }
//   ask: the question line; ___ is a gap. pics: pictures that go with the question (none, one or two).
//   options: 2–4 answers; answer: the index of the right one. The options are shuffled unless fixed
//   (Yes / No stay in that order). A picture answer's label shows only once the answer is out.
//   weather (Unit 10): the weather the question is about; the app shows it around the cards (shared/weather-fx.js).
//
// The app: startQuiz({ title, make, exit }); make() returns the questions, exit() goes back to the cover.
// While the quiz runs, the app's screen is 'quiz' and its render() calls renderQuiz() (so the Menu button,
// the copy panel and the student picker stay hidden). The quiz takes the keys and clicks it needs first.
// Keys: Space / Enter / → / PageDown go on, ← / Backspace / PageUp go back, 1–4 choose an answer.
// Needs shared/picture-book.js (icon, teacherBar, where, bookmark) and picture-book.css (the .quiz styles);
// shared/cheer.js and shared/surprises.js are used when they are there.

const QUIZ_TEAMS_KEY = 'quiz_teams';
const QUIZ_LENGTH = 10;
const QUIZ_ROOT = (document.currentScript?.src || '').replace(/shared\/quiz\.js.*$/, '');
const QUIZ_CAST = QUIZ_ROOT + 'bank/images/cast/';
// "class": the whole class as one team, its points come by themselves; a number: that many colour teams
const QUIZ_TEAM_SETS = {
  class: [{ name: 'Class', colour: 'green' }],
  2: [{ name: 'Green', colour: 'green' }, { name: 'Red', colour: 'red' }],
  3: [{ name: 'Green', colour: 'green' }, { name: 'Red', colour: 'red' }, { name: 'Blue', colour: 'blue' }],
  4: [{ name: 'Green', colour: 'green' }, { name: 'Red', colour: 'red' }, { name: 'Blue', colour: 'blue' }, { name: 'Yellow', colour: 'yellow' }],
};

let quiz = null;          // null when no quiz is running

function startQuiz({ title, make, exit }) {
  let teams = 'class';
  try { const saved = localStorage.getItem(QUIZ_TEAMS_KEY); if (saved in QUIZ_TEAM_SETS) teams = saved; } catch (e) {}
  quiz = { title, make, exit, teams, phase: 'setup' };
  quizDraw();
}

function quizBegin() {
  const qs = quiz.make().slice(0, QUIZ_LENGTH).map(q => {
    if (q.fixed) return q;
    const order = quizShuffle(q.options.map((_, k) => k));
    return { ...q, options: order.map(k => q.options[k]), answer: order.indexOf(q.answer) };
  });
  Object.assign(quiz, { phase: 'question', questions: qs, i: 0, revealed: qs.map(() => false),
    tried: qs.map(() => []), points: qs.map(() => []) });
  quizDraw();
}

function quizShuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const quizTeams = () => QUIZ_TEAM_SETS[quiz.teams];
const quizTotals = () => quizTeams().map((_, t) => quiz.points.filter(p => p.includes(t)).length);

// ── moving through the quiz ────────────────────────────────────
function quizForward() {
  if (quiz.phase === 'setup') return quizBegin();
  if (quiz.phase === 'scores') return;
  if (!quiz.revealed[quiz.i]) return quizReveal(false);
  if (quiz.i < quiz.questions.length - 1) { quiz.i++; window.uiSound?.next(); return quizDraw(); }
  quiz.phase = 'scores';
  quizDraw();
  if (typeof cheer === 'function') cheer({ big: true });
}

function quizBack() {
  if (quiz.phase === 'setup') return quizLeave();
  if (quiz.phase === 'scores') { quiz.phase = 'question'; return quizDraw(); }
  if (quiz.i > 0) { quiz.i--; window.uiSound?.next(); return quizDraw(); }
  quiz.phase = 'setup';
  quizDraw();
}

// the class's answer: right turns green with a cheer, wrong fades and they may try again
function quizChoose(k) {
  const q = quiz.questions[quiz.i];
  if (quiz.revealed[quiz.i] || k >= q.options.length || quiz.tried[quiz.i].includes(k)) return;
  if (k === q.answer) return quizReveal(true);
  quiz.tried[quiz.i].push(k);
  window.uiSound?.again();
  quizDraw();
  const el = document.querySelector(`#app .qopt[data-k="${k}"]`);
  if (el && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.classList.add('shake');
    el.addEventListener('animationend', () => el.classList.remove('shake'), { once: true });
  }
}

// cheers only when the class found it; Space just shows the answer
function quizReveal(found) {
  quiz.revealed[quiz.i] = true;
  // the whole class: right on the first try is a point
  if (quiz.teams === 'class' && found && !quiz.tried[quiz.i].length) quiz.points[quiz.i] = [0];
  quizDraw();
  if (!found) window.uiSound?.open();
  else if (typeof cheer === 'function') cheer();
  if (typeof surpriseMaybe === 'function') surpriseMaybe();
}

function quizPoint(t) {
  if (!quiz.revealed[quiz.i]) return;
  const p = quiz.points[quiz.i];
  quiz.points[quiz.i] = p.includes(t) ? p.filter(x => x !== t) : [...p, t];
  if (!p.includes(t)) window.uiSound?.star();
  quizDraw();
}

function quizSetTeams(teams) {
  quiz.teams = teams;
  try { localStorage.setItem(QUIZ_TEAMS_KEY, teams); } catch (e) {}
  quizDraw();
}

function quizLeave() {
  const { exit } = quiz;
  quiz = null;
  exit();
}

// ── drawing ────────────────────────────────────────────────────
// the app's render() draws the screen (it calls renderQuiz); a point or a wrong answer only redraws it,
// so the entrance animations do not play again
let quizLastKey = null;
function quizDraw() {
  if (typeof render === 'function') render(); else renderQuiz();
}

function renderQuiz() {
  if (!quiz) return;
  const app = document.getElementById('app');
  const key = JSON.stringify([quiz.phase, quiz.i, quiz.revealed && quiz.revealed[quiz.i], quiz.teams]);
  document.body.classList.toggle('same-screen', key === quizLastKey);
  quizLastKey = key;
  if (quiz.phase === 'setup') app.innerHTML = quizSetupHtml();
  else if (quiz.phase === 'scores') app.innerHTML = quizScoresHtml();
  else app.innerHTML = quizQuestionHtml();
}

// a picture: its address, or { scene } (shared/scene.js)
const quizPicture = p => (p.scene ? sceneHtml(p.scene) : `<img src="${p}" alt="">`);
const quizFaces = team => (team.faces || []).map(f => `<img src="${QUIZ_CAST}${f}.png" alt="">`).join('');
const quizNext = text => `<button class="next ready" data-q="next">${text}</button>`;

function quizSetupHtml() {
  const choice = (id, label, sub) => `<button class="quiz-teams ${quiz.teams === String(id) ? 'on' : ''}" data-q="teams" data-t="${id}">
      <span class="quiz-dots">${QUIZ_TEAM_SETS[id].map(t => `<i class="team-${t.colour}"></i>`).join('')}</span>
      <b>${label}</b><small>${sub}</small></button>`;
  return `${teacherBar('<button class="back" data-q="back">◀ Back</button>')}
    <div class="splash quiz-setup">
      <div class="hosts"><img src="${QUIZ_CAST}sam.png" alt="">
        <div class="middle"><h1 class="stamp-title">${icon('trophy')} ${quiz.title}</h1>
          <p class="quiz-how">${QUIZ_LENGTH} questions · show the answer on your fingers: 1, 2, 3 or 4</p></div>
        <img src="${QUIZ_CAST}alice.png" alt=""></div>
      <div class="quiz-team-row">
        ${choice('class', 'Class', 'all together')}${choice(2, '2 teams', 'Green · Red')}
        ${choice(3, '3 teams', 'Green · Red · Blue')}${choice(4, '4 teams', '+ Yellow')}
      </div>
    </div>
    <footer><span></span><div class="splash-buttons">${quizNext('Start ▶')}</div></footer>`;
}

function quizQuestionHtml() {
  const q = quiz.questions[quiz.i], shown = quiz.revealed[quiz.i], tried = quiz.tried[quiz.i];
  const pictureAnswers = q.options.some(o => o.pic);
  // once the answer is out, the gap shows it (a picture answer's label)
  const fill = q.options[q.answer].label;
  const ask = q.ask.replace('___', shown && fill ? `<span class="filled">${fill}</span>` : '<span class="gap">&nbsp;</span>');
  const opts = q.options.map((o, k) => {
    const state = shown && k === q.answer ? 'right' : (tried.includes(k) || shown ? 'wrong' : '');
    const inner = o.pic ? `${quizPicture(o.pic)}${shown && o.label ? `<span>${o.label}</span>` : ''}` : `<span>${o.text}</span>`;
    return `<button class="qopt ${o.pic ? 'pic' : ''} ${state}" data-q="opt" data-k="${k}"><b class="qn">${k + 1}</b>${inner}</button>`;
  }).join('');
  const pics = (q.pics || []).map(p => `<div class="card">${quizPicture(p)}</div>`).join('');
  const last = quiz.i === quiz.questions.length - 1;
  const totals = quizTotals();
  const chips = quizTeams().map((t, k) => `<button class="team-chip team-${t.colour} ${quiz.points[quiz.i].includes(k) ? 'got' : ''} ${shown ? '' : 'wait'}"
      data-q="point" data-t="${k}">${quizFaces(t)}<span>${t.name}</span><b>${totals[k]}</b></button>`).join('');
  const layout = pictureAnswers ? 'answers-pics' : (pics ? 'with-pic' : 'words-only');
  return `<header>${where(quiz.title, bookmark(quiz.i + 1, quiz.questions.length))}</header>
    ${teacherBar('<button class="small-btn" data-q="leave">Leave quiz</button><button class="back" data-q="back">◀ Back</button>')}
    <section class="quiz ${layout} ${shown ? 'solved' : ''}">
      ${pictureAnswers
        ? `<div class="quiz-ask">${pics ? `<div class="cards small">${pics}</div>` : ''}<div class="say">${ask}</div></div>
           <div class="qopts n${q.options.length}">${opts}</div>`
        : `${pics ? `<div class="cards n${q.pics.length}">${pics}</div>` : ''}
           <div class="quiz-side"><div class="say">${ask}</div><div class="qopts n${q.options.length}">${opts}</div></div>`}
    </section>
    <footer><div class="team-chips">${chips}</div>
      ${quizNext(shown ? (last ? 'Scores ▶' : 'Next ▶') : 'Show answer')}</footer>`;
}

function quizScoresHtml() {
  const totals = quizTotals(), best = Math.max(...totals), out = quiz.teams === 'class' ? ` <small>of ${quiz.questions.length}</small>` : '';
  // two or more teams: a column each, a ball of the team's colour drops in for every point (shared/motion.css)
  const teams = quizTeams(), most = Math.max(4, best);
  const cols = teams.length > 1 ? `<div class="score-cols" style="--most:${most}">${teams.map((t, k) => `
      <div class="score-col team-${t.colour} ${totals[k] === best && best > 0 ? 'best' : ''}">
        <b>${totals[k]}</b>${totals[k] === best && best > 0 ? icon('trophy') : ''}
        <div class="tube">${Array.from({ length: totals[k] }, (_, j) => `<i class="ball" style="--d:${450 + j * 320 + k * 90}ms"></i>`).join('')}</div>
        <div class="team-name">${quizFaces(t)}<span>${t.name}</span></div></div>`).join('')}</div>` : '';
  const rows = cols || quizTeams().map((t, k) => `<div class="score-row team-${t.colour} ${totals[k] === best && best > 0 ? 'best' : ''}">
      ${quizFaces(t)}<span>${t.name}</span><b>${totals[k]}${out}</b>${totals[k] === best && best > 0 ? icon('trophy') : ''}</div>`).join('');
  return `${teacherBar('<button class="back" data-q="back">◀ Back</button>')}
    <div class="splash">
      <div class="hosts"><img src="${QUIZ_CAST}sam.png" alt="">
        <div class="middle"><h1 class="stamp-title">Well done, everybody!</h1><div class="scores">${rows}</div></div>
        <img src="${QUIZ_CAST}alice.png" alt=""></div>
    </div>
    <footer><span></span><div class="splash-buttons">
      <button class="back" data-q="again">${icon('new')} New quiz</button>
      <button class="next ready" data-q="leave-now">Finish ▶</button></div></footer>`;
}

// ── input: the quiz goes first, before the app's own keys and clicks ──
let quizLastInput = -1000;
function quizTooSoon() {
  const now = performance.now();
  if (now - quizLastInput < 350) return true;
  quizLastInput = now;
  return false;
}
let quizArmed = null;

function quizClick(e) {
  if (!quiz) return;
  if (e.target.closest('.surprise-note')) return;
  e.stopPropagation();
  const middle = e.type === 'auxclick' && e.button === 1;
  if (middle) e.preventDefault();
  const el = middle ? null : e.target.closest('[data-q]');
  if (!el) { if (middle && !quizTooSoon()) quizForward(); return; }
  const what = el.dataset.q;
  if (what === 'point') return quizPoint(Number(el.dataset.t));        // quick clicks on teams are normal
  if (quizTooSoon()) return;
  if (what === 'next') quizForward();
  else if (what === 'back') quizBack();
  else if (what === 'opt') quizChoose(Number(el.dataset.k));
  else if (what === 'teams') quizSetTeams(el.dataset.t);
  else if (what === 'again') { quiz.phase = 'setup'; quizBegin(); }
  else if (what === 'leave-now') quizLeave();
  else if (what === 'leave') {
    // two clicks, so the scores are not lost by accident
    if (el.classList.contains('armed')) { clearTimeout(quizArmed); return quizLeave(); }
    el.classList.add('armed');
    el.textContent = 'Click again to leave';
    quizArmed = setTimeout(() => { el.classList.remove('armed'); el.textContent = 'Leave quiz'; }, 3000);
  }
}
window.addEventListener('click', e => { if (e.button === 0) quizClick(e); }, true);
window.addEventListener('auxclick', e => { if (e.button === 1) quizClick(e); }, true);

window.addEventListener('keydown', e => {
  if (!quiz || e.metaKey || e.ctrlKey || e.altKey) return;
  const ahead = [' ', 'Enter', 'ArrowRight', 'PageDown'].includes(e.key);
  const behind = ['ArrowLeft', 'Backspace', 'PageUp'].includes(e.key);
  // 1–4 by the key's place, so they work with a Thai keyboard layout too
  const digit = /^(Digit|Numpad)[1-4]$/.test(e.code) ? Number(e.code.slice(-1)) : 0;
  if (!ahead && !behind && !digit) return;
  e.preventDefault();
  e.stopPropagation();
  if (e.repeat || quizTooSoon()) return;
  if (digit) { if (quiz.phase === 'question') quizChoose(digit - 1); }
  else if (ahead) quizForward();
  else quizBack();
}, true);
