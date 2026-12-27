// Practice on the board: four short exercises for the whole class, six items each, mixed ways of asking.
// A wrong answer only shakes and fades; the right one fills the gap and is read aloud.
// Uses data.js and helpers from index.html (state, render, showScreen, app, img, shuffle, draw,
// cardHtml, backButton, nextButton, splash).

const ROUND = 6;

const EXERCISES = {
  weather: { name: 'What’s the weather like?', picture: ['weather', 'snowing'], book: bookWeather, make: makeWeather },
  order:   { name: 'Order the words',          picture: ['activities', 'kite'], book: bookOrder, make: makeOrder },
  wear:    { name: 'Put on or Don’t put on?',  picture: ['activities', 'coats'], book: bookWear, make: makeWear },
  can:     { name: 'Can we …?',                picture: ['activities', 'swimming'], book: bookCan, make: makeCan },
};
// the two kinds of round, as the buttons call them
const LEVELS = { book: `${icon('words')} Book`, extra: `${icon('star')} Extra` };

const sentence = words => words.join(' ').replace(/ ([.?,!])/g, '$1');
const isMark = w => /^[.?,!]$/.test(w);
const noLabel = c => ({ ...c, label: '' });
const pickOne = list => list[Math.floor(Math.random() * list.length)];
const fillIn = (frame, values) => frame.replace(/\{(\w)\}/g, (_, k) => values[k]);

// ── PICTURES ───────────────────────────────────────────────────
// Only cards whose picture has loaded are used; index.html calls this once at the start.
const srcOf = c => c.src || img(c.group, c.id);
const loaded = new Set();
function loadPracticePictures() {
  const cards = [
    ...Object.keys(WEATHER).flatMap(w => [weatherCard(w), weatherCard(w, { id: w + '-2' })]),
    ...Object.values(WEAR_THINGS).map(t => t.card),
    ...Object.keys(CAN_RULES).map(id => doing(id)),
    ...ORDER_SENTENCES.map(s => s.card),
  ];
  new Set(cards.map(srcOf)).forEach(src => {
    const picture = new Image();
    picture.onload = () => loaded.add(src);
    picture.src = src;
  });
}
const ready = c => loaded.has(srcOf(c));

// a weather card with one of its pictures (there may be a second one), at random
function sky(w, extra = {}) {
  const options = [weatherCard(w, extra), weatherCard(w, { ...extra, id: w + '-2' })].filter(ready);
  return options.length ? pickOne(options) : weatherCard(w, extra);
}

// Take n from the list. keys() names what should not come twice (a weather, an activity):
// first all keys new, then only the first key new, then anything.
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

const twoButtons = (a, b, right) => ({ choices: [a, b], answer: right ? 0 : 1, fill: right ? a : b });

// ── THE ITEMS ──────────────────────────────────────────────────
// A "choose" item: cards, lines with at most one ___ gap, buttons (words, or pictures when
// pictures is true); the right button fills the gap.

// 1. WEATHER: six weathers, each asked in one of three ways
// a sunny picture could fairly be called "hot", a snowy one "cold": never offered together
const ALIKE = { hot: 'sunny', sunny: 'hot', cold: 'snowing', snowing: 'cold' };
const unlike = (w, n) => shuffle(Object.keys(WEATHER).filter(o => o !== w && o !== ALIKE[w])).slice(0, n);

const WEATHER_ITEMS = {
  say(w) {
    const day = pickOne(DAYS);
    const [ask, answer] = pickOne([
      ['What’s the weather like?', 'It’s ___.'],
      ['What’s the weather like today?', 'It’s ___ today.'],
      [`What’s the weather like on ${day}?`, `It’s ___ on ${day}.`],
    ]);
    const choices = shuffle([w, ...unlike(w, 2)]);
    return { kind: 'choose', cards: [noLabel(sky(w))], lines: [ask, answer], talk: 'anyone', keys: [w],
      choices, answer: choices.indexOf(w), fill: w, say: answer.replace('___', w) };
  },
  find(w) {
    const choices = shuffle([w, ...unlike(w, 2)]);
    return { kind: 'choose', pictures: true, cards: [], weather: w, lines: ['Which picture?', `It’s ${w}.`],
      choices: choices.map(c => noLabel(sky(c))), answer: choices.indexOf(w), say: `It’s ${w}.` };
  },
  isIt(w) {
    const asked = Math.random() < 0.5 ? w : unlike(w, 1)[0];
    const buttons = twoButtons('Yes, it is.', 'No, it isn’t.', asked === w);
    return { kind: 'choose', cards: [noLabel(sky(w))], lines: [`Is it ${asked}?`, '___'], ...buttons, talk: 'anyone', keys: asked === w ? [w] : [],
      say: `Is it ${asked}? ${buttons.fill}${asked === w ? '' : ` It’s ${w}.`}` };
  },
};

function makeWeather() {
  const ways = shuffle(['say', 'say', 'find', 'find', 'isIt', 'isIt']);
  return shuffle(Object.keys(WEATHER)).map((w, k) => WEATHER_ITEMS[ways[k]](w));
}

// 2. ORDER THE WORDS
function makeOrder() {
  const usable = ORDER_SENTENCES.filter(s => ready(s.card));
  return varied(usable, ROUND, s => [s.text]).map(s => orderItem(s, sky(s.card.id, { mark: s.card.mark })));
}

// weather pictures: the book round keeps the first picture, Extra may show the second one
function orderItem(s, weather) {
  const words = s.text.split(' ');
  let tiles;
  do { tiles = shuffle(words.map((_, k) => k)); }
  while (tiles.every((w, k) => words[w] === words[k]));      // never already in order
  const card = s.card.group === 'weather' && weather ? weather : s.card;
  return { kind: 'order', card: noLabel(card), words, tiles, say: sentence(words) };
}

// 3. PUT ON / DON'T PUT ON: four "which one", two "what to wear" with three pictures
const WEAR_FRAMES = ['It’s {w}. ___ your {t}.', 'It’s {w} today. ___ your {t}.', '___ your {t}. It’s {w}.', 'Look! It’s {w}. ___ your {t}.'];

function makeWear() {
  const things = Object.keys(WEAR_THINGS).filter(name => ready(WEAR_THINGS[name].card));
  const put = [], dont = [];
  things.forEach(name => {
    WEAR_THINGS[name].put.forEach(w => put.push({ name, w, put: true }));
    WEAR_THINGS[name].dont.forEach(w => dont.push({ name, w, put: false }));
  });
  const seen = new Set(), keys = x => [x.name, x.w];
  const which = [...varied(put, 2, keys, seen), ...varied(dont, 2, keys, seen)]
    .map(x => wearItem(x, pickOne(WEAR_FRAMES), sky(x.w)));
  // weathers with one thing to put on and two not to
  const forWeather = w => ({ w, yes: put.filter(x => x.w === w), no: dont.filter(x => x.w === w) });
  const options = Object.keys(WEATHER).map(forWeather).filter(o => o.yes.length && o.no.length >= 2);
  const what = varied(options, 2, o => [ALIKE[o.w] ? [o.w, ALIKE[o.w]].sort().join() : o.w]).map(({ w, yes, no }) => {
    const right = pickOne(yes).name;
    const choices = shuffle([right, ...varied(no, 2, x => [x.name]).map(x => x.name)]);
    return { kind: 'choose', pictures: true, cards: [sky(w)], lines: [`It’s ${w}. Put on your ___.`], talk: 'mum', alone: true, keys: [w],
      choices: choices.map(name => noLabel(wearCard(name))), answer: choices.indexOf(right), fill: right,
      say: `It’s ${w}. Put on your ${right}.` };
  });
  return shuffle([...which, ...what]);
}

function wearItem({ name, w, put }, frame, weather = weatherCard(w)) {
  const buttons = twoButtons('Put on', 'Don’t put on', put);
  const line = fillIn(frame, { w, t: name });
  return { kind: 'choose', ...buttons, lines: [line], cards: [weather, wearCard(name)], talk: 'mum', alone: true, keys: [w, name],
    markOn: 1, mark: put ? 'yes' : 'no', say: line.replace('___', buttons.fill) };
}

// 4. CAN WE …? four questions and two "Let's …!", half of them a "no"
const CAN_FRAMES = ['It’s {w}. Can we {a}?', 'Can we {a} today?', 'Mum, can we {a}?', 'Dad, can we {a}?'];

function makeCan() {
  const usable = Object.keys(CAN_RULES).filter(id => ready(doing(id)));
  const yes = usable.flatMap(id => CAN_RULES[id].yes.map(w => ({ id, w, yes: true })));
  const no = usable.flatMap(id => CAN_RULES[id].no.map(w => ({ id, w, yes: false })));
  const seen = new Set(), keys = x => [x.id, x.w];
  const cards = x => ({ cards: [sky(x.w), doing(x.id)], markOn: 1, mark: x.yes ? 'yes' : 'no' });
  const ask = [...varied(yes, 2, keys, seen), ...varied(no, 2, keys, seen)].map(x => canItem(x, pickOne(CAN_FRAMES), sky(x.w)));
  const lets = [...varied(yes, 1, keys, seen), ...varied(no, 1, keys, seen)].map(x => {
    const idea = `Let’s ${doing(x.id).label}!`;
    const buttons = twoButtons('Great idea!', `Oh no! It’s ${x.w}.`, x.yes);
    return { kind: 'choose', ...buttons, ...cards(x), talk: 'friends', keys: [x.w, doing(x.id).label], lines: [`It’s ${x.w}.`, idea, '___'], say: `${idea} ${buttons.fill}` };
  });
  return shuffle([...ask, ...lets]);
}

function canItem(x, frame, weather = weatherCard(x.w)) {
  const question = fillIn(frame, { w: x.w, a: doing(x.id).label });
  const buttons = twoButtons('Yes, you can.', 'No, you can’t.', x.yes);
  return { kind: 'choose', ...buttons, cards: [weather, doing(x.id)], markOn: 1, mark: x.yes ? 'yes' : 'no',
    talk: frame.startsWith('Dad') ? 'dad' : 'mum', keys: [x.w, doing(x.id).label], lines: [question, '___'], say: `${question} ${buttons.fill}${x.yes || question.includes(x.w) ? '' : ` It’s ${x.w}.`}` };
}

// ── BOOK ROUNDS ────────────────────────────────────────────────
// Always the same, in the same order, with the first picture of each weather: what the
// unit itself practises (BOOK_* in data.js). Extra rounds are the make…() above.
function bookWeather() {
  return BOOK_WEATHER.map(w => {
    const choices = shuffle([w, ...unlike(w, 2)]);
    return { kind: 'choose', cards: [noLabel(weatherCard(w))], lines: ['What’s the weather like?', 'It’s ___.'], talk: 'anyone', keys: [w],
      choices, answer: choices.indexOf(w), fill: w, say: `It’s ${w}.` };
  });
}
function bookOrder() { return BOOK_ORDER.map(s => orderItem(s)); }
function bookWear() { return BOOK_WEAR.map(x => wearItem(x, 'It’s {w}. ___ your {t}.')); }
function bookCan() { return BOOK_CAN.map(x => canItem(x, 'It’s {w}. Can we {a}?')); }

// ── PLAYING ────────────────────────────────────────────────────
// level: 'book' (the unit's own examples) or 'extra' (new ones, different every time)
function startExercise(ex, level = 'book') {
  const items = level === 'book' ? EXERCISES[ex].book() : EXERCISES[ex].make();
  if (!items.length) return;       // pictures still loading: the next tap works
  items.forEach(castSpeakers);
  state = { screen: 'exercise', ex, level, items, i: 0, stars: 0, streak: 0 };
  history = [];
  freshItem();
  render();
}

function freshItem() {
  Object.assign(state, { solved: false, tried: [], used: [], placed: 0, shake: null, asked: false, missed: false });
}

// ── STUDENT PICKER (../../shared/student-picker.js) ────────────────
// The first Space on a new item picks who answers; that class's boys and girls take turns and
// students marked absent today (the pairs screen) never come. The class is chosen on the Practice screen.
const PRACTICE_CLASS_KEY = 'unit10_practice_class';
let practiceClass = null;

function usePracticeClass(c) {
  practiceClass = CLASSES.includes(c) ? c : CLASSES[0];
  try { localStorage.setItem(PRACTICE_CLASS_KEY, practiceClass); } catch (e) { /* lasts until reload */ }
  if (!window.studentPicker) return;
  const cfg = loadCfg(practiceClass);
  const away = load(storeKey('absent', practiceClass));
  studentPicker.setClass({
    name: 'unit10_' + practiceClass, boys: cfg.boys, total: cfg.total,
    absent: away && away.date === today() ? away.list : [],
  });
}

function choosePracticeClass(c) {
  usePracticeClass(c);
  render();
}

function solve() {
  state.solved = true;
  // a star for the jar when it was right the first time; three in a row: the speakers give a high five
  const first = !state.tried.length && !state.missed;
  if (first) state.stars++;
  state.streak = first ? state.streak + 1 : 0;
  speak(state.items[state.i].say);
  cheer({ star: state.streak > 0 && state.streak % 3 === 0 });   // after the render that shows the right answer
  surpriseMaybe();
  setTimeout(solvedMotion, 0);
}

// shared/motion.js after the render that shows the right answer: the picture comes alive (and in Unit 11 shows
// one or many), the speakers give each other a high five after three right answers in a row
function solvedMotion() {
  if (typeof motionAlive !== 'function') return;
  const item = state.items[state.i];
  const pic = document.querySelector('.exercise .choice.pic.right img') || document.querySelector('.exercise .card img, .exercise .person-big');
  if (!(typeof oneManyNow === 'function' && oneManyNow(item, pic))) motionAlive(pic, item.say);
  if (state.streak && state.streak % 3 === 0) motionHighFive(document.querySelector('.speaker.left'), document.querySelector('.speaker.right'));
}

function choose(k) {
  const item = state.items[state.i];
  if (state.solved || state.tried.includes(k)) return;
  if (k === item.answer) solve();
  else { state.tried.push(k); state.shake = k; state.streak = 0; uiSound.again(); }
  render();
  // a wrong answer: the one who answers wonders for a moment
  if (k !== item.answer && typeof motionWonder === 'function') motionWonder(document.querySelector('.speaker.right'));
}

function placeTile(t) {
  const item = state.items[state.i];
  if (state.solved || state.used.includes(t)) return;
  // the word flies from its tile to its place in the sentence (shared/motion.js)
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

// Space, → , the wheel button or Next: first a student (if the automatic picker is on),
// then in "Order the words" each press puts the next word in its place, in the other exercises the next
// press shows the right answer (as Next does in Unit 9, so a clicker never gets stuck), and once the
// answer is there, the next item
function nextItem() {
  if (!state.asked && !state.solved && window.studentPicker) {
    state.asked = true;
    if (studentPicker.autoPick()) return;
  }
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

// ── SCREENS ────────────────────────────────────────────────────
function renderPractice() {
  if (!practiceClass) {
    let saved = null;
    try { saved = localStorage.getItem(PRACTICE_CLASS_KEY); } catch (e) { /* private window */ }
    usePracticeClass(room ? room.cls : saved);
  }
  const classes = CLASSES.map(c => `<button class="pclass ${c === practiceClass ? 'on' : ''}" data-act="pclass" data-c="${c}">${c}</button>`).join('');
  app.innerHTML = `
    <header>${where('Practice')}</header>${teacherBar(`<div class="pclasses">${classes}</div>${backButton}`)}
    <div class="splash"><div class="talks practice">${Object.entries(EXERCISES).map(([id, e]) => `<div class="practice-item">
      <button class="talk-card" data-act="exercise" data-id="${id}" data-level="book"><img src="${img(...e.picture)}" alt=""><span>${e.name}</span></button>
      <div class="level-row"><button class="level-btn" data-act="exercise" data-id="${id}" data-level="book">${LEVELS.book}</button><button class="level-btn extra" data-act="exercise" data-id="${id}" data-level="extra">${LEVELS.extra}</button></div>
      </div>`).join('')}</div></div>`;
}

function gapHtml(text, item) {
  // the answer is written in, letter by letter, as with a pen (shared/motion.js)
  const filled = `<b class="filled">${typeof inkHtml === 'function' ? inkHtml(item.fill) : item.fill}</b>`;
  return text.replace('___', state.solved ? filled : '<span class="gap">&nbsp;</span>');
}

// "Can we …?": Sam asks in a teal bubble, Mum or Dad answers in a red one; the words of the
// two pictures take their colours, each sentence starts a new line, the answers carry a cue picture
// ── TALK EXERCISES: a little stage, as in Dialogues ──
// Sam stands on the left and asks; Mum or Dad stands on the right and answers. The answer buttons sit under
// the grown-up's bubble, because those are their words.
// Who looks where: SPEAKERS says which way each picture faces. A speaker on the left must face right and one
// on the right must face left; a picture that faces the other way is mirrored. A new picture only needs
// its line here, with the way it faces.
// size: how tall they are next to a grown-up (1), so a child is not drawn as tall as Mum.
// faces 'front': the picture looks at us, so it cannot look at the other speaker even when mirrored.
// Those only come on stage when the words name them (Dad); a picture turned to the side replaces them later.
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
  return `<img class="speaker ${side} ${mirror ? 'mirror' : ''}" style="--size: ${p.size}" src="../../bank/images/cast/${who}.png" alt="">`;
}
// Who talks in an item. A child always asks on the left. When the words name Mum or Dad, they answer
// and Sam or Alice asks; talk 'anyone' (no parent named) brings any child and anyone else from the cast,
// talk 'friends' ("Let's …!") two children. Only pictures turned to the side, so the two look at each other.
// Picked once per round, so a redraw keeps the same people.
const TURNED = Object.keys(SPEAKERS).filter(id => SPEAKERS[id].faces !== 'front');
const KIDS = TURNED.filter(id => SPEAKERS[id].kid);
function castSpeakers(item) {
  if (!item.talk) return;
  if (item.talk === 'mum' || item.talk === 'dad') { item.asker = pickOne(['sam', 'alice']); return; }
  item.asker = pickOne(KIDS);
  const others = (item.talk === 'friends' ? KIDS : TURNED).filter(id => id !== item.asker);
  item.talk = pickOne(others);
}
// a tick or a cross on the answer buttons (the same marks as on the cards)
const ANSWER_MARKS = { 'Yes, you can.': 'yes', 'No, you can’t.': 'no', 'Great idea!': 'yes',
  'Yes, it is.': 'yes', 'No, it isn’t.': 'no', 'Put on': 'yes', 'Don’t put on': 'no' };
const answerMark = c => ANSWER_MARKS[c] || (c.startsWith('Oh no') ? 'no' : '');
// the words of the two pictures in the pictures' colours; each sentence on its own line
function paint(text, keys) {
  keys.forEach((w, k) => { text = text.replace(w, `<b class="k${k}">${w}</b>`); });
  return text.replace(/([.!?]) (?=\S)/g, '$1<br>');
}
function talkStageHtml(item, cards, buttons) {
  const said = t => paint(gapHtml(t, item), item.keys);
  const answer = item.alone ? item.lines.join(' ') : item.lines.find(t => t.includes('___'));
  const asked = item.alone ? '' : item.lines.filter(t => t !== answer).join(' ');
  return `<div class="talk-stage">
    ${speakerHtml(item.asker || 'sam', 'left')}
    <div class="talk-mid">
      ${cards ? `<div class="cards">${cards}</div>` : ''}
      ${asked ? `<div class="row s0"><div class="say">${said(asked)}</div></div>` : ''}
      <div class="row s1"><div class="say">${said(answer)}</div></div>
      <div class="choices answers ${item.pictures ? 'pictures' : ''}">${buttons}</div>
    </div>
    ${speakerHtml(item.talk, 'right')}
  </div>`;
}

function chooseHtml(item) {
  const cards = item.cards.map((c, k) => cardHtml(state.solved && k === item.markOn ? { ...c, mark: item.mark } : c)).join('');
  const buttons = item.choices.map((c, k) => {
    const how = state.solved && k === item.answer ? 'right' : state.tried.includes(k) ? 'wrong' : '';
    const m = item.talk && !item.pictures && answerMark(c);
    const inside = item.pictures ? `<img src="${srcOf(c)}" alt="">` : m ? `<span class="${m}">${MARKS[m]}</span><span>${c}</span>` : c;
    return `<button class="choice ${item.pictures ? 'pic' : ''} ${how} ${state.shake === k ? 'shake' : ''}" data-act="choose" data-k="${k}">${inside}</button>`;
  }).join('');
  if (item.talk) return talkStageHtml(item, cards, buttons);
  const lines = item.lines.map(t => `<div class="say">${gapHtml(t, item)}</div>`).join('');
  return `${cards ? `<div class="cards">${cards}</div>` : ''}<div class="lines">${lines}</div>
    <div class="choices ${item.pictures ? 'pictures' : ''}">${buttons}</div>`;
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
    ${teacherBar(`<button class="small-btn" data-act="quit">${icon('practice')} Exercises</button>`)}
    <section class="exercise ${item.kind} ${state.solved ? 'solved' : ''}">${item.kind === 'order' ? orderHtml(item) : chooseHtml(item)}</section>
    <footer><span class="footer-left"></span><div class="splash-buttons">${state.solved ? `<button class="back" data-act="listen">${icon('listen')} Listen</button>` : ''}
      <button class="next ${state.solved ? 'ready' : ''}" data-act="next">Next ▶</button></div></footer>`;
  state.shake = null;      // shakes once, not again at the next redraw
}

function renderExDone() {
  // after the book round the next step is Extra; Extra can go on with new examples as long as there is time
  const again = state.level === 'book'
    ? `<button class="back" data-act="exercise" data-id="${state.ex}" data-level="book">${icon('new')} Book again</button>`
    : `<button class="back" data-act="exercise" data-id="${state.ex}" data-level="book">${LEVELS.book}</button>`;
  // Sam and Alice cheer at the sides (cheer({ big: true }) makes them hop, with confetti)
  splash(`<div class="hosts"><img src="../../bank/images/cast/sam.png" alt="">
      <div class="middle"><h1>${icon('star')} Well done! ${icon('medal')}</h1><div class="line">${EXERCISES[state.ex].name} · ${LEVELS[state.level]}</div>
        ${typeof starJarHtml === 'function' && state.of ? starJarHtml(state.stars, state.of) : ''}</div>
      <img src="../../bank/images/cast/alice.png" alt=""></div>`,
    `${again}${nextButton(state.level === 'book' ? `${icon('star')} Extra ▶` : `${icon('star')} More Extra ▶`)}`,
    `<button class="back" data-act="quit-done">${icon('practice')} Exercises</button>`);
}
