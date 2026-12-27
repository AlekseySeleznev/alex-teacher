// Practice on the board: four short exercises for the whole class, mixed ways of asking, and two long drills (drills.js).
// A wrong answer only shakes and fades; the right one fills the gap and is read aloud.
// Uses data.js and helpers from index.html (state, render, showScreen, app, cardHtml) and lesson-kit.js.
// Every exercise is made from CLOTHES and PEOPLE in data.js, and only pictures that have loaded are used,
// so a new clothes picture joins the Extra rounds by itself.

const ROUND = 6;
const ROUND_THESE = 8;     // This is / These are: the exercise the unit needs most, a longer round

const EXERCISES = {
  these:   { name: 'This is / These are', picture: { group: 'clothes', id: 'gloves' }, book: bookThese, make: makeThese },
  lens:    { name: 'Look closer', picture: { group: 'clothes', id: 'sunglasses' }, levels: ['book', 'extra', 'say'],
    book: () => bookLens(), make: level => makeLens(level) },
  ask:     { name: 'Ask and answer', picture: { src: CAST + 'omar.png' }, levels: ['book', 'extra', 'say'],
    book: () => bookAsk(), make: level => makeAsk(level) },
  yours:   { name: 'Is this your …?',     picture: { group: 'clothes', id: 'scarf' }, book: bookYours, make: makeYours },
  wearing: { name: 'What’s she wearing?', picture: { src: CAST + 'grandma.png' }, book: bookWearing, make: makeWearing },
  order:   { name: 'Order the words',     picture: { group: 'clothes', id: 'boots' }, book: bookOrder, make: makeOrder },
};
// the kinds of round, as the buttons call them; Say it (the drills): no words on the board
const LEVELS = { book: `${icon('words')} Book`, extra: `${icon('star')} Extra`, say: `${icon('dialogues')} Say it` };
const levelsOf = ex => EXERCISES[ex].levels || ['book', 'extra'];

const sentence = words => words.join(' ').replace(/ ([.?,!])/g, '$1');
const isMark = w => /^[.?,!]$/.test(w);
const noLabel = c => ({ ...c, label: '' });
const fillIn = (frame, values) => frame.replace(/\{(\w)\}/g, (_, k) => values[k]);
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

// clothes that look alike in a picture: never offered as the wrong answer next to each other
const ALIKE = [['shirt', 't-shirt'], ['jumper', 'hoodie'], ['coat', 'raincoat', 'jacket'], ['trousers', 'jeans'],
  ['boots', 'shoes', 'trainers', 'sandals', 'slippers'], ['cap', 'sun-hat', 'woolly-hat'], ['skirt', 'dress']];
const alike = (a, b) => a === b || ALIKE.some(g => g.includes(a) && g.includes(b))
  || CLOTHES[a].one === b || CLOTHES[b].one === a;

// ── 1. THIS IS / THESE ARE ─────────────────────────────────────
// {x}: the word, {a}: the word with "a" when there is one of it
const THESE_FRAMES = [
  '___ my {x}.', '___ your {x}.', '___ {a}.', 'Look! ___ my new {x}.', '___ my favourite {x}.',
  '___ Sam’s {x}.', '___ Alice’s {x}.', '___ Mum’s {x}.', '___ Dad’s {x}.', '___ Grandma’s {x}.',
  'Look, Mum! ___ my {x}.', '___ not my {x}.',
];
const THESE_BUTTONS = ['This is', 'These are'];

// a picture: "___ my gloves." → This is / These are
function sayItem(id, frame = pickOne(THESE_FRAMES)) {
  const many = isMany(id);
  const text = fillIn(frame, { x: wordOf(id), a: withA(id) });
  const fill = many ? 'These are' : 'This is';
  // "___ not my …": These aren't / This isn't
  const neg = frame.includes('not');
  const choices = neg ? ['This isn’t', 'These aren’t'] : THESE_BUTTONS;
  const line = neg ? text.replace('___ not', '___') : text;
  return { kind: 'choose', cards: [noLabel(clothesCard(id))], lines: [line], choices, answer: many ? 1 : 0,
    fill: choices[many ? 1 : 0], keys: [id], say: line.replace('___', choices[many ? 1 : 0]) };
}

// "These are my ___." → three pictures, only one of them is "these" (or only one "this")
function findItem(id) {
  const many = isMany(id);
  const others = shuffle((many ? ones() : manys()).filter(o => !alike(o, id))).slice(0, 2);
  if (others.length < 2) return sayItem(id);
  const frame = pickOne(['{t} my ___.', '{t} your ___.', 'Look! {t} my ___.', '{t} Sam’s ___.']);
  const line = fillIn(frame, { t: thisIs(id) });
  const choices = shuffle([id, ...others]);
  return { kind: 'choose', pictures: true, cards: [], lines: [line], keys: [id],
    choices: choices.map(c => noLabel(clothesCard(c))), answer: choices.indexOf(id), fill: wordOf(id),
    say: line.replace('___', wordOf(id)) };
}

// one sock or two socks: "These are socks." → which picture?
function oneOrManyItem(manyId) {
  const oneId = CLOTHES[manyId].one;
  const pickMany = Math.random() < 0.5;
  const id = pickMany ? manyId : oneId;
  const line = `${thisIs(id)} ${withA(id)}.`;
  const choices = shuffle([manyId, oneId]);
  return { kind: 'choose', pictures: true, cards: [], lines: [line], keys: [manyId],
    choices: choices.map(c => noLabel(clothesCard(c))), answer: choices.indexOf(id), say: line };
}
const oneManyPairs = () => allClothes().filter(id => isMany(id) && CLOTHES[id].one && clothesReady(CLOTHES[id].one));

// a picture: "___ ?" → What's this? / What are these?, then It's a … / They're …
function askItem(id) {
  const many = isMany(id);
  const buttons = twoButtons('What’s this?', 'What are these?', !many);
  const answer = many ? `They’re ${wordOf(id)}.` : `It’s ${withA(id)}.`;
  return { kind: 'choose', cards: [noLabel(clothesCard(id))], lines: ['___', answer], ...buttons, keys: [id],
    say: `${buttons.fill} ${answer}` };
}
function itTheyItem(id) {
  const many = isMany(id);
  const ask = many ? 'What are these?' : 'What’s this?';
  const buttons = twoButtons('It’s a', 'They’re', !many);
  return { kind: 'choose', cards: [noLabel(clothesCard(id))], lines: [ask, `___ ${wordOf(id)}.`], ...buttons, keys: [id],
    say: `${ask} ${buttons.fill} ${wordOf(id)}.` };
}

function makeThese() {
  const seen = new Set(), keys = id => [id];
  // half "this", half "these", so the answer is never a pattern
  const pool = [...varied(ones(), 4, keys, seen), ...varied(manys(), 4, keys, seen)];
  const pairs = shuffle(oneManyPairs()).slice(0, 2);
  const kinds = shuffle(['say', 'say', 'say', 'find', 'find', 'ask', 'itThey', 'say']);
  const items = shuffle(pool).slice(0, ROUND_THESE - pairs.length).map((id, k) => ({
    say: sayItem, find: findItem, ask: askItem, itThey: itTheyItem }[kinds[k]](id)));
  return shuffle([...items, ...pairs.map(oneOrManyItem)]);
}

// ── 2. IS THIS YOUR …? ARE THESE YOUR …? ───────────────────────
// the tick or cross on the picture says whose it is: ✓ yes, it's mine; ✗ no
const YOURS_ANSWERS = ['Yes, it is.', 'No, it isn’t.', 'Yes, they are.', 'No, they aren’t.'];
const yoursAnswer = (id, mine) => (isMany(id) ? (mine ? 2 : 3) : (mine ? 0 : 1));

function yoursItem(id, mine) {
  const ask = `${isMany(id) ? 'Are these' : 'Is this'} your ${wordOf(id)}?`;
  const k = yoursAnswer(id, mine);
  return { kind: 'choose', cards: [clothesCard(id, { mark: mine ? 'yes' : 'no' })], lines: [ask, '___'], talk: 'anyone', keys: [id],
    choices: YOURS_ANSWERS, answer: k, fill: YOURS_ANSWERS[k], say: `${ask} ${YOURS_ANSWERS[k]}` };
}
// the question: "___ your gloves?" → Is this / Are these
function askYoursItem(id, mine) {
  const many = isMany(id);
  const buttons = twoButtons('Is this', 'Are these', !many);
  const reply = YOURS_ANSWERS[yoursAnswer(id, mine)];
  return { kind: 'choose', cards: [clothesCard(id, { mark: mine ? 'yes' : 'no' })], lines: [`___ your ${wordOf(id)}?`, reply], keys: [id],
    ...buttons, say: `${buttons.fill} your ${wordOf(id)}? ${reply}` };
}

function makeYours() {
  const seen = new Set(), keys = id => [id];
  const pool = shuffle([...varied(ones(), 3, keys, seen), ...varied(manys(), 3, keys, seen)]);
  const mine = shuffle([true, true, true, false, false, false]);
  const ways = shuffle(['answer', 'answer', 'answer', 'answer', 'ask', 'ask']);
  return pool.map((id, k) => (ways[k] === 'ask' ? askYoursItem : yoursItem)(id, mine[k]));
}

// ── 3. WHAT'S SHE WEARING? (the cast) ──────────────────────────
// "What's she wearing?" "She's wearing a ___." → three pictures, one of them in the person's picture
function wearingItem(p, id = pickOne(wearsReady(p))) {
  const others = shuffle(everyday().filter(o => !PEOPLE[p].wears.some(w => alike(w, o)))).slice(0, 2);
  const ask = `What’s ${heShe(p)} wearing?`;
  const answer = `${HeShe(p)}’s wearing ${isMany(id) ? '' : 'a '}___.`;
  const choices = shuffle([id, ...others]);
  return { kind: 'choose', pictures: true, cards: [personCard(p)], lines: [ask, answer], keys: [p],
    choices: choices.map(c => noLabel(clothesCard(c))), answer: choices.indexOf(id), fill: wordOf(id),
    say: `${ask} ${answer.replace('___', wordOf(id))}` };
}
// "Look! That's Grandpa. What's ___ wearing?" → he / she
function heSheItem(p) {
  const buttons = twoButtons('he', 'she', PEOPLE[p].he);
  const first = `Look! That’s ${PEOPLE[p].name}.`;
  return { kind: 'choose', cards: [personCard(p)], lines: [first, 'What’s ___ wearing?'], ...buttons, keys: [p],
    say: `${first} What’s ${buttons.fill} wearing?` };
}
// "___ wearing a dress." → He's / She's
function heSheAnswerItem(p, id = pickOne(wearsReady(p))) {
  const buttons = twoButtons('He’s', 'She’s', PEOPLE[p].he);
  const rest = `wearing ${withA(id)}.`;
  return { kind: 'choose', cards: [personCard(p), clothesCard(id)], lines: [`What’s ${heShe(p)} wearing?`, `___ ${rest}`], ...buttons, keys: [p],
    say: `What’s ${heShe(p)} wearing? ${buttons.fill} ${rest}` };
}

function makeWearing() {
  const people = peopleReady();
  if (!people.length) return [];
  const he = people.filter(p => PEOPLE[p].he), she = people.filter(p => !PEOPLE[p].he);
  const chosen = shuffle([...shuffle(he).slice(0, 3), ...shuffle(she).slice(0, 3)]);
  const ways = shuffle(['wear', 'wear', 'wear', 'wear', 'heShe', 'heSheAnswer']);
  return chosen.map((p, k) => ({ wear: wearingItem, heShe: heSheItem, heSheAnswer: heSheAnswerItem }[ways[k]](p)));
}

// ── 4. ORDER THE WORDS ─────────────────────────────────────────
// The words are split at spaces, so . ? , ! stand apart and become tiles too.
// {x} is any "this" word, {xs} any "these" word with a picture, so the sentences change every round.
const ORDER_FRAMES = [
  'What are you wearing ?', 'What are you wearing today ?', 'I’m wearing a {x} .', 'I’m wearing {xs} .',
  'I’m wearing a {x} and {xs} .', 'This is my {x} .', 'These are my {xs} .', 'This is your {x} .',
  'These are your {xs} .', 'Is this your {x} ?', 'Are these your {xs} ?', 'Yes , it is .', 'No , they aren’t .',
  'I like your {x} !', 'Look ! This is my new {x} .', 'These are Dad’s {xs} .', 'What’s this ?', 'What are these ?',
  'It’s a {x} .', 'They’re {xs} .',
];
const PERSON_FRAMES = ['What’s {h} wearing ?', '{H}’s wearing {a} .', 'Look ! That’s {n} .'];

function orderItem(text, card) {
  const words = text.split(' ');
  let tiles;
  do { tiles = shuffle(words.map((_, k) => k)); }
  while (tiles.every((w, k) => words[w] === words[k]));      // never already in order
  return { kind: 'order', card: noLabel(card), words, tiles, say: sentence(words) };
}

function makeOrder() {
  const one = shuffle(ones()), many = shuffle(manysWorn());
  if (!one.length || !many.length) return [];
  const frames = shuffle(ORDER_FRAMES).slice(0, ROUND - 2);
  const items = frames.map((f, k) => {
    const x = one[k % one.length], xs = many[k % many.length];
    // the picture shows what the sentence is about
    const id = f.includes('{xs}') ? xs : f.includes('{x}') ? x : /these|they/i.test(f) ? xs : x;
    const card = clothesCard(id, f.startsWith('No') ? { mark: 'no' } : f.startsWith('Yes') ? { mark: 'yes' } : {});
    return orderItem(f.replace('{x}', wordOf(x)).replace('{xs}', wordOf(xs)), card);
  });
  const people = shuffle(peopleReady()).slice(0, 2);
  people.forEach(p => {
    const id = pickOne(wearsReady(p));
    const text = fillIn(pickOne(PERSON_FRAMES), { h: heShe(p), H: HeShe(p), a: withA(id), n: PEOPLE[p].name });
    items.push(orderItem(text, personCard(p)));
  });
  return shuffle(items);
}

// ── BOOK ROUNDS ────────────────────────────────────────────────
// Always the same, in the same order, with the unit's own words (the Unit 11 clothes).
const BOOK_THESE = [['scarf', '___ my {x}.'], ['gloves', '___ my {x}.'], ['dress', '___ your {x}.'],
  ['boots', '___ your {x}.'], ['jeans', 'Look! ___ my new {x}.'], ['hoodie', 'Look! ___ my new {x}.'],
  ['skirt', '___ {a}.'], ['trousers', '___ {a}.']];
const BOOK_YOURS = [['scarf', true], ['gloves', false], ['boots', true], ['shirt', false], ['trousers', true], ['dress', true]];
// each person really wears the thing in their picture (the cast was redrawn 2026-12-20)
const BOOK_WEARING = [['grandma', 'skirt'], ['dad', 'boots'], ['zoe', 'jumper'], ['brother', 'hoodie'], ['cousin', 'dress'], ['grandpa', 'trousers']];
const BOOK_ORDER = [
  ['What are you wearing ?', 'hoodie'], ['I’m wearing a skirt .', 'skirt'], ['This is my scarf .', 'scarf'],
  ['These are my boots .', 'boots'], ['Are these your gloves ?', 'gloves'], ['I’m wearing jeans and a shirt .', 'jeans'],
];
function bookThese() { return BOOK_THESE.map(([id, frame]) => sayItem(id, frame)); }
function bookYours() { return BOOK_YOURS.map(([id, mine]) => yoursItem(id, mine)); }
function bookWearing() { return BOOK_WEARING.map(([p, id]) => wearingItem(p, id)); }
function bookOrder() { return BOOK_ORDER.map(([text, id]) => orderItem(text, clothesCard(id))); }

// ── PLAYING ────────────────────────────────────────────────────
// level: 'book' (the unit's own examples) or 'extra' (new ones, different every time)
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
  Object.assign(state, { solved: false, tried: [], used: [], placed: 0, shake: null, asked: false, missed: false, gap: 0 });
}

// ── STUDENT PICKER (../../shared/student-picker.js) ────────────────
// The first Space on a new item picks who answers; that class's boys and girls take turns and
// students marked absent today (the pairs screen) never come. The class is chosen on the Practice screen.
const PRACTICE_CLASS_KEY = 'unit11_practice_class';
let practiceClass = null;

function usePracticeClass(c) {
  practiceClass = CLASSES.includes(c) ? c : CLASSES[0];
  try { localStorage.setItem(PRACTICE_CLASS_KEY, practiceClass); } catch (e) { /* lasts until reload */ }
  if (!window.studentPicker) return;
  const cfg = loadCfg(practiceClass);
  const away = load(storeKey('absent', practiceClass));
  studentPicker.setClass({
    name: 'unit11_' + practiceClass, boys: cfg.boys, total: cfg.total,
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
  // a drill: one gap after another, the last one solves it
  const answer = item.kind === 'drill' ? item.gaps[state.gap].answer : item.answer;
  if (k === answer && item.kind === 'drill' && state.gap < item.gaps.length - 1) {
    Object.assign(state, { gap: state.gap + 1, tried: [], shake: null });
    uiSound.step();
    return render();
  }
  if (k === answer) solve();
  else { state.missed = true; state.tried.push(k); state.shake = k; state.streak = 0; uiSound.again(); }
  render();
  // a wrong answer: the one who answers wonders for a moment
  if (k !== answer && typeof motionWonder === 'function') motionWonder(document.querySelector('.speaker.right'));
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
    } else if (item.kind === 'drill') choose(item.gaps[state.gap].answer);
    else if (item.answer >= 0) choose(item.answer);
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
      <button class="talk-card" data-act="exercise" data-id="${id}" data-level="book"><img src="${srcOf(e.picture)}" alt=""><span>${e.name}</span></button>
      <div class="level-row">${levelsOf(id).map(l => `<button class="level-btn ${l}" data-act="exercise" data-id="${id}" data-level="${l}">${LEVELS[l]}</button>`).join('')}</div>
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
  'Yes, it is.': 'yes', 'No, it isn’t.': 'no', 'Yes, they are.': 'yes', 'No, they aren’t.': 'no' };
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
      <div class="choices answers ${item.pictures ? 'pictures' : ''} ${item.choices.length > 3 ? 'four' : ''}">${buttons}</div>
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
  const choices = `<div class="choices ${item.pictures ? 'pictures' : ''}">${buttons}</div>`;
  // a person from the cast stands tall on the left, the words and the answers on the right
  if (item.cards[0] && item.cards[0].person) {
    const [person, ...rest] = item.cards;
    return `<div class="with-person"><img class="person-big" src="${srcOf(person)}" alt="${person.label}">
      <div class="person-side"><div class="person-name">${person.label}</div>
      ${rest.length ? `<div class="cards">${rest.map(c => cardHtml(c)).join('')}</div>` : ''}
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
    ${teacherBar(`<button class="small-btn" data-act="quit">${icon('practice')} Exercises</button>`)}
    <section class="exercise ${item.kind} ${state.solved ? 'solved' : ''}">${{ order: orderHtml, drill: drillHtml, choose: chooseHtml }[item.kind](item)}</section>
    <footer><span class="footer-left"></span><div class="splash-buttons">${state.solved ? `<button class="back" data-act="listen">${icon('listen')} Listen</button>` : ''}
      <button class="next ${state.solved ? 'ready' : ''}" data-act="next">Next ▶</button></div></footer>`;
  state.shake = null;      // shakes once, not again at the next redraw
}

function renderExDone() {
  // after the book round the next step is Extra; Extra can go on with new examples as long as there is time
  const again = state.level === 'book'
    ? `<button class="back" data-act="exercise" data-id="${state.ex}" data-level="book">${icon('new')} Book again</button>`
    : `<button class="back" data-act="exercise" data-id="${state.ex}" data-level="book">${LEVELS.book}</button>`;
  // a drill after Extra: the same without any words on the board
  const sayIt = levelsOf(state.ex).includes('say') && state.level === 'extra'
    ? `<button class="back" data-act="exercise" data-id="${state.ex}" data-level="say">${LEVELS.say}</button>` : '';
  // Sam and Alice cheer at the sides (cheer({ big: true }) makes them hop, with confetti)
  splash(`<div class="hosts"><img src="../../bank/images/cast/sam.png" alt="">
      <div class="middle"><h1>${icon('star')} Well done! ${icon('medal')}</h1><div class="line">${EXERCISES[state.ex].name} · ${LEVELS[state.level]}</div>
        ${typeof starJarHtml === 'function' && state.of ? starJarHtml(state.stars, state.of) : ''}</div>
      <img src="../../bank/images/cast/alice.png" alt=""></div>`,
    `${again}${sayIt}${nextButton({ book: `${icon('star')} Extra ▶`, extra: `${icon('star')} More Extra ▶`, say: `${icon('dialogues')} Say more ▶` }[state.level])}`,
    `<button class="back" data-act="quit-done">${icon('practice')} Exercises</button>`);
}

// "This is / These are": the right picture shows one (a ring round it) or many (copies fan out), shared/motion.js
function oneManyNow(item, pic) {
  const id = item.keys && item.keys[0];
  if (!pic || !id || !CLOTHES[id] || !/\b(This is|These are|This isn|These aren)/.test(item.say)) return false;
  motionOneMany(pic, isMany(id));
  return true;
}
