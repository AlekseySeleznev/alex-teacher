// Unit 3 (Family and Friends 2, "I can ride a bike!"): can / can't, and where things are: behind, in front of, next to, between.
// The app itself is the unit kit (shared/unit-kit.js, unit-practice.js, unit-tasks.js, unit-scenes.js);
// this file is everything that belongs to Unit 3. Words and pictures: bank/units/unit-03.js.
// Places are put together on the little stage (shared/scene.js), so one dog can hide in many places. Why: docs/units-1-3.md.

const W = bankWords(3);
const wordPic = en => bankSrc(W[en].image);
const face = (who, mood) => bankSrc(`bank/images/cast-new/${who}/${mood}.png`);
const toy = name => bankSrc(`apps/heal-the-planet/images/${name}.png`);
const surprise = name => bankSrc(`bank/images/surprises/${name}.png`);
const doing = name => bankSrc(`apps/who-works-where/images/activities/${name}.jpg`);

// ── WHO CAN DO WHAT ────────────────────────────────────────────
// The child in a picture can do it, of course: keep a ✓ for them in CAN when a picture or a name changes.
const ACTS = {
  bike:       { say: 'ride a bike',     src: wordPic('ride a bike'),    who: 'sam' },
  horse:      { say: 'ride a horse',    src: wordPic('ride a horse'),   who: 'alice' },
  skate:      { say: 'skate',           src: wordPic('skate'),          who: 'ruby' },
  skateboard: { say: 'skateboard',      src: wordPic('skateboard'),     who: 'ben' },
  tennis:     { say: 'play tennis',     src: wordPic('play tennis'),    who: 'omar' },
  football:   { say: 'play football',   src: wordPic('play football'),  who: 'ben' },
  swim:       { say: 'swim',            src: doing('swimming'),         who: 'alice' },
};
// pictures of the things alone (a bike, skates …), so that "Ruby can't ride a bike" need not show Sam on it.
const alone = name => bankSrc(`bank/images/unit-03/things/${name}.webp`);
const THINGS_ALONE = { horse: bankSrc('bank/images/unit-13/horse.webp'), bike: alone('bike'), skate: alone('skate'), skateboard: alone('skateboard'),
  tennis: alone('tennis'), football: alone('football'), swim: alone('swim') };
const ACT_IDS = Object.keys(ACTS);
const CAN = {     //  bike horse skate skateboard tennis football swim
  sam:  [1, 0, 0, 1, 0, 1, 1], alice: [1, 1, 0, 0, 1, 0, 1], ruby: [0, 0, 1, 1, 0, 1, 0], ben: [1, 0, 0, 1, 0, 1, 0], omar: [0, 1, 1, 0, 1, 0, 1],
};
const KID_IDS = Object.keys(CAN);
const can = (who, act) => Boolean(CAN[who][ACT_IDS.indexOf(act)]);
const Pro = who => (FOLK[who].he ? 'He' : 'She');
const actPic = (who, act) => (ACTS[act].who !== who && THINGS_ALONE[act] || ACTS[act].src);
const actCard = (act, yes, who) => ({ src: actPic(who || ACTS[act].who, act), label: '', ...(yes === undefined ? {} : { mark: yes ? 'yes' : 'no' }) });
const personCard = who => castCard(who, FOLK[who].name);

// grown-ups who can or can't (funny pictures, the picture shows it): a new picture needs only its line here
const GROWN_CAN = [{ who: 'dad', name: 'Dad', he: true, act: 'skate', yes: false }];
const grownSrc = g => bankSrc(`bank/images/unit-03/family/${g.who}-${g.act}.webp`);

// ── WHERE THINGS ARE ───────────────────────────────────────────
const SIT = {      // who hides; many: for "Where are the ducks?"
  dog:    { src: bankSrc('bank/images/cast/dog.png?v=2'), ar: .81 },
  cat:    { src: bankSrc('bank/images/cast/cat.png'), ar: .78, many: 'cats' },
  teddy:  { src: toy('teddy'), ar: .88 },
  ball:   { src: toy('ball'), ar: 1.0, size: .72, many: 'balls' },
  frog:   { src: surprise('frog'), ar: 1.34, size: .7, many: 'frogs' },
  duck:   { src: surprise('duckling'), ar: .75, size: .9, many: 'ducks' },
  rabbit: { src: bankSrc('bank/images/pets/rabbit.png'), ar: 1.17, size: .8, many: 'rabbits' },
};
// furniture. top: where something stands on it, over: how far up "behind" looks out from (both as a part of the height)
const STAND = {
  sofa:      { src: toy('sofa'), ar: 1.56, h: 43, on: .4, behind: true },
  box:       { src: alone('box'), ar: 1.285, h: 31, on: .82, behind: true },
  'toy box': { src: alone('toy-box'), ar: .92, h: 44, lid: 26, behind: true },
  table:     { src: toy('table'), ar: 1.11, h: 43, on: .93, under: true },
  chair:     { src: alone('chair'), ar: .594, h: 52, on: .5, under: true },
};
const FLOOR = 13;
// one hiding place: prep + a thing that stands at x (between: and another one at x2)
function placeAt(prep, thing, x, hider, n = 1, side = 1, x2 = 0) {
  const s = STAND[thing], d = SIT[hider], size = (d.size || 1) * (n > 1 ? .82 : 1);
  const row = (cx, y, h, z) => ({ x: cx, y, h, w: h * d.ar * (1 + (n - 1) * .9), items: severalThings({ src: d.src, ar: d.ar, x: cx, y, h, n, z, tight: .9 }) });
  if (prep === 'behind') {      // lid: the open lid stands on the left, they look out over it, so they must fit its width
    const h = Math.min(30 * size, s.lid ? s.lid / (d.ar * (1 + (n - 1) * .9)) : 99);
    return row(x + (thing === 'sofa' ? 14 : s.lid ? -6 : 3), FLOOR + s.h - h * .42, h, 1);
  }
  if (prep === 'in front of') return row(x, 3, 25 * size, 6);
  if (prep === 'on') return row(x, FLOOR + s.h * s.on, 24 * size, 4);
  if (prep === 'under') return row(x, FLOOR + 1, (thing === 'chair' ? 17 : 25) * size, 2);
  const h = 28 * size;
  if (prep === 'between') return row((x + x2) / 2, FLOOR - 2, h, 4);
  return row(x + side * (s.ar * s.h / 2 + h * d.ar * (1 + (n - 1) * .9) / 2 + 4), FLOOR - 1, h, 4);
}
// rooms with four places each. "between" is never beside a "next to": both would be true there
const ROOM_SETS = {
  sofa:   { things: [['sofa', 66]], places: [['behind', 'sofa'], ['on', 'sofa'], ['next to', 'sofa', 1], ['in front of', 'sofa']] },
  table:  { things: [['table', 74], ['chair', 134]], places: [['on', 'table'], ['under', 'table'], ['next to', 'table', -1], ['on', 'chair']] },
  boxes:  { things: [['box', 32], ['toy box', 126]], places: [['behind', 'box'], ['between', 'box'], ['in front of', 'toy box'], ['behind', 'toy box']] },
  sitting: { things: [['sofa', 48], ['box', 134]], places: [['behind', 'sofa'], ['between', 'sofa'], ['on', 'box'], ['on', 'sofa']] },
};
const xOf = (set, thing) => ROOM_SETS[set].things.find(t => t[0] === thing)[1];
const roomItems = set => ROOM_SETS[set].things.map(([thing, x]) => ({ src: STAND[thing].src, x, y: FLOOR, h: STAND[thing].h, z: 3 }));
const placeIn = (set, k, hider, n) => {
  const [prep, thing, side] = ROOM_SETS[set].places[k], other = ROOM_SETS[set].things[1];
  return placeAt(prep, thing, xOf(set, thing), hider, n, side, other && other[1]);
};
const roomScene = (set, k, hider, n) => ({ room: 'home', items: [...roomItems(set), ...placeIn(set, k, hider, n).items] });
const thingsOf = set => ROOM_SETS[set].things.map(t => t[0]);
// "the sofa", between: "the sofa and the box"
const whatOf = (set, k) => (ROOM_SETS[set].places[k][0] === 'between' ? thingsOf(set).map(t => `the ${t}`).join(' and ') : `the ${ROOM_SETS[set].places[k][1]}`);
const prepOf = (set, k) => ROOM_SETS[set].places[k][0];
const whereOf = (set, k) => `${prepOf(set, k)} ${whatOf(set, k)}`;
const SET_IDS = Object.keys(ROOM_SETS), HIDERS = Object.keys(SIT), MANY = HIDERS.filter(h => SIT[h].many);
const PREPS = ['behind', 'in front of', 'next to', 'between', 'on', 'under'];
const wrongPreps = prep => shuffle(PREPS.filter(p => p !== prep && !(prep === 'between' && p === 'next to') && !(prep === 'next to' && p === 'between'))).slice(0, 2);
const sceneCard = scene => ({ scene, label: '' });
const anyRoom = key => { const set = draw(`u3-set-${key}`, SET_IDS); return [set, Math.floor(Math.random() * 4)]; };

// ── THE UNIT ───────────────────────────────────────────────────
const ACT_WORDS = ['ride a bike', 'ride a horse', 'skate', 'skateboard', 'play tennis', 'play football'], WHERE_WORDS = ['behind', 'in front of', 'next to', 'between'];
const WORD_PICS = Object.fromEntries([...ACT_WORDS, ...WHERE_WORDS].map(w => [w, wordPic(w)]));
const UNIT = {
  number: 3,
  title: 'I can ride a bike!',
  key: 'unit3',                    // the start of every localStorage key: never change it
  quizTitle: 'I can quiz',
  cover: ['ride a bike', 'ride a horse', 'play tennis', 'behind'].map(wordPic),
  pictures: () => [...Object.values(WORD_PICS), ...Object.values(ACTS).map(a => a.src), ...Object.values(SIT).map(s => s.src), ...Object.values(STAND).map(s => s.src), ...KID_IDS.map(id => castCard(id).src), ...GROWN_CAN.map(grownSrc)],
  words: {
    acts:  { name: 'I can …', columns: 3, list: () => ACT_WORDS.map(w => ({ picture: wordPic(w), name: w })) },
    where: { name: 'Where is it?', columns: 2, list: () => WHERE_WORDS.map(w => ({ picture: wordPic(w), name: w })) },
  },
};

// ── THE DIALOGUES ──────────────────────────────────────────────
const TALKS = {
  can: {
    name: 'Can you ride a bike?',
    picture: { src: wordPic('ride a bike') },
    deal() {
      const [a, b, ...rest] = shuffle(ACT_IDS);
      return { a, b, three: rest.slice(0, 3) };
    },
    steps({ a, b, three }) {
      return [
        { say: [line(0, `Can you ${ACTS[a].say}?`), line(1, 'Yes, I ___.')], cards: [actCard(a, true)], act: ['🙂', 'Nod your head!'] },
        { say: [line(0, `Can you ${ACTS[b].say}?`), line(1, 'No, I ___.')], cards: [actCard(b, false)], act: ['🙅', 'Shake your head!'] },
        { say: [line(0, 'What can you do?'), line(1, 'I can ___!', 'good')], cards: three.map(x => ({ src: ACTS[x].src, label: ACTS[x].say })), act: ['🎭', 'Show it!'] },
      ];
    },
  },
  where: {
    name: 'Where’s my teddy?',
    picture: { src: toy('teddy') },
    deal() {
      const set = draw('u3-talk-set', SET_IDS), [k, a] = shuffle([0, 1, 2, 3]);
      return { set, k, a, it: pickOne(['teddy', 'ball']) };
    },
    steps({ set, k, a, it }) {
      const empty = sceneCard({ room: 'home', items: roomItems(set) });
      return [
        { say: [line(0, `Where’s my ${it}?`), line(1, `Is it ${whereOf(set, a)}?`)], cards: [empty], act: ['🤔', 'Think…'] },
        { say: [line(0, 'No, it isn’t.'), line(1, 'Look! Here it is!')], cards: [sceneCard(roomScene(set, k, it))], act: ['👉', 'Point!'], surprise: true },
        { say: [line(0, 'Where is it?'), line(1, `It’s ___ ${whatOf(set, k)}.`)], cards: [sceneCard(roomScene(set, k, it))], act: ['👀', 'Look!'] },
      ];
    },
  },
  help: {
    name: 'I can help you!',
    picture: { src: wordPic('skate') },
    deal: () => ({ a: draw('u3-help', ['bike', 'skate', 'skateboard', 'tennis', 'football', 'swim']) }),
    steps({ a }) {
      return [
        { say: [line(0, `Can you ${ACTS[a].say}?`), line(1, 'No, I ___.')], cards: [actCard(a, false)], act: ['🙅', 'Shake your head!'] },
        { say: [line(0, `I can ${ACTS[a].say}. I can help you!`), line(1, 'Oh, thank you!')], cards: [actCard(a)], act: ['🤝', 'Help your partner!'] },
        { say: [line(0, `Can you ${ACTS[a].say} now?`), line(1, 'Yes, I ___! Look at me!', 'good')], cards: [actCard(a, true)], act: ['🎭', 'Show it!'] },
      ];
    },
  },
};

// ── PRACTICE: can / can't ──────────────────────────────────────
const canText = (who, act) => `${FOLK[who].name} ${can(who, act) ? 'can' : 'can’t'} ${ACTS[act].say}.`;
const canItem = (who, act) => chooseItem({ cards: [personCard(who), actCard(act, can(who, act), who)], lines: [`${FOLK[who].name} ___ ${ACTS[act].say}.`], ...yesNo(can(who, act), 'can', 'can’t'), say: canText(who, act) });
// "Can Ruby skate?" "Yes, she can." and to the child on the stage: "Can you skate?" "Yes, I can."
function canAsk(who, act) {
  const p = Pro(who).toLowerCase(), other = p === 'he' ? 'she' : 'he', yes = can(who, act);
  const choices = [`Yes, ${p} can.`, `No, ${p} can’t.`, yes ? `Yes, ${other} can.` : `No, ${other} can’t.`];
  return chooseItem({ cards: [personCard(who), actCard(act, yes, who)], lines: [`Can ${FOLK[who].name} ${ACTS[act].say}? ___`], choices, answer: yes ? 0 : 1, say: `Can ${FOLK[who].name} ${ACTS[act].say}? ${choices[yes ? 0 : 1]}` });
}
function grownAsk(g = pickOne(GROWN_CAN)) {
  const p = g.he ? 'he' : 'she', other = g.he ? 'she' : 'he', q = `Can ${g.name} ${ACTS[g.act].say}?`;
  const choices = [`Yes, ${p} can.`, `No, ${p} can’t.`, g.yes ? `Yes, ${other} can.` : `No, ${other} can’t.`], answer = g.yes ? 0 : 1;
  return chooseItem({ cards: [{ src: grownSrc(g), label: '' }], lines: [`${q} ___`], choices, answer, say: `${q} ${choices[answer]}` });
}
function canYou(who, act) {
  const yes = can(who, act);
  return chooseItem({ cards: [actCard(act, yes, who)], lines: [`Can you ${ACTS[act].say}?`, '___'], ...yesNo(yes, 'Yes, I can.', 'No, I can’t.'), talk: who, say: `Can you ${ACTS[act].say}? ${yes ? 'Yes, I can.' : 'No, I can’t.'}` });
}
// a pair (who, act) with the answer yes or no; the child in the picture for yes where there is one
const PAIRS = KID_IDS.flatMap(who => ACT_IDS.map(act => ({ who, act, yes: can(who, act) }))).filter(p => !p.yes || ACTS[p.act].who === p.who);
const somePairs = (yes, n) => varied(PAIRS.filter(p => p.yes === yes), n, p => [p.act, p.who]);

// can or can't, only heard: the picture with ✓ or ✗
function hearCan(act, yes, who = 'I') {
  const other = pickOne(ACT_IDS.filter(a => a !== act)), all = shuffle([[act, true], [act, false], [other, yes]]);
  return listenItem({ say: `${who} ${yes ? 'can' : 'can’t'} ${ACTS[act].say}.`, ask: 'Listen! Yes or no?', pictures: true, choices: all.map(([a, y]) => actCard(a, y)), answer: all.findIndex(([a, y]) => a === act && y === yes) });
}

// a table of who can do what: read it to find the child, or to answer
function whoTable(acts, people) {
  return { people: people.map(id => ({ name: FOLK[id].name, src: KIT_CAST + id + '.png' })), acts: acts.map(a => ({ src: ACTS[a].src, label: ACTS[a].say })), can: people.map(id => acts.map(a => can(id, a))) };
}
function gridRound(kind, n = 4) {
  for (let guard = 0; guard < 200; guard++) {
    const people = shuffle(KID_IDS).slice(0, n), acts = shuffle(ACT_IDS).slice(0, 4), row = Math.floor(Math.random() * n), who = people[row];
    const cells = shuffle([0, 1, 2, 3]).slice(0, 2), [x, y] = cells, sign = k => (can(who, acts[k]) ? 'can' : 'can’t');
    const same = people.filter(p => cells.every(k => can(p, acts[k]) === can(who, acts[k])));
    if (kind === 'who' && same.length === 1 && can(who, acts[x])) {
      return gridItem({ ...whoTable(acts, people), row, cells, lines: [`I can ${ACTS[acts[x]].say}. I ${sign(y)} ${ACTS[acts[y]].say}. Who am I? ___`],
        choices: people.map(p => FOLK[p].name), answer: row, fill: `I’m ${FOLK[who].name}!`, say: `I can ${ACTS[acts[x]].say}. I ${sign(y)} ${ACTS[acts[y]].say}. I’m ${FOLK[who].name}!` });
    }
    if (kind === 'can') {
      const p = Pro(who).toLowerCase(), yes = can(who, acts[x]), a = `Yes, ${p} can.`, b = `No, ${p} can’t.`;
      return gridItem({ ...whoTable(acts, people), row, cells: [x], lines: [`Can ${FOLK[who].name} ${ACTS[acts[x]].say}? ___`], ...yesNo(yes, a, b), say: `Can ${FOLK[who].name} ${ACTS[acts[x]].say}? ${yes ? a : b}` });
    }
  }
  return gridRound('can', n);
}

// animals: things everybody knows, and silly ones
const ANIMALS = [['frog', surprise('frog'), ['jump', 'swim'], ['fly', 'ride a bike']], ['fish', bankSrc('bank/images/pets/goldfish.png'), ['swim'], ['skate', 'climb a tree']],
  ['horse', bankSrc('bank/images/unit-13/horse.webp'), ['run', 'jump'], ['fly', 'skateboard']], ['bird', surprise('bird-1'), ['fly', 'sing'], ['play tennis', 'cook']],
  ['snail', surprise('snail'), ['climb'], ['run', 'jump', 'play football']], ['cat', surprise('cat-walk'), ['run', 'climb a tree'], ['cook', 'ride a horse']],
  ['rabbit', bankSrc('bank/images/pets/rabbit.png'), ['run', 'jump'], ['fly', 'draw']], ['duck', surprise('duckling'), ['swim'], ['play football', 'ride a bike']],
  ['cow', bankSrc('bank/images/unit-13/cow.webp'), ['run'], ['climb a tree', 'dance', 'fly']]];
function animalItem([name, src, yes, no], good, verb = pickOne(good ? yes : no)) {
  const a = 'Yes, it can.', b = 'No, it can’t.';
  return chooseItem({ cards: [{ src, label: '' }], lines: [`Can a ${name} ${verb}?`, '___'], ...yesNo(good, a, b), talk: 'friends', say: `Can a ${name} ${verb}? ${good ? a : b}` });
}
const animal = name => ANIMALS.find(a => a[0] === name);

const surveyAct = a => surveyItem({ q: `Can you ${ACTS[a].say}?`, src: ACTS[a].src, one: `{n} child can ${ACTS[a].say}.`, many: `{n} children can ${ACTS[a].say}.`, short: ACTS[a].say });
const surveyRound = acts => [...acts.map(surveyAct), chartItem('What can we do?')];

// ── PRACTICE: where is it? ─────────────────────────────────────
function whereItem(set, k, hider) {
  const prep = prepOf(set, k);
  return sceneItem({ scene: roomScene(set, k, hider), lines: [`The ${hider} is ___ ${whatOf(set, k)}.`], ...among(prep, wrongPreps(prep)), say: `The ${hider} is ${whereOf(set, k)}.` });
}
// one or some: "Where are the ducks?" "They're …"
function whereAsk(set, k, hider, many) {
  const q = many ? `Where are the ${SIT[hider].many}?` : `Where’s the ${hider}?`;
  return sceneItem({ scene: roomScene(set, k, hider, many ? 2 : 1), lines: [`${q} ___ ${whereOf(set, k)}.`], ...yesNo(!many, 'It’s', 'They’re'), say: `${q} ${many ? 'They’re' : 'It’s'} ${whereOf(set, k)}.` });
}
function isItItem(set, k, hider, yes) {
  const asked = yes ? k : pickOne([0, 1, 2, 3].filter(x => x !== k)), a = 'Yes, it is.', b = 'No, it isn’t.', q = `Is the ${hider} ${whereOf(set, asked)}?`;
  return sceneItem({ scene: roomScene(set, k, hider), lines: [`${q} ___`], ...yesNo(yes, a, b), say: `${q} ${yes ? a : `${b} It’s ${whereOf(set, k)}.`}` });
}
// the sentence → the place: four numbered places, the animal comes when the place is right
function showPlace(set, k, hider, heard) {
  const spots = [0, 1, 2, 3].map(i => {
    const p = placeIn(set, i, hider), back = prepOf(set, i) === 'behind';       // behind: only the upper half looks out
    return { x: p.x, y: p.y, w: Math.max(18, p.w), h: Math.max(back ? 29 : 16, p.h), back };
  });
  const say = `The ${hider} is ${whereOf(set, k)}.`;
  return spotItem({ scene: { room: 'home', items: roomItems(set) }, spots, answer: k, after: { items: placeIn(set, k, hider).items }, heard, ask: `Where’s the ${hider}? Listen!`, say });
}
function hideItem(set, k, hider) {
  const places = [0, 1, 2, 3].map(i => { const p = placeIn(set, i, hider), back = prepOf(set, i) === 'behind', top = FLOOR + STAND[ROOM_SETS[set].places[i][1]].h;
    return { x: p.x, y: back ? top - 4 : p.y + p.h / 2 - 7, back, name: whereOf(set, i) }; });
  return secretItem({ seconds: 5, word: `The ${hider} is hiding!`, peek: { scene: roomScene(set, k, hider) }, room: { room: 'home', items: roomItems(set) }, places, answer: k,
    ask: 'Is it ___?', right: whereOf(set, k), answers: ['Yes, it is!', 'No, it isn’t.'], hints: PREPS, say: `Is it ${whereOf(set, k)}? Yes, it is! The ${hider} is ${whereOf(set, k)}.` });
}
// everybody puts their own things there
const pic = { book: toy('book'), bag: toy('bag'), chair: alone('chair'), table: toy('table'), case: bankSrc('bank/images/unit-01/cut/pencil-case.png') };
const put = (src, x, y, h, z = 3) => ({ src, x, y, h, z });
const PUT = [
  ['Put your pencil case on your head!', [put(face('sam', 'sam'), 80, 4, 66), put(pic.case, 82, 68, 13, 5)]],
  ['Put your book under your chair!', [put(pic.chair, 80, 10, 64), put(pic.book, 80, 11, 20, 2)]],
  ['Put your bag on your table!', [put(pic.table, 80, 6, 48), put(pic.bag, 80, 51, 32, 4)]],
  ['Put your pencil case between two books!', [put(pic.book, 38, 12, 40), put(pic.case, 80, 12, 22), put(pic.book, 122, 12, 40)]],
  ['Put your book behind your bag!', [put(pic.bag, 80, 8, 48), put(pic.book, 92, 26, 44, 1)]],
  ['Put your pencil case in front of your bag!', [put(pic.bag, 80, 18, 50), put(pic.case, 80, 4, 21, 5)]],
  ['Put your book next to your bag!', [put(pic.bag, 62, 10, 48), put(pic.book, 110, 10, 38)]],
  ['Stand behind your chair!', [put(face('sam', 'sam'), 84, 12, 68, 1), put(pic.chair, 80, 4, 50)]],
  ['Stand next to your friend!', [put(face('sam', 'sam'), 62, 6, 68), put(face('alice', 'alice'), 96, 6, 64)]],
];
const putItem = ([text, items]) => doItem({ cue: 'Everybody! Do it with your things!', line: text, card: sceneCard({ room: 'class', items }), say: text });

// ── words, sounds ──────────────────────────────────────────────
const word = (w, way) => wordItem(w, WORD_PICS, way, W[w] && WHERE_WORDS.includes(w) ? `The dog is ___ the box${w === 'between' ? 'es' : ''}.` : 'I can ___.',
  shuffle((WHERE_WORDS.includes(w) ? WHERE_WORDS : ACT_WORDS).filter(x => x !== w && !(w === 'between' && x === 'next to') && !(w === 'next to' && x === 'between'))).slice(0, 2));
// the letter in the middle: a picture and three vowels
const CVC = [['cat', bankSrc('bank/images/cast/cat.png')], ['dog', bankSrc('bank/images/cast/dog.png?v=2')], ['bag', toy('bag')], ['box', alone('box')], ['peg', bankSrc('bank/images/unit-01/peg.webp')],
  ['sun', bankSrc('apps/unit-10-talk/images/weather/sunny.jpg')], ['fish', bankSrc('bank/images/pets/goldfish.png')], ['hat', bankSrc('apps/unit-10-talk/images/clothes/woolly-hat.webp')], ['duck', surprise('duckling')], ['cap', bankSrc('apps/unit-11-wear/images/clothes/cap.webp')],
  ...['van', 'bed', 'pen', 'bin', 'fig', 'mop', 'bus', 'jug', 'rug'].map(w => [w, bankSrc(`bank/images/sounds/${w}.webp`)])];
const cvc = w => vowelItem(CVC.find(x => x[0] === w));
const VOWELS = ['a', 'e', 'i', 'o', 'u'], MIX = { a: ['e', 'u'], e: ['i', 'a'], i: ['e', 'u'], o: ['u', 'a'], u: ['a', 'o'] };
function vowelItem([w, src]) {
  const v = [...w].find(c => VOWELS.includes(c));
  return chooseItem({ cards: [{ src, label: '' }], lines: [inWord(w.replace(v, '___'))], ...among(v, MIX[v]), say: w });
}
const VOWEL_PAIRS = [['bag', 'big'], ['cap', 'cup'], ['hat', 'hot'], ['pen', 'pin'], ['bed', 'bad'], ['dog', 'dig'], ['bus', 'boss'], ['bug', 'bag'], ['pet', 'pot'], ['log', 'leg']];
const RHYMES = [['cat', 'hat'], ['van', 'man'], ['peg', 'leg'], ['bed', 'red'], ['big', 'fig'], ['bin', 'tin'], ['dog', 'log'], ['mop', 'shop'], ['jug', 'rug'], ['bus', 'us']];
// the wrong words begin like the first one: the end of the word has to be heard
const rhymeItem = ([a, b], others) => sameItem(a, b, others || shuffle(RHYMES.filter(r => r[0] !== a && r[1].slice(-2) !== b.slice(-2)).map(r => r[1])).slice(0, 2));
const vowelsBook = () => [cvc('van'), cvc('peg'), hearItem('big', 'bag'), rhymeItem(RHYMES[0], ['hot', 'hen']), cvc('mop'), hearItem('cup', 'cap'), rhymeItem(RHYMES[8], ['rag', 'red']), cvc('bin')];
const makeVowels = () => shuffle([...shuffle(CVC).slice(0, 4).map(vowelItem), ...shuffle(VOWEL_PAIRS).slice(0, 2).map(p => hearItem(...shuffle(p))), ...shuffle(RHYMES).slice(0, 2).map(r => rhymeItem(r))]);

// a or an: the sound that comes next
const AN = [['apple', toy('apple')], ['umbrella', bankSrc('apps/unit-10-talk/images/things/umbrella.jpg')], ['owl', bankSrc('apps/who-am-i/images/characters/owl.png')], ['orange ball'], ['elephant'], ['egg'], ['ice cream']];
const AAN = [['ball', toy('ball')], ['teddy', toy('teddy')], ['kite', surprise('kite')], ['horse', bankSrc('bank/images/unit-13/horse.webp')], ['robot', bankSrc('bank/images/cast-new/robot/robot.png')], ['red apple', null], ['big umbrella', null]];
const anItem = ([w, src], an) => chooseItem({ cards: src ? [{ src, label: '' }] : [], lines: [`This is ___ ${w}.`], ...yesNo(!an, 'a', 'an'), say: `This is ${an ? 'an' : 'a'} ${w}.` });

// ── order, fix, listen, read, write ────────────────────────────
const ORDERS = {
  can: (p = pickOne(PAIRS.filter(x => x.yes))) => orderItem(`${Pro(p.who)} can ${ACTS[p.act].say} .`, actCard(p.act)),
  cant: (p = pickOne(PAIRS.filter(x => !x.yes))) => orderItem(`${FOLK[p.who].name} can’t ${ACTS[p.act].say} .`, actCard(p.act, false, p.who)),
  ask: (p = pickOne(PAIRS.filter(x => x.yes))) => orderItem(`Can ${Pro(p.who).toLowerCase()} ${ACTS[p.act].say} ?`, actCard(p.act)),
  where: ([set, k] = anyRoom('order'), h = pickOne(HIDERS)) => orderItem(`The ${h} is ${whereOf(set, k)} .`, sceneCard(roomScene(set, k, h))),
  q: ([set, k] = anyRoom('order'), h = pickOne(HIDERS)) => orderItem(`Where is the ${h} ?`, sceneCard(roomScene(set, k, h))),
  they: ([set, k] = anyRoom('order'), h = pickOne(MANY)) => orderItem(`They are ${whereOf(set, k)} .`, sceneCard(roomScene(set, k, h, 2))),
};
const FIXES = {
  cans: (p = pickOne(PAIRS.filter(x => x.yes))) => fixItem(`${FOLK[p.who].name} *cans* ${ACTS[p.act].say}.`, 'can', actCard(p.act)),
  rides: (act = pickOne(['bike', 'horse'])) => fixItem(`${Pro(ACTS[act].who)} can *rides* a ${act}.`, 'ride', actCard(act)),
  plays: (act = pickOne(['tennis', 'football'])) => fixItem(`Can he *plays* ${act}?`, 'play', actCard(act)),
  cant: (p = pickOne(PAIRS.filter(x => !x.yes))) => fixItem(`${FOLK[p.who].name} *can* ${ACTS[p.act].say}.`, 'can’t', actCard(p.act, false, p.who)),
  prep: ([set, k] = anyRoom('fix'), h = pickOne(HIDERS)) => {
    const one = PREPS.filter(p => !p.includes(' ')), prep = prepOf(set, k), at = prep.includes(' ') ? 0 : k;      // one word is changed, so a one-word place
    return fixItem(`The ${h} is *${pickOne(one.filter(p => p !== prepOf(set, at) && p !== 'between'))}* ${whatOf(set, at)}.`, prepOf(set, at), sceneCard(roomScene(set, at, h)));
  },
  are: ([set, k] = anyRoom('fix'), h = pickOne(MANY)) => fixItem(`The ${SIT[h].many} *is* ${whereOf(set, k)}.`, 'are', sceneCard(roomScene(set, k, h, 2))),
  ok: (p = pickOne(PAIRS.filter(x => !x.yes))) => fixItem(`${FOLK[p.who].name} can’t ${ACTS[p.act].say}.`, null, actCard(p.act, false, p.who)),
  fine: ([set, k] = anyRoom('fix'), h = pickOne(HIDERS)) => fixItem(`The ${h} is ${whereOf(set, k)}.`, null, sceneCard(roomScene(set, k, h))),
};
// the same dog in three places
function hearWhere(set, k, hider) {
  const all = shuffle([k, ...shuffle([0, 1, 2, 3].filter(x => x !== k)).slice(0, 2)]);
  return listenItem({ say: `The ${hider} is ${whereOf(set, k)}.`, pictures: true, choices: all.map(i => ({ ...sceneCard({ ...roomScene(set, i, hider), w: set === 'sofa' ? 132 : 160 }), src: `place ${i}` })), answer: all.indexOf(k) });
}
const hearReply = (set, k, hider) => listenItem({ say: `Where’s the ${hider}?`, ask: 'Listen to the question!', cards: [sceneCard(roomScene(set, k, hider))],
  ...among(`It’s ${whereOf(set, k)}.`, [`They’re ${whereOf(set, k)}.`, 'Yes, it is.']) });
const makeListen = () => shuffle([...shuffle(SET_IDS).slice(0, 3).map(s => hearWhere(s, Math.floor(Math.random() * 4), pickOne(HIDERS))), hearReply(...anyRoom('reply'), pickOne(HIDERS)),
  ...shuffle([true, false]).map(y => hearCan(pickOne(ACT_IDS), y, pickOne(['She', 'He', 'They'])))]);

const PARK = { title: 'At the park', picture: ACTS.skateboard.src, lines: [
  'It’s sunny and we’re at the park.', 'Look at Ben! He can skateboard. He’s very good!', 'Ruby can skate, but she can’t ride a horse.', 'I can ride a bike, but I can’t skate.',
  'Where’s our dog, Biscuit? He isn’t next to me.', 'He isn’t behind the tree. Oh, look!', 'He’s between Ben and Ruby. He’s on a skateboard!'], by: 'Sam' };
const ROBOT = { title: 'My robot', picture: bankSrc('bank/images/cast-new/robot/robot.png'), lines: [
  'This is Beep. He’s my robot.', 'Beep can run and he can sing.', 'He can’t swim! He doesn’t like water.', 'He can play football, but he can’t play tennis.',
  'At night Beep is in front of my bed.', 'My shoes are next to him and my bag is behind him.', 'Can he do my homework? No, he can’t!'], by: 'Alice' };
const readBook = () => [
  readItem(PARK, 'Who can skateboard?', ['Ruby', 'Ben', 'Sam'], 1, 1),
  readItem(PARK, 'Can Ruby ride a horse?', ['Yes, she can.', 'No, she can’t.'], 1, 2),
  readItem(PARK, 'What can Sam do?', ['He can skate.', 'He can ride a horse.', 'He can ride a bike.'], 2, 3),
  readItem(PARK, 'Is Biscuit behind the tree?', ['Yes, he is.', 'No, he isn’t.'], 1, 5),
  readItem(PARK, 'Where is Biscuit?', ['next to Sam', 'between Ben and Ruby', 'in front of the tree'], 1, 6),
];
const readMore = () => [
  readItem(ROBOT, 'What can Beep do?', ['He can swim.', 'He can sing.', 'He can play tennis.'], 1, 1),
  readItem(ROBOT, 'Can Beep swim?', ['Yes, he can.', 'No, he can’t.'], 1, 2),
  readItem(ROBOT, 'Where is Beep at night?', ['on the bed', 'under the bed', 'in front of the bed'], 2, 4),
  readItem(ROBOT, 'What is behind Beep?', ['Alice’s shoes', 'Alice’s bag', 'Alice’s bed'], 1, 5),
  readItem(ROBOT, 'Can Beep do Alice’s homework?', ['Yes, he can.', 'No, he can’t.'], 1, 6),
];
const CAN_WORDS = ['swim', 'run', 'skate', 'ride a bike', 'ride a horse', 'play football', 'play tennis', 'sing', 'cook'];
const WRITE = [{ title: 'I can!', lines: ['My name is ___.', 'I can ___ and I can ___.', 'I can’t ___.', 'My friend can ___.'], words: CAN_WORDS,
  model: ['My name is Alice.', 'I can swim and I can ride a horse.', 'I can’t skate.', 'My friend can play tennis.'] }];
const WRITE_MORE = [{ title: 'My things', lines: ['This is a ___.', 'My bag is ___ my chair.', 'My ___ is ___ my book.', 'I’m ___ my friends.'], words: ['pencil', 'ruler', 'umbrella', ...PREPS],
  model: ['This is a ruler.', 'My bag is behind my chair.', 'My pencil is next to my book.', 'I’m between my friends.'] }];

const T1 = 'Words & sounds', T2 = 'can / can’t', T3 = 'Where is it?', T4 = 'Read & write';
const EXERCISES = {
  words: { tab: T1, name: 'Words', picture: { src: wordPic('ride a horse') },
    book: () => ['ride a bike', 'skate', 'behind', 'play tennis', 'next to', 'ride a horse', 'in front of', 'between'].map(w => word(w, 'word')),
    make: () => shuffle(Object.keys(WORD_PICS)).slice(0, 8).map((w, k) => word(w, ['hear', 'word', 'picture'][k % 3])) },
  vowels: { tab: T1, name: 'Sounds: a e i o u', picture: { src: bankSrc('bank/images/cast/cat.png') }, book: vowelsBook, make: makeVowels },
  remember: { tab: T1, ...rememberWords(3, [1, 2, 3]) },
  an: { tab: T1, name: 'a / an', picture: { src: toy('apple') },
    book: () => [anItem(AN[0], true), anItem(AAN[0], false), anItem(AN[2], true), anItem(AN[1], true), anItem(AAN[4], false), anItem(AN[5], true), anItem(AAN[2], false)],
    make: () => shuffle([...shuffle(AN).slice(0, 4).map(x => anItem(x, true)), ...shuffle(AAN).slice(0, 3).map(x => anItem(x, false))]) },
  can: { tab: T2, name: 'can or can’t?', picture: { src: wordPic('skate') },
    book: () => [canItem('sam', 'bike'), canItem('ruby', 'horse'), canItem('omar', 'tennis'), canItem('ben', 'swim'), canItem('alice', 'skateboard'), canItem('ruby', 'skate'), canItem('sam', 'skate')],
    make: () => shuffle([...somePairs(true, 3), ...somePairs(false, 4)]).map(p => canItem(p.who, p.act)) },
  ask: { tab: T2, name: 'Can you? Can she?', picture: { src: wordPic('play tennis') },
    book: () => [canYou('alice', 'horse'), canYou('sam', 'skate'), canAsk('ruby', 'skate'), canAsk('ben', 'tennis'), canYou('omar', 'football'), grownAsk(GROWN_CAN[0]), canAsk('omar', 'tennis')],
    make: () => shuffle([...somePairs(true, 2), ...somePairs(false, 1)].map(p => canAsk(p.who, p.act)).concat(grownAsk(), [...somePairs(true, 1), ...somePairs(false, 2)].map(p => canYou(p.who, p.act)))) },
  hear: { tab: T2, name: 'Listen: can or can’t?', picture: { src: face('alice', 'listening') },
    book: () => [hearCan('swim', true), hearCan('skate', false), hearCan('football', false), hearCan('horse', true), hearCan('bike', false), hearCan('tennis', true)],
    make: () => shuffle([true, false, true, false, Math.random() < .5, Math.random() < .5]).map(y => hearCan(draw('u3-hear', ACT_IDS), y, pickOne(['I', 'We', 'They']))) },
  who: { tab: T2, name: 'Who am I?', picture: { src: KIT_CAST + 'ruby.png' }, book: () => ['who', 'can', 'who', 'can', 'who'].map(k => gridRound(k, 3)), make: () => shuffle(['who', 'who', 'who', 'can', 'can', 'who']).map(k => gridRound(k)) },
  animals: { tab: T2, name: 'Can a fish skate?', picture: { src: bankSrc('bank/images/pets/goldfish.png') },
    book: () => [animalItem(animal('fish'), true, 'swim'), animalItem(animal('fish'), false, 'skate'), animalItem(animal('frog'), true, 'jump'), animalItem(animal('snail'), false, 'run'), animalItem(animal('bird'), true, 'fly'), animalItem(animal('duck'), false, 'ride a bike'), animalItem(animal('cat'), true, 'climb a tree')],
    make: () => shuffle(ANIMALS).slice(0, 7).map((a, k) => animalItem(a, k % 2 === 0)) },
  survey: { tab: T2, name: 'What can we do?', picture: { src: wordPic('play football') }, book: () => surveyRound(['bike', 'swim', 'football', 'skate']), make: () => surveyRound(shuffle(ACT_IDS).slice(0, 4)) },
  where: { tab: T3, name: 'Where is it?', picture: { src: wordPic('behind') },
    book: () => [whereItem('sofa', 0, 'dog'), whereItem('sofa', 3, 'cat'), whereItem('sofa', 2, 'teddy'), whereItem('boxes', 1, 'rabbit'), whereItem('table', 1, 'dog'), whereItem('sitting', 1, 'duck'), whereItem('table', 0, 'cat')],
    make: () => shuffle([...SET_IDS, ...shuffle(SET_IDS).slice(0, 3)]).map(s => whereItem(s, Math.floor(Math.random() * 4), draw('u3-hider', HIDERS))) },
  place: { tab: T3, name: 'Which place?', picture: { src: wordPic('in front of') },
    book: () => [showPlace('sofa', 2, 'cat'), showPlace('sofa', 0, 'dog'), showPlace('boxes', 1, 'rabbit'), showPlace('table', 1, 'ball'), showPlace('boxes', 2, 'frog'), showPlace('sitting', 0, 'teddy')],
    make: () => shuffle([...SET_IDS, ...shuffle(SET_IDS).slice(0, 2)]).map(s => showPlace(s, Math.floor(Math.random() * 4), draw('u3-hider', HIDERS), true)) },
  its: { tab: T3, name: 'Where are the ducks?', picture: { src: surprise('duckling') },
    book: () => [whereAsk('sofa', 3, 'ball', false), whereAsk('sofa', 3, 'duck', true), isItItem('table', 1, 'dog', true), whereAsk('boxes', 0, 'cat', true), isItItem('sofa', 0, 'teddy', false), whereAsk('sitting', 2, 'rabbit', false)],
    make: () => shuffle([...[true, true, false].map(m => whereAsk(...anyRoom('ask'), m ? pickOne(MANY) : pickOne(HIDERS), m)), ...[true, false, false].map(y => isItItem(...anyRoom('is'), pickOne(HIDERS), y))]) },
  hide: { tab: T3, name: 'Hide and seek', picture: { src: bankSrc('bank/images/cast/dog.png?v=2') }, book: () => [hideItem('sofa', 0, 'dog'), hideItem('boxes', 1, 'cat'), hideItem('table', 1, 'rabbit'), hideItem('sitting', 2, 'frog')],
    make: () => shuffle(SET_IDS).map(s => hideItem(s, Math.floor(Math.random() * 4), draw('u3-hide', HIDERS))) },
  put: { tab: T3, name: 'Put it there!', picture: { src: bankSrc('bank/images/unit-01/pencil-case.webp') }, book: () => PUT.slice(0, 6).map(putItem), make: () => shuffle(PUT).slice(0, 6).map(putItem) },
  order: { tab: T4, name: 'Order the words', picture: { src: wordPic('play football') },
    book: () => [ORDERS.can({ who: 'alice', act: 'horse' }), ORDERS.cant({ who: 'ben', act: 'swim' }), ORDERS.ask({ who: 'ruby', act: 'skate' }), ORDERS.where(['sofa', 0], 'dog'), ORDERS.q(['table', 1], 'cat')],
    make: () => shuffle(Object.values(ORDERS).map(f => f())) },
  fix: { tab: T4, name: 'Find the mistake', picture: { src: wordPic('next to') },
    book: () => [FIXES.cans({ who: 'omar', act: 'tennis' }), FIXES.rides('horse'), FIXES.ok({ who: 'sam', act: 'skate' }), FIXES.prep(['sofa', 0], 'dog'), FIXES.cant({ who: 'ruby', act: 'horse' }), FIXES.are(['sofa', 3], 'duck'), FIXES.fine(['table', 1], 'ball')],
    make: () => shuffle(Object.values(FIXES).map(f => f())).slice(0, 7) },
  listen: { tab: T4, name: 'Listen!', picture: { src: face('sam', 'listening') }, make: makeListen,
    book: () => [hearWhere('sofa', 3, 'dog'), hearWhere('boxes', 1, 'cat'), hearCan('horse', true, 'She'), hearReply('table', 1, 'ball'), hearCan('football', false, 'He'), hearWhere('sitting', 0, 'rabbit')] },
  read: { tab: T4, name: 'Read', picture: { src: wordPic('skateboard') }, book: readBook, make: readMore },
  write: { tab: T4, name: 'Write', picture: { src: face('alice', 'thinking') }, book: () => WRITE.map(writeItem), make: () => WRITE_MORE.map(writeItem) },
};

// ── THE QUIZ ───────────────────────────────────────────────────
const QUIZ_KINDS = {
  where() {
    const [set, k] = anyRoom('quiz'), h = pickOne(HIDERS), prep = prepOf(set, k);
    return { ask: `The ${h} is ___ ${whatOf(set, k)}.`, pics: [sceneCard(roomScene(set, k, h))], options: [prep, ...wrongPreps(prep)].map(text => ({ text })), answer: 0 };
  },
  animal() {
    const [name, src, yes, no] = draw('quiz-animal', ANIMALS), good = Math.random() < .5;
    return { ask: `Can a ${name} ${pickOne(good ? yes : no)}?`, pics: [src], options: [{ text: 'Yes, it can.' }, { text: 'No, it can’t.' }], answer: good ? 0 : 1, fixed: true };
  },
  word() {
    const w = draw('quiz-word', ACT_WORDS);
    return { ask: `Which picture? ${w}`, options: [w, ...shuffle(ACT_WORDS.filter(x => x !== w)).slice(0, 3)].map(x => ({ pic: WORD_PICS[x], label: x })), answer: 0 };
  },
  right() {
    const p = draw('quiz-right', PAIRS.filter(x => x.yes)), n = FOLK[p.who].name, say = ACTS[p.act].say, [verb, ...rest] = say.split(' ');
    const s = [verb.endsWith('s') ? verb : `${verb}s`, ...rest].join(' ');
    return { ask: 'Which sentence is right?', pics: [ACTS[p.act].src], options: [`${n} can ${say}.`, `${n} can ${s}.`, `${n} cans ${say}.`].map(text => ({ text })), answer: 0 };
  },
  an() {
    const an = Math.random() < .5, [w, src] = draw(`quiz-an-${an}`, (an ? AN : AAN).filter(x => x[1]));
    return { ask: `This is ___ ${w}.`, pics: [src], options: [{ text: 'a' }, { text: 'an' }], answer: an ? 1 : 0, fixed: true };
  },
};

// ── COPY THE DIALOGUES ─────────────────────────────────────────
const COPY_DIALOGUES = [
  function abilities() {
    const [a, b] = shuffle(ACT_IDS);
    return { cards: [actCard(a, true), actCard(b, false)], lines: [A(`Can you ${ACTS[a].say}?`), B('Yes, I can.'), A(`Can you ${ACTS[b].say}?`), B('No, I can’t.')] };
  },
  function where() {
    const p = pickOne(WHERE_WORDS), no = pickOne(['on', 'under']), box = p === 'between' ? 'boxes' : 'box';
    return { cards: [{ src: wordPic(p) }], lines: [A('Where’s the dog?'), B(`Is it ${no} the ${box}?`), A('No, it isn’t.'), B(`Look! It’s ${p} the ${box}.`)] };
  },
  function about() {
    const p = pickOne(PAIRS.filter(x => x.yes)), he = Pro(p.who).toLowerCase(), no = pickOne(ACT_IDS.filter(a => !can(p.who, a)));
    return { cards: [actCard(p.act, true), actCard(no, false, p.who)], lines: [A(`Can ${FOLK[p.who].name} ${ACTS[p.act].say}?`), B(`Yes, ${he} can.`), A(`Can ${he} ${ACTS[no].say}?`), B(`No, ${he} can’t.`)] };
  },
];
