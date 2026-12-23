// Unit 7 (Grade 1, Grammar Friends 1 pp. 36–39): Are they …? · his, her. The engine is shared/grade-1-unit.js, the kinds of cards and the
// short way to write sentences are in shared/grade-1-kinds.js. What each round is for: docs/grade-1-units.md.

const CLOTHES = BANK.units.find(u => u.grade === 1 && u.number === 7).groups[0].words;
const cloth = (who, en) => ({ ...thing(en), who7: who, image: `${IMAGES}clothes/${who}-${en.toLowerCase()}.png` });
// what Leo and Mia have on in every picture
const WEARS = { leo: ['hat', 'T-shirt', 'trousers', 'socks', 'shoes'].map(en => cloth('leo', en)), mia: ['hat', 'dress', 'socks', 'shoes'].map(en => cloth('mia', en)) };
const ALL7 = [...WEARS.leo, ...WEARS.mia], EVERY = [...ALL7, cloth('leo', 'coat'), cloth('mia', 'coat'), cloth('mia', 'T-shirt'), thing('shorts')];
const NAME7 = { leo: 'Leo', mia: 'Mia' }, HIS = { leo: 'his', mia: 'her' }, HC = { leo: 'he', mia: 'she' };
const isPair = (x, n = 1) => x.pair || n > 1;
const nameOf7 = (x, n = 1) => (x.pair ? x.en : n > 1 ? tagged(manyBits(x)) : `<it:${x.article}> ${x.en}`);
const itsText7 = (x, n = 1) => (isPair(x, n) ? `They<they:’re> ${nameOf7(x, n)}.` : `It<it:’s> ${nameOf7(x, n)}.`);
const itsTrain7 = (x, n = 1) => (isPair(x, n) ? `They|+they:’re|noun:${nameOf7(x, n)}.` : `It|+it:’s|noun:${x.article} ${x.en}.`);
const ask7 = (x, n = 1) => (isPair(x, n) ? `<they:Are> they ${nameOf7(x, n)}?` : `<it:Is> it ${nameOf7(x, n)}?`);
const short7 = (they, yes) => (they ? (yes ? 'Yes, they <they:are>.' : 'No, they <no:aren’t>.') : yes ? 'Yes, it <it:is>.' : 'No, it <no:isn’t>.');
const THEY7 = ['like:Yes, they are.', 'no:No, they aren’t.'], FOUR7 = ['like:Yes, it is.', 'no:No, it isn’t.', ...THEY7];
const hisText = x => `${isPair(x) ? 'They<they:’re>' : 'It<it:’s>'} <${HC[x.who7]}:${HIS[x.who7]}> ${x.en}.`;
const hisTrain = x => `${isPair(x) ? 'They|+they:’re' : 'It|+it:’s'}|${HC[x.who7]}:${HIS[x.who7]}|noun:${x.en}.`;
// one T-shirt, two T-shirts, socks: [word, how many pictures]
const oneMany = n => shuffled([...some(CLOTHES.filter(x => x.pair), Math.ceil(n / 3)).map(x => [x, 1]), ...some(CLOTHES.filter(x => !x.pair), 4).map(x => [x, 2]), ...some(CLOTHES.filter(x => !x.pair), 4).map(x => [x, 1])].slice(0, 4 + n)).slice(0, n);
const manyOnes = n => { const l = []; while (l.length < n) l.push(...shuffled([...CLOTHES.filter(x => x.pair).map(x => [x, 1]), ...CLOTHES.filter(x => !x.pair).map(x => [x, 2])])); return l.slice(0, n); };
const looksLike = { trousers: 'shorts', shorts: 'trousers' };
const another = x => oneOf(CLOTHES.filter(y => y.en !== x.en && looksLike[x.en] !== y.en));
const F = (x, n) => ({ word: x, count: n });

// ─────────────────────────── A · Are they …? ───────────────────────────
const clothesWords = () => shuffled(CLOTHES).map(x => flash([x], `{${nameOf7(x)}}`));

const learnAreThey = () => {
  const [hat, socks, trousers, shoes] = ['hat', 'socks', 'trousers', 'shoes'].map(thing), leo = { who: 'leo', thumb: '❓' };
  const q = (x, n) => (isPair(x, n) ? `they:Are|they|noun:${nameOf7(x, n)}?` : `it:Is|it|noun:a ${x.en}?`), yes = 'like:Yes,|they|they:are.', no = 'no:No,|they|no:aren’t.';
  return [
    show({ pics: [F(hat, 1)], t: itsTrain7(hat) }, { pics: [F(hat, 2)], t: '?|+?|noun:hat<they:s>' }, { t: itsTrain7(hat, 2) }, { pics: [socks], t: '?|+?|noun:socks' }, { t: itsTrain7(socks) }, { pics: [trousers], t: '?|+?|noun:trousers' }, { t: itsTrain7(trousers) }),
    show({ pics: [socks], t: 'They|they:are|noun:socks.' }, { pics: [leo, socks], t: '?|they|noun:socks' }, { t: q(socks) }),
    show({ pics: [leo, socks], t: [q(socks), ''] }, { t: [q(socks), 'like:Yes,|they|?'] }, { t: [q(socks), yes] }, { pics: [leo, shoes], t: [q(trousers), ''] }, { t: [q(trousers), 'no:No,|they|?'] }, { t: [q(trousers), no] }),
    sheet({ pic: hat, rows: [{ t: q(hat) }, { t: 'like:Yes,|it|it:is.', mark: true }, { t: 'no:No,|it|no:isn’t.', mark: false }] }, { pic: socks, rows: [{ t: q(socks) }, { t: yes, mark: true }, { t: no, mark: false }] }),
  ];
};
const sortThey = () => [0, 1].map(() => sort(oneMany(8).map(([x, n]) => ({ pic: F(x, n), box: isPair(x, n) ? 1 : 0, label: nameOf7(x, n), full: itsText7(x, n) })), ['it:It’s', 'they:They’re']));
const areThey = () => { const l = manyOnes(9); return halfTrue(9).map((yes, i) => { const [x, n] = l[i], y = yes ? x : another(x); return quiz([F(x, n)], `${ask7(y, 2)}   {${short7(true, yes)}}${yes ? '' : `\n{${itsText7(x, n)}}`}`, THEY7, yes ? 0 : 1); }); };
const fourAnswers = () => { const l = oneMany(9); return halfTrue(9).map((yes, i) => { const [x, n] = l[i], they = isPair(x, n), y = yes ? x : oneOf(CLOTHES.filter(c => c.en !== x.en && looksLike[x.en] !== c.en && (they || !c.pair)));
  return quiz([F(x, n)], `${ask7(y, they ? 2 : 1)}   {${short7(they, yes)}}`, FOUR7, (they ? 2 : 0) + (yes ? 0 : 1), { small: true }); }); };
// the washing line: Leo and Mia stand beside it, so you can see whose it is
function washing(list) { // two lines, three things on each
  const x = i => 180 + (i % 3) * 320, row = i => (i < 3 ? 0 : 292), y = i => 44 + row(i) + (i % 3 === 1 ? 24 : 12);
  const tall = { shoes: c => (c.who7 === 'leo' ? 96 : 170), hat: c => (c.who7 === 'leo' ? 124 : 190), socks: () => 206, trousers: () => 226, dress: () => 226, 'T-shirt': () => 196 };
  return scene(['<path d="M22 20V600M978 20V600" stroke="#7a4a2a" stroke-width="18" stroke-linecap="round"/>', ...[0, 292].map(r => `<path d="M22 ${40 + r}Q500 ${98 + r} 978 ${40 + r}" fill="none" stroke="#7a6a58" stroke-width="6"/>`),
    ...list.map((c, i) => { const h = tall[c.en](c); return c.en === 'shoes' && c.who7 === 'leo' ? put(c, x(i), y(i) + 74, h) : put(c, x(i), y(i) + h + 16, h); }),
    ...list.map((c, i) => `<rect x="${x(i) - 8}" y="${y(i) - 6}" width="16" height="44" rx="5" fill="#e9b52b" stroke="#8a6a1c" stroke-width="2"/>`)], { back: 'park', w: 1000, h: 620 });
}
const lineOfClothes = () => [0, 1].flatMap(() => {
  const [a, b, c] = shuffled(['hat', 'socks', 'shoes']), list = shuffled([cloth('leo', 'T-shirt'), cloth('leo', 'trousers'), cloth('leo', a), cloth('mia', 'dress'), cloth('mia', b), cloth('mia', c)]), line = washing(list); // everything once: the question fits one thing only
  return some(list, 5).map((x, i) => { const who = i % 2 ? x.who7 : { leo: 'mia', mia: 'leo' }[x.who7], yes = who === x.who7, they = isPair(x);
    return quiz(['leo', line, 'mia'], `<${they ? 'they:Are' : 'it:Is'}> ${they ? 'they' : 'it'} ${NAME7[who]}<my:’s> ${x.en}?   {${short7(they, yes)}}`, FOUR7, (they ? 2 : 0) + (yes ? 0 : 1), { small: true }); });
});
const buildThey = () => manyOnes(8).map(([x, n], i) => (i % 3 === 0 ? order([F(x, n)], `they:Are|they|noun:${nameOf7(x, n)}?`)
  : i % 3 === 1 ? order([F(x, n)], 'like:Yes,|they|they:are.', { text: ask7(x, n) }) : order([F(x, n)], 'no:No,|they|no:aren’t.', { text: ask7(another(x), 2) })));
const mendThey = () => manyOnes(9).map(([x, n], i) => [
  () => fix([F(x, n)], `[they:Are/it:Is/do:Do]|they|noun:${nameOf7(x, n)}?`),
  () => fix([F(x, n)], `[They<they:’re>/It<it:’s>]|noun:${nameOf7(x, n)}.`),
  () => fix([F(x, n)], 'no:No,|they|[no:aren’t/no:isn’t/no:not].', { text: ask7(another(x), 2) }),
][i % 3]());

// ─────────────────────────── B · his, her ───────────────────────────
const learnHis = () => {
  const [hat, tee, trousers] = WEARS.leo, [hatM, dress, , shoesM] = WEARS.mia, tag = x => ({ word: x, tag: NAME7[x.who7] });
  return [
    show({ pics: ['leo'], t: 'he:He' }, { pics: ['leo', tag(hat)], t: 'It|+it:’s|Leo|+my:’s|noun:hat.' }, { t: 'It|+it:’s|?|noun:hat' }, { t: hisTrain(hat) }),
    show({ pics: ['mia'], t: 'she:She' }, { pics: ['mia', tag(hatM)], t: 'It|+it:’s|Mia|+my:’s|noun:hat.' }, { t: 'It|+it:’s|?|noun:hat' }, { t: hisTrain(hatM) }),
    show({ pics: ['leo', tag(tee)], t: hisTrain(tee) }, { pics: ['mia', tag(dress)], t: 'It|+it:’s|?|noun:dress' }, { t: hisTrain(dress) }, { pics: ['leo', tag(trousers)], t: 'They|+they:’re|?|noun:trousers' }, { t: hisTrain(trousers) }, { pics: ['mia', tag(shoesM)], t: 'They|+they:’re|?|noun:shoes' }, { t: hisTrain(shoesM) }),
    sheet({ pic: 'leo', rows: [{ t: 'he:He|→|he:his|noun:hat' }] }, { pic: 'mia', rows: [{ t: 'she:She|→|she:her|noun:hat' }] }),
  ];
};
// a grown-up with a thing: a man → his, a woman → her
const FOLK = ['dad', 'grandpa', 'uncle'].map(en => ({ ...thing(en), g: 'leo' })).concat(['mum', 'grandma', 'aunt'].map(en => ({ ...thing(en), g: 'mia' })));
const hisOrHer = () => { const kidsPart = shuffled(ALL7).slice(0, 5).map(x => ({ pics: [x.who7, { word: x, tag: NAME7[x.who7] }], g: x.who7, x })), t = shuffled(['bag', 'umbrella', 'book', 'car', 'ball', 'bike']);
  return shuffled([...kidsPart, ...some(FOLK, 5).map((p, i) => ({ pics: [p, { word: thing(t[i]), tag: capital(p.en) }], g: p.g, x: { ...thing(t[i]), pair: false } }))]).map(({ pics, g, x }) =>
    quiz(pics, `${isPair(x) ? 'They<they:’re>' : 'This <it:is>'} {<${HC[g]}:${HIS[g]}>} ${x.en}.`, ['he:his', 'she:her'], g === 'leo' ? 0 : 1)); };
const listenHis = () => Array.from({ length: 8 }, () => { const [a, b] = some(['hat', 'socks', 'shoes', 'coat', 'T-shirt'], 2), options = shuffled([a, b].flatMap(en => ['leo', 'mia'].map(who => cloth(who, en)))), k = Math.floor(Math.random() * 4);
  return grid(`{${hisText(options[k])}}`, options.map(x => ({ word: x, tag: NAME7[x.who7] })), k, { heard: bare(hisText(options[k])) }); });
const START7 = ['it:It’s his', 'it:It’s her', 'they:They’re his', 'they:They’re her'];
const itsHis = () => shuffled(ALL7).map(x => quiz([x.who7, x], `{${hisText(x).replace(` ${x.en}.`, '')}} ${x.en}.`, START7, (isPair(x) ? 2 : 0) + (x.who7 === 'mia' ? 1 : 0), { small: true }));
const buildHis = () => shuffled(ALL7).slice(0, 8).map(x => order([x.who7, x], hisTrain(x)));
const mendHis = () => shuffled(ALL7).map((x, i) => { const s = isPair(x) ? 'They|+they:’re' : 'It|+it:’s', c = HC[x.who7], o = x.who7 === 'leo' ? 'she:her' : 'he:his';
  return fix([x.who7, x], [`${s}|[${c}:${HIS[x.who7]}/${o}]|noun:${x.en}.`, `${s}|[${c}:${HIS[x.who7]}/${c}:${c}]|noun:${x.en}.`, isPair(x) ? `[They<they:’re>/It<it:’s>]|${c}:${HIS[x.who7]}|noun:${x.en}.` : `[It<it:’s>/They<they:’re>]|${c}:${HIS[x.who7]}|noun:${x.en}.`][i % 3]); });
const writeHis = () => shuffled(ALL7).map(x => flash([x.who7, x], `${isPair(x) ? 'They<they:’re>' : 'It<it:’s>'} ${NAME7[x.who7]}<my:’s>.   {${hisText(x)}}`));
const classHis = () => shuffled([['bag', 0], ['pencil case', 0], ['shoes', 1], ['ruler', 0], ['socks', 1], ['book', 0]]).flatMap(([en, p]) => shuffled(['leo', 'mia']).map(who => flash([{ word: KID[who] }, thing(en)], `{${p ? 'They<they:’re>' : 'This <it:is>'} <${HC[who]}:${HIS[who]}> ${en}.}`)));

// flow: steps = every press opens the next bit · listen = hear → answer · class = 3, 2, 1, show! → answer · student = pick a student → answer
const ROUNDS = {
  A: [
    { title: 'Clothes', icon: '👗', flow: 'steps', make: clothesWords, hint: 'Say it together · trousers: no a!' },
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnAreThey, learn: true, hint: 'One: It’s · two, or trousers: They’re' },
    { title: 'It’s or They’re?', icon: '🧺', flow: 'class', make: sortThey, hint: 'Say the sentence, then click the box' },
    { title: 'Are they …?', icon: '👍', flow: 'class', make: areThey, hint: 'Everybody shows a thumb and says the answer' },
    { title: 'Which answer?', icon: '💬', flow: 'class', make: fourAnswers, hint: 'Is it …? it · Are they …? they' },
    { title: 'Washing line', icon: '👕', flow: 'student', make: lineOfClothes, hint: 'Look at Leo and Mia: whose clothes are they?' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildThey, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendThey, hint: 'Which wagon is right?' },
  ],
  B: [
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnHis, learn: true, hint: 'he → his · she → her' },
    { title: 'his or her?', icon: '👫', flow: 'class', make: hisOrHer, hint: 'his: left hand · her: right hand' },
    { title: 'Listen!', icon: '👂', flow: 'listen', make: listenHis, hint: 'Listen, then show 1, 2, 3 or 4 fingers' },
    { title: 'Two things', icon: '🧦', flow: 'student', make: itsHis, hint: 'Think twice: It’s or They’re? his or her?' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildHis, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendHis, hint: 'Which wagon is right?' },
    { title: 'Write it', icon: '✏️', flow: 'class', make: writeHis, hint: 'Write it on your board, then look' },
    { title: 'In our class', icon: '✋', flow: 'student', make: classHis, hint: 'Point to a friend’s thing and say it' },
  ],
};
const PARTS = {
  A: { title: [['Are', 'they'], [' they …?', 'plain']], pages: 'pp. 36–37' },
  B: { title: [['his', 'he'], [' hat · ', 'plain'], ['her', 'she'], [' hat', 'plain']], pages: 'pp. 38–39' },
};
const COVER = [cloth('leo', 'hat'), cloth('mia', 'dress'), cloth('leo', 'socks'), cloth('mia', 'coat'), cloth('leo', 'trousers'), cloth('mia', 'shoes')];
startUnit();
