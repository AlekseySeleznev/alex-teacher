// Unit 11 (Grade 1): what each round shows. The engine is in app.js; words and pictures come from bank/grade-1/.
// Colours always mean the same thing: green = like, red = don't, purple = one (It's, a), teal = many (They're, -s),
// orange = a describing word. So the children can read the grammar before they can explain it.

const UNIT = BANK.units.find(u => u.grade === 1 && u.number === 11);
const groupOf = (number, name) => BANK.units.find(u => u.grade === 1 && u.number === number).groups.find(g => g.name === name).words;
const ZOO = groupOf(11, 'Zoo animals');
const FARM = groupOf(10, 'Animals').filter(a => !['fish', 'snake'].includes(a.en)); // "fish" has no -s
const BUDDIES = groupOf(10, 'Friends');
const PERSON = {
  leo: { en: 'Leo', like: 'bank/grade-1/images/people/leo.png', no: 'bank/grade-1/images/people/leo-no.png' },
  mia: { en: 'Mia', like: 'bank/grade-1/images/people/mia.png', no: 'bank/grade-1/images/people/mia-no.png' },
};
const animal = en => ZOO.find(w => w.en === en) || FARM.find(w => w.en === en);
const SIZE = { cat: .42, dog: .55, rabbit: .36, bird: .3 }; // Unit 10 animals beside the zoo ones
const sizeOf = w => w.size || SIZE[w.en] || 1;
// a pencil is drawn by the app, so its colour and length can be chosen
const pencil = (colour, long = true) => ({ en: 'pencil', article: 'a', pencil: colour, long });

const shuffled = list => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const some = (list, n) => shuffled(list).slice(0, n);
const oneOf = list => list[Math.floor(Math.random() * list.length)];
const capital = w => w[0].toUpperCase() + w.slice(1);
const one = w => `${w.article || 'a'} ${w.en}`;
const many = w => `${w.en}s`;

// ── pieces of a sentence ── plain text, say(text, colour) = always shown, gap(text, colour) = opens with the answer.
// The text may be a list of [text, colour] bits.
const say = (text, colour = 'plain') => ({ text, colour });
const gap = (text, colour = 'plain') => ({ text, colour, gap: true });
const oneBits = w => [[(w.article || 'a') + ' ', 'it'], [w.en, 'plain']]; // a + monkey
const manyBits = w => [[w.en, 'plain'], ['s', 'they']];              // monkey + s
const LIKE = [['I ', 'plain'], ['like', 'like']];
const DONT = [['I ', 'plain'], ['don’t', 'no'], [' like', 'like']];
const likeText = yes => (yes ? 'I like' : 'I don’t like');
const isAre = n => (n === 1 ? 'It’s' : 'They’re');
const isColour = n => (n === 1 ? 'it' : 'they');

// ── wagons of the sentence train ── w(text, colour), hole = an empty place, part = a small wagon ('s, 're, s)
const w = (text, colour = 'plain', more = {}) => ({ text, colour, ...more });
const W = { I: w('I'), like: w('like', 'like'), dont: w('don’t', 'no'), hole: w('?', 'hole') };
const nounWagon = a => w(manyBits(a), 'noun');
const likeTrain = (a, yes, hidden) => [W.I, ...(yes ? [] : [hidden ? W.hole : W.dont]), W.like, nounWagon(a)];
const isTrain = (n, adj, hidden) => [hidden ? W.hole : w(isAre(n), isColour(n)), w(adj, 'adj')];

// ─────────────────────────── A · I like ───────────────────────────

// 1 · Animals: one → its name → many → the name with -s
const animals = () => shuffled(ZOO).map(a => ({
  kind: 'words', word: a, n: 3,
  lines: c => [[gap(oneBits(a)), ...(c.opened.has(1) ? ['   →   ', gapAt(2, manyBits(a))] : [])]],
  speech: c => (c.opened.has(2) ? `${many(a)}` : c.opened.has(0) ? one(a) : ''),
}));
// a gap with a fixed number (the "many" word is the third step, after the picture has grown)
const gapAt = (i, text, colour) => ({ ...gap(text, colour), i });

// 2 · One or many?: only heard: "a monkey" or "monkeys". One finger, or all fingers.
const oneOrMany = () => {
  const list = shuffled([...some(ZOO, 6), ...some(FARM, 2)]);
  const plural = shuffled(list.map((_, i) => i % 2 === 0));
  return list.map((a, i) => ({
    kind: 'onemany', word: a, n: 1, plural: plural[i], answer: plural[i] ? 'many' : 'one',
    options: ['one', 'many'],
    heard: plural[i] ? many(a) : one(a),
    lines: () => [[plural[i] ? gap(manyBits(a)) : gap(oneBits(a))]],
  }));
};

// 3 · Learn: like / don't like. Every press changes one thing in the picture and one thing in the sentence.
const learnLike = () => {
  const f = (who, yes, a, n, train, hand = true) => ({ who, yes, word: a, count: n, train, hand });
  const m = animal('monkey'), s = animal('snake'), t = animal('tiger'), p = animal('parrot'), cat = animal('cat');
  return [
    { kind: 'learn', frames: [
      f('leo', true, m, 3, null, false),
      f('leo', true, m, 3, likeTrain(m, true)),
    ] },
    { kind: 'learn', frames: [
      f('mia', false, s, 3, null, false),
      f('mia', false, s, 3, likeTrain(s, false)),
    ] },
    { kind: 'learn', frames: [
      f('leo', true, t, 3, likeTrain(t, true)),
      f('leo', false, t, 3, likeTrain(t, false, true), false),   // the face changes: what is missing?
      f('leo', false, t, 3, likeTrain(t, false)),
      f('leo', true, t, 3, likeTrain(t, true)),
      f('mia', false, p, 3, likeTrain(p, false, true), false),
      f('mia', false, p, 3, likeTrain(p, false)),
    ] },
    { kind: 'learn', frames: [
      f('mia', true, cat, 1, [w(oneBits(cat), 'noun')], false),
      f('mia', true, cat, 3, [w('cat', 'noun'), w('?', 'hole', { part: true })], false),
      f('mia', true, cat, 3, [w('cat', 'noun'), w('s', 'they', { part: true })], false),
      f('mia', true, cat, 3, likeTrain(cat, true)),
    ] },
    // stays on the screen while the class writes in the book
    { kind: 'poster', columns: [
      { who: 'leo', yes: true, train: likeTrain(s, true) },
      { who: 'mia', yes: false, train: likeTrain(s, false) },
    ] },
  ];
};

// 4 · Listen: the sentence is only heard; everybody answers with a thumb
const listenLike = () => {
  const list = some(ZOO, 8);
  const yes = shuffled(list.map((_, i) => i % 2 === 0));
  return list.map((a, i) => ({
    kind: 'choose', word: a, count: 3, who: i % 2 ? 'mia' : 'leo', yes: yes[i], hidden: true, n: 1,
    heard: `${likeText(yes[i])} ${many(a)}.`,
    options: ['like', 'no'], answer: yes[i] ? 'like' : 'no', labels: 'thumbs',
    lines: () => [[gap([...(yes[i] ? LIKE : DONT), [' ', 'plain'], ...manyBits(a), ['.', 'plain']])]],
  }));
};

// 5 · Like or don't like?: the face tells, the class says it (book tasks 1 and 2)
const likeOrNot = () => {
  const list = shuffled([...some(ZOO, 6), ...some(FARM, 2)]);
  const yes = shuffled(list.map((_, i) => i % 2 === 0));
  return list.map((a, i) => ({
    kind: 'choose', word: a, count: 3, who: i % 2 ? 'mia' : 'leo', yes: yes[i], n: 1,
    options: ['like', 'no'], answer: yes[i] ? 'like' : 'no', labels: 'words',
    lines: () => [[gap(yes[i] ? LIKE : DONT), ' ', say(manyBits(a)), '.']],
  }));
};

// 6 · Who is it?: read two sentences, find the child in the table (task 3 the other way round)
const whoLikes = () => [0, 1].flatMap(() => {
  const girls = some(BUDDIES.filter(b => b.who === 'she'), 2), boys = some(BUDDIES.filter(b => b.who === 'he'), 2);
  const people = shuffled([...girls, ...boys]);
  const cols = some(ZOO.filter(a => a.en !== 'polar bear'), 3);
  let rows, pairs;
  do {
    rows = some([0, 1, 2, 3, 4, 5, 6, 7], 4).map(n => cols.map((_, k) => Boolean(n >> k & 1)));
    // two columns that together fit only this child
    pairs = rows.map(r => [[0, 1], [0, 2], [1, 2]].filter(([a, b]) => rows.filter(q => q[a] === r[a] && q[b] === r[b]).length === 1));
  } while (pairs.some(p => !p.length));
  return shuffled(people.map((_, i) => i)).map(i => {
    const pair = oneOf(pairs[i]);
    const talk = pair.flatMap((c, k) => [...(k ? ['  '] : []), say(rows[i][c] ? LIKE : DONT), ' ', say(manyBits(cols[c])), '.']);
    return { kind: 'table', people, cols, rows, target: i, n: 1, small: true,
      lines: () => [talk, [say('Who is it?'), '  ', gap(people[i].en + '.', 'name')]] };
  });
});

// 7 · Build the train: the words are loose wagons; a click puts the right one behind the last
const buildTrain = () => {
  const list = some(ZOO, 8);
  return list.map((a, i) => {
    const yes = i % 3 === 0;
    const train = likeTrain(a, yes);
    const key = x => (typeof x.text === 'string' ? x.text : x.text.map(b => b[0]).join(''));
    let loose = shuffled(train);
    while (loose.every((x, k) => key(x) === key(train[k]))) loose = shuffled(train);
    return { kind: 'build', word: a, count: 3, who: i % 2 ? 'mia' : 'leo', yes, train, loose, n: train.length,
      speech: () => `${likeText(yes)} ${many(a)}.` };
  });
};

// 8 · About me: a real answer from the student who was picked (book task 4)
const aboutMe = () => some([...ZOO, ...FARM], 10).map(a => ({
  kind: 'me', word: a, count: 3, n: 1, free: true, choice: null, votes: { like: [], no: [] },
  lines: c => [[gap(c.choice === 'no' ? DONT : LIKE), ' ', say(manyBits(a)), '.']],
}));

// ─────────────────────────── B · It's big ───────────────────────────

// 1 · Learn: what the words mean (arrows show the direction), then one → many: It's → They're, "big" does not change
const learnBig = () => {
  const e = animal('elephant'), g = animal('giraffe'), f = animal('frog'), s = animal('snake');
  const q = (a, count, train) => ({ word: a, count, sized: true, train });
  return [
    { kind: 'compare', columns: [{ word: e, arrow: 'both', label: 'big' }, { word: f, arrow: 'both', label: 'little' }] },
    { kind: 'compare', columns: [{ word: g, arrow: 'up', label: 'tall' }, { word: s, arrow: 'across', label: 'long' }] },
    { kind: 'compare', columns: [{ word: pencil('blue', true), arrow: 'across', label: 'long' }, { word: pencil('red', false), arrow: 'across', label: 'short' }] },
    { kind: 'learn', frames: [
      q(e, 1, isTrain(1, 'big')),
      q(e, 2, isTrain(2, 'big', true)),        // another elephant comes: what changes?
      q(e, 2, isTrain(2, 'big')),
      q(f, 1, isTrain(1, 'little')),
      q(f, 3, isTrain(3, 'little', true)),
      q(f, 3, isTrain(3, 'little')),
    ] },
    // the little wagon must not get lost: It + 's, They + 're
    { kind: 'learn', frames: [
      q(g, 1, [w('It', 'it'), w('?', 'hole', { part: true }), w('tall', 'adj')]),
      q(g, 1, [w('It', 'it'), w('’s', 'it', { part: true }), w('tall', 'adj')]),
      q(g, 1, isTrain(1, 'tall')),
      q(g, 2, [w('They', 'they'), w('?', 'hole', { part: true }), w('tall', 'adj')]),
      q(g, 2, [w('They', 'they'), w('’re', 'they', { part: true }), w('tall', 'adj')]),
      q(g, 2, isTrain(2, 'tall')),
    ] },
    { kind: 'poster', columns: [
      { word: e, count: 1, train: isTrain(1, 'big') },
      { word: e, count: 2, train: isTrain(2, 'big') },
    ] },
  ];
};

// 2 · Which one?: four pictures, and only one fits both words: one or many, big or little (book task 5)
const WHICH = () => {
  const [c1, c2] = some(['red', 'blue', 'yellow', 'green'], 2);
  return shuffled([
    [animal('elephant'), 'big', animal('frog'), 'little'],
    [animal('giraffe'), 'tall', animal('monkey'), 'little'],
    [pencil('orange', true), 'long', pencil('orange', false), 'short'],
    [pencil(c1), c1, pencil(c2), c2],
    [animal('lion'), 'big', animal('parrot'), 'little'],
    [animal('snake'), 'long', pencil('red', false), 'short'],
    [animal('bird'), 'blue', animal('frog'), 'green'],
    [animal('tiger'), 'orange', animal('elephant'), 'grey'],
  ]);
};
const whichOne = () => WHICH().map(([a, x, b, y], i) => {
  const first = Math.random() < .5;
  const adj = first ? x : y, n = i % 2 ? 1 : 2;
  const options = shuffled([[a, 1], [a, 2], [b, 1], [b, 2]]).map(([word, count]) => ({ word, count }));
  const answer = options.findIndex(o => o.word === (first ? a : b) && o.count === n);
  return { kind: 'which', options, answer, n: 1, noGap: true,
    lines: () => [[say(isAre(n), isColour(n)), ' ', say(adj, 'adj'), '.']] };
});

// 3 · It's or They're?: two choices make the sentence (book task 6)
const LOOK = () => [
  [animal('elephant'), 'big', ['little', 'red']], [animal('giraffe'), 'tall', ['short', 'blue']], [animal('monkey'), 'little', ['big', 'green']],
  [animal('snake'), 'long', ['short', 'tall']], [animal('frog'), 'green', ['red', 'yellow']], [animal('frog'), 'little', ['big', 'long']],
  [animal('bird'), 'blue', ['red', 'green']], [animal('lion'), 'big', ['little', 'green']], [animal('parrot'), 'little', ['big', 'long']],
  [animal('zebra'), 'black and white', ['orange', 'green']], [pencil(oneOf(['red', 'yellow'])), null, null],
  [pencil('green', true), 'long', ['short', 'red']], [pencil('blue', false), 'short', ['long', 'yellow']],
].map(([a, adj, wrong]) => (adj ? [a, adj, wrong] : [a, a.pencil, some(['blue', 'green', 'orange'], 2)]));
const itsOrTheyre = () => {
  const list = some(LOOK(), 10);
  const plural = shuffled(list.map((_, i) => i % 2 === 0));
  return list.map(([a, adj, wrong], i) => {
    const n = plural[i] ? (sizeOf(a) > .7 ? 2 : 3) : 1;
    return { kind: 'fill', word: a, count: n, n: 2,
      groups: [
        { options: [['It’s', 'it'], ['They’re', 'they']], answer: isAre(n) },
        { options: shuffled([adj, ...wrong]).map(x => [x, 'adj']), answer: adj },
      ],
      lines: () => [[gap(isAre(n), isColour(n)), ' ', gap(adj, 'adj'), '.']] };
  });
};

// 4 · True or false? (book task 7): the class checks what everybody knows; the answer is always a full true sentence
const trueOrFalse = () => {
  const list = some(ZOO.filter(a => a.is.length), 10);
  const yes = shuffled(list.map((_, i) => i % 2 === 0));
  return list.map((a, i) => {
    const [wrong, right] = oneOf(a.not);
    const adj = yes[i] ? oneOf(a.is) : wrong;
    return { kind: 'choose', word: a, count: 2, sized: true, n: 1, options: ['true', 'false'], answer: yes[i] ? 'true' : 'false', labels: 'words',
      lines: () => [
        [capital(a.en), say('s', 'they'), ' are ', say(adj, 'adj'), '.'],
        [gap([[yes[i] ? 'Yes!  ' : 'No!  ', yes[i] ? 'like' : 'no'], ['They’re ', 'they'], [yes[i] ? adj : right, 'adj'], ['.', 'plain']])],
      ] };
  });
};

// 5 · Mend the train: one wagon is missing. These are the wagons children who speak Thai lose most easily:
// 's / 're (Thai needs no "is" before "big"), -s (a Thai noun does not change), don't (not "haven't")
const mendTrain = () => {
  const part = (t, c) => w(t, c, { part: true });
  const S = part('’s', 'it'), RE = part('’re', 'they');
  const is = (a, n, adj) => ({ word: a, count: n, sized: true, before: [w(n === 1 ? 'It' : 'They', isColour(n))], after: [w(adj, 'adj')],
    options: [S, RE], answer: n === 1 ? 0 : 1 });
  const noun = (who, a, yes) => ({ who, yes, word: a, count: 3, before: yes ? [W.I, W.like] : [W.I, W.dont, W.like], after: [],
    options: [w(a.en, 'noun'), nounWagon(a)], answer: 1 });
  const dont = (who, a) => ({ who, yes: false, word: a, count: 3, before: [W.I], after: [W.like, nounWagon(a)],
    options: [w('don’t', 'no'), w('haven’t', 'no')], answer: 0 });
  const [a, b, c, d, e] = some(ZOO, 5);
  return shuffled([
    is(animal('elephant'), 1, 'big'), is(animal('giraffe'), 2, 'tall'), is(animal('frog'), 1, 'little'), is(animal('snake'), 2, 'long'),
    is(pencil('red'), 3, 'red'),
    noun('leo', a, true), noun('mia', b, true), noun('leo', c, false),
    dont('mia', d), dont('leo', e),
  ]).map(x => {
    const order = shuffled([0, 1]);
    const text = p => (typeof p.text === 'string' ? p.text : p.text.map(t => t[0]).join(''));
    const full = [...x.before, x.options[x.answer], ...x.after];
    // 's joins the word before it
    const spoken = full.map((p, i) => (i && !p.part ? ' ' : '') + text(p)).join('') + '.';
    return { kind: 'mend', ...x, options: order.map(k => x.options[k]), answer: order.indexOf(x.answer), n: 1, speech: c2 => (c2.opened.size ? spoken : '') };
  });
};

// 6 · What is it?: one clue after another ("It's got …" comes from Unit 10)
const whatIsIt = () => some(ZOO.filter(a => a.clues), 8).map(a => {
  const others = some(ZOO.filter(o => o !== a && o.clues), 3);
  const options = shuffled([a, ...others]).map(word => ({ word, count: 1 }));
  return { kind: 'which', riddle: true, options, answer: options.findIndex(o => o.word === a), n: a.clues.length, small: true,
    // the first clue is there from the start; the last step is the answer
    lines: c => [
      a.clues.slice(0, Math.min(a.clues.length, c.opened.size + 1)).flatMap((t, i) => [...(i ? ['  '] : []), t]),
      [say('What is it?'), '  ', { ...gap([[`It’s ${a.article} `, 'plain'], [a.en, 'name'], ['.', 'plain']]), i: a.clues.length - 1 }],
    ],
    speech: c => a.clues.slice(0, Math.min(a.clues.length, c.opened.size + 1)).join(' ') + (c.opened.size >= a.clues.length ? ` It’s ${one(a)}.` : '') };
});

// 7 · My zoo: two sentences of one's own, "I don't like tigers. They're big."
const ADJ = ['big', 'little', 'tall', 'long', 'orange', 'green', 'grey', 'brown'];
const myZoo = () => some(ZOO.filter(a => a.is.length && a.en !== 'zebra'), 8).map(a => ({
  kind: 'my', word: a, count: sizeOf(a) > .7 ? 2 : 3, n: 2, choice: null, adj: null,
  chips: shuffled([...a.is, ...some(ADJ.filter(x => !a.is.includes(x) && !(a.maybe || []).includes(x)), 4 - a.is.length)]),
  // Space without a choice shows a model
  fill(c, i) { if (i === 0 && !c.choice) c.choice = oneOf(['like', 'no']); if (i === 1 && !c.adj) c.adj = oneOf(a.is); },
  lines: c => [[gap(c.choice === 'no' ? DONT : LIKE), ' ', say(manyBits(a)), '.  ', say('They’re', 'they'), ' ', gap(c.adj || a.is[0], 'adj'), '.']],
}));

// flow: steps = every press opens the next bit · listen = hear → answer · class = 3, 2, 1, show! → answer · student = pick a student → answer
const ROUNDS = {
  A: [
    { title: 'Animals', icon: '🐘', flow: 'steps', make: animals, hint: 'Say it together: one, then many' },
    { title: 'One or many?', icon: '👂', flow: 'listen', make: oneOrMany, hint: 'Listen: one finger or all fingers' },
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnLike, learn: true, hint: 'Say it with a face and a thumb' },
    { title: 'Listen!', icon: '👍', flow: 'listen', make: listenLike, hint: 'Listen: thumbs up or thumbs down' },
    { title: 'Like or don’t like?', icon: '😊', flow: 'student', make: likeOrNot, hint: 'Look at the face' },
    { title: 'Who is it?', icon: '🔎', flow: 'student', make: whoLikes, hint: 'Read, then find the child' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildTrain, hint: 'Click the words in order' },
    { title: 'About me', icon: '🙋', flow: 'student', make: aboutMe, hint: 'Space: student · click a face · R: one more student' },
  ],
  B: [
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnBig, learn: true, hint: 'Show it with your hands: big, little, tall, long, short' },
    { title: 'Which one?', icon: '✋', flow: 'class', make: whichOne, hint: 'Everybody shows 1, 2, 3 or 4 fingers' },
    { title: 'It’s or They’re?', icon: '🐸', flow: 'student', make: itsOrTheyre, hint: 'One or many? Then the word' },
    { title: 'True or false?', icon: '✅', flow: 'class', make: trueOrFalse, hint: 'Everybody: thumbs up = true, thumbs down = false' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendTrain, hint: 'Which wagon is missing?' },
    { title: 'What is it?', icon: '❓', flow: 'steps', make: whatIsIt, hint: 'Every press gives one more clue' },
    { title: 'My zoo', icon: '🎪', flow: 'student', make: myZoo, hint: 'Say two sentences · click a face and a word' },
  ],
};
const PARTS = {
  A: { title: [['I ', 'plain'], ['like', 'like'], [' monkeys.', 'plain']], pages: 'pp. 54–55' },
  B: { title: [['It’s', 'it'], [' / ', 'plain'], ['They’re', 'they'], [' ', 'plain'], ['big', 'adj'], ['.', 'plain']], pages: 'pp. 56–57' },
};
