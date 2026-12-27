// The two Unit 9 dialogues, and the second one: "Are you free after school today?"
// (Family and Friends 2, Fluency Time 3, with student numbers instead of names).
// Uses data and helpers from index.html (state, render, draw, shuffle, badge, img, MARKS).

const TALK_KEY = 'whoworks_talk';
const TALKS = {
  jobs: { name: 'Who Works Where?', picture: () => img('workers', 'doctor') },
  free: { name: 'Are You Free?', picture: () => img('activities', 'football') },
};

function savedTalk() {
  try { return localStorage.getItem(TALK_KEY) === 'free' ? 'free' : 'jobs'; } catch (e) { return 'jobs'; }
}
let talkId = savedTalk();

function chooseTalk(id) {
  talkId = id === 'free' ? 'free' : 'jobs';
  try { localStorage.setItem(TALK_KEY, talkId); } catch (e) { /* the choice then lasts until reload */ }
  render();
}

// ── WORDS ──────────────────────────────────────────────────────
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// said after "We can ..."
const INVITES = {
  'dolls-house': 'play with my dolls house', 'pet': 'play with my pet', 'football': 'play football',
  'basketball': 'play basketball', 'bike': 'ride my bike', 'swimming': 'go swimming',
  'read-book': 'read a book', 'draw-pictures': 'draw pictures',
};

// why a friend is busy: a picture only, nobody has to say it
const BUSY = {
  'homework': 'do my homework', 'music-lesson': 'have a music lesson',
  'grandparents': 'visit my grandparents', 'clean-room': 'clean up my room',
};

const ASK_WHO = ['mum', 'dad', 'grandma', 'grandpa'];   // said after "I'll ask my ..."

const FREE_PHASES = ['today', 'day', 'activity', 'family'];

const todayName = () => DAYS[(new Date().getDay() + 6) % 7];

// n different things from a shuffled bag, so that everything comes up in turn
function drawSome(key, items, n) {
  const out = [];
  while (out.length < n) {
    const next = draw(key, items);
    if (!out.includes(next)) out.push(next);
  }
  return out;
}

// everything that chance decides for one talk; the children's own choices go into state.plan
function makeFreeTurn() {
  const [todayBusy, dayBusy] = drawSome('busy', Object.keys(BUSY), 2);
  return {
    // never today: the friend has just said "I'm not free today"
    days: shuffle(DAYS.filter(d => d !== todayName())).slice(0, 3).sort((a, b) => DAYS.indexOf(a) - DAYS.indexOf(b)),
    activities: drawSome('invite', Object.keys(INVITES), 3),
    relatives: shuffle(ASK_WHO).slice(0, 3).sort((a, b) => ASK_WHO.indexOf(a) - ASK_WHO.indexOf(b)),
    todayBusy, dayBusy,
  };
}

// ── FLOW ───────────────────────────────────────────────────────
function startFreeRound() {
  Object.assign(state, { screen: 'free', phase: 'today', picked: null, flipped: false, refused: false, busyDay: null, plan: {}, solved: true });
  render();
}

function freePhase(phase) {
  Object.assign(state, { phase, picked: null, flipped: false });
  uiSound.next();
  render();
}

// a screen with a gap and three cards on it, none tapped yet
const freeChoosing = () => state.screen === 'free' && state.phase !== 'today' && !state.flipped && !state.picked;

function freeOptions() {
  const t = state.turns[state.turn];
  if (state.phase === 'day') return t.days.filter(d => d !== state.busyDay);
  return state.phase === 'activity' ? t.activities : t.relatives;
}

// the first day asked about is always busy and the second one free, so that every pair
// practises both "Sorry. I'm not free on ..." and "Yes, that's fine."
const answerIsNo = () => !state.refused;

// Choosing is never required: the child just says a word for the gap.
// Tapping a card is an extra: it writes that word into the gap.
function pickFree(value) {
  if (state.flipped || !freeOptions().includes(value) || state.picked === value) return;
  remember();
  state.picked = value;
  uiSound.step();
  render();
}

// Space, the wheel button or Next: one press, one step. forward() has already saved a step for Back.
// On a choosing screen with nothing tapped, the first press writes one of the cards into the gap
// (as Next shows the answer in Who Works Where?), so a clicker never leaves an empty gap behind.
function freeForward() {
  if (state.phase === 'today') return freePhase('day');
  if (freeChoosing()) {
    const options = freeOptions();
    state.picked = options[Math.floor(Math.random() * options.length)];
    uiSound.step();
    return render();
  }
  if (state.phase === 'day') {
    if (!state.flipped) {                    // the friend's answer: yes or no
      state.flipped = true;
      uiSound[answerIsNo() ? 'next' : 'right']();
      return render();
    }
    if (answerIsNo()) {
      state.refused = true;
      state.busyDay = state.picked;          // null when the day was only said aloud
      return freePhase('day');
    }
    state.plan.day = state.picked;
    return freePhase('activity');
  }
  if (state.phase === 'activity') {
    state.plan.activity = state.picked;
    return freePhase('family');
  }
  state.plan.relative = state.picked;
  state.screen = 'finish';
  render();
  cheer({ big: true });
}

// ── SCREENS ────────────────────────────────────────────────────
// a line comes from the speaker's side of the stage, in their colour (as in Who Works Where?)
// main: the line being practised on this screen (the one with the gap), drawn a size bigger
const sayLine = (who, text, tone = '', main = false) => `<div class="row s${who} ${main ? 'main' : ''}"><div class="say ${tone}">${text}</div></div>`;
// keeps the place of an answer that is not on screen yet, so nothing jumps
const noLine = who => `<div class="row s${who} later" aria-hidden="true"><div class="say">&nbsp;</div></div>`;
// an empty gap, or the tapped word in the colour of its tapped card
const gap = text => (text ? `<b class="filled"><b class="k0">${text}</b></b>` : '<span class="gap">&nbsp;</span>');

const pickCard = (value, inner, cls = '') =>
  `<button class="card ${cls}" data-act="pick" data-v="${value}">${inner}</button>`;
const pictureCard = (group, id, text) => `<img src="${img(group, id)}" alt=""><span>${text}</span>`;
// a day that is busy shows why, with the red cross; a free one gets the green tick
const dayFace = (day, verdict, busyId) => `${day ? `<b>${day}</b>` : ''}${
  verdict === 'no' ? `<img src="${img('activities', busyId)}" alt="">` : verdict === 'yes' ? '' : '<small>?</small>'
}${verdict ? MARKS[verdict] : ''}`;

// a tapped card stands out; with nothing tapped all three look the same
const chosenClass = value => (!state.picked ? '' : state.picked === value ? 'picked' : 'dim');

const inviteLine = id => `We can ${id ? INVITES[id] : gap()}.`;

function freeParts() {
  const t = state.turns[state.turn];
  const a = state.turn, b = 1 - state.turn;      // the one who invites stays the same all through

  if (state.phase === 'today') {
    return sayLine(a, 'Are you free after school today?') +
      `<div class="cards"><div class="card no">${dayFace('Today', 'no', t.todayBusy)}</div></div>` +
      sayLine(b, 'Sorry. I’m not free today.', 'bad', true);
  }

  if (state.phase === 'day') {
    const question = sayLine(a, `How about on ${gap(state.picked)}?`, '', !state.flipped);
    if (!state.flipped) {
      const cards = t.days.map(day => (day === state.busyDay
        ? `<div class="card no">${dayFace(day, 'no', t.dayBusy)}</div>`
        : pickCard(day, dayFace(day, '', t.dayBusy), chosenClass(day)))).join('');
      return question + `<div class="cards">${cards}</div>` + noLine(b);
    }
    // one big card for the answer: it works whichever day was said
    const verdict = answerIsNo() ? 'no' : 'yes';
    const answer = answerIsNo()
      ? sayLine(b, `Sorry. I’m not free on ${gap(state.picked)}.`, 'bad', true)
      : sayLine(b, 'Yes, that’s fine.', 'good', true);
    return question + `<div class="cards"><div class="card ${verdict}">${dayFace(state.picked, verdict, t.dayBusy)}</div></div>` + answer;
  }

  if (state.phase === 'activity') {
    const cards = t.activities.map(id => pickCard(id, pictureCard('activities', id, INVITES[id]), chosenClass(id))).join('');
    return sayLine(a, inviteLine(state.picked), '', true) + `<div class="cards">${cards}</div>` + noLine(b);
  }

  const cards = t.relatives.map(id => pickCard(id, pictureCard('family', id, id), chosenClass(id))).join('');
  return sayLine(a, inviteLine(state.plan.activity)) +
    sayLine(b, `Great. I’ll ask my ${gap(state.picked)}.`, '', true) + `<div class="cards">${cards}</div>`;
}

// the students stand at the sides all through; the one who invites keeps the same role
const freeActor = i => `<div class="actor s${i}"><div class="who s${i}">${label(state.students[i])}</div>
  <span>${i === state.turn ? 'invites' : 'answers'}</span></div>`;

function renderFree() {
  app.innerHTML = `
    <header>${where(TALKS.free.name, bookmark(FREE_PHASES.indexOf(state.phase) + 1, FREE_PHASES.length))}</header>
    ${teacherBar(`<button class="small-btn" data-act="leave">${icon('pairs')} Pairs</button>${backButton}`)}
    <section class="stage">
      ${freeActor(0)}
      <div class="scene chat">${freeParts()}</div>
      ${freeActor(1)}
    </section>
    <footer><span></span>${nextButton('Next ▶')}</footer>`;
}

// the finish screen shows the plan, as far as cards were tapped (nothing if all was just said aloud)
function freePlan() {
  const { day, activity, relative } = state.plan;
  const cards = [
    day && `<div class="card"><b>${day}</b></div>`,
    activity && `<div class="card">${pictureCard('activities', activity, INVITES[activity])}</div>`,
    relative && `<div class="card">${pictureCard('family', relative, 'ask ' + relative)}</div>`,
  ].filter(Boolean);
  return cards.length ? `<div class="plan">${cards.join('')}</div>` : '';
}
