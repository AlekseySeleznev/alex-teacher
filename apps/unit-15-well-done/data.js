// Unit 15 (Family and Friends 2, "Well done!"): men, women, children; There were some / weren't any;
// How many were there?; first, second, third, fourth. The app itself is the unit kit (shared/unit-kit.js,
// shared/unit-practice.js, shared/unit-tasks.js); this file is everything that belongs to Unit 15.
// Words and pictures: bank/units/unit-15.js.

const W = bankWords(15);
const wordPic = en => bankSrc(W[en].image);

// ── ONE AND MORE ───────────────────────────────────────────────
const NUMBERS = ['no', 'one', 'two', 'three', 'four', 'five', 'six'];
// the people: the plural picture shows exactly this many
const PLURALS = {
  man:   { more: 'men', wrong: ['mans', 'man'], n: 3 },
  woman: { more: 'women', wrong: ['womans', 'woman'], n: 3 },
  child: { more: 'children', wrong: ['childs', 'child'], n: 4 },
};
const oneCard = p => ({ src: wordPic(p), label: `one ${p}` });
const manyCard = (p, label = `${NUMBERS[PLURALS[p].n]} ${PLURALS[p].more}`) => ({ src: wordPic(PLURALS[p].more), label });
// things and animals at a party or on a farm: their picture stands on the card as many times as there are
const THINGS = {
  balloon: 'bank/images/unit-07/balloon.jpg', present: 'bank/images/unit-07/present.jpg', cake: 'bank/images/unit-12/cake.webp',
  sandwich: 'bank/images/unit-04/cheese-sandwich.jpg', cow: 'bank/images/unit-13/cow.webp', horse: 'bank/images/unit-13/horse.webp',
  goat: 'bank/images/unit-13/goat.webp', donkey: 'bank/images/unit-13/donkey.webp', ball: 'apps/heal-the-planet/images/ball.png', photo: 'bank/images/unit-14/photo.webp',
};
const more = t => (t === 'sandwich' ? 'sandwiches' : `${t}s`);
const thingCard = (t, n, extra = {}) => ({ src: bankSrc(THINGS[t]), label: '', times: n, ...extra });
const noneCard = t => thingCard(t, 1, { mark: 'no' });

// ── THE RACE (the picture): Ruby, Omar, Zoe, Ben ───────────────
const PLACES = ['first', 'second', 'third', 'fourth'];
const RACE = [['Ruby', 'ruby'], ['Omar', 'omar'], ['Zoe', 'zoe'], ['Ben', 'ben']];
const raceCard = () => ({ src: wordPic('race'), label: '' });
const place = k => ({ src: wordPic(PLACES[k]), label: PLACES[k] });

// ── THE UNIT ───────────────────────────────────────────────────
const PEOPLE_WORDS = ['man', 'men', 'woman', 'women', 'child', 'children'], SPORT = ['race', 'finish line', ...PLACES];
const PEOPLE_PICS = Object.fromEntries(PEOPLE_WORDS.map(w => [w, wordPic(w)])), SPORT_PICS = Object.fromEntries(SPORT.map(w => [w, wordPic(w)]));
const UNIT = {
  number: 15,
  title: 'Well done!',
  key: 'unit15',                    // the start of every localStorage key: never change it
  quizTitle: 'Well done quiz',
  cover: ['race', 'first', 'children', 'finish line'].map(wordPic),
  pictures: () => [...Object.values(W).map(w => bankSrc(w.image)), ...Object.values(THINGS).map(bankSrc), ...RACE.map(([, id]) => `${KIT_CAST}${id}.png`)],
  words: {
    people: { name: 'One and more', columns: 3, list: () => ['man', 'woman', 'child', 'men', 'women', 'children'].map(w => ({ picture: wordPic(w), name: w })) },
    race:   { name: 'The race', columns: 3, list: () => SPORT.map(w => ({ picture: wordPic(w), name: w })) },
  },
};

// ── THE DIALOGUES ──────────────────────────────────────────────
const TALKS = {
  race: {
    name: 'Who was first?',
    picture: { src: wordPic('race') },
    deal() {
      const [a, b] = shuffle([0, 1, 2, 3]);
      return { a, b, hello: pickOne(['Look! There was a race!', 'Look at the race!']) };
    },
    steps({ a, b, hello }) {
      return [
        { say: [line(0, `${hello} Who was ${PLACES[a]}?`), line(1, `___ was ${PLACES[a]}.`)], cards: [raceCard()], act: ['👀', 'Look!'] },
        { say: [line(0, `And ${RACE[b][0]}?`), line(1, `${RACE[b][0]} was ___.`)], cards: [raceCard()], act: ['🤔', 'Think…'] },
        { say: [line('both', 'Well done, everyone!', 'good')], cards: RACE.map(([name, id], k) => ({ src: `${KIT_CAST}${id}.png`, label: PLACES[k] })), act: ['👍', 'Thumbs up!'] },
      ];
    },
  },
  many: {
    name: 'How many were there?',
    picture: { src: wordPic('men') },
    deal() {
      const [t, no] = shuffle(Object.keys(THINGS).filter(x => x !== 'cake'));
      return { p: pickOne(Object.keys(PLURALS)), t, no, n: pickOne([2, 3, 4, 5]) };
    },
    steps({ p, t, no, n }) {
      return [
        { say: [line(0, 'Were you at the party yesterday?'), line(1, 'Yes, I was! It was fun!', 'good')], cards: [thingCard('cake', 1)], act: ['👍', 'Thumbs up!'] },
        { say: [line(0, `How many ${PLURALS[p].more} were there?`), line(1, `There were ___ ${PLURALS[p].more}.`)], cards: [manyCard(p, '')], act: ['🖐', 'Count!'] },
        { say: [line(0, `Were there any ${more(t)}?`), line(1, `Yes, there were ___ ${more(t)}.`)], cards: [thingCard(t, n)], act: ['🖐', 'Count!'] },
        { say: [line(0, `Were there any ${more(no)}?`), line(1, `No, there weren’t any ___!`)], cards: [noneCard(no)], act: ['🙅', 'Shake your head!'] },
      ];
    },
  },
  game: {
    name: 'Let’s play!',
    picture: { src: bankSrc('apps/unit-10-talk/images/activities/play-game.jpg') },
    deal() {
      const t = pickOne(Object.keys(THINGS));
      return { t };
    },
    steps({ t }) {
      const game = { src: bankSrc('apps/unit-10-talk/images/activities/play-game.jpg') };
      return [
        { say: [line(0, 'Let’s play Snap!'), line(1, 'OK! Whose turn is it?')], cards: [game], act: ['👍', 'Thumbs up!'] },
        { say: [line(0, 'It’s my turn. Look!'), line(1, `It’s a ___!`)], cards: [thingCard(t, 1, { label: t })], act: ['👀', 'Look!'] },
        { say: [line(0, 'Now it’s your turn.'), line(1, 'Snap! I’m the winner!', 'good')], cards: [thingCard(t, 1), thingCard(t, 1)], act: ['👏', 'Clap!'], surprise: true },
        { say: [line(0, 'Congratulations! Well done!', 'good'), line(1, 'Thank you!')], cards: [place(0)], act: ['🤝', 'Shake hands!'] },
      ];
    },
  },
};

// ── PRACTICE ───────────────────────────────────────────────────
// one man → three ___
const oneMore = p => chooseItem({ cards: [oneCard(p), manyCard(p, '')], lines: [`one ${p}, ${NUMBERS[PLURALS[p].n]} ___`], ...among(PLURALS[p].more, PLURALS[p].wrong), say: `one ${p}, ${NUMBERS[PLURALS[p].n]} ${PLURALS[p].more}` });
// "There was a man." "There were three ___."
const sentenceMore = p => chooseItem({ cards: [manyCard(p, '')], lines: [`There were ${NUMBERS[PLURALS[p].n]} ___ at the party.`], ...among(PLURALS[p].more, PLURALS[p].wrong), say: `There were ${NUMBERS[PLURALS[p].n]} ${PLURALS[p].more} at the party.` });
const isAre = (p, many) => chooseItem({ cards: [many ? manyCard(p, '') : { ...oneCard(p), label: '' }], lines: [many ? `The ${PLURALS[p].more} ___ happy.` : `The ${p} ___ happy.`],
  ...yesNo(!many, 'was', 'were'), say: many ? `The ${PLURALS[p].more} were happy.` : `The ${p} was happy.` });

// some / any, were / weren't
function someItem(t, yes, gap) {
  const text = yes ? `There were some ${more(t)}.` : `There weren’t any ${more(t)}.`;
  const buttons = gap === 'word' ? yesNo(yes, 'some', 'any') : yesNo(yes, 'were', 'weren’t');
  return chooseItem({ cards: [yes ? thingCard(t, 3) : noneCard(t)], lines: [text.replace(buttons.choices[buttons.answer], '___')], ...buttons, say: text });
}
const makeSome = () => shuffle(Object.keys(THINGS)).slice(0, 7).map((t, k) => someItem(t, k % 2 === 0, k % 4 < 2 ? 'word' : 'be'));

// How many … were there?
function howMany(t, n) {
  const near = shuffle([n - 2, n - 1, n + 1, n + 2].filter(x => x > 1 && x < 7)).slice(0, 2);
  return chooseItem({ cards: [thingCard(t, n)], lines: [`How many ${more(t)} were there?`, 'There were ___.'], ...among(NUMBERS[n], near.map(x => NUMBERS[x])), say: `How many ${more(t)} were there? There were ${NUMBERS[n]}.` });
}
// the question itself: How many ___ were there?
const askMany = p => chooseItem({ cards: [manyCard(p, '')], lines: [`How many ___ were there?`, `There were ${NUMBERS[PLURALS[p].n]}.`], ...among(PLURALS[p].more, PLURALS[p].wrong),
  say: `How many ${PLURALS[p].more} were there? There were ${NUMBERS[PLURALS[p].n]}.` });

// look at a party, it goes away: how many, was there any
function partyScene() {
  return shuffle(Object.keys(THINGS)).slice(0, 3).map(t => [t, pickOne([2, 3, 4, 5])]);
}
function memoryAsk(scene, kind, t = pickOne(scene)[0]) {
  const cards = { scene: scene.map(([x, n]) => thingCard(x, n, { label: more(x) })), seconds: 9 };
  const n = (scene.find(([x]) => x === t) || [])[1];
  if (kind === 'many') { const { cards: _, ...item } = howMany(t, n); return memoryItem({ ...cards, ...item }); }
  const buttons = yesNo(kind === 'yes', 'Yes, there were.', 'No, there weren’t.');
  const answer = buttons.choices[buttons.answer] + (kind === 'yes' ? '' : ` There weren’t any ${more(t)}.`);
  return memoryItem({ ...cards, lines: [`Were there any ${more(t)}?`, '___'], ...buttons, fill: answer, say: `Were there any ${more(t)}? ${answer}` });
}
const makeMemory = () => shuffle(['many', 'many', 'many', 'yes', 'no']).map(kind => {
  const s = partyScene();
  return memoryAsk(s, kind, kind === 'no' ? pickOne(Object.keys(THINGS).filter(t => !s.some(([x]) => x === t))) : pickOne(s)[0]);
});

// the race: who, or which place
const raceWho = k => chooseItem({ cards: [raceCard()], lines: [`Who was ${PLACES[k]}?`], choices: RACE.map(r => r[0]).sort(), answer: RACE.map(r => r[0]).sort().indexOf(RACE[k][0]), say: `${RACE[k][0]} was ${PLACES[k]}.` });
const racePlace = k => chooseItem({ cards: [raceCard()], lines: [`${RACE[k][0]} was ___.`], choices: PLACES, answer: k, say: `${RACE[k][0]} was ${PLACES[k]}.` });
const numberPlace = k => chooseItem({ cards: [{ ...place(k), label: '' }], lines: [`${k + 1} → ___`], choices: PLACES, answer: k, say: PLACES[k] });

// the spelling of more than one: -s, -ies, -es
const SPELL = { teddy: ['teddies', 'teddys'], baby: ['babies', 'babys'], family: ['families', 'familys'], lolly: ['lollies', 'lollys'], boy: ['boys', 'boies'],
  toy: ['toys', 'toies'], monkey: ['monkeys', 'monkies'], donkey: ['donkeys', 'donkies'], sandwich: ['sandwiches', 'sandwichs'] };
const spellItem = w => chooseItem({ lines: [`one ${w}, two ___`], ...among(SPELL[w][0], [SPELL[w][1]]), say: `one ${w}, two ${SPELL[w][0]}` });

const orderSome = t => orderItem(`There were some ${more(t)} .`, thingCard(t, 3));
const orderAny = t => orderItem(`There weren’t any ${more(t)} .`, noneCard(t));
const orderMany = p => orderItem(`How many ${PLURALS[p].more} were there ?`, manyCard(p, ''));
const orderRace = k => orderItem(`${RACE[k][0]} was ${PLACES[k]} in the race .`, raceCard());

// find the mistake
function partyFix(kind, t, p, k = 0) {
  if (kind === 'any') return fixItem(`There weren’t *some* ${more(t)}.`, 'any', noneCard(t));
  if (kind === 'was') return fixItem(`There *was* some ${more(t)}.`, 'were', thingCard(t, 3));
  if (kind === 'people') return fixItem(`There were ${NUMBERS[PLURALS[p].n]} *${PLURALS[p].wrong[0]}*.`, PLURALS[p].more, manyCard(p, ''));
  if (kind === 'place') return fixItem(`${RACE[k][0]} was *${['one', 'two', 'three', 'four'][k]}* in the race.`, PLACES[k], raceCard());
  if (kind === 'one') return fixItem(`There were three *${t}*.`, more(t), thingCard(t, 3));
  return fixItem(`There were some ${more(t)}.`, null, thingCard(t, 4));
}
const makeFix = () => {
  const things = shuffle(Object.keys(THINGS));
  return shuffle(['any', 'was', 'people', 'place', 'one', 'ok', 'ok']).map((kind, i) => partyFix(kind, things[i], pickOne(Object.keys(PLURALS)), pickOne([0, 1, 2, 3])));
};

// listen: the number or some/any → the picture; the place → the ribbon
function hearMany(t, n) {
  const other = pickOne(Object.keys(THINGS).filter(x => x !== t)), m = n > 3 ? n - 2 : n + 2;
  const all = shuffle([thingCard(t, n), thingCard(t, m), thingCard(other, n)]);
  return listenItem({ say: `There were ${NUMBERS[n]} ${more(t)}.`, pictures: true, choices: all, answer: all.findIndex(c => c.src === bankSrc(THINGS[t]) && c.times === n) });
}
function hearPeople(w, others) {
  const { choices, answer } = among(w, others);
  return listenItem({ say: w in PLURALS ? `There was one ${w}.` : `There were some ${w}.`, pictures: true, choices: choices.map(x => ({ src: wordPic(x) })), answer });
}
const hearPlace = k => { const { choices, answer } = among(k, shuffle([0, 1, 2, 3].filter(x => x !== k)).slice(0, 2));
  return listenItem({ say: `I was ${PLACES[k]} in the race!`, pictures: true, choices: choices.map(x => ({ src: wordPic(PLACES[x]) })), answer }); };
const makeListen = () => {
  const [p, q] = shuffle(Object.keys(PLURALS)), [t, u] = shuffle(Object.keys(THINGS)), [a, b] = shuffle([0, 1, 2, 3]);
  return shuffle([hearMany(t, pickOne([2, 3, 4])), hearMany(u, pickOne([4, 5])), hearPeople(p, [PLURALS[p].more, PLURALS[q].more]), hearPeople(PLURALS[q].more, [q, PLURALS[p].more]), hearPlace(a), hearPlace(b)]);
};

const SPORTS_DAY = { title: 'Sports day', picture: wordPic('race'), lines: [
  'Yesterday was sports day at our school.', 'There were some men and women at the finish line.', 'There were four children in my race.',
  'I was first! I was very happy.', 'Omar was second and Zoe was third.', 'Ben was fourth, but he wasn’t sad.', 'There were some sandwiches, but there weren’t any sweets.', 'Well done, everyone! Ruby'] };
const DONKEY = { title: 'The little donkey', picture: bankSrc(THINGS.donkey), lines: [
  'There was a little donkey on a farm.', 'There were some horses, too. They were bigger and faster than the donkey.', 'One day there was a race.',
  'There were some carrots next to the finish line.', 'The horses were hungry. “Look! Carrots!”', 'The donkey wasn’t hungry. He was first!', '“Well done, little donkey!” said the children.'] };
const readBook = () => [
  readItem(SPORTS_DAY, 'Where were the men and women?', ['in the race', 'at the finish line', 'in the classroom'], 1, 1),
  readItem(SPORTS_DAY, 'How many children were there in the race?', ['three', 'four', 'five'], 1, 2),
  readItem(SPORTS_DAY, 'Who was third?', ['Omar', 'Ben', 'Zoe'], 2, 4),
  readItem(SPORTS_DAY, 'Was Ben sad?', ['Yes, he was.', 'No, he wasn’t.'], 1, 5),
  readItem(SPORTS_DAY, 'Were there any sweets?', ['Yes, there were.', 'No, there weren’t.'], 1, 6),
];
const readMore = () => [
  readItem(DONKEY, 'Which animals were faster?', ['the horses', 'the donkeys'], 0, 1),
  readItem(DONKEY, 'Where were the carrots?', ['under a tree', 'in the fridge', 'next to the finish line'], 2, 3),
  readItem(DONKEY, 'How were the horses?', ['They were tired.', 'They were hungry.', 'They were sad.'], 1, 4),
  readItem(DONKEY, 'Was the donkey hungry?', ['Yes, he was.', 'No, he wasn’t.'], 1, 5),
  readItem(DONKEY, 'Who was first?', ['a horse', 'the donkey', 'a child'], 1, 5),
];

const SOUNDS = { pairs: [['sing', 'sink'], ['king', 'kink'], ['ring', 'rink'], ['wing', 'wink'], ['thing', 'think'], ['bang', 'bank']],
  a: ['ring', 'king', 'swing', 'sing', 'long', 'wing'], b: ['bank', 'sink', 'pink', 'think', 'drink', 'thank'] };
const soundsBook = () => [hearItem('sink', 'sing'), sameItem('ring', 'king', ['bank', 'pink']), hearItem('thing', 'think'), oddItem('pink', ['swing', 'king', 'ring']),
  sameItem('sink', 'pink', ['ring', 'swing']), oddItem('wing', ['bank', 'sink', 'drink'])];

const WRITE = [{ title: 'Sports day at our school', lines: ['There were some ___.', 'There weren’t any ___.', 'There were ___ children in the race.', '___ was first and ___ was second.'],
  words: ['men', 'women', 'teachers', 'balloons', 'sandwiches', 'cakes', 'cows', 'four', 'six', 'ten'],
  model: ['There were some men and women.', 'There weren’t any balloons.', 'There were six children in the race.', 'Ruby was first and Omar was second.'] }];
const WRITE_MORE = [{ title: 'A party yesterday', lines: ['Yesterday there was a party.', 'There were ___ children and ___ women.', 'There were some ___ and some ___.', 'There weren’t any ___.'],
  words: ['balloons', 'presents', 'cakes', 'sandwiches', 'games', 'men', 'dogs', 'two', 'five', 'nine'],
  model: ['Yesterday there was a party.', 'There were nine children and two women.', 'There were some balloons and some cakes.', 'There weren’t any dogs.'] }];

const T1 = 'Words & sounds', T2 = 'Grammar', T3 = 'Listen, read, write';
const personWord = (w, way) => wordItem(w, PEOPLE_PICS, way, w in PLURALS ? 'one ___' : `some ___`, PEOPLE_WORDS.filter(x => (x in PLURALS) === (w in PLURALS) && x !== w));
const EXERCISES = {
  people: { tab: T1, name: 'Man, men…', picture: { src: wordPic('women') },
    book: () => PEOPLE_WORDS.map((w, k) => personWord(w, k % 2 ? 'word' : 'picture')),
    make: () => shuffle(PEOPLE_WORDS).map((w, k) => personWord(w, ['hear', 'word', 'picture'][k % 3])) },
  race: { tab: T1, name: 'Who was first?', picture: { src: wordPic('race') },
    book: () => [numberPlace(0), numberPlace(2), raceWho(0), racePlace(1), raceWho(3), racePlace(2)],
    make: () => shuffle([...shuffle([0, 1, 2, 3]).slice(0, 2).map(numberPlace), ...shuffle([0, 1, 2, 3]).slice(0, 2).map(raceWho), ...shuffle([0, 1, 2, 3]).slice(0, 2).map(racePlace)]) },
  spell: { tab: T1, name: 'One teddy, two…', picture: { src: bankSrc('apps/heal-the-planet/images/teddy.png') },
    book: () => ['teddy', 'boy', 'family', 'monkey', 'baby', 'toy'].map(spellItem), make: () => shuffle(Object.keys(SPELL)).slice(0, 7).map(spellItem) },
  sounds: { tab: T1, name: 'Sounds: ring / pink', picture: { src: wordPic('third') }, book: soundsBook, make: () => soundRound(SOUNDS) },
  remember: { tab: T1, ...rememberWords(15, [14, 13, 11, 8]) },
  more: { tab: T2, name: 'One man, three…', picture: { src: wordPic('men') },
    book: () => [oneMore('man'), oneMore('woman'), oneMore('child'), isAre('man', false), isAre('child', true), sentenceMore('woman')],
    make: () => shuffle([...shuffle(['man', 'woman', 'child']).slice(0, 2).map(oneMore), ...Object.keys(PLURALS).map(sentenceMore), isAre(pickOne(['man', 'woman', 'child']), false), isAre(pickOne(['man', 'woman', 'child']), true)]) },
  some: { tab: T2, name: 'some / any', picture: thingCard('balloon', 1), make: makeSome,
    book: () => [someItem('balloon', true, 'word'), someItem('cow', false, 'word'), someItem('present', true, 'be'), someItem('cake', false, 'be'), someItem('sandwich', true, 'word'), someItem('photo', false, 'word')] },
  many: { tab: T2, name: 'How many were there?', picture: thingCard('goat', 1),
    book: () => [howMany('goat', 4), askMany('man'), howMany('balloon', 5), askMany('child'), howMany('horse', 3), askMany('woman')],
    make: () => shuffle([...shuffle(Object.keys(THINGS)).slice(0, 4).map(t => howMany(t, pickOne([2, 3, 4, 5, 6]))), ...shuffle(Object.keys(PLURALS)).slice(0, 2).map(askMany)]) },
  memory: { tab: T2, name: 'Look and remember', picture: { src: bankSrc('bank/images/cast-new/alice/thinking.png') }, make: makeMemory,
    book: () => [memoryAsk([['balloon', 4], ['present', 2], ['cake', 3]], 'many', 'balloon'), memoryAsk([['cow', 3], ['goat', 5], ['horse', 2]], 'no', 'donkey'),
      memoryAsk([['sandwich', 3], ['ball', 2], ['cake', 4]], 'many', 'ball'), memoryAsk([['donkey', 2], ['balloon', 3], ['photo', 4]], 'yes', 'photo')] },
  order: { tab: T2, name: 'Order the words', picture: { src: wordPic('finish line') },
    book: () => [orderSome('balloon'), orderAny('cow'), orderMany('child'), orderRace(0), orderMany('man')],
    make: () => { const [a, b, c] = shuffle(Object.keys(THINGS)); return shuffle([orderSome(a), orderSome(c), orderAny(b), orderMany(pickOne(Object.keys(PLURALS))), orderRace(pickOne([0, 1, 2, 3])), orderItem('Were there any women ?', manyCard('woman', ''))]); } },
  fix: { tab: T2, name: 'Find the mistake', picture: { src: wordPic('children') }, make: makeFix,
    book: () => [partyFix('people', '', 'man'), partyFix('any', 'cow'), partyFix('ok', 'balloon'), partyFix('was', 'goat'), partyFix('place', '', '', 0), partyFix('people', '', 'child')] },
  listen: { tab: T3, name: 'Listen!', picture: { src: wordPic('second') }, make: makeListen,
    book: () => [hearPeople('woman', ['women', 'men']), hearMany('balloon', 3), hearPeople('men', ['man', 'women']), hearPlace(2), hearMany('cow', 4), hearPlace(0)] },
  read: { tab: T3, name: 'Read', picture: { src: wordPic('race') }, book: readBook, make: readMore },
  write: { tab: T3, name: 'Write', picture: { src: wordPic('first') }, book: () => WRITE.map(writeItem), make: () => WRITE_MORE.map(writeItem) },
};

// ── THE QUIZ ───────────────────────────────────────────────────
const QUIZ_KINDS = {
  plural() {
    const p = draw('quiz-plural', Object.keys(PLURALS));
    return { ask: `one ${p}, ${NUMBERS[PLURALS[p].n]} ___`, pics: [wordPic(PLURALS[p].more)], options: [PLURALS[p].more, ...PLURALS[p].wrong].map(text => ({ text })), answer: 0 };
  },
  some() {
    const t = draw('quiz-some', Object.keys(THINGS)), yes = Math.random() < .5;
    return { ask: yes ? `There were ___ ${more(t)}.` : `There weren’t ___ ${more(t)}.`, pics: [bankSrc(THINGS[t])], options: [{ text: 'some' }, { text: 'any' }], answer: yes ? 0 : 1, fixed: true };
  },
  who() {
    const k = draw('quiz-who', [0, 1, 2, 3]);
    return { ask: `Who was ${PLACES[k]}?`, pics: [wordPic('race')], options: [RACE[k], ...RACE.filter((_, i) => i !== k)].map(r => ({ text: r[0] })), answer: 0 };
  },
  place() {
    const k = draw('quiz-place', [0, 1, 2, 3]);
    return { ask: `Which picture? ${PLACES[k]}`, options: [k, ...[0, 1, 2, 3].filter(x => x !== k)].map(x => ({ pic: wordPic(PLACES[x]), label: PLACES[x] })), answer: 0 };
  },
  people() {
    const p = draw('quiz-people', Object.keys(PLURALS));
    return { ask: `How many ${PLURALS[p].more} were there?`, pics: [wordPic(PLURALS[p].more)], options: [PLURALS[p].n, PLURALS[p].n - 1, PLURALS[p].n + 1].map(n => ({ text: `There were ${NUMBERS[n]}.` })), answer: 0 };
  },
};

// ── COPY THE DIALOGUES ─────────────────────────────────────────
const COPY_DIALOGUES = [
  function race() {
    const [a, b] = shuffle([0, 1, 2, 3]);
    return { cards: [raceCard()], lines: [A(`Who was ${PLACES[a]}?`), B(`${RACE[a][0]} was ${PLACES[a]}.`), A(`Who was ${PLACES[b]}?`), B(`${RACE[b][0]} was ${PLACES[b]}.`)] };
  },
  function many() {
    const p = pickOne(Object.keys(PLURALS)), t = pickOne(Object.keys(THINGS));
    return { cards: [manyCard(p, ''), noneCard(t)], lines: [A(`How many ${PLURALS[p].more} were there?`), B(`There were ${NUMBERS[PLURALS[p].n]}.`), A(`Were there any ${more(t)}?`), B('No, there weren’t.')] };
  },
  function game() {
    return { cards: [place(0)], lines: [A('Let’s play a game!'), B('OK! Whose turn is it?'), A('It’s your turn.'), B('Hooray! I’m the winner!')] };
  },
];
