// Unit 2 (Grade 1, Grammar Friends 1 pp. 12–15): my / your · Is this your …? The engine is shared/grade-1-unit.js, the kinds of cards
// and the short way to write sentences are in shared/grade-1-kinds.js. What each round is for: docs/grade-1-units.md.

const TOYS2 = BANK.units.find(u => u.grade === 1 && u.number === 2).groups[0].words;
const NAME = { leo: 'Leo', mia: 'Mia' };
// who speaks (💬) · the toy with its owner's name on it · who listens
const talk2 = (from, x, owner, to = from === 'leo' ? 'mia' : 'leo') => [{ who: from, thumb: '💬' }, { word: x, tag: NAME[owner] }, { who: to, mirror: true }];
const myYour = (from, owner) => (from === owner ? 'my' : 'your');
const thisTrain = (p, x) => `This|is|${p}:${p}|noun:${x.en}.`;
const QUESTION2 = x => `<it:Is> this <your:your> ${x.en}?`;
const YES2 = 'Yes, it <it:is>.', NO2 = 'No, it <no:isn’t>.', SHORT2 = ['like:Yes, it is.', 'no:No, it isn’t.'];

// ─────────────────────────── A · my, your ───────────────────────────
const toyWords = () => shuffled(TOYS2).map(x => flash([x], `{<it:a> ${x.en}}`));

const learnMy = () => {
  const [ball, kite, teddy, car] = ['ball', 'kite', 'teddy', 'car'].map(thing);
  const me = (who, x) => [{ who, thumb: '👈' }, { word: x, tag: NAME[who] }], you = (who, x, to) => [{ who, thumb: '👉' }, { word: x, tag: NAME[to] }, { who: to, mirror: true }];
  return [
    show({ pics: me('leo', ball), t: 'This|is|?|noun:ball' }, { t: thisTrain('my', ball) }, { pics: you('leo', kite, 'mia'), t: 'This|is|?|noun:kite' }, { t: thisTrain('your', kite) }),
    // the same teddy: my teddy for Mia, your teddy for Leo
    show({ pics: me('mia', teddy), t: 'This|is|?|noun:teddy' }, { t: thisTrain('my', teddy) }, { pics: you('leo', teddy, 'mia'), t: 'This|is|?|noun:teddy' }, { t: thisTrain('your', teddy) },
      { pics: me('leo', car), t: thisTrain('my', car) }, { pics: you('mia', car, 'leo'), t: thisTrain('your', car) }),
    sheet({ pic: { word: ball, tag: 'me 👈' }, rows: [{ t: thisTrain('my', ball) }] }, { pic: { word: kite, tag: 'you 👉' }, rows: [{ t: thisTrain('your', kite) }] }),
  ];
};
const pairs2 = n => { const t = shuffled(TOYS2); return halfTrue(n).map((mine, i) => { const from = kids(i)[0], owner = mine ? from : kids(i)[1]; return { x: t[i % t.length], from, owner, p: myYour(from, owner) }; }); };
const listenMy = () => pairs2(8).map(({ x, from, owner, p }) => {
  const other = oneOf(TOYS2.filter(y => y !== x)), options = shuffled([x, other].flatMap(y => ['leo', 'mia'].map(o => ({ word: y, tag: NAME[o], o }))));
  return grid(`{This is <${p}:${p}> ${x.en}.}`, options, options.findIndex(o => o.word === x && o.o === owner), { pics: [{ who: from, thumb: '💬' }], heard: `This is ${p} ${x.en}.` });
});
const myOrYour = () => pairs2(8).map(({ x, from, owner, p }) => quiz(talk2(from, x, owner), `This is {<${p}:${p}>} ${x.en}.`, ['my:my 👈', 'your:your 👉'], p === 'my' ? 0 : 1));
const buildMy = () => pairs2(8).map(({ x, from, owner, p }) => order(talk2(from, x, owner), thisTrain(p, x)));
const mendMy = () => pairs2(8).map(({ x, from, owner, p }, i) => fix(talk2(from, x, owner), i % 2
  ? `This|is|[${p}:${p}/${p === 'my' ? 'my:I/my:me' : 'your:you/your:you’re'}]|noun:${x.en}.` : `This|[it:is/noun:a]|${p}:${p}|noun:${x.en}.`));
// with real things from the desk
const showIt = () => shuffled(['pencil', 'rubber', 'bag', 'book', 'ruler', 'pen']).flatMap(en => ['my', 'your'].map(p => flash([{ big: p === 'my' ? '👈' : '👉', frame: true }, thing(en)], `{This is <${p}:${p}> ${en}.}`)));

// ─────────────────────────── B · Is this your …? ───────────────────────────
const learnIsThis = () => {
  const teddy = thing('teddy'), doll = thing('doll'), q = x => `it:Is|this|your:your|noun:${x.en}?`, yes = 'like:Yes,|it|it:is.', no = 'no:No,|it|no:isn’t.';
  const leo = { who: 'leo', thumb: '❓' }, mia = { who: 'mia', mirror: true }, up = { ...mia, thumb: '👍' }, down = { ...mia, thumb: '👎' };
  return [
    show({ pics: [{ who: 'leo', thumb: '👉' }, { word: teddy, tag: 'Mia' }, mia], t: 'This|it:is|your:your|noun:teddy.' }, { pics: [leo, teddy, mia], t: '?|this|your:your|noun:teddy' }, { t: q(teddy) }),
    show({ pics: [leo, teddy, mia], t: [q(teddy), ''] }, { pics: [leo, { word: teddy, tag: 'Mia' }, up], t: [q(teddy), 'like:Yes,|it|?'] }, { t: [q(teddy), yes] },
      { pics: [leo, doll, mia], t: [q(doll), ''] }, { pics: [leo, { word: doll, tag: 'Leo' }, down], t: [q(doll), 'no:No,|it|?'] }, { t: [q(doll), no] }),
    sheet({ pic: teddy, rows: [{ t: q(teddy) }, { t: yes, mark: true }, { t: no, mark: false }] }),
  ];
};
const isItYours = () => pairs2(8).map(({ x, from, owner }) => quiz(talk2(from, x, owner), `${QUESTION2(x)}   {${owner !== from ? YES2 : NO2}}`, SHORT2, owner !== from ? 0 : 1));
const isItA = () => { const t = shuffled(TOYS2); return halfTrue(8).map((yes, i) => { const x = t[i], other = oneOf(TOYS2.filter(y => y !== x)); return quiz([x], `<it:Is> it a ${(yes ? x : other).en}?   {${yes ? YES2 : NO2}}`, SHORT2, yes ? 0 : 1); }); };
const buildIsThis = () => pairs2(6).flatMap(({ x, from, owner }, i) => [
  order([{ who: from, thumb: '❓' }, x, { who: kids(i)[1], mirror: true }], `it:Is|this|your:your|noun:${x.en}?`),
  ...(i % 2 ? [order(talk2(from, x, owner), owner !== from ? 'like:Yes,|it|it:is.' : 'no:No,|it|no:isn’t.', { text: QUESTION2(x) })] : []),
]);
const mendIsThis = () => pairs2(8).map(({ x, from, owner }, i) => {
  if (i < 2) return fix([{ who: from, thumb: '❓' }, x], `[it:Is/do:Do]|this|your:your|noun:${x.en}?`);
  if (i < 4) return fix([{ who: from, thumb: '❓' }, x], `it:Is|this|[your:your/your:you]|noun:${x.en}?`);
  const yes = owner !== from;
  return fix(talk2(from, x, owner), yes ? 'like:Yes,|it|[it:is/do:do].' : 'no:No,|it|[no:isn’t/no:not].', { text: QUESTION2(x) });
});
const CLOTH = { ratio: 1, scene: '<svg viewBox="0 0 600 600" aria-hidden="true"><path d="M60 520C70 300 130 120 300 110s230 190 240 410c-60-30-90 30-130 0-40 34-80 0-110 0s-70 34-110 0c-40 30-80-30-130 0z" fill="#7d55a5"/><path d="M190 200c-40 80-60 180-66 280M300 160v300M410 200c40 80 60 180 66 280" fill="none" stroke="#63408a" stroke-width="10" stroke-linecap="round"/><text x="300" y="390" font-size="190" font-weight="900" text-anchor="middle" fill="#fff">?</text></svg>' };
const underCloth = () => Array.from({ length: 5 }, () => { const o = some(TOYS2, 6), k = Math.floor(Math.random() * 6);
  return secret(o, k, { cover: CLOTH, stem: '<it:Is> it a …?', q: i => `<it:Is> it a ${o[i].en}?`, yes: YES2, no: NO2 }); });
// lost things: go round the class and ask
const lost = () => shuffled(['pencil', 'rubber', 'bag', 'book', 'ruler', 'pen', 'pencil case']).map(en => flash(['leo', { word: thing(en), tag: '?' }, { who: 'mia', mirror: true }], `{${QUESTION2(thing(en))}}   {${YES2.replace('.', '!')}}`, { small: true }));

// flow: steps = every press opens the next bit · listen = hear → answer · class = 3, 2, 1, show! → answer · student = pick a student → answer
const ROUNDS = {
  A: [
    { title: 'Toys', icon: '🧸', flow: 'steps', make: toyWords, hint: 'Say it together' },
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnMy, learn: true, hint: 'my: hand on your heart · your: open hand to a friend' },
    { title: 'Listen!', icon: '👂', flow: 'listen', make: listenMy, hint: 'Who speaks? · everybody shows 1, 2, 3 or 4 fingers' },
    { title: 'my or your?', icon: '👉', flow: 'class', make: myOrYour, hint: 'Look: who speaks 💬 and whose toy is it?' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildMy, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendMy, hint: 'Which wagon is right?' },
    { title: 'Show it', icon: '✋', flow: 'student', make: showIt, hint: 'Take your own thing 👈 or your friend’s 👉 and say it' },
  ],
  B: [
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnIsThis, learn: true, hint: 'A question: Is jumps to the front' },
    { title: 'Is it a …?', icon: '👍', flow: 'class', make: isItA, hint: 'Everybody shows a thumb and says the answer' },
    { title: 'Is this your …?', icon: '🏷️', flow: 'class', make: isItYours, hint: 'Read the name · answer for the friend' },
    { title: 'Build the question', icon: '🧩', flow: 'student', make: buildIsThis, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendIsThis, hint: 'Which wagon is right?' },
    { title: 'Under the cloth', icon: '🕵️', flow: 'student', make: underCloth, hint: 'Ask “Is it a …?” · click that toy' },
    { title: 'Lost and found', icon: '🔎', flow: 'student', make: lost, hint: 'Take a thing from a desk and ask: Is this your …?' },
  ],
};
const PARTS = {
  A: { title: [['my', 'my'], [' ball · ', 'plain'], ['your', 'your'], [' ball', 'plain']], pages: 'pp. 12–13' },
  B: { title: [['Is', 'it'], [' this ', 'plain'], ['your', 'your'], [' …?', 'plain']], pages: 'pp. 14–15' },
};
const COVER = ['teddy', 'car', 'doll', 'train', 'ball', 'kite'].map(thing);
startUnit();
