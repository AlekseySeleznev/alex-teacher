// Unit 1 (Family and Friends 2, "Our new things"): this / that / these / those, things in the classroom, the alphabet.
// The app itself is the unit kit (shared/unit-kit.js, unit-practice.js, unit-tasks.js, unit-scenes.js);
// this file is everything that belongs to Unit 1. Words and pictures: bank/units/unit-01.js.
// Near and far are shown on the little stage (shared/scene.js): on the rug with Sam or Alice = here (this / these),
// off the rug = there (that / those). Why: docs/units-1-3.md.

const W = bankWords(1);
const wordPic = en => bankSrc(W[en].image);
const face = (who, mood) => bankSrc(`bank/images/cast-new/${who}/${mood}.png`) + (mood === 'here' ? '?v=2' : '');   // Alice "here" was drawn again, standing
const cut = name => bankSrc(`bank/images/unit-01/cut/${name}.png`) + (/^(board|pencil|ruler|rubber|one-peg)$/.test(name) ? '' : '?v=2');   // the others were drawn again
const toy = name => bankSrc(`apps/heal-the-planet/images/${name}.png`);

// ── THINGS THAT CAN STAND ON THE STAGE ─────────────────────────
// ar: width / height of the picture; h: its height on the stage when it is near; far: only over there (on the wall, too big);
// wall: it hangs; set: the picture itself shows several (drawers, pegs), so only these / those
const THINGS = {
  table:         { many: 'tables',       src: cut('table'),       ar: 1.42, h: 26 },
  computer:      { many: 'computers',    src: cut('computer'),    ar: 1.06, h: 32 },
  cupboard:      { many: 'cupboards',    src: cut('cupboard'),    ar: .8,   h: 48 },
  'pencil case': { many: 'pencil cases', src: cut('pencil-case'), ar: 1,    h: 24 },
  'CD player':   { many: 'CD players',   src: cut('cd-player'),   ar: 1.4,  h: 20 },
  picture:       { many: 'pictures',     src: cut('picture'),     ar: .72,  h: 34, tight: 1.08, wall: true, far: true },
  poster:        { many: 'posters',      src: cut('poster'),      ar: .745, h: 36, tight: 1.12, wall: true, far: true },
  board:         { src: cut('board'),  ar: 1.38, h: 31, wall: true, far: true },
  door:          { src: cut('door'),   ar: .58,  h: 50, far: true },
  window:        { many: 'windows',      src: cut('window'),      ar: 1.23, h: 29, wall: true, far: true },
  drawers:       { many: 'drawers', set: true, src: cut('drawers'), ar: 1.51, h: 30 },
  pegs:          { many: 'pegs', set: true,    src: cut('peg'),     ar: 3.9,  h: 15, wall: true, far: true },
  peg:           { src: cut('one-peg'), ar: .55, h: 20, wall: true, far: true },
  chair:         { many: 'chairs',       src: bankSrc('bank/images/unit-03/things/chair.webp'), ar: .594, h: 36 },
  bag:           { many: 'bags',         src: toy('bag'),         ar: .88,  h: 23 },
  book:          { many: 'books',        src: toy('book'),        ar: .77,  h: 19 },
  ball:          { many: 'balls',        src: toy('ball'),        ar: 1.04, h: 18 },
  pencil:        { many: 'pencils',      src: cut('pencil'),      ar: 1.04, h: 18 },
  ruler:         { many: 'rulers',       src: cut('ruler'),       ar: .96,  h: 19 },
  rubber:        { many: 'rubbers',      src: cut('rubber'),      ar: 1.17, h: 13 },
};
const ONE = Object.keys(THINGS).filter(t => !THINGS[t].set), MANY = Object.keys(THINGS).filter(t => THINGS[t].many);
const NEAR_ONE = ONE.filter(t => !THINGS[t].far), NEAR_MANY = MANY.filter(t => !THINGS[t].far);
const nameOf = (t, many) => (many ? THINGS[t].many : t);

// the things in a row round x, small enough for the width
function placeThings(t, many, { x, y, w, size, z }) {
  const d = THINGS[t], n = many && !d.set ? (d.ar * d.h > 24 ? 2 : 3) : 1;
  const tight = d.tight || .86, h = Math.min(d.h * size * (n > 1 ? .86 : 1), w / (d.ar * (1 + (n - 1) * tight)));
  return severalThings({ src: d.src, ar: d.ar, x, y, h, n, z, tight });
}
// Sam or Alice (who) on the rug: pointing down at the thing beside them (here), or at it across the room (there)
function thingScene(t, far, many, who = 'sam') {
  if (!far) {
    const near = placeThings(t, many, { x: 76, y: 9, w: 58, size: 1, z: 3 });
    const edge = Math.min(...near.map(i => i.x - i.h * THINGS[t].ar / 2));      // the first thing stands right at the finger
    return { room: 'class', rug: { x: 57, w: 106 }, items: [{ src: face(who, 'here'), x: 29, y: 9, h: who === 'alice' ? 61 : 62, z: 2 }, ...near.map(i => ({ ...i, x: i.x + 43 - edge }))] };
  }
  const wall = THINGS[t].wall, things = placeThings(t, many, { x: 128, y: wall ? 46 : 36, w: 56, size: wall ? .76 : .74, z: 1 });
  const left = Math.min(...things.map(i => i.x - i.h * THINGS[t].ar / 2)), middle = things[0].y + things[0].h / 2;
  const alice = who === 'alice';
  return { room: 'class', rug: { x: 36, w: 64 }, items: [alice ? { src: face('alice', 'there'), x: 36, y: 9, h: 62, z: 2 } : { src: face('sam', 'pointing'), x: 36, y: 9, h: 66, z: 2 }, ...things],
    link: [alice ? 61 : 63, alice ? 60 : 55, left - 3, middle] };
}
// the speech bubble over the head of the one who talks
const bubbleFor = (who, far, text) => (who === 'alice' ? { y: far ? 74 : 72, tail: far ? 38 : 34, text } : { y: far ? 75 : 72, tail: far ? 45 : 36, text });
const WHO_NEAR = () => pickOne(['sam', 'sam', 'alice']);
const word4 = (far, many) => (many ? (far ? 'Those' : 'These') : (far ? 'That' : 'This'));
const aThing = (t, many) => (many ? nameOf(t, true) : `a ${t}`);
const sayThing = (t, far, many) => `${word4(far, many)} ${many ? 'are' : 'is'} ${aThing(t, many)}.`;
const FOUR = ['This', 'That', 'These', 'Those'];
// one thing or several that fit the place: near things, or anything over there
const someThing = (far, many, key = 'thing') => draw(`u1-${key}-${far}-${many}`, far ? (many ? MANY : ONE) : (many ? NEAR_MANY : NEAR_ONE));
const sceneCard = (...args) => ({ scene: thingScene(...args), label: '' });

// ── THE UNIT ───────────────────────────────────────────────────
const ROOM_WORDS = ['classroom', 'table', 'computer', 'board', 'peg', 'pencil case'], MORE_WORDS = ['poster', 'picture', 'drawers', 'cupboard', 'CD player'];
const WORD_PICS = Object.fromEntries([...ROOM_WORDS, ...MORE_WORDS].filter(w => W[w]).map(w => [w, wordPic(w)]));
const UNIT = {
  number: 1,
  title: 'Our new things',
  key: 'unit1',                    // the start of every localStorage key: never change it
  quizTitle: 'Classroom quiz',
  cover: ['classroom', 'pencil case', 'computer', 'cupboard'].map(wordPic),
  pictures: () => [...Object.values(WORD_PICS), ...Object.values(THINGS).map(t => t.src), face('sam', 'sam'), face('sam', 'here'), face('sam', 'pointing'), face('alice', 'alice'), face('alice', 'here'), face('alice', 'there')],
  words: {
    room: { name: 'Our classroom', columns: 3, list: () => ROOM_WORDS.map(w => ({ picture: wordPic(w), name: w })) },
    more: { name: 'More things', columns: 3, list: () => MORE_WORDS.map(w => ({ picture: wordPic(w), name: w })) },
  },
};

// ── THE DIALOGUES ──────────────────────────────────────────────
const spelled = w => w.toUpperCase().split('').join(' – ');
const SPELL_WORDS = ['table', 'board', 'poster', 'picture', 'computer', 'cupboard'].filter(w => W[w]);
const MINE = ['bag', 'book', 'ball', 'chair', 'pencil case', 'pencil', 'ruler', 'rubber'];
const TALKS = {
  english: {
    name: 'What’s this in English?',
    picture: { src: wordPic('computer') },
    deal: () => ({ w: draw('u1-talk-word', SPELL_WORDS), again: pickOne(['Again, please.', 'Can you say it again, please?']) }),
    steps({ w }) {
      const first = w[0].toUpperCase();
      return [
        { say: [line(0, 'What’s this in English?'), line(1, 'It’s a ___.')], cards: [{ src: wordPic(w), label: '' }], act: ['👉', 'Point to it!'] },
        { say: [line(0, 'Can you spell it, please?'), line(1, `Yes! ${first} – ___`)], cards: [{ src: wordPic(w), label: w }], act: ['✍️', 'Write it in the air!'] },
        { say: [line(0, `${spelled(w)}. Thank you!`, 'good'), line(1, 'You’re welcome!', 'good')], cards: [{ src: wordPic(w), label: w }], act: ['👋', 'Wave goodbye!'] },
      ];
    },
  },
  look: {
    name: 'What’s that?',
    picture: { src: face('sam', 'pointing') },
    deal() {
      const near = someThing(false, false, 'talk');
      return { near, no: pickOne(NEAR_ONE.filter(t => t !== near)), one: someThing(true, false, 'talk'), many: someThing(true, true, 'talk') };
    },
    steps({ near, no, one, many }) {
      return [
        { say: [line(0, `Is this a ${no}?`), line(1, `No, it isn’t. It’s a ___.`)], cards: [sceneCard(near, false, false, 'alice')], act: ['🙅', 'Shake your head!'] },
        { say: [line(0, 'Look! What’s that?'), line(1, 'That’s a ___.')], cards: [sceneCard(one, true, false)], act: ['👉', 'Point!'] },
        { say: [line(0, 'And what are those?'), line(1, 'Those are ___.')], cards: [sceneCard(many, true, true, 'alice')], act: ['👉', 'Point!'] },
      ];
    },
  },
  mine: {
    name: 'Is this your bag?',
    picture: { src: toy('bag') },
    deal() {
      const [mine, other] = shuffle(MINE);
      return { mine, other };
    },
    steps({ mine, other }) {
      return [
        { say: [line(0, `Is this your ${other}?`), line(1, 'No, it isn’t.')], cards: [sceneCard(other, false, false)], act: ['🙅', 'Shake your head!'] },
        { say: [line(0, `Is that your ${mine}?`), line(1, `Yes, it is! That’s my ___.`)], cards: [sceneCard(mine, true, false)], act: ['👉', 'Point!'] },
        { say: [line(0, 'Here you are!', 'good'), line(1, 'Thank you!', 'good')], cards: [{ src: THINGS[mine].src, label: `your ${mine}` }], act: ['🎁', 'Give it to your partner!'] },
      ];
    },
  },
};

// ── PRACTICE ───────────────────────────────────────────────────
// This / That / These / Those in Sam's bubble; only two words to choose from in the first tasks
function pointItem(t, far, many, words = FOUR, who = WHO_NEAR()) {
  const right = word4(far, many);
  return sceneItem({ scene: thingScene(t, far, many, who), bubble: bubbleFor(who, far, `___ ${many ? 'are' : 'is'} ${aThing(t, many)}.`),
    choices: words, answer: words.indexOf(right), say: sayThing(t, far, many) });
}
const pointSome = (far, many, words) => pointItem(someThing(far, many), far, many, words);

// the same thing four times: one here, some here, one there, some there; the words alone say which
const SHOW_THINGS = ['chair', 'bag', 'book', 'ball', 'pencil case', 'CD player', 'computer', 'table', 'pencil', 'ruler'];
function showItem(t, far, many, heard) {
  const d = THINGS[t], small = Math.min(1, 26 / d.h, 24 / (d.h * d.ar));
  const row = (x, y, n, size) => {
    const h = Math.min(d.h * small * size, 44 / (d.ar * (1 + (n - 1) * .86)));
    return { x, y, w: Math.max(18, h * d.ar * (1 + (n - 1) * .86) + 4), h: h + 3, items: severalThings({ src: d.src, ar: d.ar, x, y, h, n, z: y > 30 ? 1 : 3, tight: .86 }) };
  };
  const places = [[row(56, 6, 1, 1), false, false], [row(94, 6, 3, .92), false, true], [row(72, 38, 1, .74), true, false], [row(126, 38, 3, .74), true, true]];
  const answer = places.findIndex(p => p[1] === far && p[2] === many);
  return spotItem({ scene: { room: 'class', rug: { x: 63, w: 122 }, items: [{ src: face('sam', 'sam'), x: 20, y: 9, h: 66, z: 2 }] },
    spots: places.map(p => p[0]), answer, heard, ask: 'Listen to Sam! Which one?', say: sayThing(t, far, many) });
}
const showSome = (heard, n = 6) => shuffle([[false, false], [false, true], [true, false], [true, true], [true, Math.random() < .5], [false, Math.random() < .5]]).slice(0, n)
  .map(([far, many]) => showItem(draw('u1-show', SHOW_THINGS), far, many, heard));

// is / are, bag / bags
function isAreItem(t, far, many) {
  return chooseItem({ cards: [sceneCard(t, far, many)], lines: [`${word4(far, many)} ___ ${aThing(t, many)}.`], ...yesNo(!many, 'is', 'are'), say: sayThing(t, far, many) });
}
const bagBags = (t, far, many) => chooseItem({ cards: [sceneCard(t, far, many)], lines: [`${word4(far, many)} ${many ? 'are' : 'is a'} ___.`],
  ...yesNo(!many, t, THINGS[t].many), say: sayThing(t, far, many) });

// questions: "What are those?" "They're posters."
const questionOf = (far, many) => (many ? `What are ${far ? 'those' : 'these'}?` : `What’s ${far ? 'that' : 'this'}?`);
function askItem(t, far, many) {
  const who = WHO_NEAR();
  return sceneItem({ scene: thingScene(t, far, many, who), bubble: bubbleFor(who, far, questionOf(far, many)), lines: [`___ ${nameOf(t, many)}.`],
    ...yesNo(!many, 'It’s a', 'They’re'), say: `${questionOf(far, many)} ${many ? 'They’re' : 'It’s a'} ${nameOf(t, many)}.` });
}
function isItItem(t, far, many, yes) {
  const pool = (far ? (many ? MANY : ONE) : (many ? NEAR_MANY : NEAR_ONE)).filter(x => x !== t);
  const asked = yes ? t : pickOne(pool), ask = `${many ? 'Are' : 'Is'} ${word4(far, many).toLowerCase()} ${aThing(asked, many)}?`;
  const choices = many ? ['Yes, they are.', 'No, they aren’t.', 'No, it isn’t.'] : ['Yes, it is.', 'No, it isn’t.', 'Yes, they are.'];
  const answer = yes ? 0 : 1;
  const who = WHO_NEAR();
  return sceneItem({ scene: thingScene(t, far, many, who), bubble: bubbleFor(who, far, ask), lines: ['___'], choices, answer,
    say: `${ask} ${choices[answer]}${yes ? '' : ` ${many ? 'They’re' : 'It’s'} ${aThing(t, many)}.`}` });
}

const orderThing = (text, ...scene) => orderItem(text, sceneCard(...scene));
const ORDERS = {
  say: (t = someThing(true, false)) => orderThing(`That is a ${t} .`, t, true, false),
  those: (t = someThing(true, true)) => orderThing(`Those are ${nameOf(t, true)} .`, t, true, true),
  mine: (t = pickOne(['bag', 'book', 'ball', 'pencil case', 'pencil', 'ruler'])) => orderThing(`These are my ${nameOf(t, true)} .`, t, false, true),
  what: (t = someThing(false, true)) => orderThing('What are these ?', t, false, true),
  is: (t = pickOne(MINE)) => orderThing(`Is this your ${t} ?`, t, false, false),
  that: (t = someThing(true, false)) => orderThing('What is that ?', t, true, false),
};

const FIXES = {
  near: (t = someThing(false, false)) => fixItem(`*That* is a ${t}.`, 'This', sceneCard(t, false, false)),
  far: (t = someThing(true, true)) => fixItem(`*These* are ${nameOf(t, true)}.`, 'Those', sceneCard(t, true, true)),
  this: (t = someThing(false, true)) => fixItem(`*This* are ${nameOf(t, true)}.`, 'These', sceneCard(t, false, true)),
  is: (t = someThing(true, true)) => fixItem(`Those *is* ${nameOf(t, true)}.`, 'are', sceneCard(t, true, true)),
  s: (t = pickOne(NEAR_MANY.filter(x => !THINGS[x].set))) => fixItem(`These are *${t}*.`, nameOf(t, true), sceneCard(t, false, true)),
  ok: (t = someThing(true, false)) => fixItem(`That is a ${t}.`, null, sceneCard(t, true, false)),
  fine: (t = someThing(false, true)) => fixItem(`These are ${nameOf(t, true)}.`, null, sceneCard(t, false, true)),
};

// ── words, letters ─────────────────────────────────────────────
const WORD_FRAMES = { classroom: 'This is our ___.', peg: 'My coat is on the ___.', drawers: 'My books are in the ___.', board: 'Look at the ___!', cupboard: 'It’s in the ___.' };
const WORD_OTHERS = { classroom: ['cupboard', 'pencil case'], peg: ['table', 'poster'], drawers: ['pencil case', 'computer'], cupboard: ['CD player', 'classroom'], poster: ['picture', 'peg'], picture: ['pencil case', 'computer'], board: ['peg', 'drawers'] };
const word = (w, way) => wordItem(w, WORD_PICS, way, WORD_FRAMES[w] || 'It’s a ___.', WORD_OTHERS[w]);
const wordKeys = () => Object.keys(WORD_PICS).filter(w => loaded.has(WORD_PICS[w]));

// the first letter of a word; big and small letters; the next letter. The wrong ones are the letters children mix up.
const firstLetter = (w, src, others) => chooseItem({ cards: [{ src, label: '' }], lines: [inWord(`___${w.slice(1)}`)], ...among(w[0], others), say: w });
const FIRST = [['table', wordPic('table'), ['d', 'f']], ['computer', wordPic('computer'), ['s', 't']], ['picture', wordPic('picture'), ['b', 'q']], ['bag', toy('bag'), ['d', 'p']],
  ['door', cut('door'), ['b', 't']], ['window', cut('window'), ['v', 'm']], ['chair', bankSrc('bank/images/unit-03/things/chair.webp'), ['s', 'j']], ['drawers', wordPic('drawers'), ['b', 'g']], ['peg', wordPic('peg'), ['b', 'q']], ['board', wordPic('board'), ['d', 'p']]];
const LOOKALIKE = { a: ['e', 'o'], b: ['d', 'p'], d: ['b', 'q'], e: ['a', 'c'], g: ['q', 'j'], h: ['n', 'k'], i: ['l', 'j'], j: ['g', 'i'], l: ['i', 'r'], m: ['n', 'w'], n: ['m', 'h'], p: ['q', 'b'], q: ['g', 'p'], r: ['n', 'l'], t: ['f', 'l'], y: ['v', 'g'] };
const smallLetter = l => chooseItem({ lines: [`Big letter: <b class="sound">${l.toUpperCase()}</b> &nbsp; small letter: ___`], ...among(l, LOOKALIKE[l]), say: l.toUpperCase() });
const ABC = 'abcdefghijklmnopqrstuvwxyz';
function nextLetter(k) {                 // k: where the missing letter is in the alphabet
  const right = ABC[k], near = [ABC[k - 4] || ABC[k + 2], ABC[k + 1] || ABC[k - 5]];
  return chooseItem({ lines: [`${ABC.slice(k - 3, k).split('').join(' &nbsp; ')} &nbsp; ___`], ...among(right, near), say: ABC.slice(k - 3, k + 1).toUpperCase().split('').join(', ') });
}
const lettersBook = () => [firstLetter(...FIRST[0]), smallLetter('g'), nextLetter(3), firstLetter(...FIRST[5]), smallLetter('q'), nextLetter(11), firstLetter(...FIRST[3]), nextLetter(21)];
const makeLetters = () => shuffle([...shuffle(FIRST).slice(0, 3).map(x => firstLetter(...x)), ...shuffle(Object.keys(LOOKALIKE)).slice(0, 3).map(smallLetter), ...shuffle([4, 6, 8, 10, 12, 16, 18, 20, 23, 25]).slice(0, 2).map(nextLetter)]);

// everybody touches the thing or points to it, and says the sentence
const touchItem = (what, t, far, many) => doItem({ cue: 'Touch it or point to it! Say it!', line: `___ ${many ? 'are' : 'is'} ${what}.`, fill: word4(far, many),
  card: sceneCard(t, far, many), say: `${word4(far, many)} ${many ? 'are' : 'is'} ${what}.` });
const TOUCH = [['my chair', 'chair', false, false], ['the board', 'board', true, false], ['my bag', 'bag', false, false], ['the door', 'door', true, false], ['my books', 'book', false, true],
  ['the windows', 'window', true, true], ['my pencil case', 'pencil case', false, false], ['my table', 'table', false, false],
  ['my pencils', 'pencil', false, true], ['my ruler', 'ruler', false, false], ['my rubber', 'rubber', false, false]];

// look at five things, one goes away
function missingItem(all, gone, others) {
  const card = w => ({ src: WORD_PICS[w], label: '' });
  return memoryItem({ scene: all.map(card), cards: all.filter(w => w !== gone).map(card), seconds: 8, lines: ['What’s missing? The ___!'], ...among(gone, others), say: `The ${gone}!` });
}
function makeMissing() {
  return Array.from({ length: 4 }, () => {
    const list = shuffle(wordKeys().filter(w => w !== 'classroom')), all = list.slice(0, 5);
    return missingItem(all, pickOne(all), list.slice(5, 7));
  });
}

// ── listen, read, write ────────────────────────────────────────
// the same thing here and there, one and some: only the words tell which picture
function hearScene(t, far, many) {
  const other = shuffle([[!far, many], [far, !many], [!far, !many]].filter(([f, m]) => (m ? THINGS[t].many : !THINGS[t].set) && (f || !THINGS[t].far))).slice(0, 2);
  const all = shuffle([[far, many], ...other]);
  return listenItem({ say: sayThing(t, far, many), pictures: true, choices: all.map(([f, m]) => ({ ...sceneCard(t, f, m), src: `${t} ${f} ${m}` })), answer: all.findIndex(a => a[0] === far && a[1] === many) });
}
const HEAR_THINGS = ['chair', 'bag', 'CD player', 'computer', 'table', 'cupboard'];     // big enough on a small stage
const makeListen = () => shuffle([[false, false], [false, true], [true, false], [true, true], [true, true], [false, true]]).map(([f, m]) => hearScene(draw('u1-hear', HEAR_THINGS), f, m));

// a word spelled aloud
const SPELL = [['table', ['teddy', 'tiger']], ['bag', ['big', 'bug']], ['peg', ['pig', 'pen']], ['chair', ['cheese', 'cherry']], ['poster', ['picture', 'pencil']], ['door', ['dog', 'draw']], ['book', ['box', 'bike']],
  ['ruler', ['rubber', 'rabbit']], ['board', ['bird', 'bread']], ['pencil', ['peg', 'picture']]];
const spellItem = ([w, others]) => listenItem({ say: `${w.toUpperCase().split('').join(', ')}.`, ask: 'Listen to the letters! Which word?', ...among(w, others) });

const countItem = (one, many, src, max) => surveyItem({ q: `How many ${many} are there?`, src, one: `There is {n} ${one}.`, many: `There are {n} ${many}.`, short: many, max, how: 'Guess! Then look round and count.' });
const COUNT = [['window', 'windows', cut('window'), 20], ['door', 'doors', cut('door'), 10], ['picture', 'pictures', wordPic('picture'), 30], ['computer', 'computers', wordPic('computer'), 10],
  ['cupboard', 'cupboards', wordPic('cupboard'), 10], ['board', 'boards', wordPic('board'), 10]];
const PEOPLE_COUNT = [['boy', 'boys', face('sam', 'sam')], ['girl', 'girls', face('alice', 'alice')]];

const CLASS = { title: 'Our classroom', picture: wordPic('classroom'), lines: [
  'This is our classroom. It’s big!', 'There are fifteen boys and eighteen girls in my class.', 'That is the board. It’s green.', 'Those are our pictures. They’re on the wall.',
  'My table is next to the window.', 'These are my new books.', 'I like my classroom!'], by: 'Alice' };
const BAG = { title: 'My new things', picture: toy('bag'), lines: [
  'Look! This is my new bag. It’s blue.', 'These are my pencils and this is my ruler.', 'They’re in my orange pencil case.', 'What’s that? It’s a big book!', 'It isn’t my book. It’s Alice’s book.',
  'My books are in the drawers.', 'That’s my peg. My bag is on it now.'], by: 'Sam' };
const readBook = () => [
  readItem(CLASS, 'How many girls are there?', ['fifteen', 'eighteen', 'thirty-three'], 1, 1),
  readItem(CLASS, 'What colour is the board?', ['green', 'white', 'brown'], 0, 2),
  readItem(CLASS, 'Where are the pictures?', ['on the board', 'in the cupboard', 'on the wall'], 2, 3),
  readItem(CLASS, 'Where is Alice’s table?', ['next to the door', 'next to the window'], 1, 4),
  readItem(CLASS, 'Are Alice’s books new?', ['Yes, they are.', 'No, they aren’t.'], 0, 5),
];
const readMore = () => [
  readItem(BAG, 'What colour is the bag?', ['red', 'green', 'blue'], 2, 0),
  readItem(BAG, 'Where are the pencils?', ['in the pencil case', 'in the bag', 'in the drawers'], 0, 2),
  readItem(BAG, 'Is it Sam’s big book?', ['Yes, it is.', 'No, it isn’t.'], 1, 4),
  readItem(BAG, 'Where are Sam’s books?', ['on the table', 'in the drawers', 'in the bag'], 1, 5),
  readItem(BAG, 'Where is Sam’s bag now?', ['on the chair', 'on the peg', 'under the table'], 1, 6),
];
const WRITE = [{ title: 'My classroom', lines: ['This is my classroom.', 'This is my ___. These are my ___.', 'That is the ___. Those are the ___.', 'There are ___ boys and ___ girls.'],
  words: ['table', 'chair', 'bag', 'books', 'pencils', 'board', 'door', 'pictures', 'windows', 'cupboard'],
  model: ['This is my classroom.', 'This is my table. These are my books.', 'That is the board. Those are the windows.', 'There are fifteen boys and eighteen girls.'] }];
const WRITE_MORE = [{ title: 'My new bag', lines: ['This is my bag. It’s ___.', 'This is my ___ and these are my ___.', 'What’s that? It’s a ___!', 'My ___ is in my ___.'],
  words: ['blue', 'red', 'green', 'ruler', 'book', 'pencils', 'pencil case', 'bag'],
  model: ['This is my bag. It’s green.', 'This is my book and these are my pencils.', 'What’s that? It’s a ruler!', 'My ruler is in my pencil case.'] }];

// a big letter at the start of a sentence and of a name
const kid = (who, mood) => ({ src: face(who, mood), label: '' });
const CAPITALS = [['*my* name is Sam.', 'My', kid('sam', 'waving')], ['This is *alice*.', 'Alice', kid('alice', 'waving')], ['*this* is our classroom.', 'This', { src: wordPic('classroom') }],
  ['These are my books.', null, sceneCard('book', false, true)], ['That is *sam’s* bag.', 'Sam’s', { src: toy('bag') }], ['*those* are posters.', 'Those', sceneCard('poster', true, true)],
  ['Our teacher is Miss *dao*.', 'Dao', { src: wordPic('classroom') }], ['Is that your pencil case?', null, sceneCard('pencil case', true, false)], ['*what* are these?', 'What', sceneCard('drawers', false, true)]];

const T1 = 'Words & letters', T2 = 'this, that, these, those', T3 = 'Listen, read, write';
const EXERCISES = {
  words: { tab: T1, name: 'Words', picture: { src: wordPic('cupboard') },
    book: () => ['table', 'peg', 'computer', 'pencil case', 'board', 'cupboard', 'drawers', 'CD player'].filter(w => W[w]).map(w => word(w, 'word')),
    make: () => shuffle(wordKeys()).slice(0, 8).map((w, k) => word(w, ['hear', 'word', 'picture'][k % 3])) },
  letters: { tab: T1, name: 'Letters: Aa Bb Cc', picture: { src: wordPic('poster') }, book: lettersBook, make: makeLetters },
  remember: { tab: T1, ...rememberWords(1, [1, 2, 3]) },
  touch: { tab: T1, name: 'Touch or point?', picture: { src: face('sam', 'pointing') }, book: () => TOUCH.slice(0, 6).map(x => touchItem(...x)), make: () => shuffle(TOUCH).slice(0, 6).map(x => touchItem(...x)) },
  missing: { tab: T1, name: 'What’s missing?', picture: { src: face('alice', 'thinking') }, make: makeMissing,
    book: () => [missingItem(['table', 'poster', 'peg', 'computer', 'pencil case'], 'peg', ['picture', 'drawers']), missingItem(['cupboard', 'picture', 'CD player', 'table', 'drawers'], 'cupboard', ['computer', 'poster']),
      missingItem(['computer', 'peg', 'drawers', 'poster', 'CD player'], 'drawers', ['cupboard', 'table']), missingItem(['pencil case', 'table', 'picture', 'cupboard', 'peg'], 'picture', ['poster', 'CD player'])] },
  this: { tab: T2, name: 'Here or there?', picture: { src: cut('computer') },
    book: () => [pointItem('computer', false, false, ['This', 'That']), pointItem('cupboard', true, false, ['This', 'That']), pointItem('book', false, true, ['These', 'Those']), pointItem('poster', true, true, ['These', 'Those']),
      pointItem('bag', false, false), pointItem('pegs', true, true), pointItem('door', true, false), pointItem('drawers', false, true)],
    make: () => shuffle([[false, false], [false, true], [true, false], [true, true], [false, true], [true, true], [true, false]]).map(([f, m]) => pointSome(f, m)) },
  show: { tab: T2, name: 'Which one?', picture: { src: bankSrc('bank/images/unit-03/things/chair.webp') }, make: () => showSome(true),
    book: () => [showItem('chair', false, false), showItem('bag', true, true), showItem('book', false, true), showItem('ball', true, false), showItem('pencil case', true, true), showItem('CD player', false, false)] },
  is: { tab: T2, name: 'is / are', picture: { src: wordPic('drawers') },
    book: () => [isAreItem('table', false, false), isAreItem('book', false, true), isAreItem('window', true, true), bagBags('chair', false, true), bagBags('computer', true, false), isAreItem('pegs', true, true), bagBags('poster', true, true)],
    make: () => shuffle([[false, false], [false, true], [true, true], [true, false]]).map(([f, m]) => isAreItem(someThing(f, m), f, m))
      .concat(shuffle([[false, true], [true, false], [true, true]]).map(([f, m]) => bagBags(draw(`u1-bags-${f}`, ONE.filter(t => THINGS[t].many && (f || !THINGS[t].far))), f, m))) },
  ask: { tab: T2, name: 'What’s that?', picture: { src: wordPic('picture') },
    book: () => [askItem('CD player', false, false), askItem('poster', true, true), isItItem('table', false, false, true), askItem('board', true, false), isItItem('cupboard', true, false, false), isItItem('bag', false, true, true), isItItem('picture', true, true, false)],
    make: () => shuffle([...shuffle([[false, false], [false, true], [true, false], [true, true]]).slice(0, 3).map(([f, m]) => askItem(someThing(f, m), f, m)),
      ...shuffle([[false, false], [false, true], [true, false], [true, true]]).map(([f, m], k) => isItItem(someThing(f, m), f, m, k % 2 === 0))]) },
  order: { tab: T2, name: 'Order the words', picture: { src: wordPic('pencil case') },
    book: () => [ORDERS.say('poster'), ORDERS.mine('book'), ORDERS.those('window'), ORDERS.what('pencil case'), ORDERS.is('bag')],
    make: () => shuffle(Object.values(ORDERS).map(f => f())) },
  fix: { tab: T2, name: 'Find the mistake', picture: { src: wordPic('table') },
    book: () => [FIXES.near('computer'), FIXES.this('book'), FIXES.ok('cupboard'), FIXES.far('poster'), FIXES.s('chair'), FIXES.is('window'), FIXES.fine('drawers')],
    make: () => shuffle(Object.values(FIXES).map(f => f())) },
  listen: { tab: T3, name: 'Listen!', picture: { src: face('alice', 'listening') }, make: makeListen,
    book: () => [hearScene('chair', false, false), hearScene('computer', true, true), hearScene('bag', false, true), hearScene('cupboard', true, false), hearScene('chair', true, true), hearScene('table', false, true)] },
  spell: { tab: T3, name: 'Listen to the letters', picture: { src: wordPic('CD player') }, book: () => SPELL.slice(0, 6).map(spellItem), make: () => shuffle(SPELL).slice(0, 6).map(spellItem) },
  count: { tab: T3, name: 'Count our classroom', picture: { src: wordPic('classroom') },
    book: () => [...COUNT.slice(0, 2).map(x => countItem(...x)), ...PEOPLE_COUNT.map(x => countItem(...x)), chartItem('What’s in our classroom?')],
    make: () => [...shuffle(COUNT).slice(0, 4).map(x => countItem(...x)), chartItem('What’s in our classroom?')] },
  read: { tab: T3, name: 'Read', picture: { src: toy('book') }, book: readBook, make: readMore },
  capitals: { tab: T3, name: 'Big letters: Sam', picture: { src: face('sam', 'waving') }, book: () => CAPITALS.slice(0, 5).map(x => fixItem(...x)), make: () => shuffle(CAPITALS).slice(0, 6).map(x => fixItem(...x)) },
  write: { tab: T3, name: 'Write', picture: { src: wordPic('pencil case') }, book: () => WRITE.map(writeItem), make: () => WRITE_MORE.map(writeItem) },
};

// ── THE QUIZ ───────────────────────────────────────────────────
const QUIZ_KINDS = {
  this() {
    const far = Math.random() < .5, many = Math.random() < .5, t = someThing(far, many, 'quiz');
    return { ask: `___ ${many ? 'are' : 'is'} ${aThing(t, many)}.`, pics: [sceneCard(t, far, many)], options: FOUR.map(text => ({ text })), answer: FOUR.indexOf(word4(far, many)), fixed: true };
  },
  word() {
    const w = draw('quiz-word', wordKeys());
    return { ask: `Which picture? ${w}`, options: [w, ...shuffle(wordKeys().filter(x => x !== w)).slice(0, 3)].map(x => ({ pic: WORD_PICS[x], label: x })), answer: 0 };
  },
  ask() {
    const far = Math.random() < .5, many = Math.random() < .5, t = someThing(far, many, 'quiz-ask');
    const wrong = pickOne((many ? NEAR_MANY : NEAR_ONE).filter(x => x !== t));
    return { ask: questionOf(far, many), pics: [sceneCard(t, far, many)], answer: 0,
      options: [`${many ? 'They’re' : 'It’s'} ${aThing(t, many)}.`, `${many ? 'It’s a' : 'They’re'} ${nameOf(t, !many && Boolean(THINGS[t].many))}.`, `${many ? 'They’re' : 'It’s'} ${aThing(wrong, many)}.`].map(text => ({ text })) };
  },
  letter() {
    const [w, src, others] = draw('quiz-letter', FIRST);
    return { ask: inWord(`___${w.slice(1)}`), pics: [src], options: [w[0], ...others].map(text => ({ text })), answer: 0 };
  },
  spell() {
    const w = draw('quiz-spell', ['table', 'board', 'poster', 'computer', 'drawers', 'picture'].filter(x => W[x]));
    const wrong = { table: ['tabel', 'teble'], board: ['bord', 'borad'], poster: ['postor', 'postre'], computer: ['komputer', 'computor'], drawers: ['draws', 'drowers'], picture: ['pikture', 'picsure'] }[w];
    return { ask: 'Which word is right?', pics: [WORD_PICS[w]], options: [w, ...wrong].map(text => ({ text })), answer: 0 };
  },
};

// ── COPY THE DIALOGUES ─────────────────────────────────────────
const COPY_DIALOGUES = [
  function english() {
    const w = pickOne(SPELL_WORDS);
    return { cards: [{ src: wordPic(w) }], lines: [A('What’s this in English?'), B(`It’s a ${w}.`), A('Can you spell it, please?'), B(`${spelled(w)}.`), A('Thank you!')] };
  },
  function look() {
    const near = pickOne(NEAR_ONE), [t, no] = shuffle(MANY.filter(x => !THINGS[x].set));
    return { cards: [{ src: THINGS[near].src }, { src: THINGS[t].src }], lines: [A('What’s this?'), B(`This is a ${near}.`), A(`Are those ${nameOf(no, true)}?`), B(`No, they aren’t. Those are ${nameOf(t, true)}.`)] };
  },
  function mine() {
    const [mine, other] = shuffle(MINE);
    return { cards: [{ src: THINGS[other].src, mark: 'no' }, { src: THINGS[mine].src, mark: 'yes' }], lines: [A(`Is this your ${other}?`), B('No, it isn’t.'), A(`Is that your ${mine}?`), B(`Yes, it is! That’s my ${mine}.`)] };
  },
];
