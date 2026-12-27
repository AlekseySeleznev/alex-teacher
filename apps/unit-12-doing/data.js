// Unit 12 (Family and Friends 2, "You're sleeping!"): What are you doing? I'm … / What's he doing? He's … /
// What are they doing? They're … . The app itself is the unit kit (shared/unit-kit.js, shared/unit-practice.js,
// shared/unit-tasks.js);
// this file is everything that belongs to Unit 12. The words and pictures come from bank/units/unit-12.js.

const W = bankWords(12);
const wordPic = en => bankSrc(W[en].image);

// ── PEOPLE: the cast in the "Getting ready" pictures (bank/images/cast/) ─────────
const PEOPLE = {
  sam:     { name: 'Sam',   he: true },
  alice:   { name: 'Alice', he: false },
  mum:     { name: 'Mum',   he: false },
  dad:     { name: 'Dad',   he: true },
  sister:  { name: 'Lily',  he: false },
  brother: { name: 'Jake',  he: true },
};
const personCard = (p, extra = {}) => castCard(p, PEOPLE[p].name, extra);
const heShe = p => (PEOPLE[p].he ? 'he' : 'she');
const HeShe = p => (PEOPLE[p].he ? 'He' : 'She');
const hisHer = p => (PEOPLE[p].he ? 'his' : 'her');

// ── WHAT THEY ARE DOING: the bank's "Getting ready" words ─────────
// who: the people in the picture. {my}: my / your / his / her / their. girls: a boy never says "I'm choosing a dress".
const DOINGS = {
  'make a cake':    { ing: 'making a cake',      who: ['alice', 'mum'] },
  'wash the car':   { ing: 'washing the car',    who: ['dad', 'sam'] },
  'brush my hair':  { ing: 'brushing {my} hair', who: ['sister'] },
  'take photos':    { ing: 'taking photos',      who: ['brother'] },
  'choose a dress': { ing: 'choosing a dress',   who: ['alice'], girls: true },
};
const ing = (d, my = 'my') => DOINGS[d].ing.replace('{my}', my);
const doingCard = (d, my = 'my', extra = {}) => ({ src: wordPic(d), label: ing(d, my), ...extra });
const doingsReady = () => atLeast(3, Object.keys(DOINGS).filter(d => ready(doingCard(d))), Object.keys(DOINGS));
const forBoy = (list, boy) => (boy ? list.filter(d => !DOINGS[d].girls) : list);
// one person and what they are doing: [['dad', 'wash the car'], …]
const personDoings = () => doingsReady().flatMap(d => DOINGS[d].who.map(p => [p, d]));
const twoPeople = () => doingsReady().filter(d => DOINGS[d].who.length > 1);
const names = d => DOINGS[d].who.map(p => PEOPLE[p].name).join(' and ');
// "She's brushing her hair."
const doingSentence = (p, d) => `${HeShe(p)}’s ${ing(d, hisHer(p))}.`;

// ── THE WEDDING: the bank's "Celebrations" words ───────────────
const WEDDING = ['wedding', 'bride', 'guests', 'cake', 'band', 'invitation'];
const weddingCard = (w, extra = {}) => ({ src: wordPic(w), label: w, ...extra });
const weddingReady = () => atLeast(3, WEDDING.filter(w => ready(weddingCard(w))), WEDDING);
const whereIs = w => (w === 'guests' ? 'Where are the guests?' : `Where’s the ${w}?`);

// ── MORE ACTIONS, from the older units and Unit 10 (the sentence is "Alice is riding a horse") ──
// verb: the word without -ing (Find the mistake)
const U10_ACT = 'apps/unit-10-talk/images/activities/';
const ACTIONS = [
  ...Object.keys(DOINGS).map(d => ({ src: wordPic(d), who: DOINGS[d].who, ing: DOINGS[d].ing, verb: d.split(' ')[0] })),
  { src: bankSrc('bank/images/unit-03/ride-a-horse.webp'), who: ['alice'], ing: 'riding a horse', verb: 'ride' },
  { src: bankSrc('bank/images/unit-06/listen-to-music.jpg'), who: ['alice'], ing: 'listening to music', verb: 'listen' },
  { src: bankSrc(U10_ACT + 'kite.jpg'), who: ['alice'], ing: 'flying a kite', verb: 'fly' },
  { src: bankSrc(U10_ACT + 'swimming.jpg'), who: ['alice'], ing: 'swimming', verb: 'swim' },
  { src: bankSrc('bank/images/unit-03/skate.jpg'), who: ['ruby'], ing: 'skating', verb: 'skate' },
  { src: bankSrc('bank/images/unit-03/skateboard.jpg'), who: ['ben'], ing: 'skateboarding', verb: 'skateboard' },
  { src: bankSrc('bank/images/unit-03/play-tennis.jpg'), who: ['omar'], ing: 'playing tennis', verb: 'play' },
  { src: bankSrc('bank/images/unit-06/write-an-email.jpg'), who: ['sam'], ing: 'writing an email', verb: 'write' },
  { src: bankSrc('bank/images/unit-08/go-to-bed.jpg'), who: ['sam'], ing: 'sleeping', verb: 'sleep' },
  { src: bankSrc(U10_ACT + 'read-book.jpg'), who: ['sam'], ing: 'reading a book', verb: 'read' },
  { src: bankSrc(U10_ACT + 'watch-tv.jpg'), who: ['sam'], ing: 'watching TV', verb: 'watch' },
  { src: bankSrc(U10_ACT + 'football.jpg'), who: ['sam'], ing: 'playing football', verb: 'play' },
  { src: bankSrc(U10_ACT + 'play-game.jpg'), who: ['sam', 'alice'], ing: 'playing a game', verb: 'play' },
  { src: bankSrc(U10_ACT + 'picnic.jpg'), who: ['sam', 'alice'], ing: 'having a picnic', verb: 'have' },
  { src: bankSrc(U10_ACT + 'snowman.jpg'), who: ['sam', 'alice'], ing: 'making a snowman', verb: 'make' },
  { src: bankSrc('bank/images/unit-08/have-breakfast.jpg'), who: ['sam', 'alice'], ing: 'having breakfast', verb: 'have' },
];
const isThey = a => a.who.length > 1;
const isHe = a => !isThey(a) && Boolean(FOLK[a.who[0]].he);
const Pron = a => (isThey(a) ? 'They' : isHe(a) ? 'He' : 'She');
const Being = a => (isThey(a) ? 'They’re' : `${Pron(a)}’s`);
const whoNames = a => a.who.map(p => FOLK[p].name).join(' and ');
const ingOf = (a, of = a) => a.ing.replace('{my}', isThey(of) ? 'their' : isHe(of) ? 'his' : 'her');
const actionSentence = a => `${Being(a)} ${ingOf(a)}.`;
const actionCard = a => ({ src: a.src, label: '' });
const action = (who, text) => ACTIONS.find(a => a.who[0] === who && a.ing.startsWith(text));
const he = () => ACTIONS.filter(isHe), she = () => ACTIONS.filter(a => !isThey(a) && !isHe(a)), they = () => ACTIONS.filter(isThey);

// ── THE UNIT ───────────────────────────────────────────────────
const UNIT = {
  number: 12,
  title: 'What are you doing?',
  key: 'unit12',                    // the start of every localStorage key: never change it
  quizTitle: 'Doing quiz',
  cover: ['make a cake', 'wash the car', 'take photos', 'cake'].map(wordPic),
  pictures: () => [...Object.values(W).map(w => bankSrc(w.image)), ...Object.keys(PEOPLE).map(p => personCard(p).src), ...ACTIONS.map(a => a.src), GIFT.src],
  words: {
    ready:   { name: 'Getting ready', columns: 3, list: () => Object.keys(DOINGS).map(d => ({ picture: wordPic(d), name: d })) },
    doing:   { name: 'What are they doing?', columns: 3, list: () => Object.keys(DOINGS).map(d => {
      const who = DOINGS[d].who;
      return { picture: wordPic(d), name: who.length > 1 ? `They’re ${ing(d, 'their')}.` : doingSentence(who[0], d) };
    }) },
    wedding: { name: 'The wedding', columns: 3, list: () => WEDDING.map(w => ({ picture: wordPic(w), name: w })) },
  },
};

const GIFT = { src: bankSrc('bank/images/unit-07/present.jpg'), label: 'a present' };

// ── THE DIALOGUES (in pairs, twice: the second time with the roles swapped) ──
// deal(boy) is what chance decides for one talk (boy: the student who answers is a boy);
// steps(deal) is what the screen shows. who 0 asks, who 1 answers; ___ is a gap the child fills aloud.
const TALKS = {
  you: {
    name: 'What are you doing?',
    picture: doingCard('make a cake'),
    deal(boy) {
      return {
        d: pickOne(forBoy(doingsReady(), boy)),
        hello: pickOne(['Hello! What are you doing?', 'Hi! What are you doing?', 'Hi! What are you doing today?']),
        oh: pickOne(['Oh! You’re', 'Look! You’re', 'Wow! You’re']),
      };
    },
    steps({ d, hello, oh }) {
      return [
        { say: [line(0, hello), line(1, 'I’m ___.')], cards: [doingCard(d, 'my')], act: ['🎭', 'Act it out!'] },
        { say: [line(0, `${oh} ___!`), line(1, 'Yes! Look!', 'good')], cards: [doingCard(d, 'your')], act: ['👍', 'Thumbs up!'] },
      ];
    },
  },

  heShe: {
    name: 'What’s she doing?',
    picture: personCard('sister'),
    deal() {
      // a boy and a girl, so both "he" and "she" come up
      const all = personDoings();
      const pair = shuffle([pickOne(all.filter(([p]) => PEOPLE[p].he)), pickOne(all.filter(([p]) => !PEOPLE[p].he))]);
      return { pair, look: pickOne(['Look! Who’s that?', 'Who’s that?']) };
    },
    steps({ pair: [[p, d], [q, e]], look }) {
      return [
        { say: [line(0, look), line(1, 'That’s ___.')], cards: [personCard(p)], act: ['👀', 'Look!'] },
        { say: [line(0, `What’s ${heShe(p)} doing?`), line(1, `${HeShe(p)}’s ___.`)],
          cards: [personCard(p), doingCard(d, hisHer(p))], act: ['🤔', 'Think…'] },
        { say: [line(0, `And what’s ${PEOPLE[q].name} doing?`), line(1, `${HeShe(q)}’s ___.`)],
          cards: [personCard(q), doingCard(e, hisHer(q))], act: ['🤔', 'Think…'] },
      ];
    },
  },

  they: {
    name: 'What are they doing?',
    picture: doingCard('wash the car', 'their'),
    deal(boy) {
      const d = pickOne(twoPeople().length ? twoPeople() : ['make a cake', 'wash the car']);
      return { d, mine: pickOne(forBoy(doingsReady().filter(x => x !== d), boy)) };
    },
    steps({ d, mine }) {
      return [
        { say: [line(0, 'Look! An invitation!'), line(1, 'Hooray! It’s a wedding!', 'good')],
          cards: [weddingCard('invitation'), weddingCard('wedding')], act: ['👀', 'Look!'] },
        { say: [line(0, `What are ${names(d)} doing?`), line(1, 'They’re ___.')],
          cards: [doingCard(d, 'their')], act: ['🤔', 'Think…'] },
        { say: [line(0, 'And what are you doing?'), line(1, 'I’m ___.')], cards: [doingCard(mine, 'my')], act: ['🎭', 'Act it out!'] },
      ];
    },
  },

  // what people say at a party: the door, the present, the friends, goodbye
  party: {
    name: 'At the party',
    picture: weddingCard('cake'),
    deal() {
      return { a: pickOne(ACTIONS.filter(a => ['playing a game', 'taking photos', 'listening to music'].includes(a.ing))),
        hello: pickOne(['Hello! Welcome to the party!', 'Hi! Come in! Welcome to the party!']) };
    },
    steps({ a, hello }) {
      return [
        { say: [line(0, hello), line(1, 'Thank you! This is for you.')], cards: [GIFT], act: ['🎁', 'Give the present!'] },
        { say: [line(0, 'Wow, thank you!'), line(1, 'You’re welcome!', 'good')], cards: [GIFT], act: ['👍', 'Thumbs up!'] },
        { say: [line(0, `Look! What${isThey(a) ? ' are' : '’s'} ${whoNames(a)} doing?`), line(1, `${Being(a)} ___.`)],
          cards: [{ ...actionCard(a), label: ingOf(a) }], act: ['👀', 'Look!'] },
        { say: [line(1, 'Thank you for having me!'), line(0, 'You’re welcome! Goodbye!')], cards: [weddingCard('cake')], act: ['👋', 'Wave goodbye!'] },
      ];
    },
  },
};

// ── PRACTICE (shared/unit-practice.js) ─────────────────────────
const SUBJECTS = ['I’m', 'He’s', 'She’s', 'They’re'];

// a picture: "What's Dad doing?" "___ washing the car." → I'm / He's / She's / They're
function subjectItem(kind, p, d) {
  if (kind === 'i') {
    return chooseItem({ cards: [doingCard(d, 'my')], lines: ['What are you doing?', `___ ${ing(d, 'my')}.`],
      choices: SUBJECTS, answer: 0, talk: pickOne(DOINGS[d].who), say: `What are you doing? I’m ${ing(d, 'my')}.` });
  }
  if (kind === 'they') {
    return chooseItem({ cards: [doingCard(d, 'their')], lines: [`What are ${names(d)} doing?`, `___ ${ing(d, 'their')}.`],
      choices: SUBJECTS, answer: 3, say: `What are ${names(d)} doing? They’re ${ing(d, 'their')}.` });
  }
  return chooseItem({ cards: [personCard(p), doingCard(d, hisHer(p))], lines: [`What’s ${PEOPLE[p].name} doing?`, `___ ${ing(d, hisHer(p))}.`],
    choices: SUBJECTS, answer: PEOPLE[p].he ? 1 : 2, say: `What’s ${PEOPLE[p].name} doing? ${doingSentence(p, d)}` });
}
function makeSubject() {
  const one = shuffle(personDoings());
  const he = one.filter(([p]) => PEOPLE[p].he), she = one.filter(([p]) => !PEOPLE[p].he);
  return shuffle([
    ...he.slice(0, 2).map(([p, d]) => subjectItem('he', p, d)),
    ...she.slice(0, 2).map(([p, d]) => subjectItem('she', p, d)),
    subjectItem('they', null, pickOne(twoPeople())),
    subjectItem('i', null, pickOne(doingsReady())),
  ]);
}

// "What's Mum doing?" "She's ___." → three pictures, one of them hers
function findItem(p, d) {
  const others = shuffle(doingsReady().filter(x => !DOINGS[x].who.includes(p))).slice(0, 2);
  const choices = shuffle([d, ...others]).map(x => noLabel(doingCard(x, hisHer(p))));
  return chooseItem({ cards: [personCard(p)], lines: [`What’s ${PEOPLE[p].name} doing?`, `${HeShe(p)}’s ___.`],
    pictures: true, choices, answer: choices.findIndex(c => c.src === wordPic(d)), fill: ing(d, hisHer(p)),
    say: `What’s ${PEOPLE[p].name} doing? ${doingSentence(p, d)}` });
}
const makeFind = () => varied(personDoings(), 6, ([p, d]) => [p, d]).map(([p, d]) => findItem(p, d));

// the question: "___ Dad doing?" → What's / What are
function askItem(who, d) {
  const one = PEOPLE[who];
  const subject = who === 'you' ? 'you' : who === 'they' ? names(d) : one.name;
  const answer = who === 'you' ? `I’m ${ing(d, 'my')}.` : who === 'they' ? `They’re ${ing(d, 'their')}.` : doingSentence(who, d);
  const card = who === 'you' ? doingCard(d, 'my') : who === 'they' ? doingCard(d, 'their') : doingCard(d, hisHer(who));
  const buttons = twoButtons('What’s', 'What are', Boolean(one));
  return chooseItem({ cards: [card], lines: [`___ ${subject} doing?`, answer], ...buttons,
    say: `${buttons.fill} ${subject} doing? ${answer}` });
}
function makeAsk() {
  const one = varied(personDoings(), 3, ([p, d]) => [p, d]).map(([p, d]) => askItem(p, d));
  return shuffle([...one, askItem('they', pickOne(twoPeople())), askItem('you', pickOne(doingsReady())), askItem('you', pickOne(doingsReady()))]);
}

// order the words
function makeOrder() {
  const [p, d] = pickOne(personDoings()), t = pickOne(twoPeople()), m = pickOne(doingsReady());
  const [q, e] = pickOne(personDoings().filter(([x]) => PEOPLE[x].he !== PEOPLE[p].he));
  return shuffle([
    orderItem('What are you doing ?', doingCard(m)),
    orderItem(`I’m ${ing(m, 'my')} .`, doingCard(m)),
    orderItem(`What’s ${heShe(p)} doing ?`, personCard(p)),
    orderItem(`${HeShe(q)}’s ${ing(e, hisHer(q))} .`, doingCard(e)),
    orderItem('What are they doing ?', doingCard(t)),
    orderItem(`They’re ${ing(t, 'their')} .`, doingCard(t)),
  ]);
}

// the wedding words: a word → three pictures, or a picture → three words
function weddingItem(w, way) {
  const others = shuffle(weddingReady().filter(x => x !== w)).slice(0, 2);
  const all = shuffle([w, ...others]);
  if (way === 'picture') {
    return chooseItem({ lines: [whereIs(w)], pictures: true, choices: all.map(x => noLabel(weddingCard(x))),
      answer: all.indexOf(w), fill: w, say: whereIs(w) });
  }
  return chooseItem({ cards: [noLabel(weddingCard(w))], lines: [w === 'guests' ? 'They’re the ___.' : 'It’s the ___.'],
    choices: all, answer: all.indexOf(w), say: (w === 'guests' ? 'They’re the ' : 'It’s the ') + w + '.' });
}
const makeWedding = () => shuffle(weddingReady()).slice(0, 6).map((w, k) => weddingItem(w, k % 2 ? 'picture' : 'word'));

// "Is Alice riding a horse?" → Yes, she is. / No, she isn't. (and then what she is doing)
function yesNoItem(a, asked = a) {
  const p = isThey(a) ? 'they' : isHe(a) ? 'he' : 'she';
  const buttons = yesNo(asked === a, `Yes, ${p} ${isThey(a) ? 'are' : 'is'}.`, `No, ${p} ${isThey(a) ? 'aren’t' : 'isn’t'}.`);
  const answer = buttons.choices[buttons.answer] + (asked === a ? '' : ` ${actionSentence(a)}`);
  const question = `${isThey(a) ? 'Are' : 'Is'} ${whoNames(a)} ${ingOf(asked, a)}?`;
  return chooseItem({ cards: [actionCard(a)], lines: [question, '___'], ...buttons, fill: answer, say: `${question} ${answer}` });
}
const makeYesNo = () => shuffle([...shuffle(he()).slice(0, 2), ...shuffle(she()).slice(0, 2), ...shuffle(they()).slice(0, 2)])
  .map((a, k) => yesNoItem(a, k % 2 ? a : pickOne(ACTIONS.filter(x => x.ing !== a.ing && !x.ing.includes('dress') && x.verb !== a.verb))));

// find the mistake: the wrong be, the wrong person, the verb without -ing, or no mistake
function doingFix(a, kind) {
  const [first, ...rest] = ingOf(a).split(' '), tail = rest.length ? ` ${rest.join(' ')}.` : '';
  const end = tail ? '' : '.';
  if (kind === 'ing') return fixItem(`${Being(a)} *${a.verb}*${end}${tail}`, first, actionCard(a));
  if (kind === 'be') return fixItem(`${whoNames(a)} *${isThey(a) ? 'is' : 'are'}* ${ingOf(a)}.`, isThey(a) ? 'are' : 'is', actionCard(a));
  if (kind === 'who') return fixItem(`*${isHe(a) ? 'She’s' : 'He’s'}* ${ingOf(a)}.`, Being(a), actionCard(a));
  return fixItem(actionSentence(a), null, actionCard(a));
}
const makeFix = () => {
  const all = varied(ACTIONS, 7, a => [a.verb, ...a.who]);
  return ['ing', 'be', 'who', 'ok', 'ing', 'be', 'ok'].map((kind, k) => doingFix(all[k], kind)).sort(() => Math.random() - .5);
};

// listen: a sentence → its picture (the others differ in the person or in the action), or a question → its answer
function hearAction(a, others) {
  const rest = others || varied(ACTIONS.filter(x => x !== a && actionSentence(x) !== actionSentence(a)), 2, x => [x.verb]);
  const { choices, answer } = among(a, rest);
  return listenItem({ say: actionSentence(a), pictures: true, choices: choices.map(actionCard), answer });
}
function hearQuestion(a) {
  const other = pickOne(ACTIONS.filter(x => x.verb !== a.verb));
  const say = `What${isThey(a) ? ' are they' : isHe(a) ? '’s he' : '’s she'} doing?`;
  const wrong = isThey(a) ? `She’s ${ingOf(a, she()[0])}.` : `They’re ${ingOf(a, they()[0])}.`;
  return listenItem({ say, ask: 'Listen to the question!', cards: [actionCard(a)], ...among(actionSentence(a), [wrong, `${Being(a)} ${ingOf(other, a)}.`]) });
}
const makeListen = () => [...varied(ACTIONS, 5, a => [a.verb, ...a.who]).map(a => hearAction(a)), hearQuestion(pickOne(they())), hearQuestion(pickOne([...he(), ...she()]))];

// two texts to read
const EMAIL = { title: 'An email from Alice', picture: wordPic('make a cake'), lines: [
  'Hi, Ruby!', 'It’s Aunt Rosa’s wedding today!', 'We’re getting ready.', 'Mum is making a big cake.', 'Dad and Sam are washing the car.',
  'Lily is brushing her hair.', 'Jake is taking photos.', 'I’m choosing a dress. I like the blue dress!', 'See you at the party!'] };
const PARTY = { title: 'At the wedding party', picture: wordPic('band'), lines: [
  'I’m at the wedding!', 'The band is playing and the guests are dancing.', 'The bride is wearing a long white dress.',
  'Dad isn’t dancing. He’s eating cake.', 'Omar and Zoe are playing a game.', 'What’s Biscuit doing? He’s eating cake, too! Naughty dog!',
  'Where’s Sam? Oh! He’s sleeping under the table!'] };
const readBook = () => [
  readItem(EMAIL, 'Who is making a cake?', ['Mum', 'Lily', 'Alice'], 0, 3),
  readItem(EMAIL, 'What are Dad and Sam doing?', ['They’re taking photos.', 'They’re washing the car.', 'They’re making a cake.'], 1, 4),
  readItem(EMAIL, 'Is Lily choosing a dress?', ['Yes, she is.', 'No, she isn’t.'], 1, 5),
  readItem(EMAIL, 'What’s Jake doing?', ['He’s washing the car.', 'He’s brushing his hair.', 'He’s taking photos.'], 2, 6),
  readItem(EMAIL, 'Which dress does Alice like?', ['the red dress', 'the blue dress', 'the white dress'], 1, 7),
];
const readMore = () => [
  readItem(PARTY, 'What are the guests doing?', ['They’re dancing.', 'They’re eating.', 'They’re singing.'], 0, 1),
  readItem(PARTY, 'What’s the bride wearing?', ['a blue dress', 'a white dress', 'a red skirt'], 1, 2),
  readItem(PARTY, 'Is Dad dancing?', ['Yes, he is.', 'No, he isn’t.'], 1, 3),
  readItem(PARTY, 'Who is playing a game?', ['Omar and Zoe', 'Mum and Dad', 'Sam and Alice'], 0, 4),
  readItem(PARTY, 'What’s Sam doing?', ['He’s eating cake.', 'He’s playing a game.', 'He’s sleeping.'], 2, 6),
];

const SOUNDS = { pairs: [['cub', 'cube'], ['tub', 'tube'], ['cut', 'cute'], ['us', 'use']],
  a: ['June', 'flute', 'tube', 'cube', 'cute', 'rule'], b: ['bus', 'rug', 'cup', 'sun', 'duck', 'run'] };
const soundsBook = () => [hearItem('cube', 'cub'), sameItem('June', 'flute', ['bus', 'cup']), hearItem('tub', 'tube'),
  oddItem('rug', ['June', 'tube', 'cube']), sameItem('bus', 'sun', ['flute', 'tube']), oddItem('flute', ['cup', 'duck', 'run'])];

const WRITE = [
  { title: 'My family at a party', lines: ['I’m at a party. I’m ___.', 'My mum is ___.', 'My dad is ___.', 'My friends are ___.'],
    words: ['dancing', 'eating cake', 'taking photos', 'singing', 'playing a game', 'talking'],
    model: ['I’m at a party. I’m eating cake.', 'My mum is dancing.', 'My dad is taking photos.', 'My friends are playing a game.'] },
];
const WRITE_MORE = [
  { title: 'Draw your home in the evening. What are they doing?', lines: ['It’s seven o’clock.', 'I’m ___.', 'My ___ is ___.', 'My ___ and my ___ are ___.'],
    words: ['mum', 'dad', 'grandma', 'brother', 'sister', 'cooking', 'watching TV', 'reading', 'sleeping'],
    model: ['It’s seven o’clock.', 'I’m reading a book.', 'My grandma is cooking dinner.', 'My dad and my sister are watching TV.'] },
];

// the book rounds: always the same, in the same order
const EXERCISES = {
  subject: { tab: 'Grammar', name: 'I’m / He’s / She’s / They’re', picture: doingCard('take photos'), make: makeSubject,
    book: () => [subjectItem('he', 'dad', 'wash the car'), subjectItem('she', 'sister', 'brush my hair'),
      subjectItem('they', null, 'make a cake'), subjectItem('he', 'brother', 'take photos'),
      subjectItem('i', null, 'wash the car'), subjectItem('she', 'alice', 'choose a dress')] },
  find:    { tab: 'Words & sounds', name: 'What’s she doing?', picture: personCard('mum'), make: makeFind,
    book: () => [['mum', 'make a cake'], ['brother', 'take photos'], ['sister', 'brush my hair'], ['dad', 'wash the car'],
      ['alice', 'choose a dress'], ['sam', 'wash the car']].map(([p, d]) => findItem(p, d)) },
  ask:     { tab: 'Grammar', name: 'What’s … / What are …?', picture: doingCard('make a cake'), make: makeAsk,
    book: () => [askItem('dad', 'wash the car'), askItem('you', 'make a cake'), askItem('sister', 'brush my hair'),
      askItem('they', 'wash the car'), askItem('brother', 'take photos'), askItem('you', 'take photos')] },
  order:   { tab: 'Grammar', name: 'Order the words', picture: doingCard('brush my hair'), make: makeOrder,
    book: () => [orderItem('What are you doing ?', doingCard('make a cake')), orderItem('I’m making a cake .', doingCard('make a cake')),
      orderItem('What’s he doing ?', personCard('brother')), orderItem('He’s taking photos .', doingCard('take photos')),
      orderItem('What are they doing ?', doingCard('wash the car')), orderItem('They’re washing the car .', doingCard('wash the car'))] },
  wedding: { tab: 'Words & sounds', name: 'The wedding', picture: weddingCard('wedding'), make: makeWedding,
    book: () => [['bride', 'word'], ['cake', 'picture'], ['band', 'word'], ['invitation', 'picture'], ['guests', 'word'], ['wedding', 'picture']]
      .map(([w, way]) => weddingItem(w, way)) },
  sounds:  { tab: 'Words & sounds', name: 'Sounds: tube / tub', picture: weddingCard('band'), book: soundsBook, make: () => soundRound(SOUNDS) },
  remember: { tab: 'Words & sounds', ...rememberWords(12, [11, 10, 8, 5]) },
  yesNo:   { tab: 'Grammar', name: 'Yes or no?', picture: actionCard(action('sam', 'reading')), make: makeYesNo,
    book: () => [yesNoItem(action('sister', 'brushing')), yesNoItem(action('brother', 'taking'), action('dad', 'washing')),
      yesNoItem(action('sam', 'sleeping')), yesNoItem(action('alice', 'swimming'), action('alice', 'riding')),
      yesNoItem(action('sam', 'playing a game')), yesNoItem(action('dad', 'washing'), action('alice', 'making'))] },
  fix:     { tab: 'Grammar', name: 'Find the mistake', picture: actionCard(action('ben', 'skateboarding')), make: makeFix,
    book: () => [doingFix(action('sister', 'brushing'), 'ing'), doingFix(action('dad', 'washing'), 'be'), doingFix(action('brother', 'taking'), 'ok'),
      doingFix(action('ruby', 'skating'), 'who'), doingFix(action('omar', 'playing'), 'be'), doingFix(action('sam', 'sleeping'), 'ing')] },
  listen:  { tab: 'Listen, read, write', name: 'Listen!', picture: actionCard(action('alice', 'listening')), make: makeListen,
    book: () => [hearAction(action('sister', 'brushing'), [action('brother', 'taking'), action('alice', 'choosing')]),
      hearAction(action('dad', 'washing'), [action('alice', 'making'), action('sam', 'reading')]),
      hearAction(action('brother', 'taking'), [action('sam', 'writing'), action('sister', 'brushing')]),
      hearQuestion(action('alice', 'making')), hearQuestion(action('sister', 'brushing')),
      hearAction(action('sam', 'sleeping'), [action('sam', 'watching'), action('sam', 'reading')])] },
  read:    { tab: 'Listen, read, write', name: 'Read', picture: weddingCard('invitation'), book: readBook, make: readMore },
  write:   { tab: 'Listen, read, write', name: 'Write', picture: actionCard(action('sam', 'writing')),
    book: () => WRITE.map(writeItem), make: () => WRITE_MORE.map(writeItem) },
};

// ── THE QUIZ (shared/quiz.js), 10 questions ────────────────────
const QUIZ_KINDS = {
  // a person and a picture: ___ washing the car. → I'm / He's / She's / They're
  subject() {
    const [p, d] = draw('quiz-subject', personDoings());
    return { ask: `What’s ${PEOPLE[p].name} doing? ___ ${ing(d, hisHer(p))}.`, pics: [personCard(p).src, wordPic(d)],
      options: SUBJECTS.map(text => ({ text })), answer: PEOPLE[p].he ? 1 : 2, fixed: true };
  },
  // a person: What's she doing? → four pictures
  find() {
    const [p, d] = draw('quiz-find', personDoings());
    const others = shuffle(doingsReady().filter(x => !DOINGS[x].who.includes(p))).slice(0, 3);
    return { ask: `What’s ${PEOPLE[p].name} doing?`, pics: [personCard(p).src],
      options: [d, ...others].map(x => ({ pic: wordPic(x), label: ing(x, hisHer(p)) })), answer: 0 };
  },
  // two people: They're ___ → two sentences
  they() {
    const d = pickOne(twoPeople()), other = pickOne(doingsReady().filter(x => x !== d));
    return { ask: `What are ${names(d)} doing?`, pics: [wordPic(d)],
      options: [d, other].map(x => ({ text: `They’re ${ing(x, 'their')}.` })), answer: 0 };
  },
  // ___ you doing? → What's / What are
  whatAre() {
    const [p, d] = pickOne(personDoings());
    const who = pickOne([PEOPLE[p].name, 'you', 'they', heShe(p)]);
    const one = who !== 'you' && who !== 'they';
    return { ask: `___ ${who} doing?`, pics: [wordPic(d)], options: [{ text: 'What’s' }, { text: 'What are' }], answer: one ? 0 : 1, fixed: true };
  },
  // yes or no
  yesNo() {
    const a = draw('quiz-yesno', ACTIONS), yes = Math.random() < .5;
    const { lines, choices, answer } = yesNoItem(a, yes ? a : pickOne(ACTIONS.filter(x => x.verb !== a.verb && !x.ing.includes('dress'))));
    return { ask: lines[0], pics: [a.src], options: choices.map(text => ({ text })), answer, fixed: true };
  },
  // the wedding words
  wedding() {
    const w = draw('quiz-wedding', weddingReady());
    const others = shuffle(weddingReady().filter(x => x !== w)).slice(0, 3);
    return { ask: whereIs(w), options: [w, ...others].map(x => ({ pic: wordPic(x), label: x })), answer: 0 };
  },
};

// ── COPY THE DIALOGUES (shared/copy-panel.js) ──────────────────
// While a pair talks, the rest of the class copies a short dialogue into their notebooks.
const COPY_DIALOGUES = [
  function heAndShe() {
    const all = personDoings();
    const [p, d] = pickOne(all.filter(([x]) => PEOPLE[x].he)), [q, e] = pickOne(all.filter(([x]) => !PEOPLE[x].he));
    return { cards: [doingCard(d), doingCard(e)], lines: [
      A(`What’s ${PEOPLE[p].name} doing?`), B(doingSentence(p, d)), A(`What’s ${PEOPLE[q].name} doing?`), B(doingSentence(q, e))] };
  },
  function youAndThey() {
    const t = pickOne(twoPeople()), m = pickOne(doingsReady().filter(x => x !== t && !DOINGS[x].girls));
    return { cards: [doingCard(m), doingCard(t)], lines: [
      A('What are you doing?'), B(`I’m ${ing(m, 'my')}.`), A(`What are ${names(t)} doing?`), B(`They’re ${ing(t, 'their')}.`)] };
  },
  function party() {
    const a = pickOne([...he(), ...she()]);
    return { cards: [GIFT, actionCard(a)], lines: [
      A('Welcome to the party!'), B('Thank you! This is for you.'), A(`What’s ${whoNames(a)} doing?`), B(actionSentence(a))] };
  },
  function wedding() {
    const [p, d] = pickOne(personDoings());
    return { cards: [weddingCard('invitation'), doingCard(d)], lines: [
      A('Look! An invitation!'), B('It’s a wedding!'), A(`What’s ${PEOPLE[p].name} doing?`), B(doingSentence(p, d))] };
  },
];
