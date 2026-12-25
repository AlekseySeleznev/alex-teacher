// The engine of the Grade 1 units (Unit 11 on): the cover, the rounds, the sentence train, the keys.
// A unit gives its content in its own rounds.js, loaded after this file (see apps/grade-1-unit-12/ and docs/grade-1-unit-12.md):
//   ROUNDS = { A: [{ title, icon, flow, make, hint }], B: [...] }, PARTS = the two titles on the cover, COVER = the six words on the
//   cover train, and startUnit() at the end. A kind of card that only one unit has goes in that unit's kinds.js: DRAW.name, BOX.name, PICKED.name.
// Every card has "n" steps; card.opened holds the numbers of the steps that are open.
// All scripts of a page share one space for names, so a unit must not use a name of this file again.
// Short pages (Unit 13 and others): <body data-unit="13" data-title="Tidy up!"> is enough, this file builds the rest of the page.
// The kinds of cards that many units use, and the short way to write sentences, are in shared/grade-1-kinds.js.

// Colours always mean the same thing: green = like, yes; red = don't, no; purple = one (It, is, a); teal = many (They, are, -s);
// orange = a describing word, blue = a helper that jumps to the front of a question (do, can, have), magenta = a question word,
// gold = my, cyan = your, blue / pink = he, his / she, her, brown = where (in, on, under). A colour word has its own colour: "blue" is blue.
// So the children can read the grammar before they can explain it. The small words that come in every unit get their colour here, in one
// place (WORD_COLOUR): a unit writes "in" or "Yes" without a colour and it is right by itself.
//
// Every screen has the same frame: top left = one level up (a round → the cover → the menu), bottom right = the yellow button that says what
// comes next (Space, Enter and a presentation clicker do the same), bottom left = the student picker and the class.

// ── the page ── the same for every unit
const line = d => `<svg class="ui" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const UI = {                                       // small drawn icons for the buttons, all with the same pen
  up: line('M15 5l-7 7 7 7'), go: '<svg class="ui solid" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15L19.500 12z"/></svg>',
  speaker: line('M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18.300 6.300a8 8 0 0 1 0 11.400'),
  again: line('M4 8h3.500c5 0 4.500 8 9.500 8h3M4 16h3.500c1.600 0 2.600-.8 3.300-2M13.700 10c.7-1.200 1.700-2 3.300-2h3M17.500 5l3 3-3 3M17.500 13l3 3-3 3'),
  help: line('M9 9.200a3 3 0 1 1 4.400 2.700c-.9.500-1.400 1.100-1.400 2.300M12 17.700v.1'), tick: line('M5 12.500l4.500 4.500L19 7'),
  steps: line('M4 5.500h16v10.500H11l-4 3.500V16H4z'), class: line('M8.500 11a2.700 2.700 0 1 0 0-5.400 2.700 2.700 0 0 0 0 5.400zM16.500 11.500a2.200 2.200 0 1 0 0-4.400 2.200 2.200 0 0 0 0 4.400zM3.500 18.500c0-3 2-5 5-5s5 2 5 5M15.500 14c3 0 5 1.700 5 4.500'),
  student: line('M12 11.500a3.300 3.300 0 1 0 0-6.600 3.300 3.300 0 0 0 0 6.600zM5.500 19.500c0-3.600 2.600-5.800 6.500-5.800s6.500 2.200 6.500 5.800'), write: line('M5 19l1-4L16.500 4.500l3 3L9 18z'),
};
if (!document.getElementById('stage')) {
  const { unit, title, name } = document.body.dataset, NAME = name || (unit === '0' ? 'Starter' : `Unit ${unit}`);
  const tool = (id, text, icon, key) => `<button type="button" class="tool" id="${id}" title="${text} (${key})">${icon}<span>${text}</span></button>`;
  const host = (who, name) => `<div class="host"><img src="../../bank/grade-1/images/people/${who}.png" alt="${name}"></div>`;
  document.body.classList.add('home');
  document.body.insertAdjacentHTML('afterbegin', `
<header><button type="button" class="up" id="home-btn" title="Back to all rounds (H)">${UI.up}<span>${NAME}</span></button><h2 id="where"></h2><span id="dots" role="img"></span>
${tool('speak', 'Listen', UI.speaker, 'S')}${tool('shuffle', 'New pictures', UI.again, 'N')}${tool('help-btn', 'Help', UI.help, '?')}</header>
<div id="lines"></div><main id="stage" data-season-keep></main><div id="box"></div>
<footer><span id="hint"></span><button type="button" class="back" id="back-btn" title="One step back (←)">${UI.up}<span>Back</span></button><button type="button" class="go" id="go" title="Space, Enter or a clicker"><span></span>${UI.go}</button></footer>
<section id="cover"><div class="cover-top"><a class="up" data-menu-button href="../../menu.html?grade=1${unit ? `&unit=${unit}` : ''}" tabindex="0">${UI.up}<span>Menu</span></a><button type="button" class="tool" id="cover-help">${UI.help}<span>Help</span></button></div>
${host('leo', 'Leo')}<div class="middle"><p class="unit">${NAME}</p><h1></h1><div class="parts"></div></div>${host('mia', 'Mia')}<div id="cover-train"></div>
<button type="button" class="go" id="start" title="Space, Enter or a clicker"><span><b></b><small></small></span>${UI.go}</button></section>
<div id="count"></div>
<div id="end" class="season-garland-here"><div class="cheer"><img src="../../bank/grade-1/images/people/leo-like.webp" alt=""><h2>Well done!</h2><img src="../../bank/grade-1/images/people/mia-like.webp" alt=""></div><div class="end-buttons"><button type="button" id="again">${UI.again}<span>Play again</span></button><button type="button" id="end-home">All rounds</button><button type="button" class="go" id="next-round"><span><b></b><small></small></span>${UI.go}</button></div></div>
<dialog id="help"></dialog>`);
  document.querySelector('#cover h1').textContent = title;
}

// ── words ──
const groupOf = (number, name) => BANK.units.find(u => u.grade === 1 && u.number === number).groups.find(g => g.name === name).words;
const PERSON = {
  leo: { en: 'Leo', ownThumb: true, calm: 'bank/grade-1/images/people/leo.png', like: 'bank/grade-1/images/people/leo-like.webp', no: 'bank/grade-1/images/people/leo-dont.webp' },
  mia: { en: 'Mia', calm: 'bank/grade-1/images/people/mia.png', like: 'bank/grade-1/images/people/mia-like.webp', no: 'bank/grade-1/images/people/mia-dont.webp' },
};
const SIZE = {}; // a unit may add sizes for words of older units
const sizeOf = w => w.size || SIZE[w.en] || 1;
const shuffled = list => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const some = (list, n) => shuffled(list).slice(0, n);
const oneOf = list => list[Math.floor(Math.random() * list.length)];
// the same things in another order, never the right one
const mixed = train => { let a; do a = shuffled(train); while (a.every((x, i) => plain(x) === plain(train[i]))); return a; };
const capital = w => w[0].toUpperCase() + w.slice(1);
const one = w => (w.mass || w.pair ? w.en : `${w.article || 'a'} ${w.en}`);
// "mass" words (rice, milk) never take -s, "pair" words (socks) have it already; "plural" is for tomato → tomatoes
const many = w => (w.mass || w.pair ? w.en : w.plural || w.en + 's');

// ── pieces of a sentence ── plain text, say(text, colour) = always shown, gap(text, colour) = opens with the answer.
// The text may be a list of [text, colour] bits.
const say = (text, colour = 'plain') => ({ text, colour });
const gap = (text, colour = 'plain') => ({ text, colour, gap: true });
// a gap with a fixed step number
const gapAt = (i, text, colour) => ({ ...gap(text, colour), i });
const oneBits = w => [[(w.article || 'a') + ' ', 'it'], [w.en, 'plain']];                                      // a + monkey
const manyBits = w => {                                                                                         // monkey + s, shel + ves
  if (w.mass || w.pair) return [[w.en, 'plain']];
  const all = many(w); let i = 0;
  while (i < w.en.length && w.en[i] === all[i]) i++;
  return [[all.slice(0, i), 'plain'], [all.slice(i), 'they']];
};
const LIKE = [['I ', 'plain'], ['like', 'like']];
const DONT = [['I ', 'plain'], ['don’t', 'no'], [' like', 'like']];
const likeText = yes => (yes ? 'I like' : 'I don’t like');

// ── wagons of the sentence train ── w(text, colour), hole = an empty place, part = a small wagon ('s, 're, s)
const w = (text, colour = 'plain', more = {}) => ({ text, colour, ...more });
const W = { I: w('I'), like: w('like', 'like'), dont: w('don’t', 'no'), hole: w('?', 'hole') };
const nounWagon = a => w(manyBits(a), 'noun');
const likeTrain = (a, yes, hidden) => [W.I, ...(yes ? [] : [hidden ? W.hole : W.dont]), W.like, nounWagon(a)];

const $ = id => document.getElementById(id);
const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text) node.textContent = text;
  return node;
};
const HUES = ['red', 'blue', 'green', 'yellow', 'orange', 'purple', 'pink', 'brown', 'black', 'white', 'grey'];
const WORD_COLOUR = { is: 'it', it: 'it', 'it’s': 'it', are: 'they', they: 'they', 'they’re': 'they', in: 'place', on: 'place', under: 'place', yes: 'like', no: 'no', what: 'what', who: 'what', where: 'what', how: 'what' };
const FIXED_WORD = /(?<![\w’'])(it’s|they’re|is|it|are|they|in|on|under|what|who|where|how|yes(?=[,.!?]|$)|no(?=[,.!?]|$))(?![\w’'])/i;
const bareWord = t => t.trim().toLowerCase().replace(/[.,?!]+$/, '');
// the colour of a word: what the unit says, or the colour that this word always has
const tint = (text, colour = 'plain') => {
  const t = bareWord(text);
  if (['adj', 'name'].includes(colour)) return HUES.includes(t) ? `hue hue-${t}` : colour;
  return ['plain', 'noun'].includes(colour) ? WORD_COLOUR[t] || colour : colour;
};
// "Yes, it can." → Yes · , · it ·  can.
const bitsOf = part => (Array.isArray(part.text) ? part.text : [[part.text, part.colour]]).flatMap(([t, c]) =>
  (['plain', 'noun', undefined].includes(c) ? t.split(FIXED_WORD).filter(Boolean).map(x => [x, tint(x, c)]) : [[t, tint(t, c)]]));
const plain = part => (typeof part === 'string' ? part : bitsOf(part).map(b => b[0]).join(''));
const paint = (node, part) => { for (const [t, c] of bitsOf(part)) node.appendChild(el('span', 'k-' + (c || 'plain'), t)); return node; };

// ── pictures ──
function pencilSvg({ pencil, long }) {
  const c = { red: ['#e4432b', '#c5341f'], blue: ['#2f62ad', '#244d8a'], green: ['#4f8f3a', '#3d722c'], yellow: ['#e9b52b', '#cf9a17'], orange: ['#ef7d22', '#d36511'] }[pencil];
  const len = long ? 400 : 150; // the drawing is always 400 wide, so a short pencil is really shorter
  const x = (400 - len) / 2;
  return `<svg viewBox="0 0 400 56" aria-hidden="true"><g stroke="#4a2a1c" stroke-width="2.5" stroke-linejoin="round">
    <path d="M${x + 14} 8h-4a8 8 0 0 0-8 8v24a8 8 0 0 0 8 8h4z" fill="#ec9a9a"/><rect x="${x + 14}" y="8" width="14" height="40" fill="#cfc6b4"/>
    <path d="M${x + 28} 8h${len - 78}v40h-${len - 78}z" fill="${c[0]}"/><path d="M${x + 28} 35h${len - 78}v13h-${len - 78}z" fill="${c[1]}" stroke="none"/>
    <path d="M${x + len - 50} 8l46 20-46 20c5-7 5-13 0-20 5-7 5-13 0-20z" fill="#efcf9b"/><path d="M${x + len - 17} 22.300l13 5.700-13 5.700z" fill="#3a2a22"/></g></svg>`;
}
function pic(word) {
  const box = el('div', 'pic');
  if (word.pencil) { box.innerHTML = pencilSvg(word); return box; }
  if (word.svg) { box.innerHTML = word.svg; return box; }
  const emoji = sign(word.emoji || '❓', 'emoji');
  if (!word.image) { box.appendChild(emoji); return box; }
  const img = el('img');
  img.alt = '';
  img.src = '../../' + word.image;
  img.addEventListener('error', () => img.replaceWith(emoji));
  box.appendChild(img);
  return box;
}
// one or more of the same thing; "sized" draws a frog small and an elephant big
function herd(word, count = 1, sized = false, grow = false, least = 0) {
  if (count > 3) return crowd(word, count);
  const flat = word.pencil || word.flat;   // long and low: one above the other, as wide as the card
  const box = el('div', 'herd' + (flat ? ' stack' : ['', '', ' two', ' three'][count]));
  // two overlap and three stand in a triangle, so each one keeps about the size a single animal would have
  const size = sized && !flat ? Math.max(sizeOf(word), least) : 1;
  box.style.setProperty('--size', flat ? 1 : Math.min(1, size * [0, 1, 1.12, 1.7][count]));
  for (let i = 0; i < count; i++) {
    const p = pic(word);
    p.dataset.n = i + 1;
    if (grow && i) { p.classList.add('walk-in'); p.style.animationDelay = `${i * .18 - .18}s`; }
    box.appendChild(p);
  }
  return box;
}
// four and more: rows that can be counted
function crowd(word, count) {
  const box = el('div', 'herd crowd');
  box.style.setProperty('--cols', count <= 4 ? 4 : count <= 10 ? Math.ceil(count / 2) : 5);
  for (let i = 0; i < count; i++) box.appendChild(pic(word));
  return box;
}
// a tick or a cross, where a smile would say the wrong thing (can / can't, there is / there isn't)
const markSvg = yes => `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45" fill="${yes ? '#2f9e44' : '#d8452a'}"/><path d="${yes ? 'M27 52l16 17 31-35' : 'M32 32l36 36M68 32L32 68'}" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const faceSvg = yes => `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44" fill="${yes ? '#f7d358' : '#f2a08c'}" stroke="${yes ? '#2f9e44' : '#d8452a'}" stroke-width="7"/>
  <circle cx="35" cy="41" r="5.500" fill="#2b2118"/><circle cx="65" cy="41" r="5.500" fill="#2b2118"/>
  <path d="${yes ? 'M28 59q22 24 44 0' : 'M28 73q22-24 44 0'}" fill="none" stroke="#2b2118" stroke-width="6" stroke-linecap="round"/></svg>`;
// a hand, an ear, a question mark …: painted like the other pictures (bank/grade-1/images/signs/), the emoji only if a picture is missing
const SIGNS = { '👉': 'point', '👈': 'point', '❓': 'question', '💬': 'speech', '👂': 'ear', '👍': 'thumb-up', '👎': 'thumb-down', '🔎': 'look', '👋': 'wave', '✊': 'fist', '🖐️': 'five', '☝️': 'one', '🤲': 'hands', '🙈': 'eyes-shut', '🎭': 'act', '✏️': '../things/pencil' };
function sign(emoji, cls = '') {
  const box = el('span', `sign ${cls}`);
  if (emoji === '🙂') { box.innerHTML = faceSvg(true); return box; }
  if (emoji === '🔊') { box.innerHTML = UI.speaker; return box; }
  if (!SIGNS[emoji]) { box.textContent = emoji; return box; }
  const img = el('img');
  img.alt = '';
  img.src = `../../bank/grade-1/images/signs/${SIGNS[emoji]}.webp`;
  if (emoji === '👈') img.style.scale = '-1 1';
  img.addEventListener('error', () => { box.textContent = emoji; });
  box.appendChild(img);
  return box;
}
// words with a sign in them: "I’m 👈"
const SIGN_IN = new RegExp(`(${Object.keys(SIGNS).join('|')})`);
const signed = text => text.split(SIGN_IN).filter(t => t.trim()).map(t => (SIGNS[t] ? sign(t, 'in-text') : t.trim()));
function face(yes, cls = 'face') { const f = el('span', cls); f.innerHTML = faceSvg(yes); return f; }
function mark(yes, cls = 'face') { const f = el('span', cls); f.innerHTML = markSvg(yes); return f; }
// Leo or Mia, with a smile or without; the round face over the shoulder says the same from the back row.
// Without the round face nothing is liked yet, so they just stand there.
function person(who, yes, withFace = true) {
  const box = el('div', 'person ' + (yes ? 'yes' : 'no'));
  const img = el('img');
  img.alt = PERSON[who].en;
  img.src = '../../' + PERSON[who][!yes ? 'no' : withFace ? 'like' : 'calm'];
  box.appendChild(img);
  if (withFace) box.appendChild(face(yes));
  return box;
}
// the one who asks: a smile, and a finger that points at "you"
function asker(who) { const p = person(who, true, false); p.appendChild(sign('👉', 'thumb')); return p; }
const figure = c => (!c.who ? [] : [c.asks ? asker(c.who) : person(c.who, c.yes)]);

// ── the sentence train ── the engine pulls the first word, so the train reads from left to right
const ENGINE = `<svg viewBox="0 0 150 112" aria-hidden="true"><g stroke="#4a2a1c" stroke-width="3" stroke-linejoin="round">
  <g class="smoke" stroke="none" fill="#d9cdb8"><circle cx="34" cy="14" r="8"/><circle cx="50" cy="8" r="6"/></g>
  <path d="M26 24h22l-4 20H30z" fill="#4a2a1c"/><rect x="14" y="42" width="78" height="42" rx="16" fill="#e4432b"/><rect x="50" y="42" width="9" height="42" fill="#e9b52b"/>
  <rect x="84" y="16" width="52" height="68" rx="6" fill="#2f62ad"/><rect x="94" y="27" width="32" height="24" rx="4" fill="#fdf3dc"/><path d="M78 16h64" stroke-width="8" stroke-linecap="round"/>
  <path d="M14 84L2 100h30V84z" fill="#e9b52b"/><circle cx="24" cy="62" r="6" fill="#fdf3dc"/></g>
  <g fill="#e9b52b" stroke="#4a2a1c" stroke-width="5"><circle cx="46" cy="94" r="13"/><circle cx="78" cy="94" r="13"/><circle cx="116" cy="92" r="16"/></g></svg>`;
const wagonKey = x => plain(x).toLowerCase() + (x.part ? '·' : ''); // "Do" and "do" are the same wagon
function wagon(x, cls = '') {
  const words = (Array.isArray(x.text) ? x.text : [[x.text]]).map(t => t[0]).join('');
  const box = el('span', `wagon c-${tint(words, x.colour)}${x.part ? ' part' : ''} ${cls}`);   // a wagon with one word has the colour of this word
  box.appendChild(paint(el('span', 'load'), x));
  return box;
}
// "end" is the mark on the last wagon: '.' or '?'
function trainRow(wagons, { before = [], stop = true, small = false, go = false, end = '.' } = {}) {
  const row = el('div', 'train' + (small ? ' small' : '') + (go ? ' go' : ''));
  const engine = el('span', 'engine');
  engine.innerHTML = ENGINE;
  row.appendChild(engine);
  const old = before.map(wagonKey);
  wagons.forEach((x, i) => {
    const k = old.indexOf(wagonKey(x));
    if (k >= 0) old.splice(k, 1);
    const node = wagon(x, before.length && k < 0 ? 'drop' : '');
    if (stop && i === wagons.length - 1 && x.colour !== 'hole') node.querySelector('.load').appendChild(el('span', 'k-plain', end));
    row.appendChild(node);
  });
  return row;
}

// ── state ──
let part = 'A', roundNo = 0, cards = [], index = 0;
let atHome = true, counting = null, handsTimer = null;
const round = () => ROUNDS[part][roundNo];
const isBoy = n => n <= (window.Classes ? Classes.current().boys : 15);
const card = () => cards[index];
const isOpen = c => c.opened.size >= c.n;
const ended = () => $('end').classList.contains('show');

function startRound(p, r) {
  part = p; roundNo = r; index = 0; atHome = false;
  cards = round().make().map(prepare);
  document.body.classList.remove('home');
  $('end').classList.remove('show');
  $('where').textContent = round().title;
  $('where').title = `${part}${r + 1}`;
  $('hint').textContent = round().hint;
  draw(true);
  updateGo();
}
function prepare(c) {
  c.opened = new Set();
  c.tried = [];
  c.asked = c.said = c.counted = false;
  if (c.frames) c.n = c.frames.length - 1;
  if (c.kind === 'compare') c.n = 3;
  if (c.kind === 'poster') c.n = 2;
  return c;
}
function goHome() {
  stopCount(); quiet();
  atHome = true;
  document.body.classList.add('home');
  $('end').classList.remove('show');
  refreshHome();
}

function openStep(i, fresh = false) {
  const c = card();
  stopCount();
  if (c.fill) c.fill(c, i);
  c.opened.add(i);
  c.tried = [];
  draw(fresh);
  if (!isOpen(c)) uiSound.step();
  else if (round().learn || c.kind === 'learn') uiSound.open();
  else { uiSound.right(); surpriseMaybe(); }
}
function openNext() { const c = card(); for (let i = 0; i < c.n; i++) if (!c.opened.has(i)) { openStep(i); return; } }
function openAll() {
  const c = card();
  stopCount();
  for (let i = 0; i < c.n; i++) { if (c.opened.has(i)) continue; if (c.fill) c.fill(c, i); c.opened.add(i); }
  draw(false); uiSound[round().learn || c.kind === 'learn' ? 'open' : 'right'](); surpriseMaybe();
}
function nextCard() {
  quiet();
  if (index === cards.length - 1) { finish(); return; }
  index++; draw(true); uiSound.next();
}

// Space, Enter, a click on the picture: the next thing in this round (see "flow" in rounds.js)
function step() { doStep(); updateGo(); }
function doStep() {
  if (goOn()) return;
  if (counting) { showHands(); return; }
  const c = card(), flow = c.flow || round().flow;
  if (isOpen(c)) { nextCard(); return; }
  if (c.next && c.next(c)) return;      // a kind of card with its own order
  if (flow === 'steps') { openNext(); return; }
  if (flow === 'listen' && !c.said) { c.said = true; if (speak(c.heard)) { draw(false); return; } }
  if (flow === 'class' && !c.counted) { countDown(3); return; }
  if (flow === 'student' && !c.asked) { c.asked = true; if (window.studentPicker && studentPicker.autoPick()) return; }
  if (c.free) { nextCard(); return; }   // a student's own answer: nobody can open it for them
  openAll();
}
// Space on the cover starts, on "Well done!" it goes on to the next round (not at once: a double press must not skip the praise)
function goOn() {
  if (atHome) { $('start').click(); return true; }
  if (!ended()) return false;
  if (Date.now() - endedAt > 900) $('next-round').click();
  return true;
}
// →: one step at a time, without the student and the counting
function oneStep() { doOneStep(); updateGo(); }
function doOneStep() {
  if (goOn()) return;
  if (counting) { showHands(); return; }
  const c = card();
  c.asked = c.said = c.counted = true;
  if (isOpen(c) || c.free) { nextCard(); return; }
  if (c.next && c.next(c, true)) return;
  openNext();
}
function back() { doBack(); updateGo(); }
function doBack() {
  if (atHome) return;
  if (ended()) { $('end').classList.remove('show'); return; }
  stopCount(); quiet();
  const c = card();
  if (c.undo && c.undo(c)) { draw(false); uiSound.step(); return; }
  if (c.opened.size && !c.free) { c.opened.delete(Math.max(...c.opened)); draw(false); uiSound.step(); return; }
  if (!index) return;
  index--; card().asked = true; draw(true); uiSound.next();
}

// ── the yellow button ── it always says what comes next, so nobody has to know the kinds of rounds
function goText() {
  if (counting) return 'Show!';
  const c = card(), flow = c.flow || round().flow, pick = !c.asked && Boolean(window.studentPicker?.isAuto?.());
  if (isOpen(c)) return index === cards.length - 1 ? 'Finish' : 'Next';
  if (c.kind === 'sort') return c.counted ? 'Show the answer' : '3, 2, 1';
  if (c.next) return pick ? 'Choose a student' : 'Next';
  if (flow === 'steps') return 'Next';
  if (flow === 'listen' && !c.said) return 'Listen';
  if (flow === 'class' && !c.counted) return '3, 2, 1';
  if (flow === 'student' && pick) return 'Choose a student';
  return c.free ? 'Next' : 'Show the answer';
}
function updateGo() {
  if (atHome || !cards.length) return;
  $('go').firstElementChild.textContent = goText();
  $('back-btn').disabled = !index && !card().opened.size && !(card().gone || card().asked1 || []).length;
}

// ── the way through a unit ── a part has a short lesson (about five rounds: new words, Learn, all together, build a sentence, speak) and more
// practice. The app finds the short lesson by itself; a round with main: true or main: false in rounds.js decides for itself.
function pathOf(p) {
  const list = ROUNDS[p], has = (i, x) => i >= 0 && list[i].main !== false && x.add(i), learn = list.findIndex(r => r.learn), path = new Set();
  has(list.findIndex((r, i) => i < learn && r.flow === 'steps'), path);
  has(learn, path);
  has(list.findIndex((r, i) => i > learn && ['class', 'listen'].includes(r.flow) && !/write|sort/i.test(r.title)), path);
  has(list.findIndex(r => /^Build/.test(r.title)), path);
  has(list.findLastIndex(r => /friend|about me|talk|my /i.test(r.title)), path);
  list.forEach((r, i) => { if (r.main) path.add(i); });
  return [...path].sort((a, b) => a - b);
}
const rowOf = (p, i) => { const path = pathOf(p); return path.includes(i) ? path : ROUNDS[p].map((_, k) => k).filter(k => !path.includes(k)); };
function roundAfter(p, i) { const row = rowOf(p, i); return row[row.indexOf(i) + 1]; }
// the rounds that this class has played: a tick on the cover, and Start goes on from there (forgotten after two months)
const PLAYED = 'grade1_played', DAY = 864e5;
const playedKey = () => `${window.Classes ? Classes.current().id : 'all'}|${document.body.dataset.unit || document.body.dataset.title}`;
function played() { try { const v = JSON.parse(localStorage.getItem(PLAYED))?.[playedKey()] || {}; return Object.fromEntries(Object.entries(v).filter(([, t]) => Date.now() - t < 60 * DAY)); } catch (e) { return {}; } }
function markPlayed(list) {
  try { const all = JSON.parse(localStorage.getItem(PLAYED)) || {}; all[playedKey()] = list; localStorage.setItem(PLAYED, JSON.stringify(all)); } catch (e) { /* private window: no ticks */ }
}
let endedAt = 0;
function finish() {
  markPlayed({ ...played(), [part + (roundNo + 1)]: Date.now() });
  const next = roundAfter(part, roundNo), [b, small] = $('next-round').querySelectorAll('b, small');
  b.textContent = next === undefined ? 'All rounds' : 'Next round';
  small.textContent = next === undefined ? '' : ROUNDS[part][next].title;
  $('end-home').hidden = next === undefined;
  endedAt = Date.now();
  $('end').classList.add('show'); uiSound.end();
}

// ── answers ── a right one opens the step, a wrong one shakes and fades
function choose(k) {
  const c = card();
  if (ended() || isOpen(c) || !c.options || c.kind === 'learn') return;
  stopCount();
  c.asked = c.said = c.counted = true;
  if (k === c.answer) {
    // a riddle guessed early shows all its clues at once
    if (c.riddle) openAll(); else openStep(0);
    return;
  }
  c.tried = [...c.tried.filter(t => t !== k), k];
  draw(false); uiSound.again();
}

// "3, 2, 1, Show!": time to think, then all 33 children answer at once
function countDown(n) {
  counting = setTimeout(() => (n > 1 ? countDown(n - 1) : showHands()), 850);
  $('count').textContent = n;
  $('count').className = 'show';
  uiSound.count();
  updateGo();
}
function showHands() {
  clearTimeout(counting);
  card().counted = true;
  $('count').textContent = 'Show!';
  $('count').className = 'show go';
  uiSound.show();
  counting = null;
  handsTimer = setTimeout(stopCount, 1100);
  updateGo();
}
function stopCount() { clearTimeout(counting); clearTimeout(handsTimer); counting = null; $('count').className = ''; }

// ── speech ── on 🔊 or S, and by itself only in the listening rounds
// a list is a dialogue: the second speaker has a higher voice
function speak(text) {
  if (!text || !text.length || !window.speechSynthesis) return false;
  speechSynthesis.cancel();
  [].concat(text).forEach((t, i) => {
    const u = new SpeechSynthesisUtterance(t.replace(/’/g, "'"));
    const voice = britishVoice();
    if (voice) u.voice = voice;
    u.lang = 'en-GB';
    u.rate = .8;
    if (i % 2) u.pitch = 1.35;
    speechSynthesis.speak(u);
  });
  return true;
}
const quiet = () => window.speechSynthesis && speechSynthesis.cancel();
const trainText = (wagons, end = '.') => (!wagons || wagons.some(x => x.colour === 'hole') ? '' :
  wagons.map((x, i) => (i && !x.part ? ' ' : '') + plain(x)).join('') + end);
function listen() {
  if (atHome || ended()) return;
  const c = card();
  if (c.heard) { c.said = true; speak(c.heard); return; }
  if (c.speech) { speak(c.speech(c)); return; }
  if (c.kind === 'learn') { speak(trainText(c.frames[c.opened.size].train)); return; }
  if (c.kind === 'compare') { speak(c.columns.filter((_, i) => c.opened.has(i * 2)).map(x => x.label + '.').join(' ')); return; }
  if (c.kind === 'poster') { speak(c.columns.filter((_, i) => c.opened.has(i)).map(x => trainText(x.train)).join(' ')); return; }
  if (!c.lines) return;
  // the answer when it is open, otherwise only the lines without a gap
  speak(c.lines(c).filter(l => !l.some(p => p.gap) || isOpen(c)).map(l => l.map(plain).join('')).join(' ').replace(/\s+/g, ' ').trim());
}

// ── drawing ──
function drawLines(c) {
  const box = $('lines');
  box.textContent = '';
  if (!c.lines) return;
  let number = 0;
  for (const line of c.lines(c)) {
    const text = el('span', 'say');
    for (const p of line) {
      if (typeof p === 'string') { text.append(p); continue; }
      if (!p.gap) { paint(text, p); continue; }
      const i = p.i ?? number++;
      const g = el('span', 'gap');
      if (p.open ?? c.opened.has(i)) { g.classList.add('open'); paint(g, p); }
      else g.style.width = `${Math.max(plain(p).trim().length, 2) * .54 + .6}em`;
      text.appendChild(g);
    }
    const row = el('div', 'line' + (line.some(p => p.gap) || c.noGap ? '' : ' q'));
    row.appendChild(text);
    box.appendChild(row);
  }
}

// a picture in a frame
const frameCard = (word, count, sized, grow) => { const f = el('div', 'card'); f.appendChild(herd(word, count, sized, grow)); return f; };
const press = (node, fn) => { node.addEventListener('click', e => { e.stopPropagation(); node.blur(); fn(); }); return node; };
const tryClass = (c, k, open) => (open ? (k === c.answer ? 'right' : 'dim') : c.tried.includes(k) ? 'wrong' + (k === c.tried.at(-1) ? ' shake' : '') : '');

const CHOICE = {
  like: { colour: 'like', words: 'I like', thumb: '👍' }, no: { colour: 'no', words: 'I don’t like', thumb: '👎' },
  true: { colour: 'like', words: 'True', thumb: '👍' }, false: { colour: 'no', words: 'False', thumb: '👎' },
};

// a table of children and faces; rowState(i) and colState(k) give a class, rowPress and colPress make it a button
function likesTable({ people, cols, rows, marks }, { rowState = () => '', colState = () => '', rowPress, colPress } = {}) {
  const t = el('div', 'table');
  t.style.setProperty('--cols', cols.length);
  t.style.setProperty('--rows', people.length);
  if (people.some(p => p.en.length > 5)) t.style.setProperty('--name-col', '1.8fr');   // Orange, Grandma (--name is the colour of a name)
  t.appendChild(el('span', 'corner'));
  cols.forEach((a, k) => {
    const h = el(colPress ? 'button' : 'span', `head ${colState(k)}`);
    h.append(pic(a));
    t.appendChild(colPress ? press(h, () => colPress(k)) : h);
  });
  people.forEach((p, i) => {
    const name = el(rowPress ? 'button' : 'span', `who ${rowState(i)}`);
    name.append(pic(p), el('b', '', p.en));
    t.appendChild(rowPress ? press(name, () => rowPress(i)) : name);
    rows[i].forEach((yes, k) => { const cell = el('span', `cell ${rowState(i)} ${colState(k)}`); cell.appendChild(marks ? mark(yes) : face(yes)); t.appendChild(cell); });
  });
  return t;
}

const DRAW = {
  words(c) {
    const count = c.opened.has(1) ? 3 : 1;
    return [frameCard(c.word, count, false, c.opened.size === 2)];
  },

  onemany(c) {
    const open = isOpen(c);
    return c.options.map((o, k) => {
      const b = el('button', `option wide ${open ? (o === c.answer ? 'right' : 'dim') : c.tried.includes(o) ? 'wrong' + (o === c.tried.at(-1) ? ' shake' : '') : ''}`);
      b.append(herd(c.word, k ? 3 : 1), sign(k ? '🖐️' : '☝️', 'hand'));
      return press(b, () => choose(o));
    });
  },

  choose(c) {
    const open = isOpen(c), parts = [];
    if (c.who) {
      if (!c.hidden || open) parts.push(person(c.who, c.yes));
      else { const ear = el('button', 'ear'); ear.innerHTML = UI.speaker; ear.title = 'Listen (S)'; parts.push(press(ear, listen)); }
    }
    const shown = open && c.reveals ? c.reveals : c;  // what was under the lid
    const f = frameCard(shown.word, shown.count, c.sized);
    if (c.nums && open) f.classList.add(c.word.mass ? 'no-nums' : 'nums');
    parts.push(f);
    const list = el('div', 'choices');
    for (const o of c.options) {
      const { colour, words, thumb } = (c.choices || CHOICE)[o]; // a card may bring its own answers
      const b = el('button', `choice c-${colour} ${tryClass(c, o, open)}`, c.labels === 'thumbs' ? '' : words);
      if (c.labels === 'thumbs') b.append(face(o === 'like', 'face-in'), sign(thumb));
      else if (thumb && !['like', 'no'].includes(o)) b.prepend(sign(thumb));
      list.appendChild(press(b, () => choose(o)));
    }
    parts.push(list);
    return parts;
  },

  table(c) {
    const open = isOpen(c);
    return [likesTable(c, {
      rowState: i => (open ? (i === c.target ? 'right' : 'dim') : c.tried.includes(i) ? 'wrong' : ''),
      rowPress: i => { c.options = c.people; c.answer = c.target; choose(i); },
    })];
  },

  which(c) {
    const open = isOpen(c);
    const grid = el('div', 'options');
    c.options.forEach((o, k) => {
      const b = el('button', `option ${tryClass(c, k, open)}`);
      b.append(herd(o.word, o.count, !c.riddle, false, .46), el('b', 'number', String(k + 1)));
      if (o.yes !== undefined) b.appendChild(face(o.yes));
      grid.appendChild(press(b, () => choose(k)));
    });
    return [grid];
  },

  fill(c) { return [frameCard(c.word, c.count, true)]; },

  learn(c, fresh) {
    const now = c.frames[c.opened.size], before = c.opened.size && !fresh ? c.frames[c.opened.size - 1] : null;
    const parts = [];
    if (now.who) {
      const p = person(now.who, now.yes);
      if (before && before.yes !== now.yes) p.classList.add('flip');
      if (now.hand && !PERSON[now.who].ownThumb) p.appendChild(sign(now.yes ? '👍' : '👎', 'thumb'));
      parts.push(p);
    }
    const f = frameCard(now.word, now.count, now.sized, before && before.word === now.word && before.count < now.count);
    if (now.nums) f.classList.add(now.word.mass ? 'no-nums' : 'nums'); // 1, 2, 3 on the carrots; the rice cannot be counted
    if (now.sized) { const n = el('b', 'count ' + (now.count === 1 ? 'c-it' : 'c-they'), String(now.count)); f.appendChild(n); }
    parts.push(f);
    if (now.train) $('lines').appendChild(trainRow(now.train, { before: before?.train || [], stop: !now.train.at(-1).part && !(now.train.length < 2) }));
    return parts;
  },

  compare(c) {
    return c.columns.map((x, i) => {
      const col = el('div', 'column');
      const f = frameCard(x.word, 1, true);
      if (x.arrow !== 'up') f.appendChild(el('i', 'arrow across' + (x.word.pencil && !x.word.long ? ' short' : '')));
      if (x.arrow !== 'across') f.appendChild(el('i', 'arrow up'));
      f.style.setProperty('--size', sizeOf(x.word));
      if (x.word.pencil) f.classList.add('flat');
      col.append(f, el('b', 'label k-adj' + (c.opened.has(i * 2) ? '' : ' off'), x.label));
      return col;
    });
  },

  poster(c) {
    return c.columns.map((x, i) => {
      const col = el('div', 'column poster');
      if (x.who) { const row = el('div', 'pair'); row.append(person(x.who, x.yes), frameCard(x.word, 3)); col.append(row); }
      else { const f = frameCard(x.word, x.count, true); f.classList.add('even'); f.appendChild(el('b', 'count ' + (x.count === 1 ? 'c-it' : 'c-they'), x.count === 1 ? '1' : '2, 3 …')); col.append(f); }
      const t = trainRow(x.train, { small: true });
      if (!c.opened.has(i)) t.classList.add('off');
      col.append(t);
      return col;
    });
  },

  build(c) {
    const done = c.opened.size;
    const holes = c.train.slice(done).map(() => W.hole);
    const row = trainRow([...c.train.slice(0, done), ...holes], { go: isOpen(c), end: c.end });
    if (c.fresh !== false && done) row.children[done].classList.add('drop');
    $('lines').appendChild(row);
    return [...figure(c), frameCard(c.word, c.count)];
  },

  mend(c) {
    const open = isOpen(c);
    const hole = w('?', 'hole', { part: c.options[0].part });
    const wagons = [...c.before, open ? c.options[c.answer] : hole, ...c.after];
    const row = trainRow(wagons, { go: open, end: c.end });
    if (open) row.children[c.before.length + 1].classList.add('drop');
    $('lines').appendChild(row);
    const f = frameCard(c.word, c.count, c.sized);
    return [...figure(c), f];
  },

  me(c) {
    const vote = o => {
      const b = el('button', `vote ${o} ${c.choice ? (c.choice === o ? 'right' : 'dim') : ''}`);
      b.append((c.marks ? mark : face)(o === 'like', 'face-in'));
      const list = el('span', 'numbers');
      for (const n of c.votes[o]) list.appendChild(el('b', isBoy(n) ? 'boy' : 'girl', String(n)));
      b.appendChild(list);
      return press(b, () => {
        if (c.student) {
          for (const k of ['like', 'no']) c.votes[k] = c.votes[k].filter(n => n !== c.student);
          c.votes[o].push(c.student);
        }
        c.choice = o; c.asked = true; c.opened.add(0);
        draw(false); uiSound.right(); surpriseMaybe();
      });
    };
    return [vote('like'), frameCard(c.word, c.count), vote('no')];
  },

  my(c) {
    const list = el('div', 'choices');
    for (const o of ['like', 'no']) {
      const b = el('button', `choice c-${o === 'like' ? 'like' : 'no'} ${c.opened.has(0) ? (c.choice === o ? 'right' : 'dim') : ''}`);
      b.append(face(o === 'like', 'face-in'));
      list.appendChild(press(b, () => { c.choice = o; c.asked = true; openStep(0); }));
    }
    return [list, frameCard(c.word, c.count, true)];
  },
};

// the row under the picture: words to click
const BOX = {
  fill(c, box) {
    c.groups.forEach((g, i) => {
      if (i) box.appendChild(el('i', 'bar'));
      for (const [text, colour] of g.options) {
        const tried = (g.tried || []).includes(text);
        const state = c.opened.has(i) ? (text === g.answer ? 'right' : 'dim') : tried ? 'wrong' + (g.tried.at(-1) === text && c.last === i ? ' shake' : '') : '';
        box.appendChild(press(el('button', `chip c-${tint(text, colour)} ${state}`, text), () => {
          if (c.opened.has(i)) return;
          c.asked = true; c.last = i;
          if (text === g.answer) { openStep(i); return; }
          g.tried = [...(g.tried || []).filter(t => t !== text), text];
          draw(false); uiSound.again();
        }));
      }
    });
  },
  my(c, box) {
    for (const x of c.chips) {
      const right = c.word.is.includes(x);
      const state = c.opened.has(1) ? (x === c.adj ? 'right' : 'dim') : c.tried.includes(x) ? 'wrong' + (x === c.tried.at(-1) ? ' shake' : '') : '';
      box.appendChild(press(el('button', `chip c-${tint(x, 'adj')} ${state}`, x), () => {
        c.asked = true;
        if (right) { c.adj = x; openStep(1); return; }
        c.tried = [...c.tried.filter(t => t !== x), x];
        draw(false); uiSound.again();
      }));
    }
  },
  build(c, box) {
    const used = c.train.slice(0, c.opened.size);
    for (const x of c.loose) {
      const gone = used.includes(x);
      const b = el('button', `loose ${gone ? 'gone' : ''} ${c.tried.includes(x) && c.tried.at(-1) === x ? 'shake' : ''}`);
      b.appendChild(wagon(x));
      box.appendChild(press(b, () => {
        if (gone || isOpen(c)) return;
        c.asked = true;
        const n = c.opened.size, want = c.train[n];
        if (x !== want && plain(x) === plain(want) && !x.part === !want.part) { c.train[c.train.indexOf(x)] = want; c.train[n] = x; } // two wagons with the same word
        if (x === c.train[n]) { openStep(n); return; }
        c.tried = [x]; draw(false); c.tried = []; uiSound.again();
      }));
    }
  },
  mend(c, box) {
    c.options.forEach((x, k) => {
      const b = el('button', `loose ${tryClass(c, k, isOpen(c))}`);
      b.appendChild(wagon(x));
      box.appendChild(press(b, () => choose(k)));
    });
  },
};
function drawBox(c) {
  const box = $('box');
  box.textContent = '';
  if (BOX[c.kind]) BOX[c.kind](c, box);
}

function draw(fresh) {
  const c = card();
  document.body.dataset.kind = c.kind;
  document.body.classList.toggle('small-text', !!c.small);
  document.body.classList.toggle('beside', !!c.beside);             // the sentences stand beside the pictures, not above them
  drawLines(c);
  const stage = $('stage');
  stage.textContent = '';
  stage.append(...DRAW[c.kind](c, fresh));
  if (fresh) stage.querySelectorAll('.card, .option').forEach(n => n.classList.add('pop'));
  // a small scene fills its whole card: no white strip above or below it
  stage.querySelectorAll('.option .scene-in > svg, .sheet .scene-in > svg').forEach(s => s.setAttribute('preserveAspectRatio', 'xMidYMax slice'));
  drawBox(c);
  fitLines();
  const dots = $('dots');
  dots.textContent = '';
  cards.forEach((_, i) => dots.appendChild(el('span', 'dot' + (i < index ? ' done' : i === index ? ' now' : ''))));
  dots.setAttribute('aria-label', `${index + 1} of ${cards.length}`);
  updateGo();
}

// a sentence that is too long for the screen gets smaller letters
function fitLines() {
  for (const n of $('lines').querySelectorAll('.train, .say')) {
    n.style.fontSize = '';
    const wide = n.getBoundingClientRect().width, room = $('lines').clientWidth;
    if (wide > room) n.style.fontSize = `${parseFloat(getComputedStyle(n).fontSize) * room / wide * .985}px`;
  }
}
addEventListener('resize', () => { if (!atHome) fitLines(); });

// ── the cover ──
function drawHome() {
  const parts = Object.keys(ROUNDS);
  $('cover').classList.toggle('three', parts.length > 2);
  for (const p of parts) {
    if (!$('part-' + p)) { const panel = el('div', 'panel'); panel.id = 'part-' + p; document.querySelector('.parts').appendChild(panel); }
    const col = $('part-' + p);
    const head = el('h2');
    for (const [t, k] of PARTS[p].title) head.appendChild(el('span', 'k-' + k, t));
    col.append(head, el('small', 'pages', PARTS[p].pages.replace(/^pp?\.\s*/, 'Book pages ').replace(/^(Book page)s( \d+)$/, '$1$2')));
    const path = pathOf(p), more = ROUNDS[p].map((_, i) => i).filter(i => !path.includes(i));
    const listOf = (rounds, cls) => {
      const list = el('div', cls);
      for (const i of rounds) {
        const r = ROUNDS[p][i], b = el('button', r.learn ? 'learn' : ''), how = el('i');
        how.innerHTML = r.learn ? ENGINE : UI[/write/i.test(r.title) ? 'write' : r.flow === 'listen' ? 'speaker' : r.flow] || UI.steps;
        b.append(how, el('span', '', r.title));
        b.dataset.round = p + (i + 1);
        b.title = r.hint;
        list.appendChild(press(b, () => { uiSound.button(); startRound(p, i); }));
      }
      return list;
    };
    col.append(listOf(path, 'menu'));
    if (more.length) col.append(el('h3', '', 'More practice'), listOf(more, 'menu more'));
  }
  const row = $('cover-train');
  row.innerHTML = `<span class="engine">${ENGINE}</span>`;
  for (const [i, a] of COVER.entries()) {
    const car = el('span', 'car car-' + (i % 4));
    car.appendChild(pic(a));
    row.appendChild(car);
  }
  refreshHome();
}
// the ticks, and where Start goes: the first round of the short lesson that this class has not played
function nextUp() {
  const done = played(), all = Object.keys(ROUNDS).flatMap(p => pathOf(p).map(i => [p, i]));
  return all.find(([p, i]) => !done[p + (i + 1)]) || all[0];
}
function refreshHome() {
  const done = played(), [p, i] = nextUp();
  for (const b of document.querySelectorAll('#cover [data-round]')) {
    const yes = Boolean(done[b.dataset.round]);
    b.classList.toggle('played', yes);
    b.querySelector('.tick')?.remove();
    if (yes) { const t = el('em', 'tick'); t.innerHTML = UI.tick; t.title = 'Played'; b.appendChild(t); }
    b.classList.toggle('up-next', b.dataset.round === p + (i + 1));
  }
  $('start').querySelector('b').textContent = Object.keys(done).length ? 'Go on' : 'Start';
  $('start').querySelector('small').textContent = ROUNDS[p][i].title;
}

// ── controls ──
press($('home-btn'), () => { uiSound.button(); goHome(); });
press($('speak'), listen);
press($('shuffle'), () => { uiSound.button(); startRound(part, roundNo); });
press($('again'), () => { uiSound.button(); startRound(part, roundNo); });
press($('next-round'), () => {
  uiSound.button();
  const next = roundAfter(part, roundNo);
  if (next !== undefined) startRound(part, next); else goHome();
});
press($('start'), () => { uiSound.button(); startRound(...nextUp()); });
press($('go'), step);
press($('back-btn'), back);
press($('help-btn'), openHelp);
press($('cover-help'), openHelp);

// ── Help ── what this round is, and what every button does, in one small window
const HOW = {
  steps: 'Look and say it together. The yellow button opens one thing after another.',
  listen: 'The yellow button says the sentence. All children show their answer with their fingers. Then it shows the right one.',
  class: 'All children think while the app counts 3, 2, 1. On “Show!” everybody answers at the same time. Then the yellow button shows the answer.',
  student: 'The app chooses a student. The student answers or comes to the screen and clicks. The yellow button shows the answer if nobody knows it.',
};
function openHelp() {
  const box = $('help'), r = atHome ? null : round();
  const item = (icon, name, text) => `<li><span class="key">${icon}</span><p><b>${name}</b> ${text}</p></li>`;
  box.innerHTML = `<h2>${atHome ? 'How it works' : ''}</h2>${r ? '<p class="now"></p>' : ''}<ul>
    ${atHome ? item(`<span class="go mini">${UI.go}</span>`, 'Start', 'begins the short lesson. It goes on where this class stopped.') + item(UI.tick, 'A tick', 'means that this class has played the round.') + item(UI.steps, 'More practice', 'has extra rounds, if there is time.') : ''}
    ${item(`<span class="go mini">${UI.go}</span>`, 'The yellow button', 'always goes on. It says what comes next. The space bar and a presentation clicker do the same.')}
    ${item('🎲', 'The dice', 'chooses a student. The button beside it has your classes and the absent children.')}
    ${atHome ? '' : item(UI.up, 'Back', 'goes one step back. The button at the top left goes to all rounds.') + item(UI.speaker, 'Listen', 'says the sentence.') + item(UI.again, 'New pictures', 'starts this round again with other pictures.')}</ul>
    <p class="keys">Keys: Space go on · → one small step · ← back · S listen · R student · N new pictures · H all rounds · F surprise</p>
    <div class="help-end"><button type="button" id="sound-switch"></button><button type="button" class="go" id="help-close"><span>OK</span></button></div>`;
  if (r) { box.querySelector('h2').textContent = r.title; box.querySelector('.now').textContent = `${r.hint}. ${HOW[r.flow] || HOW.steps}`; }
  const sounds = $('sound-switch'), show = () => { sounds.textContent = `Sounds: ${uiSound.isOn?.() === false ? 'off' : 'on'}`; };
  show();
  sounds.onclick = () => { uiSound.toggle?.(); show(); };
  $('help-close').onclick = () => box.close();
  box.showModal();
}
const outside = (box, e) => { const r = box.getBoundingClientRect(); return e.target === box && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom); };
$('help').addEventListener('click', e => { e.stopPropagation(); if (outside($('help'), e)) $('help').close(); });
for (const kind of ['keydown', 'keyup']) $('help').addEventListener(kind, e => e.stopPropagation());
document.addEventListener('classes:changed', () => { if (atHome) refreshHome(); });
document.addEventListener('studentpicker:auto', updateGo);
press($('end-home'), () => { uiSound.button(); goHome(); });
$('stage').addEventListener('click', step);
$('lines').addEventListener('click', step);
$('count').addEventListener('click', e => { e.stopPropagation(); step(); });

// what a card does with the number that was picked (About me: it stands beside the answer)
const PICKED = {
  me(c, student) { Object.assign(c, { student, choice: null, asked: true }); c.opened.clear(); },
};
document.addEventListener('studentpicker:picked', e => {
  if (atHome || !PICKED[card()?.kind]) return;
  PICKED[card().kind](card(), e.detail);
  draw(false);
});
document.addEventListener('studentpicker:closed', updateGo);

document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const key = e.key.toLowerCase();
  if ([' ', 'Enter'].includes(e.key) && e.target.closest?.('button, a')) return;     // chosen with Tab: the key presses this button
  if ([' ', 'Enter', 'PageDown'].includes(e.key)) { e.preventDefault(); if (!e.repeat) step(); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); oneStep(); }
  else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); back(); }
  else if (e.key === 'Escape' || key === 'h') { if (!atHome) goHome(); }
  else if (e.key === '?') openHelp();
  else if (atHome || ended()) return;
  else if (key === 's') listen();
  else if (key === 'n') startRound(part, roundNo);
  else if (e.key >= '1' && e.key <= '6' && ['which', 'grid'].includes(card().kind)) { const k = Number(e.key) - 1; if (k < card().options.length) choose(k); }
});
if (window.speechSynthesis) speechSynthesis.getVoices();

// the last line of a unit's rounds.js (or kinds.js). index.html?part=B (from the menu) opens the first round of part B
function startUnit() {
  drawHome();
  const asked = new URLSearchParams(location.search).get('part');
  if (ROUNDS[asked]) startRound(asked, 0);
}
