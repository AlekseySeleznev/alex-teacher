// Unit 13 (Grade 1, Grammar Friends 1 pp. 64–67): There's a … / There are … / Is there a …? The engine is shared/grade-1-unit.js,
// the kinds of cards and the short way to write sentences are in shared/grade-1-kinds.js. What each round is for: docs/grade-1-units.md.

const FURNITURE = ['bed', 'rug', 'cupboard', 'shelf', 'pillow', 'blanket', 'toy box'].map(thing);
const TOYS13 = ['ball', 'car', 'teddy', 'doll', 'kite', 'train', 'book'].map(thing);

// ── the bedroom ── every thing has its own places, so any mix of things looks right
const PLACES = {
  bed: [[170, 462, 225], [500, 462, 225]], cupboard: [[890, 455, 320]], shelf: [[185, 180, 66], [805, 180, 66]],
  rug: [[720, 612, 130]], 'toy box': [[700, 474, 170]],
};
const FLOOR = [[[66, 606], [186, 606], [306, 606], [426, 606]], [[580, 596], [700, 596], [820, 596], [940, 596]]]; // two rows of toys
const TALL = { ball: 100, car: 66, teddy: 112, doll: 112, kite: 118, train: 90, book: 96 };
function bedroom(has, more = {}) {
  let row = 0;
  const items = Object.entries(has).filter(([, n]) => n).sort(([a], [b]) => (PLACES[b] ? 1 : 0) - (PLACES[a] ? 1 : 0)).flatMap(([en, n]) => {
    const at = PLACES[en] || FLOOR[row++ % 2].map(([x, y]) => [x, y, TALL[en]]);
    return at.slice(0, n).map(([x, y, h]) => [en, x, y, h]);
  });
  return { ...scene(items, { back: 'room', h: 620 }), has, ...more };
}
const aRoom = () => {
  const [t1, t2] = some(TOYS13, 2).map(t => t.en), [a, b] = shuffled([1, 2 + Math.floor(Math.random() * 3)]), cupboard = oneOf([0, 1]);
  return { bed: oneOf([1, 2]), cupboard, shelf: cupboard ? 1 : 2, rug: oneOf([0, 1]), 'toy box': oneOf([0, 1]), [t1]: a, [t2]: b };
};
// ── sentences ──
const some13 = (word, n) => (n === 1 ? one(word) : manyOf(word, n));
const thereText = (word, n) => `${n === 1 ? 'There<it:’s>' : 'There <they:are>'} ${some13(word, n)}.`;
const thereTrain = (word, n) => `There|${n === 1 ? '+it:’s' : 'they:are'}|noun:${some13(word, n)}.`;
const askTrain13 = word => `it:Is|there|noun:${one(word)}?`;
const YES13 = 'Yes, there <it:is>.', NO13 = 'No, there <no:isn’t>.';

// ─────────────────────────── A · There's / There are ───────────────────────────
const bedroomWords = () => shuffled(FURNITURE).map(x => flash([x], `{<it:${x.article}> ${x.en}}`));

const howMany = () => {
  const words = shuffled([...TOYS13, ...['pillow', 'bed'].map(thing)]);
  return [2, 4, 5, 8, ...some([11, 12, 13, 14, 15, 16], 3), 20].map((n, i) => ({ ...flash([{ word: words[i], count: n }], `How many ${many(words[i])}?\n{<they:${capital(NUMBER[n])}>  ${n}}`) }));
};

const learnThere = () => {
  const bed = thing('bed'), ball = thing('ball'), leo = { who: 'leo', thumb: '👉' }, mia = { who: 'mia', thumb: '👉' };
  const r0 = bedroom({}), r1 = bedroom({ bed: 1 }), r2 = bedroom({ bed: 2 }), b0 = bedroom({ bed: 1, rug: 1 }), b1 = bedroom({ bed: 1, rug: 1, ball: 1 }), b3 = bedroom({ bed: 1, rug: 1, ball: 3 });
  return [
    show({ pics: ['leo', r0] }, { pics: [leo, r1], t: 'noun:a bed' }, { t: 'There|+?|noun:a bed' }, { t: thereTrain(bed, 1) },
      { pics: [leo, r2], t: 'There|?|noun:two bed<they:s>' }, { t: thereTrain(bed, 2) }),
    show({ pics: ['mia', b0] }, { pics: [mia, b1], t: 'There|+?|noun:a ball' }, { t: thereTrain(ball, 1) }, { pics: [mia, b3], t: 'There|?|noun:three ball<they:s>' }, { t: thereTrain(ball, 3) }),
    sheet({ pic: thing('rug'), rows: [{ t: thereTrain(thing('rug'), 1) }] }, { pic: { word: ball, count: 3 }, rows: [{ t: thereTrain(ball, 3) }] }),
  ];
};

const listenThere = () => shuffled(TOYS13).concat(some(TOYS13, 1)).map((x, i) => {
  const other = oneOf(TOYS13.filter(t => t !== x)), n = 2 + (i % 2), options = shuffled([[x, 1], [x, n], [other, 1], [other, n]]);
  const answer = Math.floor(Math.random() * 4), [word, count] = options[answer], text = thereText(word, count);
  return grid(`{${text}}`, options.map(([a, b]) => ({ word: a, count: b })), answer, { heard: bare(text) });
});

const sortThere = () => [0, 1].map(k => sort(
  shuffled([[1, 0], [1, 0], [1, 0], [2, 1], [3, 1], [2, 1]].map(([n, box], i) => { const x = [...FURNITURE.slice(0, 5), ...TOYS13][(i * 5 + k * 3) % 12]; return { pic: { word: x, count: n }, box, label: some13(x, n), full: thereText(x, n) }; })),
  ['it:There’s', 'they:There are']));

const lookRoom = () => Array.from({ length: 4 }, aRoom).flatMap(has => some(Object.keys(has).filter(k => has[k]), 2).map(k => flash([bedroom(has)], `${k}  →  {${thereText(thing(k), has[k])}}`)));

const buildThere = () => some([...FURNITURE, ...TOYS13], 8).map((x, i) => { const n = i % 2 ? 2 + (i % 3) : 1; return order([{ word: x, count: n }], thereTrain(x, n)); });

// "have a bed" is how Thai says it, so children often start the sentence with "Have"
const mendThere = () => {
  const l = some([...FURNITURE, ...TOYS13], 8), card1 = (x, n) => [{ word: x, count: n }];
  return shuffled([
    ...[0, 1].map(i => fix(card1(l[i], 1), `[it:There’s/they:There are]|noun:${one(l[i])}.`)),
    ...[2, 3].map(i => fix(card1(l[i], i), `[they:There are/it:There’s]|noun:${some13(l[i], i)}.`)),
    ...[4, 5].map(i => fix(card1(l[i], 1), `[it:There’s/do:Have]|noun:${one(l[i])}.`)),
    ...[6, 7].map(i => fix(card1(l[i], 3), `There|they:are|[noun:three ${many(l[i])}/noun:three ${l[i].en}].`)),
  ]);
};

// ─────────────────────────── B · Is there …? ───────────────────────────
const boxWith = x => scene(['toy-box-open'].map(() => [picture('', 'things/toy-box-open.webp'), 300, 560, 470]).concat([[x, 300, 330, 210, { cut: .8 }]]), { w: 600, h: 600 });
const CLOSED = { ...scene([[thing('toy box'), 300, 560, 400]], { w: 600, h: 600, over: '<text x="300" y="150" font-size="130" font-weight="900" text-anchor="middle" fill="#b5277a">?</text>' }) };
const learnIsThere = () => {
  const ball = thing('ball'), car = thing('car'), kite = thing('kite'), leo = 'leo', mia = { who: 'mia', mirror: true };
  const open = boxWith(ball), q = askTrain13(ball), yes = 'like:Yes,|there|it:is.', no = 'no:No,|there|no:isn’t.';
  return [
    show({ pics: [open], t: thereTrain(ball, 1) }, { t: 'There|it:is|noun:a ball.' }, { pics: [CLOSED], t: '?|there|noun:a ball' }, { t: q }),
    show({ pics: [leo, CLOSED, mia], t: [q, ''] }, { pics: [leo, open, mia], t: [q, 'like:Yes,|there|?'] }, { t: [q, yes] },
      { pics: [leo, CLOSED, mia], t: [askTrain13(car), ''] }, { pics: [leo, boxWith(kite), mia], t: [askTrain13(car), 'no:No,|there|?'] }, { t: [askTrain13(car), no] }),
    sheet({ pic: CLOSED, rows: [{ t: q }, { t: yes, mark: true }, { t: no, mark: false }] }),
  ];
};
// rooms with a question about something that is there or is not there
const roomQuestions = n => halfTrue(n).map(yes => {
  const has = aRoom();
  has.rug = has.rug || (has['toy box'] ? 0 : 1);
  const there = Object.keys(has).filter(k => has[k] === 1), not = [...['cupboard', 'rug', 'toy box'].filter(k => !has[k]), ...TOYS13.map(t => t.en).filter(k => !has[k])];
  return { has, yes, x: thing(oneOf(yes ? there : not)) };
});
const SHORT13 = ['like:Yes, there is.', 'no:No, there isn’t.'];
const yesNoRoom = () => roomQuestions(8).map(({ has, yes, x }) => quiz([bedroom(has)], `<it:Is> there ${one(x)}?  {${yes ? YES13 : NO13}}`, SHORT13, yes ? 0 : 1));

const buildIsThere = () => some([...FURNITURE, ...TOYS13], 6).flatMap((x, i) => [
  order([{ who: kids(i)[0], thumb: '❓' }, x], askTrain13(x)),
  ...(i % 2 ? [order([{ word: x, count: 1, mark: i % 4 === 1 }], i % 4 === 1 ? 'like:Yes,|there|it:is.' : 'no:No,|there|no:isn’t.', { text: `<it:Is> there ${one(x)}?` })] : []),
]);

// in, on, under: from Unit 5, now inside There's …
const WHERE13 = {
  under: x => scene([['bed', 420, 470, 380, {}], [x, 420, 520, 110]], { back: 'floor' }),
  on: x => scene([['bed', 420, 520, 380], [x, 520, 330, 170]], { back: 'floor' }),
  in: x => scene([[picture('', 'things/toy-box-open.webp'), 500, 530, 440], [x, 500, 318, 200, { cut: .8 }]], { back: 'floor' }),
};
const whereIs = () => shuffled(['in', 'on', 'under', 'in', 'on', 'under', oneOf(['in', 'on']), 'under']).map((p, i) => {
  const x = [...TOYS13, ...TOYS13][i];
  return quiz([WHERE13[p](x)], `There<it:’s> ${one(x)} {<place:${p}>} the ${p === 'in' ? 'toy box' : 'bed'}.`, ['place:in', 'place:on', 'place:under'], ['in', 'on', 'under'].indexOf(p));
});

const mendIsThere = () => {
  const l = some([...FURNITURE, ...TOYS13], 8), q = x => `<it:Is> there ${one(x)}?`;
  return shuffled([
    ...[0, 1].map(i => fix(['leo', l[i]], `[it:Is/they:Are]|there|noun:${one(l[i])}?`)),
    ...[2, 3].map(i => fix(['mia', l[i]], `[it:Is/do:Do]|there|noun:${one(l[i])}?`)),
    ...[4, 5].map(i => fix([{ word: l[i], mark: true }], 'like:Yes,|there|[it:is/do:have].', { text: q(l[i]) })),
    ...[6, 7].map(i => fix([{ word: l[i], mark: false }], 'no:No,|there|[no:isn’t/no:don’t].', { text: q(l[i]) })),
  ]);
};

const inTheBox = () => Array.from({ length: 5 }, () => {
  const o = some(TOYS13, 6), k = Math.floor(Math.random() * 6);
  return secret(o, k, { cover: CLOSED, found: boxWith(o[k]), stem: '<it:Is> there … in the box?', q: i => `<it:Is> there ${one(o[i])} in the box?`, yes: YES13, no: NO13 });
});

const HIDDEN = { big: '<what:?>', frame: true };
const remember = () => [0, 1].flatMap(() => {
  const has = { ...aRoom(), rug: 1 }, room = bedroom(has), not = shuffled([...['cupboard', 'toy box'].filter(k => !has[k]), ...TOYS13.map(t => t.en).filter(k => !has[k])]);
  const there = shuffled(Object.keys(has).filter(k => has[k] === 1));
  return [
    { ...flash([room], 'Look!  <they:1, 2, 3 … 10>'), n: 0, flow: 'steps', plain: true },
    ...shuffled([[there[0], true], [not[0], false], [there[1] || 'rug', true], [not[1], false]]).map(([k, yes]) =>
      quiz([HIDDEN], `<it:Is> there ${one(thing(k))}?\n{${yes ? YES13 : NO13}}`, SHORT13, yes ? 0 : 1, { after: [room] })),
  ];
});

// flow: steps = every press opens the next bit · listen = hear → answer · class = 3, 2, 1, show! → answer · student = pick a student → answer
const ROUNDS = {
  A: [
    { title: 'My bedroom', icon: '🛏️', flow: 'steps', make: bedroomWords, hint: 'Say it together' },
    { title: 'How many?', icon: '🔢', flow: 'class', make: howMany, hint: 'Count quietly · then everybody says it' },
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnThere, learn: true, hint: 'One finger: There’s · all fingers: There are' },
    { title: 'Listen!', icon: '👂', flow: 'listen', make: listenThere, hint: 'Listen, then everybody shows 1, 2, 3 or 4 fingers' },
    { title: 'There’s or There are?', icon: '🧺', flow: 'class', make: sortThere, hint: 'One finger or all fingers? · click the box' },
    { title: 'Look at the room', icon: '👀', flow: 'student', make: lookRoom, hint: 'Find it, count it, say the sentence' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildThere, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendThere, hint: 'Which wagon is right?' },
  ],
  B: [
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnIsThere, learn: true, hint: 'We don’t know: Is jumps to the front' },
    { title: 'Yes or no?', icon: '👍', flow: 'class', make: yesNoRoom, hint: 'Everybody shows a thumb and says the answer' },
    { title: 'Build the question', icon: '🧩', flow: 'student', make: buildIsThere, hint: 'Click the words in order' },
    { title: 'in, on, under', icon: '📦', flow: 'class', make: whereIs, hint: 'Show it with your hands, then say it' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendIsThere, hint: 'Which wagon is right?' },
    { title: 'What’s in the box?', icon: '🎁', flow: 'student', make: inTheBox, hint: 'Ask “Is there a …?” · click that toy' },
    { title: 'Remember the room', icon: '🧠', flow: 'class', make: remember, hint: 'Look for ten seconds · then it is hidden' },
  ],
};
const PARTS = {
  A: { title: [['There', 'plain'], ['’s', 'it'], [' · There ', 'plain'], ['are', 'they']], pages: 'pp. 64–65' },
  B: { title: [['Is', 'it'], [' there', 'plain'], [' …?', 'plain']], pages: 'pp. 66–67' },
};
const COVER = ['bed', 'rug', 'cupboard', 'toy box', 'pillow', 'blanket'].map(thing);
startUnit();
