// Unit 1 (Grade 1, Grammar Friends 1 pp. 8–11): What's this? It's a … · a or an. The engine is shared/grade-1-unit.js, the kinds of cards
// and the short way to write sentences are in shared/grade-1-kinds.js. What each round is for: docs/grade-1-units.md.

const SCHOOL = BANK.units.find(u => u.grade === 1 && u.number === 1).groups[0].words;
const AN = ['apple', 'egg', 'orange', 'umbrella', 'elephant', 'ice cream'].map(thing).map(x => ({ ...x, article: 'an' }));
const A1 = [...SCHOOL, ...['ball', 'doll', 'train', 'plane', 'cat', 'dog', 'banana'].map(thing)].map(x => ({ ...x, article: 'a' }));
// the first letter of apple, egg, ice cream, orange, umbrella is marked yellow
const word1 = x => ('aeiou'.includes(x.en[0]) ? `<vowel:${x.en[0]}>${x.en.slice(1)}` : x.en);
const WHATS = '<what:What><it:’s> this?', WHATS_T = 'what:What|+it:’s|this?';
const itsText = x => `It<it:’s> <it:${x.article}> ${word1(x)}.`;
const itsTrain = x => `It|+it:’s|noun:${x.article} ${x.en}.`;

// ─────────────────────────── A · What's this? ───────────────────────────
const schoolWords = () => shuffled(SCHOOL).map(x => flash([x], `{<it:a> ${x.en}}`));

const learnWhats = () => {
  const [book, pencil, bag] = ['book', 'pencil', 'bag'].map(thing), leo = { who: 'leo', thumb: '👉' }, mia = { who: 'mia', mirror: true };
  return [
    show({ pics: [leo, book], t: '?|this' }, { t: WHATS_T }),
    show({ pics: [leo, book, mia], t: [WHATS_T, ''] }, { t: [WHATS_T, 'It|+?|noun:a book'] }, { t: [WHATS_T, itsTrain(book)] },
      { pics: [leo, pencil, mia], t: [WHATS_T, ''] }, { t: [WHATS_T, itsTrain(pencil)] }, { pics: [leo, bag, mia], t: [WHATS_T, ''] }, { t: [WHATS_T, itsTrain(bag)] }),
    // It is = It's: the same word, only short
    show({ pics: [bag], t: 'It|it:is|noun:a bag.' }, { t: itsTrain(bag) }, { pics: [book], t: 'It|it:is|noun:a book.' }, { t: itsTrain(book) }),
    sheet({ pic: book, rows: [{ t: WHATS_T }, { t: itsTrain(book) }] }),
  ];
};
const listenIts = () => shuffled(SCHOOL).slice(0, 8).map(x => {
  const options = shuffled([x, ...some(SCHOOL.filter(y => y !== x), 3)]);
  return grid(`{It<it:’s> a ${x.en}.}`, options, options.indexOf(x), { heard: `It’s a ${x.en}.` });
});
const lookClose = list => () => some(list, 8).map(x => peek(x, `${WHATS}   {${itsText(x)}}`));
const shadows = () => some(SCHOOL.filter(x => !['window', 'folder', 'bookcase'].includes(x.en)).concat(['kite', 'teddy', 'bike', 'umbrella'].map(thing)), 8).map(x => peek(x, `${WHATS}   {${itsText(x)}}`, 'shadow'));
const buildWhats = () => some(SCHOOL, 7).map((x, i) => (i % 3 === 0 ? order([{ who: kids(i)[0], thumb: '👉' }, x], WHATS_T) : order([x], itsTrain(x), { text: WHATS })));
// Thai has no "a" and often no "is": "It pen"
const mendWhats = () => shuffled(some(SCHOOL, 9).map((x, i) => [
  () => fix([x], `It|+it:’s|[noun:a ${x.en}/noun:${x.en}].`),
  () => fix([x], `[it:It’s/noun:It]|noun:a ${x.en}.`),
  () => fix(['leo', x], '[what:What’s/what:Who’s/what:What]|this?'),
][i % 3]()));
const writeIts = list => () => some(list, 8).map(x => flash([x], `${WHATS}   It<it:’s> {<it:${x.article}> ${word1(x)}}.`));

// ─────────────────────────── B · a or an ───────────────────────────
// a + apple is hard to say: a little n comes between
const learnAn = () => {
  const [apple, egg, orange, umbrella, elephant] = AN, pen = thing('pen');
  return [
    show({ pics: [pen], t: 'it:a|noun:pen' }, { pics: [apple], t: 'it:a|noun:<vowel:a>pple' }, { t: 'it:a|+?|noun:<vowel:a>pple' }, { t: 'it:a|+it:n|noun:<vowel:a>pple' }, { t: 'it:an|noun:<vowel:a>pple' }),
    show({ pics: [egg], t: 'it:a|+?|noun:<vowel:e>gg' }, { t: 'it:an|noun:<vowel:e>gg' }, { pics: [orange], t: 'it:an|noun:<vowel:o>range' }, { pics: [umbrella], t: 'it:an|noun:<vowel:u>mbrella' }, { pics: [elephant], t: 'it:an|noun:<vowel:e>lephant' }, { pics: [thing('ball')], t: 'it:a|noun:ball' }),
    show({ pics: [{ big: '<vowel:a> <vowel:e> <vowel:i> <vowel:o> <vowel:u>', frame: true }], t: 'it:an|?' }, { t: 'it:an|noun:<vowel:a>pple' }, { t: 'it:an|noun:<vowel:e>gg' }, { t: 'it:an|noun:<vowel:i>ce cream' }, { t: 'it:an|noun:<vowel:o>range' }, { t: 'it:an|noun:<vowel:u>mbrella' }),
    sheet({ pic: pen, rows: [{ t: 'It|+it:’s|it:a|noun:pen.' }] }, { pic: apple, rows: [{ t: 'It|+it:’s|it:an|noun:<vowel:a>pple.' }] }),
  ];
};
const mix = n => shuffled([...some(AN, Math.ceil(n / 2)), ...some(A1, Math.floor(n / 2))]);
const sortAn = () => [0, 1].map(() => sort(mix(8).map(x => ({ pic: x, box: x.article === 'an' ? 1 : 0, label: `<it:${x.article}> ${word1(x)}` })), ['it:a', 'it:an']));
const aOrAn = () => mix(10).map(x => quiz([x], `{<it:${x.article}>} ${word1(x)}`, ['it:a', 'it:an'], x.article === 'an' ? 1 : 0));
const buildAn = () => mix(8).map(x => order([x], `It|+it:’s|it:${x.article}|noun:${word1(x)}.`));
const mendAn = () => mix(8).map(x => fix([x], `It|+it:’s|[it:${x.article}/it:${x.article === 'an' ? 'a' : 'an'}]|noun:${word1(x)}.`));

// flow: steps = every press opens the next bit · listen = hear → answer · class = 3, 2, 1, show! → answer · student = pick a student → answer
const ROUNDS = {
  A: [
    { title: 'School things', icon: '🎒', flow: 'steps', make: schoolWords, hint: 'Say it together' },
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnWhats, learn: true, hint: 'Point and ask: What’s this?' },
    { title: 'Listen!', icon: '👂', flow: 'listen', make: listenIts, hint: 'Listen, then everybody shows 1, 2, 3 or 4 fingers' },
    { title: 'Look closely', icon: '🔍', flow: 'steps', make: lookClose(SCHOOL), hint: 'What’s this? · every press shows more' },
    { title: 'Shadows', icon: '🌗', flow: 'student', make: shadows, hint: 'What’s this? · the class asks, one student answers' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildWhats, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendWhats, hint: 'Which wagon is right?' },
    { title: 'Write it', icon: '✏️', flow: 'class', make: writeIts(SCHOOL.map(x => ({ ...x, article: 'a' }))), hint: 'Write it on your board, then look' },
  ],
  B: [
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnAn, learn: true, hint: 'Yellow letter? A little n comes in: an' },
    { title: 'Two boxes', icon: '🧺', flow: 'class', make: sortAn, hint: 'a or an? · say it, then click the box' },
    { title: 'a or an?', icon: '🍎', flow: 'class', make: aOrAn, hint: 'Look at the first letter' },
    { title: 'Look closely', icon: '🔍', flow: 'steps', make: lookClose([...AN, ...A1.slice(-6)]), hint: 'What’s this? · every press shows more' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildAn, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendAn, hint: 'Which wagon is right?' },
    { title: 'Write it', icon: '✏️', flow: 'class', make: writeIts([...AN, ...A1.slice(0, 5)]), hint: 'Write it on your board, then look' },
  ],
};
const PARTS = {
  A: { title: [['What', 'what'], ['’s', 'it'], [' this?', 'plain']], pages: 'pp. 8–9' },
  B: { title: [['a', 'it'], [' pen · ', 'plain'], ['an', 'it'], [' apple', 'plain']], pages: 'pp. 10–11' },
};
const COVER = ['book', 'pencil', 'bag', 'umbrella', 'apple', 'ruler'].map(thing);
startUnit();
