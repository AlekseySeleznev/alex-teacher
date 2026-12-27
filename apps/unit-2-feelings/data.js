// Unit 2 (Family and Friends 2, "They're happy now!"): We're / They're, Are they …? Are you …?, feelings.
// The app itself is the unit kit (shared/unit-kit.js, unit-practice.js, unit-tasks.js, unit-scenes.js);
// this file is everything that belongs to Unit 2. Words and pictures: bank/units/unit-02.js.
// We're or They're depends on WHO SPEAKS, so the sentence is in a speech bubble on the little stage (shared/scene.js). Why: docs/units-1-3.md.

const W = bankWords(2);
const wordPic = en => bankSrc(W[en].image);
const face = (who, mood) => bankSrc(`bank/images/cast-new/${who}/${mood}.png`);
const family = who => bankSrc(`bank/images/cast-new/family/${who}.png`);
const toy = name => bankSrc(`apps/heal-the-planet/images/${name}.png`);

// ── FEELINGS ───────────────────────────────────────────────────
// not: words that are clearly wrong for the picture (a hungry child may be sad too, so "sad" is not beside "hungry")
const NOT = {
  hot: ['cold', 'happy'], cold: ['hot', 'happy'], hungry: ['happy', 'cold'], thirsty: ['cold', 'happy'], happy: ['sad', 'angry'], sad: ['happy', 'hot'],
  tired: ['angry', 'cold'], angry: ['happy', 'tired'], scared: ['happy', 'hungry'], brave: ['scared', 'sad'], nervous: ['happy', 'hot'],
};
const FEELINGS = Object.keys(NOT);
// Sam and Alice both have a picture of these
const BOTH = ['hot', 'cold', 'hungry', 'thirsty', 'happy', 'sad', 'tired', 'angry', 'scared', 'brave', 'nervous'];
const BIG = BOTH.filter(m => m !== 'nervous');      // easy to act and to tell apart from far away
const notFor = m => pickOne(NOT[m]);
const kid = (who, mood, label = '') => ({ src: face(who, mood), label });
const two = (mood, label = '') => [kid('sam', mood, label), kid('alice', mood, label)];
const NAME = { sam: 'Sam', alice: 'Alice', mum: 'Mum', dad: 'Dad', grandma: 'Grandma', grandpa: 'Grandpa' }, PRO = { sam: 'He', alice: 'She', mum: 'She', dad: 'He', grandma: 'She', grandpa: 'He' };
// grown-ups with a feeling: bank/images/cast-new/family/<who>-<feeling>.png (a new picture needs only its line here)
const GROWN_FEEL = [['mum', 'cold'], ['dad', 'hungry'], ['dad', 'hot']];
const grownCard = (who, mood) => ({ src: family(`${who}-${mood}`), label: '' });

// ── ON THE STAGE ───────────────────────────────────────────────
// how high each picture stands, so that the heads stay the same size (a jumping or bent child is not taller)
const TALL = { sam: { happy: 60, scared: 59, brave: 65 }, alice: { happy: 58, hot: 58, brave: 62 } };
const standing = (who, mood, x) => ({ src: face(who, mood), x, y: 7, h: TALL[who][mood] || (who === 'sam' ? 66 : 62), z: 2 });
const GROWN = { mum: 76, dad: 80, grandma: 70, grandpa: 75 };
const grown = who => ({ src: family(who), x: 134, y: 9, h: GROWN[who], z: 2 });
const ROOMS = ['home', 'park', 'class'];
// Sam and Alice on the left, a grown-up on the right; who: whose bubble it is
const twoScene = (mood, room, by) => ({ room, items: [standing('sam', mood, 26), standing('alice', mood, mood === 'brave' ? 68 : 56), ...(by ? [grown(by)] : [])] });
const oneScene = (who, mood, room, by) => ({ room, items: [standing(who, mood, 38), ...(by ? [grown(by)] : [])] });
const childBubble = (text, x) => ({ y: 76, tail: x, text }), grownBubble = text => ({ y: 76, tail: 122, text });
const sceneCard = scene => ({ scene, label: '' });

// ── THE UNIT ───────────────────────────────────────────────────
const FIRST_WORDS = ['happy', 'sad', 'hot', 'cold', 'hungry', 'thirsty'], NEXT_WORDS = ['tired', 'angry', 'scared', 'brave', 'nervous'];
const WORD_PICS = Object.fromEntries(FEELINGS.map(w => [w, wordPic(w)]));
const GIFTS = {      // what helps: one press later everybody is happy
  hungry: { src: bankSrc('bank/images/unit-04/cheese-sandwich.jpg'), name: 'a sandwich' },
  thirsty: { src: bankSrc('bank/images/unit-04/milkshake.jpg'), name: 'a milkshake' },
  cold: { src: bankSrc('apps/unit-10-talk/images/clothes/jumper.webp'), name: 'a jumper' },
  hot: { src: bankSrc('apps/unit-10-talk/images/things/sun-hat.webp'), name: 'a hat' },
  tired: { src: toy('chair'), name: 'a chair' },
  sad: { src: toy('teddy'), name: 'a teddy' },
};
const SCARY = [['frog', 'It’s only a small frog.'], ['snail', 'It’s only a snail.'], ['duckling', 'It’s only a small duck.']]
  .map(([n, text]) => ({ src: bankSrc(`bank/images/surprises/${n}.png`), name: n, text }));
const UNIT = {
  number: 2,
  title: 'They’re happy now!',
  key: 'unit2',                    // the start of every localStorage key: never change it
  quizTitle: 'Feelings quiz',
  cover: ['happy', 'hungry', 'tired', 'brave'].map(wordPic),
  pictures: () => [...Object.values(WORD_PICS), ...BOTH.flatMap(m => [face('sam', m), face('alice', m)]), ...Object.keys(GROWN).map(family), ...GROWN_FEEL.map(([who, mood]) => family(`${who}-${mood}`))],
  words: {
    first: { name: 'How are you?', columns: 3, list: () => FIRST_WORDS.map(w => ({ picture: wordPic(w), name: w })) },
    next:  { name: 'More feelings', columns: 3, list: () => NEXT_WORDS.map(w => ({ picture: wordPic(w), name: w })) },
  },
};

// ── THE DIALOGUES ──────────────────────────────────────────────
const TALKS = {
  gift: {
    name: 'Here you are!',
    picture: { src: wordPic('hungry') },
    deal(boy) {
      const mood = draw('u2-gift', Object.keys(GIFTS));
      return { who: boy ? 'sam' : 'alice', mood, no: notFor(mood) };
    },
    steps({ who, mood, no }) {
      return [
        { say: [line(0, `Are you ${no}?`), line(1, 'No, I’m not. I’m ___.')], cards: [kid(who, mood)], act: ['🎭', 'Act it out!'] },
        { say: [line(0, `Here you are! It’s ${GIFTS[mood].name}.`), line(1, 'Thank you!')], cards: [kid(who, mood, mood), { src: GIFTS[mood].src, label: '' }], act: ['🎁', 'Give it to your partner!'] },
        { say: [line(0, 'Are you happy now?'), line(1, 'Yes, I am! I’m ___ now!', 'good')], cards: [kid(who, 'happy')], act: ['🎭', 'Act it out!'] },
      ];
    },
  },
  they: {
    name: 'Are they sad?',
    picture: { src: wordPic('sad') },
    deal() {
      const mood = draw('u2-they', BOTH);
      return { mood, no: notFor(mood), room: pickOne(ROOMS) };
    },
    steps({ mood, no, room }) {
      const card = sceneCard(twoScene(mood, room));
      return [
        { say: [line(0, `Look at Sam and Alice! Are they ${no}?`), line(1, 'No, they aren’t.')], cards: [card], act: ['🙅', 'Shake your head!'] },
        { say: [line(0, `Are they ${mood}?`), line(1, 'Yes, ___.')], cards: [card], act: ['🙂', 'Nod your head!'] },
        { say: [line(0, 'And you? How are you today?'), line(1, 'I’m ___ today!', 'good')], cards: shuffle(['happy', 'tired', 'hungry', 'hot']).slice(0, 3).map(m => ({ src: wordPic(m), label: m })), act: ['🎭', 'Tell the truth!'] },
      ];
    },
  },
  brave: {
    name: 'Don’t be scared!',
    picture: { src: wordPic('scared') },
    deal: boy => ({ who: boy ? 'sam' : 'alice', it: pickOne(SCARY) }),
    steps({ who, it }) {
      return [
        { say: [line(0, 'Are you scared?'), line(1, 'Yes, I am! Look!')], cards: [kid(who, 'scared')], act: ['🎭', 'Act it out!'] },
        { say: [line(0, `Don’t be scared! ${it.text}`), line(1, 'Oh! It’s a ___!')], cards: [{ src: it.src, label: '' }], act: ['👀', 'Look!'], surprise: true },
        { say: [line(0, 'Are you happy now?'), line(1, 'Yes, I am! Now I’m ___!', 'good')], cards: [kid(who, 'brave', 'brave')], act: ['💪', 'Be brave!'] },
      ];
    },
  },
};

// ── PRACTICE ───────────────────────────────────────────────────
// who is speaking? The same picture: from Sam and Alice "We're", from Mum "They're" (one child: "I'm" / "He's", "She's")
const speaker = () => pickOne(Object.keys(GROWN));
function whoItem(mood, grownSpeaks, by = speaker(), room = pickOne(ROOMS)) {
  const right = grownSpeaks ? 'They’re' : 'We’re';
  return sceneItem({ scene: twoScene(mood, room, by), bubble: grownSpeaks ? grownBubble(`___ ${mood}!`) : childBubble(`___ ${mood}!`, 42), ...yesNo(!grownSpeaks, 'We’re', 'They’re'), say: `${right} ${mood}!` });
}
function whoOne(who, mood, grownSpeaks, by = speaker(), room = pickOne(ROOMS)) {
  const his = `${PRO[who]}’s`, choices = ['I’m', his, 'They’re'], right = grownSpeaks ? his : 'I’m';
  return sceneItem({ scene: oneScene(who, mood, room, by), bubble: grownSpeaks ? grownBubble(`___ ${mood}!`) : childBubble(`___ ${mood}!`, 38), choices, answer: choices.indexOf(right), say: `${right} ${mood}!` });
}
const anyKid = () => pickOne(['sam', 'alice']);

// "Are they sad?" "No, they aren't." and Mum asks the two of them: "Are you cold?" "Yes, we are."
function areTheyItem(mood, yes, talk = 'anyone') {
  const asked = yes ? mood : notFor(mood), a = 'Yes, they are.', b = 'No, they aren’t.';
  return chooseItem({ cards: two(mood), lines: [`Are they ${asked}?`, '___'], ...yesNo(yes, a, b), talk, inPicture: ['sam', 'alice'], say: `Are they ${asked}? ${yes ? a : `${b} They’re ${mood}.`}` });
}
function areYouItem(mood, yes, by = speaker(), room = pickOne(ROOMS)) {
  const asked = yes ? mood : notFor(mood), choices = ['Yes, we are.', 'No, we aren’t.', yes ? 'Yes, they are.' : 'No, they aren’t.'], answer = yes ? 0 : 1;
  return sceneItem({ scene: twoScene(mood, room, by), bubble: grownBubble(`Are you ${asked}?`), lines: ['___'], choices, answer, say: `Are you ${asked}? ${choices[answer]}${yes ? '' : ` We’re ${mood}.`}` });
}

// He's / She's / They're from the names
function nameItem(who, mood) {
  const both = who === 'both', name = both ? 'Sam and Alice are' : `${NAME[who]} is`, right = both ? 'They’re' : `${PRO[who]}’s`;
  const choices = ['He’s', 'She’s', 'They’re'];
  return chooseItem({ cards: both ? two(mood) : [who in GROWN ? grownCard(who, mood) : kid(who, mood)], lines: [`${name} here. ___ ${mood}.`], choices, answer: choices.indexOf(right), say: `${name} here. ${right} ${mood}.` });
}
// are / aren't: the child has to look at the picture
function arentItem(mood, yes, start = 'They') {
  const w = yes ? mood : notFor(mood), right = yes ? 'are' : 'aren’t';
  return chooseItem({ cards: two(mood), lines: [`${start} ___ ${w}.`], ...yesNo(yes, 'are', 'aren’t'), say: `${start} ${right} ${w}.${yes ? '' : ` They’re ${mood}.`}` });
}

// a secret feeling: two children act it, the class asks
const secretMood = mood => secretItem({ two: true, seconds: 5, word: `We’re ${mood}!`, peek: { cards: two(mood) }, ask: 'Are you ___?', right: mood,
  answers: ['Yes, we are!', 'No, we aren’t.'], hints: BIG, say: `Are you ${mood}? Yes, we are! We’re ${mood}!` });

// everybody acts the sentence, then looks
const actItem = (text, mood) => doItem({ cue: 'Everybody! Say it and act it out!', line: text, cards: two(mood), say: text });
const ACTS = BIG.map(m => [`We’re ${m}!`, m]);
const ACT_NOT = [['We aren’t hot. We’re cold!', 'cold'], ['We aren’t sad. We’re angry!', 'angry'], ['We aren’t happy. We’re scared!', 'scared'], ['We aren’t hungry. We’re thirsty!', 'thirsty'], ['We aren’t cold. We’re tired!', 'tired']];

// why? the reason in one sentence, the feeling in three pictures
const WHY = [['There’s no water in my bag.', 'thirsty', ['happy', 'cold']], ['Look! A new bike for you!', 'happy', ['sad', 'angry']], ['It’s night, but I’m not in bed.', 'tired', ['hungry', 'hot']],
  ['Where’s my lunch? It isn’t here!', 'hungry', ['happy', 'cold']], ['Oh no! A big black spider!', 'scared', ['tired', 'hungry']], ['It’s snowing, and my coat is at home.', 'cold', ['hot', 'happy']],
  ['It’s very sunny today.', 'hot', ['cold', 'sad']], ['My teddy isn’t here. Goodbye, Teddy!', 'sad', ['happy', 'hot']], ['My brother is drawing in my book!', 'angry', ['happy', 'hungry']]];
const whyItem = ([text, mood, others], who = anyKid()) => {
  const { choices, answer } = among(mood, others), he = who === 'sam';
  return chooseItem({ lines: [`“${text}”`], pictures: true, choices: choices.map(m => kid(who, m)), answer, fill: mood, say: `${text} ${he ? 'He' : 'She'}’s ${mood}.` });
};

const orderTwo = (text, mood) => orderItem(text, sceneCard(twoScene(mood, pickOne(ROOMS))));
const ORDERS = {
  they: (m = pickOne(BOTH)) => orderTwo(`They’re ${m} .`, m),
  ask: (m = pickOne(BOTH)) => orderTwo(`Are they ${m} ?`, m),
  not: (m = pickOne(BOTH)) => orderTwo(`They aren’t ${notFor(m)} .`, m),
  boy: (m = pickOne(BOTH)) => orderItem(`This boy is ${m} .`, kid('sam', m)),
  no: (m = pickOne(BOTH)) => orderTwo(`No , they aren’t ${notFor(m)} .`, m),
  we: (m = pickOne(BOTH)) => orderTwo(`Yes , we are ${m} .`, m),
};
const FIXES = {
  is: (m = pickOne(BOTH)) => fixItem(`They *is* ${m}.`, 'are', sceneCard(twoScene(m, 'home'))),
  girl: (m = pickOne(BOTH)) => fixItem(`*He’s* ${m}.`, 'She’s', kid('alice', m)),
  they: (m = pickOne(BOTH)) => fixItem(`*He’s* ${m}.`, 'They’re', sceneCard(twoScene(m, 'park'))),
  word: (m = pickOne(BOTH)) => fixItem(`They’re *${NOT[m][0]}*.`, m, sceneCard(twoScene(m, 'class'))),
  ask: (m = pickOne(BOTH)) => fixItem(`*Is* they ${m}?`, 'Are', sceneCard(twoScene(m, 'home'))),
  ok: (m = pickOne(BOTH)) => fixItem(`They aren’t ${notFor(m)}.`, null, sceneCard(twoScene(m, 'park'))),
  fine: (m = pickOne(BOTH)) => fixItem(`He’s ${m}.`, null, kid('sam', m)),
};

// ── words, sounds ──────────────────────────────────────────────
const word = (w, way) => wordItem(w, WORD_PICS, way, 'I’m ___.', shuffle([...NOT[w], ...FEELINGS.filter(x => x !== w && !NOT[w].includes(x) && NOT[x].includes(w))]).slice(0, 2));
// ch, sh, th: the picture and the missing letters
const SOUND_PICS = [['___air', 'ch', toy('chair')], ['___oes', 'sh', bankSrc('apps/unit-11-wear/images/clothes/shoes.webp')], ['ba___', 'th', bankSrc('apps/who-am-i/images/actions/have-a-bath.jpg')],
  ['tea___er', 'ch', bankSrc('bank/images/unit-09/teacher.jpg')], ['fi___', 'sh', bankSrc('bank/images/pets/goldfish.png')], ['___umb', 'th', face('sam', 'thumbs-up')],
  ['___eep', 'sh', bankSrc('bank/images/unit-13/sheep.webp')], ['___icken', 'ch', bankSrc('bank/images/unit-04/chicken.jpg')], ['sandwi___', 'ch', bankSrc('bank/images/unit-04/cheese-sandwich.jpg')], ['___irsty', 'th', wordPic('thirsty')],
  ['___ip', 'sh', bankSrc('bank/images/sounds/ship.webp')], ['___ips', 'ch', bankSrc('bank/images/sounds/chip.webp')], ['wat___', 'ch', bankSrc('bank/images/sounds/watch.webp')]];
const CHSHTH = ['ch', 'sh', 'th'];
const soundItem = ([frame, right, src]) => chooseItem({ cards: [{ src, label: '' }], lines: [inWord(frame)], choices: CHSHTH, answer: CHSHTH.indexOf(right), say: frame.replace('___', right) });
const SOUND_PAIRS = [['three', 'tree'], ['ship', 'chip'], ['wash', 'watch'], ['thin', 'tin'], ['sheep', 'cheap'], ['shoes', 'choose'], ['bath', 'bat'], ['fish', 'fit']];
const soundsBook = () => [soundItem(SOUND_PICS[0]), soundItem(SOUND_PICS[1]), soundItem(SOUND_PICS[2]), hearItem('three', 'tree'), hearItem('chip', 'ship'), oddItem('thumb', ['shoes', 'sheep', 'shorts']), soundItem(SOUND_PICS[5]), hearItem('wash', 'watch')];
const makeSounds = () => shuffle([...shuffle(SOUND_PICS).slice(0, 4).map(soundItem), ...shuffle(SOUND_PAIRS).slice(0, 3).map(p => hearItem(...shuffle(p))), oddItem('chair', ['three', 'thirsty', 'thumb'])]);

// ── listen, read, write ────────────────────────────────────────
// They're / He's / She's with the same feeling: only the first word tells them apart
function hearWho(who, mood, not) {
  const room = pickOne(ROOMS), scene = { both: twoScene(mood, room), sam: oneScene('sam', mood, room), alice: oneScene('alice', mood, room) };
  scene.both.items = [standing('sam', mood, 32), standing('alice', mood, 70)];
  scene.sam.items[0].x = scene.alice.items[0].x = 50;
  Object.values(scene).forEach(s => { s.w = 100; });
  const all = shuffle(['both', 'sam', 'alice']), start = { both: 'They', sam: 'He', alice: 'She' }[who], be = who === 'both' ? '’re' : '’s';
  return listenItem({ say: not ? `${start} ${who === 'both' ? 'aren’t' : 'isn’t'} ${notFor(mood)}. ${start}${be} ${mood}.` : `${start}${be} ${mood}.`,
    pictures: true, choices: all.map(w => ({ ...sceneCard(scene[w]), src: w })), answer: all.indexOf(who) });
}
// We're cold / We aren't cold …: which feeling?
function hearFeeling(who, mood, others, not) {
  const { choices, answer } = among(mood, others), start = who === 'sam' ? 'He' : 'She';
  return listenItem({ say: not ? `${start} isn’t ${others[0]}. ${start}’s ${mood}.` : `${start}’s ${mood}.`, pictures: true, choices: choices.map(m => kid(who, m)), answer });
}
const hearReply = mood => listenItem({ say: `Are they ${NOT[mood][0]}?`, ask: 'Listen to the question!', cards: two(mood), choices: ['Yes, they are.', 'No, they aren’t.', 'No, he isn’t.'], answer: 1 });
const makeListen = () => shuffle([hearWho('both', pickOne(BOTH)), hearWho(anyKid(), pickOne(BOTH)), hearWho('both', pickOne(BOTH), true),
  ...['sam', 'alice'].map((who, k) => { const m = pickOne(BOTH); return hearFeeling(who, m, NOT[m], k === 0); }), hearReply(pickOne(BOTH))]);

const LONG_DAY = { title: 'A long day', picture: face('sam', 'tired'), lines: [
  'It’s a very hot day, and we’re in the park.', 'Alice is happy. She’s with her friend Ruby.', 'Biscuit is thirsty. Here’s some water, Biscuit!', 'I’m not thirsty, but I’m very hungry.',
  'Where are the sandwiches? Oh no! They’re at home.', 'Now it’s seven o’clock and we’re tired.', 'Dad isn’t tired. He’s happy: he’s got pizza!'], by: 'Sam' };
const NIGHT = { title: 'What’s that?', picture: face('alice', 'scared'), lines: [
  'It’s night. Sam and I are in bed.', 'What’s that? We’re scared!', '“Are you OK?” says Mum. “No, we aren’t! Look!”', 'Mum isn’t scared. She’s very brave.',
  'She opens the door… and it’s our dog, Biscuit!', 'He isn’t bad. He’s cold and he’s sad.', 'Now Biscuit is on my bed, and we’re all happy.'], by: 'Alice' };
const readBook = () => [
  readItem(LONG_DAY, 'Is it cold today?', ['Yes, it is.', 'No, it isn’t.'], 1, 0),
  readItem(LONG_DAY, 'Who is thirsty?', ['Sam', 'Alice', 'Biscuit'], 2, 2),
  readItem(LONG_DAY, 'How is Sam?', ['He’s hungry.', 'He’s thirsty.', 'He’s cold.'], 0, 3),
  readItem(LONG_DAY, 'Where are the sandwiches?', ['in the park', 'at home', 'at school'], 1, 4),
  readItem(LONG_DAY, 'Is Dad tired?', ['Yes, he is.', 'No, he isn’t.'], 1, 6),
];
const readMore = () => [
  readItem(NIGHT, 'Where are Sam and Alice?', ['in bed', 'in the park', 'at school'], 0, 0),
  readItem(NIGHT, 'How are they?', ['They’re angry.', 'They’re scared.', 'They’re hungry.'], 1, 1),
  readItem(NIGHT, 'Who is brave?', ['Sam', 'Mum', 'Alice'], 1, 3),
  readItem(NIGHT, 'How is Biscuit?', ['cold and sad', 'hot and thirsty', 'big and bad'], 0, 5),
  readItem(NIGHT, 'Are they happy now?', ['Yes, they are.', 'No, they aren’t.'], 0, 6),
];
const FEELING_WORDS = ['happy', 'sad', 'hot', 'cold', 'hungry', 'thirsty', 'tired', 'angry', 'scared', 'brave'];
const WRITE = [{ title: 'Today', lines: ['Today I’m ___ and ___.', 'I’m not ___.', 'My friends are ___.', 'They aren’t ___.'], words: FEELING_WORDS,
  model: ['Today I’m happy and hungry.', 'I’m not sad.', 'My friends are hot.', 'They aren’t tired.'] }];
const WRITE_MORE = [{ title: 'My family', lines: ['This is my family.', 'My mum is ___. She isn’t ___.', 'My dad is ___. He isn’t ___.', 'We’re ___ today!'], words: FEELING_WORDS,
  model: ['This is my family.', 'My mum is tired. She isn’t angry.', 'My dad is brave. He isn’t scared.', 'We’re happy today!'] }];

// long and short: "They are happy." = "They're happy."
const FORMS = [['We are', 'We’re', ['Were', 'We']], ['They are', 'They’re', ['Their', 'There']], ['I am', 'I’m', ['Im', 'I']], ['She is', 'She’s', ['Shes', 'She']], ['He is', 'He’s', ['His', 'He']], ['You are', 'You’re', ['Your', 'You']],
  ['They are not', 'They aren’t', ['They isn’t', 'They not']], ['We are not', 'We aren’t', ['We isn’t', 'We not']], ['He is not', 'He isn’t', ['He aren’t', 'He not']]];
const formItem = ([long, short, wrong], m = pickOne(FEELINGS)) => chooseItem({ lines: [`<b class="sound">${long}</b> ${m}.`, `___ ${m}.`], ...among(short, wrong), say: `${long} ${m}. ${short} ${m}.` });

// the class about itself. No sad, scared or angry here: nobody has to put up a hand for those
const surveyMood = m => surveyItem({ q: `Are you ${m} today?`, src: wordPic(m), one: `{n} child is ${m}.`, many: `{n} children are ${m}.`, short: m });
const surveyRound = moods => [...moods.map(surveyMood), chartItem('How are we today?')];

const T1 = 'Words & sounds', T2 = 'We’re, They’re', T3 = 'Listen, read, write';
const EXERCISES = {
  words: { tab: T1, name: 'Words', picture: { src: wordPic('happy') },
    book: () => ['happy', 'cold', 'hungry', 'tired', 'thirsty', 'angry', 'brave', 'scared'].map(w => word(w, 'word')),
    make: () => shuffle(FEELINGS).slice(0, 8).map((w, k) => word(w, ['hear', 'word', 'picture'][k % 3])) },
  sounds: { tab: T1, name: 'Sounds: ch sh th', picture: { src: toy('chair') }, book: soundsBook, make: makeSounds },
  remember: { tab: T1, ...rememberWords(2, [1, 2, 3]) },
  act: { tab: T1, name: 'Act it out!', picture: { src: face('alice', 'cold') }, book: () => ['cold', 'hungry', 'angry', 'tired', 'happy', 'scared'].map(m => actItem(`We’re ${m}!`, m)),
    make: () => shuffle([...shuffle(ACTS).slice(0, 3), ...shuffle(ACT_NOT).slice(0, 3)]).map(a => actItem(...a)) },
  why: { tab: T1, name: 'How are they?', picture: { src: wordPic('thirsty') }, book: () => WHY.slice(0, 6).map((x, k) => whyItem(x, k % 2 ? 'alice' : 'sam')), make: () => shuffle(WHY).slice(0, 6).map(x => whyItem(x)) },
  who: { tab: T2, name: 'Who is speaking?', picture: { src: family('mum') },
    book: () => [whoItem('cold', false, 'mum', 'park'), whoItem('cold', true, 'mum', 'park'), whoItem('hungry', true, 'dad', 'home'), whoItem('tired', false, 'grandma', 'home'), whoOne('sam', 'hot', false, 'dad', 'park'), whoOne('sam', 'hot', true, 'dad', 'park'), whoOne('alice', 'thirsty', true, 'mum', 'home')],
    make: () => shuffle([...varied(BOTH, 4, m => [m]).map((m, k) => whoItem(m, k % 2 === 0)), ...varied(BOTH, 3, m => [m]).map((m, k) => whoOne(anyKid(), m, k % 2 === 0))]) },
  ask: { tab: T2, name: 'Are they? Are you?', picture: { src: face('sam', 'hungry') },
    book: () => [areTheyItem('happy', true), areTheyItem('cold', false), areYouItem('hungry', true, 'mum', 'home'), areTheyItem('tired', true), areYouItem('hot', false, 'grandpa', 'park'), areTheyItem('scared', false), areYouItem('thirsty', true, 'dad', 'home')],
    make: () => shuffle([...varied(BOTH, 4, m => [m]).map((m, k) => areTheyItem(m, k % 2 === 0)), ...varied(BOTH, 3, m => [m]).map((m, k) => areYouItem(m, k % 2 === 0))]) },
  be: { tab: T2, name: 'He’s, She’s, They’re', picture: { src: face('alice', 'happy') },
    book: () => [nameItem('dad', 'hungry'), nameItem('both', 'happy'), nameItem('mum', 'cold'), arentItem('cold', false), arentItem('hot', true), nameItem('both', 'thirsty'), arentItem('sad', false)],
    make: () => shuffle([...['both', anyKid()].map(w => nameItem(w, pickOne(BOTH))), ...shuffle(GROWN_FEEL).slice(0, 2).map(g => nameItem(...g)), ...[true, false, false].map(y => arentItem(pickOne(BOTH), y))]) },
  secret: { tab: T2, name: 'Secret feeling', picture: { src: face('sam', 'thinking') }, book: () => ['hungry', 'cold', 'angry', 'tired'].map(secretMood), make: () => shuffle(BIG).slice(0, 4).map(secretMood) },
  order: { tab: T2, name: 'Order the words', picture: { src: wordPic('nervous') }, book: () => [ORDERS.they('happy'), ORDERS.boy('tired'), ORDERS.ask('cold'), ORDERS.not('hungry'), ORDERS.we('hot')],
    make: () => shuffle(Object.values(ORDERS).map(f => f())) },
  fix: { tab: T2, name: 'Find the mistake', picture: { src: wordPic('angry') }, book: () => [FIXES.is('hungry'), FIXES.girl('cold'), FIXES.ok('happy'), FIXES.they('tired'), FIXES.word('hot'), FIXES.ask('thirsty'), FIXES.fine('scared')],
    make: () => shuffle(Object.values(FIXES).map(f => f())) },
  listen: { tab: T3, name: 'Listen!', picture: { src: face('alice', 'listening') }, make: makeListen,
    book: () => [hearFeeling('sam', 'happy', NOT.happy), hearWho('both', 'cold'), hearWho('alice', 'hungry'), hearFeeling('alice', 'tired', NOT.tired, true), hearReply('hot'), hearWho('both', 'thirsty', true)] },
  survey: { tab: T3, name: 'How are we today?', picture: { src: wordPic('hot') }, book: () => surveyRound(['happy', 'hungry', 'thirsty', 'tired']), make: () => surveyRound(shuffle(['happy', 'hungry', 'thirsty', 'tired', 'hot', 'cold']).slice(0, 4)) },
  read: { tab: T3, name: 'Read', picture: { src: face('sam', 'tired') }, book: readBook, make: readMore },
  short: { tab: T3, name: 'We are = We’re', picture: { src: face('alice', 'waving') }, book: () => FORMS.slice(0, 7).map((f, k) => formItem(f, FIRST_WORDS[k % 6])), make: () => shuffle(FORMS).slice(0, 7).map(f => formItem(f)) },
  write: { tab: T3, name: 'Write', picture: { src: face('alice', 'thinking') }, book: () => WRITE.map(writeItem), make: () => WRITE_MORE.map(writeItem) },
};

// ── THE QUIZ ───────────────────────────────────────────────────
const QUIZ_KINDS = {
  who() {
    const m = draw('quiz-who', BOTH), g = Math.random() < .5, item = whoItem(m, g);
    // the quiz picture is smaller: smaller people, a lower bubble, and the words beside it
    const bubble = { ...item.bubble, y: 64, text: '<span class="gap">&nbsp;</span> …!' }, items = item.scene.items.map(i => ({ ...i, h: i.h * .84 }));
    return { ask: `___ ${m}!`, pics: [sceneCard({ ...item.scene, items, bubble })], options: item.choices.map(text => ({ text })), answer: item.answer, fixed: true };
  },
  word() {
    const w = draw('quiz-word', FEELINGS);
    const others = FEELINGS.filter(x => x !== w && (NOT[w].includes(x) || NOT[x].includes(w)));
    return { ask: `Which picture? ${w}`, options: [w, ...shuffle(others).slice(0, 3)].map(x => ({ pic: WORD_PICS[x], label: x })), answer: 0 };
  },
  they() {
    const m = draw('quiz-they', BOTH), yes = Math.random() < .5;
    return { ask: `Are they ${yes ? m : notFor(m)}?`, pics: two(m).map(c => c.src), options: [{ text: 'Yes, they are.' }, { text: 'No, they aren’t.' }], answer: yes ? 0 : 1, fixed: true };
  },
  why() {
    const [text, mood, others] = draw('quiz-why', WHY), who = anyKid();
    return { ask: text, options: [mood, ...others].map(m => ({ pic: face(who, m), label: `${PRO[who]}’s ${m}.` })), answer: 0 };
  },
  sound() {
    const [frame, right, src] = draw('quiz-sound', SOUND_PICS);
    return { ask: inWord(frame), pics: [src], options: CHSHTH.map(text => ({ text })), answer: CHSHTH.indexOf(right), fixed: true };
  },
};

// ── COPY THE DIALOGUES ─────────────────────────────────────────
const COPY_DIALOGUES = [
  function gift() {
    const m = pickOne(Object.keys(GIFTS)), who = anyKid();
    return { cards: [kid(who, m), { src: GIFTS[m].src }], lines: [A(`Are you ${notFor(m)}?`), B(`No, I’m not. I’m ${m}.`), A('Here you are!'), B('Thank you! I’m happy now.')] };
  },
  function they() {
    const m = pickOne(BOTH);
    return { cards: two(m), lines: [A(`Are they ${notFor(m)}?`), B('No, they aren’t.'), A(`Are they ${m}?`), B(`Yes, they are. They’re ${m}.`)] };
  },
  function brave() {
    const who = anyKid(), it = pickOne(SCARY);
    return { cards: [kid(who, 'scared'), { src: it.src }], lines: [A('Are you scared?'), B('Yes, I am! Look!'), A(`Don’t be scared! ${it.text}`), B('Thank you! I’m brave now.')] };
  },
];
