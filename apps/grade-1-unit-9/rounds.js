// Unit 9 (Grade 1, Grammar Friends 1 pp. 44–47): I've got / I haven't got · Have you got …? The engine is shared/grade-1-unit.js, the kinds
// of cards and the short way to write sentences are in shared/grade-1-kinds.js. What each round is for: docs/grade-1-units.md.

const FOOD9 = ['sandwich', 'drink', 'pear', 'tomato', 'banana', 'biscuit', 'orange', 'apple', 'egg', 'pineapple'].map(thing);
const an9 = (x, n = 1) => (n === 1 ? (x.pair ? x.en : `<it:${x.article}> ${x.en}`) : manyOf(x, n));
const anT = (x, n = 1) => `noun:${n === 1 ? (x.pair ? x.en : `${x.article} ${x.en}`) : manyOf(x, n)}`;
const got = (yes, x, n = 1) => `I${yes ? '<do:’ve>' : ' <no:haven’t>'} got ${an9(x, n)}.`;
const gotTrain = (yes, x, n = 1) => `I|${yes ? '+do:’ve' : 'no:haven’t'}|got|${anT(x, n)}.`;
const ask9 = (x, n = 1) => `<do:Have> you got ${an9(x, n)}?`, askTrain9 = (x, n = 1) => `do:Have|you|got|${anT(x, n)}?`;
const YES9 = 'Yes, I <do:have>.', NO9 = 'No, I <no:haven’t>.', YES9_T = 'like:Yes,|I|do:have.', NO9_T = 'no:No,|I|no:haven’t.', SHORT9 = ['like:Yes, I have.', 'no:No, I haven’t.'];

// ── a lunch box, open ── has = { pear: 1, biscuit: 2 }; the name is on the front
const BOX9 = { leo: ['#2f62ad', '#1f4a8c', 'Leo'], mia: ['#e57fa8', '#c45c87', 'Mia'], mum: ['#3f9a8c', '#2c7368', 'Mum'], dad: ['#dd7526', '#a95413', 'Dad'] };
function lunch(has, who = 'leo', name = true) {
  const list = Object.entries(has).flatMap(([en, n]) => Array.from({ length: n }, () => en)), [c, d, label] = BOX9[who], n = list.length, step = Math.min(n < 3 ? 210 : 170, 580 / n), big = n < 3 ? 1.25 : 1;
  const items = list.map((en, i) => put(en, 350 + (i - (n - 1) / 2) * step, 372, ({ sandwich: 128, biscuit: 118, drink: 178, pineapple: 188, banana: 128 }[en] || 138) * big));
  return { ...scene([`<path d="M84 20h532a30 30 0 0 1 30 26l22 166H32L54 46a30 30 0 0 1 30-26z" fill="${d}"/><path d="M96 44h508l20 160H76z" fill="${c}" opacity=".75"/><path d="M20 206h660v186H20z" fill="${d}"/>`, ...items,
    `<path d="M14 352h672v96a32 32 0 0 1-32 32H46a32 32 0 0 1-32-32z" fill="${c}"/>${name ? `<rect x="240" y="376" width="220" height="76" rx="38" fill="#fff2cf"/><text x="350" y="430" font-size="50" font-weight="800" text-anchor="middle" fill="#2b2118" font-family="inherit">${label}</text>` : ''}`], { w: 700, h: 490 }), has };
}
const boxOf = n => Object.fromEntries(some(FOOD9, n).map(x => [x.en, 1]));
const no9 = x => ({ word: x, mark: false }), yes9 = x => ({ word: x, mark: true });
const MY9 = ['pencil', 'ruler', 'rubber', 'bag', 'book', 'ball', 'bike', 'scooter', 'kite', 'teddy', 'doll', 'puzzle', 'umbrella', 'train'].map(thing).map(x => ({ ...x, article: x.en === 'umbrella' ? 'an' : 'a' }));

// ─────────────────────────── A · I've got, I haven't got ───────────────────────────
const foodWords = () => shuffled([...FOOD9, thing('grapes'), thing('cherries')]).map(x => flash([x], `{${an9(x)}}`));

const learnGot = () => {
  const [sandwich, , pear, , banana, biscuit] = FOOD9, apple = thing('apple');
  return [
    show({ pics: ['leo', sandwich], t: '?|got|noun:a sandwich' }, { t: 'I|do:have|got|noun:a sandwich.' }, { t: gotTrain(true, sandwich) }, { pics: ['mia', { word: sandwich, count: 2 }], t: 'I|+do:’ve|got|?' }, { t: gotTrain(true, sandwich, 2) }),
    show({ pics: ['leo', yes9(banana)], t: gotTrain(true, banana) }, { pics: ['mia', no9(banana)], t: 'I|?|got|noun:a banana' }, { t: 'I|do:have|no:not|got|noun:a banana.' }, { t: gotTrain(false, banana) }),
    show({ pics: ['leo', lunch({ pear: 1, biscuit: 1 })], t: 'I|?|got|noun:a pear' }, { t: gotTrain(true, pear) }, { t: 'I|?|got|noun:an apple' }, { t: gotTrain(false, apple) }, { t: 'I|?|got|noun:a biscuit' }, { t: gotTrain(true, biscuit) }),
    sheet({ pic: yes9(pear), rows: [{ t: gotTrain(true, pear) }] }, { pic: no9(pear), rows: [{ t: gotTrain(false, pear) }] }),
  ];
};
// two boxes; the sentence is true for one of them
const leoOrMia = () => [0, 1].flatMap(() => {
  const f = shuffled(FOOD9), L = { [f[0].en]: 1, [f[1].en]: 1, [f[2].en]: 2 }, M = { [f[0].en]: 2, [f[1].en]: 1, [f[3].en]: 1 }, boxes = [lunch(L, 'leo'), lunch(M, 'mia')];
  return shuffled([[got(true, f[0], 1), 0], [got(true, f[0], 2), 1], [got(true, f[2], 2), 0], [got(true, f[3]), 1], [got(false, f[3]), 0], [got(false, f[2]), 1]]).slice(0, 5).map(([text, who]) => grid(text, boxes, who));
});
const whichBox = () => Array.from({ length: 8 }, () => {
  const [a, b, c, d] = some(FOOD9, 4), sets = [[a, b], [a, c], [b, c], [a, d]], who = ['leo', 'mia', 'mum', 'dad'], text = `${got(true, a)}   ${got(false, b)}`, only = `${got(true, c)}`;
  const options = sets.map((s, i) => lunch(Object.fromEntries(shuffled(s).map(x => [x.en, 1])), who[i], false)), k = 1, order1 = shuffled([0, 1, 2, 3]);
  return grid(`{${text}   ${only}}`, order1.map(i => options[i]), order1.indexOf(k), { heard: [got(true, a), got(false, b), only].map(bare), small: true });
});
const gotOrNot = () => { const l = shuffled(FOOD9); return halfTrue(10).map((yes, i) => quiz([kids(i)[0], { word: l[i], mark: yes }], `{I${yes ? '<do:’ve>' : ' <no:haven’t>'} got} ${an9(l[i])}.`, ['do:I’ve got', 'no:I haven’t got'], yes ? 0 : 1)); };
const buildGot = () => { const l = shuffled(FOOD9); return halfTrue(8).map((yes, i) => { const n = yes && i % 3 === 0 ? 2 : 1; return order([kids(i)[0], { word: l[i], count: n, mark: yes }], gotTrain(yes, l[i], n)); }); };
const mendGot = () => { const l = shuffled(FOOD9); return Array.from({ length: 9 }, (_, i) => { const x = l[i], who = kids(i)[0]; return [
  () => fix([who, yes9(x)], `[I<do:’ve>/I/I<it:’m>]|got|${anT(x)}.`),
  () => fix([who, no9(x)], `I|[no:haven’t/no:don’t/no:not]|got|${anT(x)}.`),
  () => fix([who, yes9(x)], `I|+do:’ve|got|[noun:${x.article} ${x.en}/noun:${x.en}].`),
][i % 3](); }); };
const writeGot = () => { const l = shuffled(FOOD9); return Array.from({ length: 5 }, (_, i) => flash([yes9(l[i * 2]), no9(l[i * 2 + 1])], `{${got(true, l[i * 2])}}   {${got(false, l[i * 2 + 1])}}`)); };
const aboutMe9 = () => some(MY9, 10).map(x => meCard(x, { yes: got(true, x), no: got(false, x), marks: true }));

// ─────────────────────────── B · Have you got …? ───────────────────────────
const learnHave = () => {
  const [, drink, pear] = FOOD9, egg = thing('egg'), mum = { word: thing('mum'), thumb: '❓' }, box = lunch({ pear: 1, drink: 1 });
  return [
    show({ pics: [lunch({ pear: 1 })], t: 'You|do:have|got|noun:a pear.' }, { t: '?|you|got|noun:a pear' }, { t: askTrain9(pear) }),
    show({ pics: [mum, 'leo', box], t: [askTrain9(pear), ''] }, { t: [askTrain9(pear), 'like:Yes,|I|?'] }, { t: [askTrain9(pear), YES9_T] }, { t: [askTrain9(egg), ''] }, { t: [askTrain9(egg), 'no:No,|I|?'] }, { t: [askTrain9(egg), NO9_T] }, { t: [askTrain9(drink), ''] }, { t: [askTrain9(drink), YES9_T] }),
    sheet({ pic: { big: '❓', frame: true }, rows: [{ t: askTrain9(pear) }, { t: YES9_T, mark: true }, { t: NO9_T, mark: false }] }),
  ];
};
const yesNo9 = () => [0, 1].flatMap(r => { const has = boxOf(3), box = lunch(has, r ? 'mia' : 'leo'), inside9 = Object.keys(has).map(thing), out = some(FOOD9.filter(x => !has[x.en]), 3); return shuffled([...inside9.slice(0, 3), ...out]).slice(0, 5).map(x => quiz([r ? 'mia' : 'leo', box], `${ask9(x)}   {${has[x.en] ? YES9 : NO9}}`, SHORT9, has[x.en] ? 0 : 1)); });
const buildHave = () => { const l = shuffled(FOOD9); return halfTrue(8).map((yes, i) => { const n = i % 4 === 0 ? 2 : 1; return i % 2 ? order([kids(i)[0], { word: l[i], mark: yes }], yes ? YES9_T : NO9_T, { text: ask9(l[i]) }) : order([{ who: kids(i / 2)[0], thumb: '❓' }, { word: l[i], count: n }], askTrain9(l[i], n)); }); };
const mendHave = () => { const l = shuffled(FOOD9); return Array.from({ length: 9 }, (_, i) => { const x = l[i], who = kids(i)[0], yes = i % 2; return [
  () => fix([{ who, thumb: '❓' }, x], `[do:Have/do:Do/they:Are]|you|got|${anT(x)}?`),
  () => fix([{ who, thumb: '❓' }, x], `do:Have|you|[got/like:like]|${anT(x)}?`),
  () => fix([who, { word: x, mark: Boolean(yes) }], yes ? 'like:Yes,|I|[do:have/do:do/it:am].' : 'no:No,|I|[no:haven’t/no:don’t/no:not].', { text: ask9(x) }),
][i % 3](); }); };
// two children talk about their boxes
const twoBoxes = (L, M) => ({ ratio: 700 / 1000, scene: `<svg viewBox="0 0 700 1000" aria-hidden="true">${[lunch(L, 'leo'), lunch(M, 'mia')].map((b, i) => b.scene.replace('<svg ', `<svg x="0" y="${i * 505}" width="700" height="490" `)).join('')}</svg>`, has: [L, M] });
const talk9 = () => Array.from({ length: 4 }, () => { const f = shuffled(FOOD9), L = { [f[0].en]: 1, [f[1].en]: 1 }, M = { [f[1].en]: 1, [f[2].en]: 1 };
  return chat([twoBoxes(L, M)], [{ who: 'leo', x: `<do:Have> you got ${an9(f[2])}?` }, { who: 'mia', x: `{${YES9}} <do:Have> you got ${an9(f[2])}?` }, { who: 'leo', x: `{${NO9}} I<do:’ve> got {${an9(f[0])}}.` }, { who: 'mia', x: `I {<no:haven’t>} got ${an9(f[0])}.` }]); });
const PEOPLE9 = ['Leo', 'Mia', 'Mum', 'Dad', 'Grandma', 'Grandpa'].map(n => KID[n.toLowerCase()] || { ...thing(n.toLowerCase()), en: n });
function lunchTable() {
  for (;;) {
    const cols = some(FOOD9, 4), rows = PEOPLE9.map(() => cols.map(() => Math.random() < .5));
    if (new Set(rows.map(String)).size === 6 && cols.every((_, k) => { const n = rows.filter(r => r[k]).length; return n > 1 && n < 5; })) return { people: PEOPLE9, cols, rows };
  }
}
const secretBox = () => Array.from({ length: 5 }, () => guessCard(lunchTable(), { stem: '<do:Have> you got …?', q: x => ask9(x), a: yes => (yes ? YES9 : NO9), reveal: who => `You<they:’re> ${who.en}!` }));
const askFriend9 = () => { lastSpeaker = null; return some(MY9, 12).map(x => askCard(x, { q: ask9(x), yes: YES9, no: NO9, marks: true })); };

// flow: steps = every press opens the next bit · listen = hear → answer · class = 3, 2, 1, show! → answer · student = pick a student → answer
const ROUNDS = {
  A: [
    { title: 'My lunch', icon: '🥪', flow: 'steps', make: foodWords, hint: 'Say it together' },
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnGot, learn: true, hint: 'I’ve got: hold it · I haven’t got: empty hands' },
    { title: 'Leo or Mia?', icon: '👫', flow: 'class', make: leoOrMia, hint: 'Who says it? · one finger or two fingers' },
    { title: 'Listen!', icon: '👂', flow: 'listen', make: whichBox, hint: 'Three sentences · which lunch box is it?' },
    { title: 'I’ve got, I haven’t got', icon: '✅', flow: 'class', make: gotOrNot, hint: 'Hold it, or show empty hands, and say it' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildGot, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendGot, hint: 'Which wagon is right?' },
    { title: 'Write it', icon: '✏️', flow: 'class', make: writeGot, hint: 'Write two sentences, then look' },
  ],
  B: [
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnHave, learn: true, hint: 'A question: Have jumps to the front' },
    { title: 'Yes or no?', icon: '👍', flow: 'class', make: yesNo9, hint: 'Look into the box and answer for the child' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildHave, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendHave, hint: 'Which wagon is right?' },
    { title: 'Leo and Mia talk', icon: '💬', flow: 'steps', make: talk9, hint: 'Boys read Leo, girls read Mia' },
    { title: 'Secret lunch box', icon: '🕵️', flow: 'student', make: secretBox, hint: 'Ask “Have you got …?” · click that food' },
    { title: 'About me', icon: '🙋', flow: 'student', make: aboutMe9, hint: 'Say it about you, then click ✓ or ✗' },
    { title: 'Ask a friend', icon: '🗣️', flow: 'student', make: askFriend9, hint: 'One asks, one answers, then asks the next' },
  ],
};
const PARTS = {
  A: { title: [['I', 'plain'], ['’ve', 'do'], [' got · I ', 'plain'], ['haven’t', 'no'], [' got', 'plain']], pages: 'pp. 44–45' },
  B: { title: [['Have', 'do'], [' you got …?', 'plain']], pages: 'pp. 46–47' },
};
const COVER = ['lunch box', 'sandwich', 'apple', 'drink', 'banana', 'biscuit'].map(thing);
startUnit();
