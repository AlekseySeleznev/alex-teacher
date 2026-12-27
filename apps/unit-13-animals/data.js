// Unit 13 (Family and Friends 2, "Look at all the animals!"): farm animals and comparing two of them:
// The cow is bigger than the goat. The app itself is the unit kit (shared/unit-kit.js, shared/unit-practice.js,
// shared/unit-tasks.js); this file is everything that belongs to Unit 13. Words and pictures: bank/units/unit-13.js.

const W = bankWords(13);
const wordPic = en => bankSrc(W[en].image);
const pet = id => bankSrc(`bank/images/pets/${id}.png`);
const castPic = id => `${KIT_CAST}${id}.png`;

// ── THE ANIMALS ────────────────────────────────────────────────
// size: only animals of clearly different size are compared (a horse and a cow never are). The picture is drawn smaller too.
const FARM = ['cow', 'goat', 'horse', 'sheep', 'donkey', 'goose'];
const SIZE = { horse: 4, cow: 4, donkey: 3, sheep: 2, goat: 2, goose: 1 };
const DRAWN = { 4: 1, 3: .82, 2: .62, 1: .42 };
const PICS = { ...Object.fromEntries(FARM.map(a => [a, wordPic(a)])),
  rabbit: pet('rabbit'), hamster: pet('hamster'), goldfish: pet('goldfish'), dog: castPic('dog') };
const animalCard = (a, extra = {}) => ({ src: PICS[a], label: a, ...extra });
const plain = a => animalCard(a, { label: '' });
const FARM_PICS = Object.fromEntries(FARM.map(a => [a, PICS[a]]));

// what is compared: more: the word when the first is "more"; less: the other way round. pairs: [more, less]
const sizePairs = FARM.flatMap(a => FARM.filter(b => SIZE[a] > SIZE[b]).map(b => [a, b]));
const ADJ = {
  size:   { more: 'bigger', less: 'smaller', base: ['big', 'small'], pairs: sizePairs },
  speed:  { more: 'faster', less: 'slower', base: ['fast', 'slow'],
    pairs: [['horse', 'cow'], ['horse', 'donkey'], ['horse', 'goat'], ['horse', 'sheep'], ['horse', 'goose'], ['dog', 'goose'], ['dog', 'hamster'], ['horse', 'hamster']] },
  sound:  { more: 'louder', less: 'quieter', base: ['loud', 'quiet'],
    pairs: [['goose', 'rabbit'], ['donkey', 'rabbit'], ['cow', 'hamster'], ['dog', 'goldfish'], ['goose', 'hamster'], ['cow', 'goldfish'], ['dog', 'rabbit'], ['donkey', 'goldfish']] },
  height: { more: 'taller', less: 'shorter', base: ['tall', 'short'], people: true,
    pairs: [['dad', 'sam'], ['mum', 'alice'], ['grandpa', 'ben'], ['brother', 'omar'], ['dad', 'alice'], ['mum', 'ruby'], ['grandma', 'zoe']] },
};
const KINDS = Object.keys(ADJ);
const nameOf = (kind, x) => (ADJ[kind].people ? FOLK[x].name : `the ${x}`);
const cap = t => t[0].toUpperCase() + t.slice(1);
// the card of one of the two: the size on the screen shows the size in life
function pairCard(kind, x, label = true) {
  if (ADJ[kind].people) return { src: castPic(x), label: label ? FOLK[x].name : '', scale: ['sam', 'alice', 'ben', 'ruby', 'zoe', 'omar'].includes(x) ? .68 : 1 };
  return animalCard(x, { label: label ? x : '', ...(kind === 'size' ? { scale: DRAWN[SIZE[x]] } : {}) });
}
// a fact: { kind, x, y, er }: x is er than y. down: the smaller one comes first
function fact(kind, [a, b], down = false) {
  return down ? { kind, x: b, y: a, er: ADJ[kind].less, base: ADJ[kind].base[1], other: ADJ[kind].more }
    : { kind, x: a, y: b, er: ADJ[kind].more, base: ADJ[kind].base[0], other: ADJ[kind].less };
}
const factText = f => `${cap(nameOf(f.kind, f.x))} is ${f.er} than ${nameOf(f.kind, f.y)}.`;
const factCards = (f, label = true) => [pairCard(f.kind, f.x, label), pairCard(f.kind, f.y, label)];
const someFact = (kind = pickOne(KINDS), down = Math.random() < .5) => fact(kind, pickOne(ADJ[kind].pairs), down);

// ── THE UNIT ───────────────────────────────────────────────────
const OPPOSITES = [['fast', 'slow'], ['loud', 'quiet']];
const UNIT = {
  number: 13,
  title: 'Look at all the animals!',
  key: 'unit13',                    // the start of every localStorage key: never change it
  quizTitle: 'Animals quiz',
  cover: ['cow', 'horse', 'sheep', 'goose'].map(wordPic),
  pictures: () => [...Object.values(W).map(w => bankSrc(w.image)), ...Object.values(PICS), ...ADJ.height.pairs.flat().map(castPic)],
  words: {
    farm:    { name: 'Farm animals', columns: 3, list: () => FARM.map(a => ({ picture: wordPic(a), name: a })) },
    words:   { name: 'Fast, slow, loud, quiet', columns: 2, list: () => ['fast', 'slow', 'loud', 'quiet'].map(w => ({ picture: wordPic(w), name: w })) },
  },
};

// ── THE DIALOGUES ──────────────────────────────────────────────
// Each riddle fits only one of its three pictures.
const RIDDLES = [
  { a: 'horse', clues: ['It’s big and fast.', 'It’s bigger than a donkey.'], others: ['sheep', 'goose'] },
  { a: 'goose', clues: ['It’s loud.', 'It’s smaller than a sheep.'], others: ['horse', 'cow'] },
  { a: 'donkey', clues: ['It’s bigger than a goat.', 'It’s smaller than a horse.'], others: ['goose', 'horse'] },
  { a: 'cow', clues: ['It’s big. It gives us milk.', 'It’s slower than a horse.'], others: ['horse', 'goose'] },
  { a: 'sheep', clues: ['It’s white and quiet.', 'It’s bigger than a goose.'], others: ['cow', 'goose'] },
  { a: 'goat', clues: ['It’s bigger than a goose.', 'It’s smaller than a donkey.'], others: ['horse', 'goose'] },
];
const TALKS = {
  compare: {
    name: 'Which is bigger?',
    picture: animalCard('horse'),
    deal() {
      const kinds = shuffle(['size', 'speed', 'sound']).slice(0, 2);
      return { first: pickOne(FARM), facts: kinds.map(k => someFact(k)), look: pickOne(['Look at all the animals! What’s this?', 'Look! What’s this?']) };
    },
    steps({ first, facts, look }) {
      return [
        { say: [line(0, look), line(1, 'It’s a ___.')], cards: [animalCard(first)], act: ['👀', 'Look!'] },
        ...facts.map(f => ({ say: [line(0, `Which is ${f.er}, ${[f.x, f.y].sort().map(x => `the ${x}`).join(' or ')}?`), line(1, `The ___ is ${f.er}.`)],
          cards: [f.x, f.y].sort().map(x => pairCard(f.kind, x)), act: ['🤔', 'Think…'] })),
      ];
    },
  },
  riddle: {
    name: 'What is it?',
    picture: animalCard('donkey'),
    deal() {
      const r = pickOne(RIDDLES);
      return { r, three: shuffle([r.a, ...r.others]) };
    },
    steps({ r, three }) {
      return [
        { say: [line(0, `Listen! ${r.clues[0]}`), line(1, 'Hmm… One more, please!')], cards: three.map(a => animalCard(a)), act: ['🤔', 'Think…'] },
        { say: [line(0, `${r.clues[1]} What is it?`), line(1, 'Is it a ___?')], cards: three.map(a => animalCard(a)), act: ['🤔', 'Think…'] },
        { say: [line(0, `Yes, it is! It’s a ${r.a}.`, 'good'), line(1, 'Hooray!', 'good')], cards: [animalCard(r.a)], act: ['👍', 'Thumbs up!'], surprise: true },
      ];
    },
  },
  farm: {
    name: 'At the farm',
    picture: animalCard('cow'),
    deal() {
      const f = someFact('size');
      return { f, two: shuffle([f.x, f.y]), no: pickOne(FARM.filter(a => a !== f.x && a !== f.y)) };
    },
    steps({ f, two, no }) {
      return [
        { say: [line(0, 'We’re at the farm! What can you see?'), line(1, 'I can see a ___ and a ___.')], cards: two.map(a => animalCard(a)), act: ['👀', 'Look!'] },
        { say: [line(0, `Can you see a ${no}?`), line(1, `No, I can’t see a ___.`)], cards: [animalCard(no, { mark: 'no' })], act: ['🙅', 'Shake your head!'] },
        { say: [line(0, `Is the ${f.x} ${f.other} than the ${f.y}?`), line(1, `No, it isn’t. It’s ___.`)], cards: factCards(f), act: ['🤔', 'Think…'] },
      ];
    },
  },
};

// ── PRACTICE ───────────────────────────────────────────────────
// "The horse is ___ than the goat." → bigger / smaller / big: the right meaning and the right form
const compareItem = f => chooseItem({ cards: factCards(f), lines: [factText(f).replace(f.er, '___')], ...among(f.er, [f.other, f.base]), say: factText(f) });
// one of each kind of comparing, then two more
const someFacts = n => shuffle([...KINDS, ...shuffle(KINDS)]).slice(0, n).map((k, i) => someFact(k, i % 2 === 0));

// "Which is faster?" → two pictures: the meaning only, before the child has to make the form
function whichItem(f) {
  const cards = shuffle([f.x, f.y]).map(x => pairCard(f.kind, x));
  const answer = cards.findIndex(c => c.src === pairCard(f.kind, f.x).src);
  return chooseItem({ lines: [`${ADJ[f.kind].people ? 'Who' : 'Which'} is ${f.er}?`], pictures: true, choices: cards, answer, say: factText(f) });
}
// "The horse is big. The horse is fast." → "The horse is ___." with and
const TWO_WORDS = [['horse', 'big', 'fast'], ['goose', 'small', 'loud'], ['cow', 'big', 'slow'], ['rabbit', 'small', 'quiet'], ['hamster', 'small', 'quiet']];
const order = f => orderItem(factText(f).replace('.', ' .'), pairCard(f.kind, f.x));
const orderAnd = ([a, x, y]) => orderItem(`The ${a} is ${x} and ${y} .`, plain(a));
const orderSee = (a, b) => orderItem(`I can see a ${a} and a ${b} .`, plain(a));
// two of one animal, as in the book: this cow, that cow
function thisThat(a, down) {
  const cards = [{ src: PICS[a], label: `this ${a}`, scale: down ? .55 : 1 }, { src: PICS[a], label: `that ${a}`, scale: down ? 1 : .55 }];
  return chooseItem({ cards, lines: [`This ${a} is ___ than that ${a}.`], ...among(down ? 'smaller' : 'bigger', [down ? 'bigger' : 'smaller', 'big']),
    say: `This ${a} is ${down ? 'smaller' : 'bigger'} than that ${a}.` });
}

// find the mistake: no -er, "that" for "than", are for is, or no mistake
function compareFix(f, kind) {
  const card = pairCard(f.kind, f.x), text = factText(f);
  if (kind === 'er') return fixItem(text.replace(f.er, `*${f.base}*`), f.er, card);
  if (kind === 'than') return fixItem(text.replace(' than ', ' *that* '), 'than', card);
  if (kind === 'is') return fixItem(text.replace(' is ', ' *are* '), 'is', card);
  return fixItem(text, null, card);
}
const makeFix = () => shuffle(['er', 'er', 'than', 'than', 'is', 'ok', 'ok']).map((kind, k) => compareFix(someFact(KINDS[k % 4]), kind));

// listen: a riddle → the animal; a comparison → true or false
function riddleItem(r) {
  const { choices, answer } = among(r.a, r.others);
  return listenItem({ say: `${r.clues.join(' ')} What is it?`, ask: 'Listen! What is it?', pictures: true, choices: choices.map(plain), answer });
}
function trueItem(f, yes) {
  const heard = yes ? f : { ...f, er: f.other };
  return listenItem({ say: factText(heard), ask: 'Listen! True or false?', cards: factCards(f), choices: ['True', 'False'], answer: yes ? 0 : 1 });
}
const makeListen = () => shuffle([...shuffle(RIDDLES).slice(0, 3).map(riddleItem), ...shuffle(KINDS).map((k, i) => trueItem(someFact(k), i % 2 === 0))]);

const FARM_LETTER = { title: 'On Grandpa’s farm', picture: wordPic('goose'), lines: [
  'I’m on Grandpa’s farm today.', 'The horse is big and brown.', 'The donkey is smaller than the horse, but he’s louder!',
  'The goats are hungry. They’re eating my hat!', 'The sheep are quiet. They’re sleeping.', 'The goose is small, but she’s fast.',
  'I’m scared of the goose! Help! Sam'] };
const RACE = { title: 'The big farm race', picture: wordPic('slow'), lines: [
  'There’s a race on the farm today.', 'The horse is big and fast. The tortoise is small and slow.', '“I’m faster than you!” says the horse.',
  'The horse is hot and tired. He’s sleeping under a tree.', 'The tortoise isn’t sleeping. She’s walking and walking…', 'The tortoise is the winner!',
  '“You’re faster than me,” she says, “but I’m the winner!”'] };
const readBook = () => [
  readItem(FARM_LETTER, 'Which is bigger, the horse or the donkey?', ['the horse', 'the donkey'], 0, 2),
  readItem(FARM_LETTER, 'What are the goats eating?', ['the grass', 'Sam’s hat', 'a sandwich'], 1, 3),
  readItem(FARM_LETTER, 'Which animals are quiet?', ['the goats', 'the horses', 'the sheep'], 2, 4),
  readItem(FARM_LETTER, 'Is the goose slow?', ['Yes, she is.', 'No, she isn’t.'], 1, 5),
  readItem(FARM_LETTER, 'What is Sam scared of?', ['the donkey', 'the goose', 'the cow'], 1, 6),
];
const readMore = () => [
  readItem(RACE, 'Where is the race?', ['at school', 'on the farm', 'at the beach'], 1, 0),
  readItem(RACE, 'Which is slower?', ['the horse', 'the tortoise'], 1, 1),
  readItem(RACE, 'What is the horse doing?', ['He’s running.', 'He’s eating.', 'He’s sleeping.'], 2, 3),
  readItem(RACE, 'Is the tortoise sleeping?', ['Yes, she is.', 'No, she isn’t.'], 1, 4),
  readItem(RACE, 'Who is the winner?', ['the horse', 'the tortoise'], 1, 5),
];

const SOUNDS = { pairs: [['feet', 'fed'], ['seed', 'said'], ['bee', 'bed'], ['cheese', 'chess'], ['teen', 'ten']],
  a: ['tree', 'green', 'three', 'cheese', 'feet', 'sheep'], b: ['pen', 'peg', 'bed', 'leg', 'red', 'ten'] };
const soundsBook = () => [sameItem('tree', 'cheese', ['bed', 'peg']), hearItem('cheese', 'chess'), oddItem('pen', ['green', 'feet', 'three']),
  hearItem('ten', 'teen'), sameItem('bed', 'leg', ['sheep', 'green']), oddItem('sheep', ['red', 'peg', 'ten'])];

const WRITE = [{ title: 'At the farm', lines: ['At the farm, I can see a ___ and a ___.', 'I can’t see a ___.', 'The ___ is bigger than the ___.', 'The ___ is louder than the ___.'],
  words: [...FARM, 'rabbit', 'dog'],
  model: ['At the farm, I can see a cow and a goose.', 'I can’t see a horse.', 'The cow is bigger than the goose.', 'The goose is louder than the rabbit.'] }];
const WRITE_MORE = [{ title: 'My favourite animal', lines: ['My favourite animal is a ___.', 'It’s ___ and ___.', 'It’s bigger than a ___.', 'It’s ___ than a ___.'],
  words: ['big', 'small', 'fast', 'slow', 'loud', 'quiet', 'faster', 'slower', 'smaller', 'louder'],
  model: ['My favourite animal is a horse.', 'It’s big and fast.', 'It’s bigger than a goat.', 'It’s faster than a cow.'] }];

const T1 = 'Words & sounds', T2 = 'Grammar', T3 = 'Listen, read, write';
const EXERCISES = {
  animals: { tab: T1, name: 'Farm animals', picture: animalCard('sheep'),
    book: () => FARM.map((a, k) => wordItem(a, FARM_PICS, ['word', 'picture'][k % 2], 'It’s a ___.')),
    make: () => shuffle(FARM).map((a, k) => wordItem(a, FARM_PICS, ['hear', 'word', 'picture'][k % 3], 'It’s a ___.')) },
  opposites: { tab: T1, name: 'Fast, slow, loud, quiet', picture: { src: wordPic('fast') },
    book: () => ['fast', 'slow', 'loud', 'quiet'].map(w => wordItem(w, Object.fromEntries(OPPOSITES.flat().map(x => [x, wordPic(x)])), 'word', w === 'slow' ? 'They’re ___.' : 'It’s ___.')),
    make: () => shuffle(['fast', 'slow', 'loud', 'quiet']).map((w, k) => wordItem(w, Object.fromEntries(OPPOSITES.flat().map(x => [x, wordPic(x)])), k % 2 ? 'picture' : 'hear')) },
  sounds: { tab: T1, name: 'Sounds: tree / pen', picture: animalCard('sheep'), book: soundsBook, make: () => soundRound(SOUNDS) },
  remember: { tab: T1, ...rememberWords(13, [12, 11, 9, 6]) },
  which: { tab: T2, name: 'Which is bigger?', picture: animalCard('horse'),
    book: () => [fact('size', ['cow', 'goat']), fact('speed', ['horse', 'cow'], true), fact('sound', ['goose', 'rabbit']),
      fact('height', ['dad', 'sam']), fact('size', ['donkey', 'goose'], true), fact('sound', ['dog', 'goldfish'], true)].map(whichItem),
    make: () => someFacts(7).map(whichItem) },
  compare: { tab: T2, name: 'bigger than, smaller than', picture: animalCard('goat'),
    book: () => [thisThat('cow'), compareItem(fact('size', ['horse', 'sheep'])), compareItem(fact('size', ['donkey', 'goose'], true)),
      compareItem(fact('height', ['mum', 'alice'])), compareItem(fact('speed', ['horse', 'cow'])), compareItem(fact('sound', ['goose', 'rabbit'], true))],
    make: () => [thisThat(pickOne(FARM), Math.random() < .5), ...someFacts(6).map(compareItem)] },
  order: { tab: T2, name: 'Order the words', picture: animalCard('donkey'),
    book: () => [order(fact('size', ['cow', 'goat'])), orderAnd(TWO_WORDS[0]), order(fact('height', ['dad', 'sam'], true)), orderSee('goose', 'sheep'), order(fact('speed', ['horse', 'donkey']))],
    make: () => shuffle([...someFacts(4).map(order), orderAnd(pickOne(TWO_WORDS)), orderSee(...shuffle(FARM).slice(0, 2))]) },
  fix: { tab: T2, name: 'Find the mistake', picture: animalCard('goose'), make: makeFix,
    book: () => [compareFix(fact('size', ['horse', 'goat']), 'er'), compareFix(fact('size', ['cow', 'goose']), 'than'), compareFix(fact('speed', ['horse', 'cow'], true), 'ok'),
      compareFix(fact('height', ['mum', 'ruby']), 'is'), compareFix(fact('sound', ['goose', 'hamster']), 'er'), compareFix(fact('size', ['donkey', 'sheep'], true), 'than')] },
  listen: { tab: T3, name: 'Listen!', picture: { src: wordPic('loud') }, make: makeListen,
    book: () => [riddleItem(RIDDLES[2]), trueItem(fact('size', ['cow', 'goat']), true), riddleItem(RIDDLES[1]), trueItem(fact('speed', ['horse', 'donkey']), false),
      riddleItem(RIDDLES[4]), trueItem(fact('height', ['dad', 'alice'], true), true)] },
  read: { tab: T3, name: 'Read', picture: { src: wordPic('slow') }, book: readBook, make: readMore },
  write: { tab: T3, name: 'Write', picture: animalCard('cow'), book: () => WRITE.map(writeItem), make: () => WRITE_MORE.map(writeItem) },
};

// ── THE QUIZ ───────────────────────────────────────────────────
const quizPics = f => factCards(f).map(c => c.src);
const QUIZ_KINDS = {
  animal() {
    const a = draw('quiz-animal', FARM);
    return { ask: 'What’s this?', pics: [PICS[a]], options: [a, ...shuffle(FARM.filter(x => x !== a)).slice(0, 3)].map(text => ({ text: `It’s a ${text}.` })), answer: 0 };
  },
  compare() {
    const f = someFact(draw('quiz-compare', KINDS));
    return { ask: factText(f).replace(f.er, '___'), pics: quizPics(f), options: [f.er, f.other, f.base].map(text => ({ text })), answer: 0 };
  },
  than() {
    const f = someFact();
    return { ask: factText(f).replace(' than ', ' ___ '), pics: quizPics(f), options: ['than', 'that', 'and'].map(text => ({ text })), answer: 0 };
  },
  which() {
    const f = someFact(draw('quiz-which', KINDS));
    return { ask: `${ADJ[f.kind].people ? 'Who' : 'Which'} is ${f.er}?`, options: [f.x, f.y].map(x => ({ pic: pairCard(f.kind, x).src, label: pairCard(f.kind, x).label })), answer: 0 };
  },
  riddle() {
    const r = draw('quiz-riddle', RIDDLES);
    return { ask: `${r.clues.join(' ')} What is it?`, options: [r.a, ...r.others].map(a => ({ pic: PICS[a], label: a })), answer: 0 };
  },
};

// ── COPY THE DIALOGUES ─────────────────────────────────────────
const COPY_DIALOGUES = [
  function which() {
    const f = someFact(pickOne(['size', 'speed', 'sound']));
    return { cards: [f.x, f.y].map(plain), lines: [A(`Which is ${f.er}, the ${f.x} or the ${f.y}?`), B(`The ${f.x} is ${f.er}.`),
      A('Is the ' + f.y + ' ' + f.er + '?'), B(`No! The ${f.y} is ${f.other}.`)] };
  },
  function riddle() {
    const r = pickOne(RIDDLES);
    return { cards: [plain(r.a)], lines: [A('What is it?'), B(r.clues[1]), A(`Is it a ${r.a}?`), B('Yes, it is!')] };
  },
  function farm() {
    const [a, b, no] = shuffle(FARM);
    return { cards: [plain(a), plain(b), animalCard(no, { mark: 'no' })], lines: [A('What can you see?'), B(`I can see a ${a} and a ${b}.`),
      A(`Can you see a ${no}?`), B('No, I can’t.')] };
  },
];
