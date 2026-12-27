// Unit 14 (Family and Friends 2, "Look at the photos!"): was / wasn't / were / weren't: He was wet. They weren't sad.
// The app itself is the unit kit (shared/unit-kit.js, shared/unit-practice.js, shared/unit-tasks.js);
// this file is everything that belongs to Unit 14. Words and pictures: bank/units/unit-14.js.

const W = bankWords(14);
const wordPic = en => bankSrc(W[en].image);
const face = (who, mood) => bankSrc(`bank/images/cast-new/${who}/${mood}.png`);

// ── OLD PHOTOS: somebody and how they were ─────────────────────
// is: the word in the picture; not: words that are clearly wrong for it (a hungry boy may be sad too, so "sad" is not there)
const PHOTOS = [
  { who: 'Biscuit', he: true, is: 'wet', src: wordPic('wet'), not: ['dry', 'happy'] },
  { who: 'Biscuit', he: true, is: 'dry', src: wordPic('dry'), not: ['wet', 'dirty'] },
  { who: 'Omar', he: true, is: 'dirty', src: wordPic('dirty'), not: ['sad', 'angry'] },
  { who: 'Alice', is: 'kind', two: true, src: wordPic('kind'), not: ['naughty', 'angry'] },   // two: Sam is in the picture too, so not for "Who’s this?"
  { who: 'Biscuit', he: true, is: 'naughty', src: wordPic('naughty'), not: ['tired', 'quiet'] },
  { who: 'The bedroom', it: true, is: 'untidy', src: wordPic('untidy'), not: ['tidy'] },
  { who: 'The bedroom', it: true, is: 'tidy', src: wordPic('tidy'), not: ['untidy', 'dirty'] },
  ...[['happy', ['sad', 'angry']], ['sad', ['happy', 'angry']], ['hungry', ['happy', 'cold']], ['tired', ['angry', 'cold']], ['cold', ['hot', 'happy']],
    ['hot', ['cold', 'happy']], ['angry', ['happy', 'tired']], ['scared', ['happy', 'hungry']], ['thirsty', ['cold', 'happy']]]
    .flatMap(([is, not]) => [{ who: 'Sam', he: true, is, not, src: face('sam', is) }, { who: 'Alice', is, not, src: face('alice', is) }]),
];
const photo = (who, is) => PHOTOS.find(p => p.who === who && p.is === is);
const PEOPLE = PHOTOS.filter(p => !p.it);
const MOODS = [...new Set(PHOTOS.filter(p => p.who === 'Sam').map(p => p.is))];
const pro = p => (p.it ? 'it' : p.he ? 'he' : 'she');
const Pro = p => pro(p)[0].toUpperCase() + pro(p).slice(1);
const photoCard = (p, label = '') => ({ src: p.src, label, photo: true });
const both = mood => [photoCard(photo('Sam', mood)), photoCard(photo('Alice', mood))];
const inText = who => (who.startsWith('The') ? who.replace('The', 'the') : who);

// yesterday and today: the same person or room, another state now
const CHANGES = [['Biscuit', 'wet', 'dry'], ['The bedroom', 'untidy', 'tidy'], ['Sam', 'sad', 'happy'], ['Alice', 'hungry', 'happy'], ['Sam', 'cold', 'hot'], ['Alice', 'angry', 'happy']];

// ── THE UNIT ───────────────────────────────────────────────────
const MEMORIES = ['kind', 'naughty', 'wet', 'dry', 'fridge', 'photo'], TIDY = ['tidy', 'untidy', 'floor', 'rubbish', 'dirty'];
const WORD_PICS = Object.fromEntries([...MEMORIES, ...TIDY].map(w => [w, wordPic(w)]));
const WORD_FRAMES = { kind: 'She’s ___.', naughty: 'He’s ___.', wet: 'He’s ___.', dry: 'He’s ___.', fridge: 'It’s a ___.', photo: 'It’s a ___.',
  tidy: 'The bedroom is ___.', untidy: 'The bedroom is ___.', floor: 'The ___ is wet.', rubbish: 'It’s ___.', dirty: 'He’s ___.' };
// answers that cannot be right too (a wet boy is not dry; the rubbish is dirty, so "dirty" is not beside it)
const WORD_OTHERS = { kind: ['naughty', 'wet'], naughty: ['kind', 'wet'], wet: ['dry', 'dirty'], dry: ['wet', 'dirty'], fridge: ['photo', 'floor'], photo: ['fridge', 'floor'],
  tidy: ['untidy', 'wet'], untidy: ['tidy', 'wet'], floor: ['fridge', 'photo'], rubbish: ['a fridge', 'a photo'], dirty: ['dry', 'tidy'] };
const UNIT = {
  number: 14,
  title: 'Look at the photos!',
  key: 'unit14',                    // the start of every localStorage key: never change it
  quizTitle: 'Photos quiz',
  cover: ['photo', 'wet', 'naughty', 'kind'].map(wordPic),
  pictures: () => [...Object.values(W).map(w => bankSrc(w.image)), ...PHOTOS.map(p => p.src)],
  words: {
    memories: { name: 'Memories', columns: 3, list: () => MEMORIES.map(w => ({ picture: wordPic(w), name: w })) },
    tidy:     { name: 'Tidying up', columns: 3, list: () => TIDY.map(w => ({ picture: wordPic(w), name: w })) },
    was:      { name: 'He was wet.', columns: 3, list: () => ['Biscuit wet', 'Omar dirty', 'Alice kind', 'Biscuit naughty', 'The bedroom untidy'].map(t => {
      const p = PHOTOS.find(x => `${x.who} ${x.is}` === t);
      return { picture: p.src, name: `${p.who} was ${p.is}.` };
    }) },
  },
};

// ── THE DIALOGUES ──────────────────────────────────────────────
const TALKS = {
  photo: {
    name: 'Look at this photo!',
    picture: { src: wordPic('photo') },
    deal() {
      const p = pickOne(PEOPLE.filter(x => !x.two));
      return { p, no: pickOne(p.not), look: pickOne(['Look at this photo! Who’s this?', 'Look! An old photo! Who’s this?']) };
    },
    steps({ p, no, look }) {
      return [
        { say: [line(0, look), line(1, 'It’s ___.')], cards: [photoCard(p, p.who)], act: ['👀', 'Look!'] },
        { say: [line(0, `Was ${pro(p)} ${no}?`), line(1, `No, ${pro(p)} wasn’t.`)], cards: [photoCard(p)], act: ['🙅', 'Shake your head!'] },
        { say: [line(0, `How was ${pro(p)}?`), line(1, `${Pro(p)} was ___.`)], cards: [photoCard(p, p.is)], act: ['🎭', 'Act it out!'] },
      ];
    },
  },
  you: {
    name: 'Were you happy?',
    picture: { src: face('alice', 'happy') },
    deal(boy) {
      const who = boy ? 'Sam' : 'Alice', p = photo(who, pickOne(MOODS)), now = photo(who, p.is === 'happy' ? 'hungry' : 'happy');
      return { p, no: pickOne(p.not), now };
    },
    steps({ p, no, now }) {
      return [
        { say: [line(0, `Were you ${no} yesterday?`), line(1, 'No, I wasn’t.')], cards: [photoCard(p)], act: ['🙅', 'Shake your head!'] },
        { say: [line(0, 'How were you?'), line(1, 'I was ___.')], cards: [photoCard(p, p.is)], act: ['🎭', 'Act it out!'] },
        { say: [line(0, 'And how are you today?'), line(1, 'Today I’m ___!', 'good')], cards: [{ src: now.src, label: now.is }], act: ['🎭', 'Act it out!'] },
      ];
    },
  },
  they: {
    name: 'Where were they?',
    picture: { src: wordPic('untidy') },
    deal() {
      const mood = pickOne(['happy', 'sad', 'cold', 'hot', 'tired', 'hungry']);
      return { mood, no: pickOne(photo('Sam', mood).not), place: pickOne(['at the beach', 'at school', 'at the park']) };
    },
    steps({ mood, no, place }) {
      return [
        { say: [line(0, 'Where were Sam and Alice yesterday?'), line(1, `They were ${place}.`)], cards: both(mood), act: ['👀', 'Look!'] },
        { say: [line(0, `Were they ${no}?`), line(1, 'No, they weren’t.')], cards: both(mood), act: ['🙅', 'Shake your head!'] },
        { say: [line(0, 'How were they?'), line(1, 'They were ___.')], cards: both(mood).map(c => ({ ...c, label: mood })), act: ['🎭', 'Act it out!'] },
      ];
    },
  },
};

// ── PRACTICE ───────────────────────────────────────────────────
const wasSentence = p => `${p.who} was ${p.is}.`;
// was or were: one photo, or two
const wasItem = p => chooseItem({ cards: [photoCard(p)], lines: [`${p.who} ___ ${p.is} yesterday.`], ...yesNo(true, 'was', 'were'), say: `${p.who} was ${p.is} yesterday.` });
const wereItem = (mood, who = 'Sam and Alice') => chooseItem({ cards: both(mood), lines: [`${who} ___ ${mood} yesterday.`], ...yesNo(false, 'was', 'were'), say: `${who} were ${mood} yesterday.` });
// "Biscuit ___ dry." → was / wasn't: the child has to look, not only to know the form
function notItem(p, yes, no = pickOne(p.not)) {
  const right = yes ? 'was' : 'wasn’t', w = yes ? p.is : no;
  return chooseItem({ cards: [photoCard(p)], lines: [`${p.who} ___ ${w}.`], ...yesNo(yes, 'was', 'wasn’t'), say: `${p.who} ${right} ${w}.${yes ? '' : ` ${Pro(p)} was ${p.is}.`}` });
}
function notThey(mood, yes, no = pickOne(photo('Sam', mood).not)) {
  const right = yes ? 'were' : 'weren’t', w = yes ? mood : no;
  return chooseItem({ cards: both(mood), lines: [`They ___ ${w}.`], ...yesNo(yes, 'were', 'weren’t'), say: `They ${right} ${w}.${yes ? '' : ` They were ${mood}.`}` });
}
// yesterday or today: was / is
function timeItem([who, before, now], past) {
  const a = photo(who, before), b = photo(who, now);
  const text = past ? `Yesterday ${inText(who)} ___ ${before}.` : `Today ${inText(who)} ___ ${now}.`;
  return chooseItem({ cards: [{ ...photoCard(a, 'yesterday') }, { src: b.src, label: 'today' }], lines: [text], ...yesNo(past, 'was', 'is'), say: text.replace('___', past ? 'was' : 'is') });
}
// and / or: "He was hungry ___ tired." "He wasn't hungry ___ tired."
function andOr(who, x, y, not) {
  const p = photo(who, x), q = photo(who, y), mark = not ? 'no' : 'yes';
  const text = `${who} ${not ? 'wasn’t' : 'was'} ${x} ___ ${y}.`;
  return chooseItem({ cards: [{ src: p.src, label: x, mark }, { src: q.src, label: y, mark }], lines: [text], ...yesNo(!not, 'and', 'or'), say: text.replace('___', not ? 'or' : 'and') });
}
const TWO_MOODS = [['hungry', 'thirsty'], ['cold', 'tired'], ['hot', 'thirsty'], ['sad', 'angry'], ['hungry', 'tired']];

// look at the photos; they go away; then a question about them, so "was" is really about the past
function photoScene() {
  const sam = photo('Sam', pickOne(MOODS)), alice = photo('Alice', pickOne(MOODS.filter(m => m !== sam.is)));
  // wet Biscuit looks sad and dry Biscuit looks happy: he must not be a second right answer to "Who was sad?"
  const taken = [sam.is, alice.is], dog = [['wet', 'sad'], ['dry', 'happy']].filter(([, looks]) => !taken.includes(looks)).map(([is]) => photo('Biscuit', is));
  const others = shuffle([...shuffle(dog).slice(0, 1), photo('Omar', 'dirty')]).slice(0, 1);
  return shuffle([sam, alice, ...others]);
}
function memoryAsk(scene, p, kind) {
  const cards = { scene: scene.map(x => photoCard(x, x.who)), seconds: 8 };
  if (kind === 'who') {
    return memoryItem({ ...cards, lines: [`Who was ${p.is}?`], ...among(p.who, scene.filter(x => x !== p).map(x => x.who)), say: wasSentence(p) });
  }
  if (kind === 'how') {
    const wrong = p.not.concat(scene.filter(x => x !== p).map(x => x.is)).filter((w, k, all) => all.indexOf(w) === k && w !== p.is).slice(0, 2);
    return memoryItem({ ...cards, lines: [`How was ${p.who}?`, `${Pro(p)} was ___.`], ...among(p.is, wrong), say: wasSentence(p) });
  }
  const yes = kind === 'yes', w = yes ? p.is : pickOne(p.not);
  const buttons = yesNo(yes, `Yes, ${pro(p)} was.`, `No, ${pro(p)} wasn’t.`);
  const answer = buttons.choices[buttons.answer] + (yes ? '' : ` ${Pro(p)} was ${p.is}.`);
  return memoryItem({ ...cards, lines: [`Was ${p.who} ${w}?`, '___'], ...buttons, fill: answer, say: `Was ${p.who} ${w}? ${answer}` });
}
const makeMemory = () => shuffle(['who', 'how', 'yes', 'no', 'who']).map(kind => { const s = photoScene(); return memoryAsk(s, pickOne(s), kind); });

const orderWas = p => orderItem(`${p.who} was ${p.is} .`, photoCard(p));
const ORDER = {
  not: () => { const p = pickOne(PEOPLE); return orderItem(`${p.who} wasn’t ${pickOne(p.not)} .`, photoCard(p)); },
  they: () => { const m = pickOne(MOODS); return orderItem(`They were ${m} yesterday .`, both(m)[0]); },
  ask: () => { const p = pickOne(PEOPLE); return orderItem(`Was ${pro(p)} ${p.is} ?`, photoCard(p)); },
  weren: () => { const m = pickOne(MOODS); return orderItem(`We weren’t ${pickOne(photo('Sam', m).not)} .`, both(m)[1]); },
};

// find the mistake: was / were mixed up, is for was, the wrong word, or no mistake
function wasFix(kind, p, mood) {
  if (kind === 'were') return fixItem(`${p.who} *were* ${p.is}.`, 'was', photoCard(p));
  if (kind === 'was') return fixItem(`Sam and Alice *was* ${mood}.`, 'were', both(mood)[0]);
  if (kind === 'is') return fixItem(`Yesterday ${inText(p.who)} *is* ${p.is}.`, 'was', photoCard(p));
  if (kind === 'word') return fixItem(`${p.who} was *${p.not[0]}*.`, p.is, photoCard(p));
  if (kind === 'they') return fixItem(`They were ${mood}.`, null, both(mood)[1]);
  return fixItem(wasSentence(p), null, photoCard(p));
}
const makeFix = () => shuffle(['were', 'was', 'is', 'word', 'ok', 'they', 'was']).map(kind => wasFix(kind, pickOne(PHOTOS), pickOne(MOODS)));

// listen: he was / she was → the photo
function hearPhoto(p, others, not) {
  const { choices, answer } = among(p, others);
  return listenItem({ say: not ? `${Pro(p)} wasn’t ${not}. ${Pro(p)} was ${p.is}.` : `${Pro(p)} was ${p.is}.`, pictures: true, choices: choices.map(c => photoCard(c)), answer });
}
function hearSome(k) {
  const mood = pickOne(MOODS), sam = photo('Sam', mood), alice = photo('Alice', mood);
  const [p, q] = shuffle([sam, alice]);                     // the same feeling: only he / she tells them apart
  const third = photo(p.who, pickOne(p.not.filter(m => MOODS.includes(m))));
  return hearPhoto(p, [q, third], k % 2 ? third.is : '');
}
const hearReply = p => listenItem({ say: `Was ${pro(p)} ${p.not[0]}?`, ask: 'Listen to the question!', cards: [photoCard(p)],
  choices: [`Yes, ${pro(p)} was.`, `No, ${pro(p)} wasn’t.`, 'No, they weren’t.'], answer: 1 });
const makeListen = () => [...[0, 1, 2, 3].map(hearSome), hearReply(pickOne(PEOPLE)), hearPhoto(photo('Biscuit', 'naughty'), [photo('Omar', 'dirty'), photo('Alice', 'kind')])];

const BEACH = { title: 'A day at the beach', picture: wordPic('photo'), lines: [
  'Look at this old photo! We were at the beach.', 'I was four years old and Sam was five.', 'It was hot and sunny.', 'Mum and I were wet, but we were happy.',
  'Biscuit was naughty. Our sandwiches were in his mouth!', 'Dad wasn’t angry, but he was very hungry!', 'It was a good day. Alice'] };
const ROOM = { title: 'Where were my shoes?', picture: wordPic('untidy'), lines: [
  'Yesterday my bedroom was very untidy.', 'My books and my T-shirts were on the floor.', 'The rubbish wasn’t in the bin.',
  'My shoes weren’t in my bedroom. They were in the fridge!', 'Mum wasn’t happy.', 'Today my bedroom is tidy and Mum is happy.', 'But… where is my homework?'] };
const readBook = () => [
  readItem(BEACH, 'Where were they?', ['at the park', 'at the beach', 'at school'], 1, 0),
  readItem(BEACH, 'Was it cold?', ['Yes, it was.', 'No, it wasn’t.'], 1, 2),
  readItem(BEACH, 'Who was wet?', ['Mum and Alice', 'Dad and Sam', 'Biscuit'], 0, 3),
  readItem(BEACH, 'Where were the sandwiches?', ['on the floor', 'in the fridge', 'in Biscuit’s mouth'], 2, 4),
  readItem(BEACH, 'How was Dad?', ['He was angry.', 'He was hungry.', 'He was sad.'], 1, 5),
];
const readMore = () => [
  readItem(ROOM, 'How was the bedroom yesterday?', ['tidy', 'untidy'], 1, 0),
  readItem(ROOM, 'Where were the books?', ['on the floor', 'under the bed', 'in the bin'], 0, 1),
  readItem(ROOM, 'Was the rubbish in the bin?', ['Yes, it was.', 'No, it wasn’t.'], 1, 2),
  readItem(ROOM, 'Where were the shoes?', ['under the bed', 'in the fridge', 'on the floor'], 1, 3),
  readItem(ROOM, 'How is Mum today?', ['She’s angry.', 'She’s tired.', 'She’s happy.'], 2, 5),
];

const SOUNDS = { pairs: [['cub', 'cube'], ['tap', 'tape'], ['pip', 'pipe'], ['Tim', 'time'], ['hat', 'hate'], ['kit', 'kite'], ['not', 'note']] };
const LONG = { cub: 'cube', tap: 'tape', Tim: 'time', kit: 'kite', not: 'note', hat: 'hate' };
// the magic e: "tap + e = ___"
const magicE = w => chooseItem({ lines: [`<b class="sound">${w}</b> + e = ___`], ...among(LONG[w], shuffle(Object.keys(LONG).filter(x => x !== w)).slice(0, 2).map(x => LONG[x])), say: `${w}. ${LONG[w]}.` });
const soundsBook = () => [hearItem('cube', 'cub'), magicE('tap'), hearItem('pip', 'pipe'), oddItem('time', ['kit', 'pip', 'Tim']), magicE('kit'), hearItem('tape', 'tap')];
const makeSounds = () => shuffle([...shuffle(SOUNDS.pairs).slice(0, 4).map(p => hearItem(...shuffle(p))), ...shuffle(Object.keys(LONG)).slice(0, 2).map(magicE), oddItem('tape', ['hat', 'tap', 'cat'])]);

const WRITE = [{ title: 'My old photo', lines: ['This is me. I was ___ years old.', 'I was at ___.', 'I was ___ and ___.', 'I wasn’t ___ or ___.'],
  words: ['home', 'the beach', 'school', 'happy', 'sad', 'hot', 'cold', 'wet', 'hungry', 'tired', 'naughty'],
  model: ['This is me. I was five years old.', 'I was at the beach.', 'I was wet and happy.', 'I wasn’t sad or tired.'] }];
const WRITE_MORE = [{ title: 'Yesterday and today', lines: ['Yesterday I was ___.', 'My friends were ___.', 'My bedroom was ___.', 'Today I’m ___ and my bedroom is ___.'],
  words: ['happy', 'tired', 'hungry', 'hot', 'at school', 'at home', 'tidy', 'untidy'],
  model: ['Yesterday I was tired.', 'My friends were at school.', 'My bedroom was untidy.', 'Today I’m happy and my bedroom is tidy.'] }];

const T1 = 'Words & sounds', T2 = 'Grammar', T3 = 'Listen, read, write';
const word = (w, way) => wordItem(w, WORD_PICS, way, WORD_FRAMES[w], way === 'word' ? WORD_OTHERS[w] : WORD_OTHERS[w].map(x => x.replace('a ', '')));
const bookScene = [photo('Sam', 'happy'), photo('Alice', 'tired'), photo('Biscuit', 'wet')];
const EXERCISES = {
  words: { tab: T1, name: 'Words', picture: { src: wordPic('fridge') },
    book: () => ['kind', 'wet', 'naughty', 'rubbish', 'untidy', 'floor', 'dirty', 'photo'].map(w => word(w, 'word')),
    make: () => shuffle(Object.keys(WORD_PICS)).slice(0, 8).map((w, k) => word(w, ['hear', 'word', 'picture'][k % 3])) },
  sounds: { tab: T1, name: 'Sounds: cub / cube', picture: { src: wordPic('photo') }, book: soundsBook, make: makeSounds },
  remember: { tab: T1, ...rememberWords(14, [13, 12, 10, 7]) },
  time: { tab: T1, name: 'Yesterday or today?', picture: { src: wordPic('tidy') },
    book: () => [timeItem(CHANGES[0], true), timeItem(CHANGES[0], false), timeItem(CHANGES[2], true), timeItem(CHANGES[1], true), timeItem(CHANGES[1], false), timeItem(CHANGES[3], false)],
    make: () => shuffle(CHANGES).map((c, k) => timeItem(c, k % 2 === 0)) },
  was: { tab: T2, name: 'was / were', picture: { src: wordPic('wet') },
    book: () => [wasItem(photo('Biscuit', 'wet')), wereItem('happy'), wasItem(photo('Biscuit', 'naughty')), wereItem('tired', 'We'), wasItem(photo('Alice', 'kind')), wereItem('cold', 'They')],
    make: () => shuffle([...varied(PHOTOS, 4, p => [p.who, p.is]).map(wasItem), wereItem(pickOne(MOODS)), wereItem(pickOne(MOODS), 'They'), wereItem(pickOne(MOODS), 'We')]) },
  not: { tab: T2, name: 'wasn’t / weren’t', picture: { src: wordPic('dirty') },
    book: () => [notItem(photo('Biscuit', 'wet'), false, 'dry'), notItem(photo('Omar', 'dirty'), true), notThey('happy', false, 'sad'), notItem(photo('Biscuit', 'naughty'), false, 'tired'), notThey('hot', true), notItem(photo('Alice', 'hungry'), false, 'happy')],
    make: () => shuffle([...varied(PHOTOS, 5, p => [p.who, p.is]).map((p, k) => notItem(p, k % 2 === 1)), notThey(pickOne(MOODS), true), notThey(pickOne(MOODS), false)]) },
  memory: { tab: T2, name: 'Look and remember', picture: { src: face('alice', 'surprised') }, make: makeMemory,
    book: () => [memoryAsk(bookScene, bookScene[2], 'who'), memoryAsk([photo('Omar', 'dirty'), photo('Alice', 'angry'), photo('Sam', 'cold')], photo('Sam', 'cold'), 'how'),
      memoryAsk([photo('Omar', 'dirty'), photo('Sam', 'sad'), photo('Alice', 'happy')], photo('Alice', 'happy'), 'yes'), memoryAsk([photo('Alice', 'hot'), photo('Biscuit', 'dry'), photo('Sam', 'scared')], photo('Biscuit', 'dry'), 'no')] },
  andOr: { tab: T2, name: 'and / or', picture: { src: face('sam', 'hungry') },
    book: () => [andOr('Sam', 'hungry', 'thirsty', false), andOr('Alice', 'cold', 'tired', true), andOr('Alice', 'hot', 'thirsty', false), andOr('Sam', 'sad', 'angry', true), andOr('Sam', 'hungry', 'tired', false)],
    make: () => shuffle(TWO_MOODS).map(([x, y], k) => andOr(pickOne(['Sam', 'Alice']), x, y, k % 2 === 0)) },
  order: { tab: T2, name: 'Order the words', picture: { src: wordPic('kind') },
    book: () => [orderWas(photo('Omar', 'dirty')), orderItem('Biscuit wasn’t dry .', photoCard(photo('Biscuit', 'wet'))), orderItem('They were happy yesterday .', both('happy')[0]),
      orderItem('Was she kind ?', photoCard(photo('Alice', 'kind'))), orderItem('We weren’t sad .', both('happy')[1])],
    make: () => shuffle([orderWas(pickOne(PEOPLE)), ORDER.not(), ORDER.they(), ORDER.ask(), ORDER.weren(), orderWas(photo('Biscuit', 'naughty'))]) },
  fix: { tab: T2, name: 'Find the mistake', picture: { src: wordPic('naughty') }, make: makeFix,
    book: () => [wasFix('were', photo('Biscuit', 'wet')), wasFix('was', null, 'happy'), wasFix('ok', photo('Alice', 'kind')), wasFix('is', photo('Omar', 'dirty')), wasFix('word', photo('The bedroom', 'untidy')), wasFix('they', null, 'tired')] },
  listen: { tab: T3, name: 'Listen!', picture: { src: face('alice', 'listening') }, make: makeListen,
    book: () => [hearPhoto(photo('Biscuit', 'wet'), [photo('Biscuit', 'dry'), photo('Omar', 'dirty')]), hearPhoto(photo('Alice', 'happy'), [photo('Sam', 'happy'), photo('Alice', 'sad')]),
      hearPhoto(photo('Sam', 'tired'), [photo('Sam', 'angry'), photo('Alice', 'tired')], 'angry'), hearReply(photo('Alice', 'kind')), hearPhoto(photo('Biscuit', 'naughty'), [photo('Alice', 'kind'), photo('Biscuit', 'dry')]),
      hearPhoto(photo('Alice', 'cold'), [photo('Sam', 'cold'), photo('Alice', 'hot')], 'hot')] },
  read: { tab: T3, name: 'Read', picture: { src: wordPic('photo') }, book: readBook, make: readMore },
  write: { tab: T3, name: 'Write', picture: { src: face('alice', 'thinking') }, book: () => WRITE.map(writeItem), make: () => WRITE_MORE.map(writeItem) },
};

// ── THE QUIZ ───────────────────────────────────────────────────
const QUIZ_KINDS = {
  was() {
    const p = draw('quiz-was', PHOTOS), they = Math.random() < .4, m = pickOne(MOODS);
    return they ? { ask: `Sam and Alice ___ ${m} yesterday.`, pics: both(m).map(c => c.src), options: [{ text: 'was' }, { text: 'were' }], answer: 1, fixed: true }
      : { ask: `${p.who} ___ ${p.is} yesterday.`, pics: [p.src], options: [{ text: 'was' }, { text: 'were' }], answer: 0, fixed: true };
  },
  not() {
    const p = draw('quiz-not', PEOPLE), yes = Math.random() < .5;
    return { ask: `Was ${p.who} ${yes ? p.is : pickOne(p.not)}?`, pics: [p.src], options: [{ text: `Yes, ${pro(p)} was.` }, { text: `No, ${pro(p)} wasn’t.` }], answer: yes ? 0 : 1, fixed: true };
  },
  word() {
    const w = draw('quiz-word', Object.keys(WORD_PICS));
    return { ask: `Which picture? ${w}`, options: [w, ...shuffle(Object.keys(WORD_PICS).filter(x => x !== w && !(w === 'dirty' && ['rubbish', 'untidy'].includes(x)) && !(x === 'dirty' && ['rubbish', 'untidy'].includes(w)))).slice(0, 3)].map(x => ({ pic: WORD_PICS[x], label: x })), answer: 0 };
  },
  time() {
    const [who, before, now] = draw('quiz-time', CHANGES), past = Math.random() < .5;
    return { ask: past ? `Yesterday ${inText(who)} ___ ${before}.` : `Today ${inText(who)} ___ ${now}.`, pics: [photo(who, past ? before : now).src],
      options: [{ text: 'is' }, { text: 'was' }, { text: 'were' }], answer: past ? 1 : 0, fixed: true };
  },
  photo() {
    const p = draw('quiz-photo', PHOTOS.filter(x => MOODS.includes(x.is)));
    const q = photo(p.who, pickOne(p.not.filter(m => MOODS.includes(m)))), r = photo(p.he ? 'Alice' : 'Sam', p.is);
    return { ask: `${Pro(p)} was ${p.is}.`, options: [p, q, r].map(x => ({ pic: x.src, label: `${Pro(x)} was ${x.is}.` })), answer: 0 };
  },
};

// ── COPY THE DIALOGUES ─────────────────────────────────────────
const COPY_DIALOGUES = [
  function look() {
    const p = pickOne(PEOPLE), no = pickOne(p.not);
    return { cards: [photoCard(p)], lines: [A('Look at this photo! Who’s this?'), B(`It’s ${p.who}.`), A(`Was ${pro(p)} ${no}?`), B(`No, ${pro(p)} wasn’t. ${Pro(p)} was ${p.is}.`)] };
  },
  function you() {
    const p = photo(pickOne(['Sam', 'Alice']), pickOne(MOODS));
    return { cards: [photoCard(p)], lines: [A(`Were you ${pickOne(p.not)} yesterday?`), B(`No, I wasn’t. I was ${p.is}.`), A('How are you today?'), B('Today I’m happy!')] };
  },
  function they() {
    const m = pickOne(MOODS);
    return { cards: both(m), lines: [A('Where were Sam and Alice?'), B('They were at the park.'), A(`Were they ${photo('Sam', m).not[0]}?`), B(`No, they weren’t. They were ${m}.`)] };
  },
];
