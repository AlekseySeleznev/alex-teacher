// Unit 3 (Grade 1, Grammar Friends 1 pp. 16–19): arm → arms · The nose is / The noses are … · This is / These are my …
// The engine is shared/grade-1-unit.js, the kinds of cards and the short way to write sentences are in shared/grade-1-kinds.js.
// What each round is for: docs/grade-1-units.md.

// ── the body ── a light on Leo shows the part: [x, y, half width, half height] on people/leo.png (308 × 700)
const BODY = {
  nose: [[170, 187, 26, 26]], face: [[155, 185, 118, 88]], eye: [[115, 177, 24, 24], [215, 171, 24, 24]], ear: [[47, 187, 25, 32], [262, 172, 25, 32]],
  eyebrow: [[106, 156, 30, 15], [211, 148, 30, 15]], arm: [[47, 412, 44, 92], [268, 412, 44, 92]], hand: [[34, 482, 32, 32], [276, 482, 32, 32]],
  leg: [[116, 540, 44, 110], [198, 540, 44, 110]], shoulder: [[84, 300, 40, 36], [226, 300, 40, 36]],
};
const HEAD = ['nose', 'face', 'eye', 'ear', 'eyebrow'];
const part3 = en => ({ en, article: 'aeiou'.includes(en[0]) ? 'an' : 'a' });
function light(en, n = BODY[en].length) {
  const rings = BODY[en].slice(0, n), shape = (r, more) => `<ellipse cx="${r[0]}" cy="${r[1]}" rx="${r[2]}" ry="${r[3]}" ${more}/>`;
  const [x, y, W1, H1] = HEAD.includes(en) ? [-31, 52, 370, 225] : [-196, 236, 700, 470], id = `m${en}${n}${Math.random().toString(36).slice(2, 7)}`;
  return { ratio: W1 / H1, part: en, n: rings.length, scene: `<svg viewBox="${x} ${y} ${W1} ${H1}" aria-hidden="true"><mask id="${id}" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="5000" height="5000"><path d="M-2000-2000h5000v5000h-5000z" fill="#fff"/>${rings.map(r => shape(r, 'fill="#000"')).join('')}</mask>
    <image href="../../${IMAGES}people/leo.png" width="308" height="700"/><path d="M-2000-2000h5000v5000h-5000z" fill="#fff6e6" opacity=".72" mask="url(#${id})"/>${rings.map(r => shape(r, `fill="none" stroke="#d8452a" stroke-width="${W1 / 90}"`)).join('')}</svg>` };
}
const partText = (en, n) => (n === 1 ? `<it:${part3(en).article}> ${en}` : `${en}<they:s>`);

// ── monsters ── { body, eyes, eye, noses, nose, ears, ear, arms, arm, legs, leg }: how many and which colour
const PAINT = { red: '#dd3b24', blue: '#2458a8', green: '#4f8a3a', yellow: '#dea722', orange: '#dd7526', purple: '#7d55a5', pink: '#ec9f9f' };
const spread = (n, from, to) => (n === 1 ? [(from + to) / 2] : Array.from({ length: n }, (_, i) => from + (to - from) * i / (n - 1)));
function monster(m) {
  const ear = i => { const x = m.ears === 1 ? 300 : 300 + (i % 2 ? 1 : -1) * (92 + 60 * (i >> 1)), y = 116 + (i >> 1) * 62; return `<path d="M${x - 34} ${y + 40}Q${x + (i % 2 || m.ears === 1 ? 10 : -10)} ${y - 86} ${x + 34} ${y + 40}z" fill="${PAINT[m.ear]}"/>`; };
  const arm = i => { const s = i % 2 ? 1 : -1, y = 300 + (i >> 1) * 74; return `<path d="M${300 + s * 128} ${y}q${s * 90} 0 ${s * 118} -76" fill="none" stroke="${PAINT[m.arm]}" stroke-width="34" stroke-linecap="round"/><circle cx="${300 + s * 246}" cy="${y - 80}" r="25" fill="${PAINT[m.arm]}"/>`; };
  const c = PAINT[m.body];
  return { ratio: 1, m, scene: `<svg viewBox="0 0 600 600" aria-hidden="true">${Array.from({ length: m.ears }, (_, i) => ear(i)).join('')}${Array.from({ length: m.arms }, (_, i) => arm(i)).join('')}
    ${spread(m.legs, 300 - 34 * m.legs + 14, 300 + 34 * m.legs - 14).map(x => `<path d="M${x} 440v106h22" fill="none" stroke="${PAINT[m.leg]}" stroke-width="32" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
    <path d="M300 106c110 0 156 90 156 200s-30 170-156 170-156-60-156-170 46-200 156-200z" fill="${c}"/><path d="M212 372q88 74 176 0" fill="none" stroke="#43261b" stroke-width="10" stroke-linecap="round"/><path d="M250 392l14 26 16-16zM322 402l16 16 14-26z" fill="#fff"/>
    ${spread(m.eyes, 300 - 34 * (m.eyes - 1), 300 + 34 * (m.eyes - 1)).map(x => `<circle cx="${x}" cy="208" r="31" fill="#fff"/><circle cx="${x}" cy="210" r="19" fill="${PAINT[m.eye]}"/><circle cx="${x}" cy="210" r="8" fill="#221611"/>`).join('')}
    ${spread(m.noses, 300 - 36 * (m.noses - 1), 300 + 36 * (m.noses - 1)).map(x => `<ellipse cx="${x}" cy="302" rx="25" ry="29" fill="${PAINT[m.nose]}"/><circle cx="${x - 8}" cy="292" r="7" fill="#fff" opacity=".6"/>`).join('')}</svg>` };
}
const COLOURS3 = Object.keys(PAINT).filter(c => c !== 'pink');
const newMonster = (more = {}) => { // every part has a colour of its own, never the colour of the body
  const [body, eye, nose, ear, arm, leg] = shuffled(COLOURS3), n = () => 1 + Math.floor(Math.random() * 3);
  return { body, eye, nose, ear, arm, leg, eyes: n(), noses: n(), ears: 1 + Math.floor(Math.random() * 4), arms: oneOf([2, 4]), legs: 1 + Math.floor(Math.random() * 4), ...more };
};
const PARTS3 = ['eye', 'nose', 'ear', 'arm', 'leg'];
const countOf3 = (m, p) => m[p + 's'];
const isText = (m, p) => (countOf3(m, p) === 1 ? `The ${p} <it:is> <adj:${m[p]}>.` : `The ${p}<they:s> <they:are> <adj:${m[p]}>.`);
const isTrain3 = (m, p) => (countOf3(m, p) === 1 ? `The ${p}|it:is|adj:${m[p]}.` : `The ${p}<they:s>|they:are|adj:${m[p]}.`);
// monsters where the parts of the list are one and many in turn
const monsters = n => Array.from({ length: n }, (_, i) => { const p = PARTS3[[0, 1, 4, 2, 1, 0, 2, 4][i % 8]], many1 = i % 2; return { m: newMonster({ [p + 's']: many1 ? 2 + (i % 2) : 1 }), p }; });

// ─────────────────────────── A · arm, arms ───────────────────────────
const bodyWords = () => shuffled(Object.keys(BODY)).map(en => (BODY[en].length === 1
  ? show({ pics: [light(en)] }, { x: partText(en, 1) })
  : show({ pics: [light(en, 1)] }, { x: partText(en, 1) }, { pics: [light(en, 2)], x: `${partText(en, 1)}   →   ?` }, { x: `${partText(en, 1)}   →   ${partText(en, 2)}` })));
const learnS = () => {
  const ball = thing('ball'), f = n => ({ word: ball, count: n });
  return [
    show({ pics: [light('hand', 1)], t: 'noun:hand' }, { pics: [light('hand', 2)], t: 'noun:hand|+?' }, { t: 'noun:hand|+they:s' }),
    show({ pics: [light('eye', 1)], t: 'noun:eye' }, { pics: [light('eye', 2)], t: 'noun:eye|+they:s' }, { pics: [f(1)], t: 'noun:ball' }, { pics: [f(3)], t: 'noun:ball|+?' }, { t: 'noun:ball|+they:s' }),
    sheet({ pic: light('arm', 1), rows: [{ t: 'one|noun:arm' }] }, { pic: light('arm', 2), rows: [{ t: 'two|noun:arm|+they:s' }] }),
  ];
};
const TWO = Object.keys(BODY).filter(en => BODY[en].length === 2);
const listenBody = () => shuffled(TWO).concat(some(TWO, 1)).map((en, i) => {
  const other = oneOf(TWO.filter(x => x !== en && HEAD.includes(x) === HEAD.includes(en))), n = 1 + (i % 2), options = shuffled([[en, 1], [en, 2], [other, 1], [other, 2]]);
  return grid(`{${partText(en, n)}}`, options.map(([a, b]) => light(a, b)), options.findIndex(([a, b]) => a === en && b === n), { heard: bare(partText(en, n)) });
});
const sortS = () => [0, 1].map(k => sort(shuffled(some([...TWO, 'nose', 'face'], 4).flatMap((en, i) => (BODY[en].length === 1 ? [[en, 1]] : i % 2 ? [[en, 1], [en, 2]] : [[en, 2]])).concat([['ball', 3], ['doll', 1], ['car', 2]].slice(k))).map(([en, n]) => ({
  pic: BODY[en] ? light(en, n) : { word: thing(en), count: n }, box: n === 1 ? 0 : 1, label: BODY[en] ? partText(en, n) : n === 1 ? `<it:a> ${en}` : `${en}<they:s>` })), ['it:1', 'they:2, 3 … + s']));
const touchIt = () => shuffled(['nose', 'face', 'eyes', 'ears', 'eyebrows', 'arms', 'legs', 'hands', 'shoulders', 'arm', 'hand', 'leg']).map(x => {
  const en = BODY[x] ? x : x.slice(0, -1);
  return flash([{ big: '👂', frame: true }], `{Touch <your:your> ${en}${x === en ? '' : '<they:s>'}!}`, { heard: `Touch your ${x}!`, after: [light(en, x === en ? 1 : 2)] });
});
const howManyParts = () => monsters(8).map(({ m, p }) => { const n = countOf3(m, p); return quiz([monster(m)], `${capital(NUMBER[n])} {${p}${n === 1 ? '' : '<they:s>'}}`, [`it:${p}`, `they:${p}s`], n === 1 ? 0 : 1); });
// the class draws, then looks
const drawIt = () => Array.from({ length: 5 }, () => { const m = newMonster(), list = some(PARTS3, 4); return flash([{ big: '✏️', frame: true }], `Draw a monster:  ${list.map(p => `${NUMBER[countOf3(m, p)]} ${p}${countOf3(m, p) === 1 ? '' : '<they:s>'}`).join(' · ')}`, { small: true, after: [monster(m)] }); });

// ─────────────────────────── B · The nose is, The noses are ───────────────────────────
const learnIsAre = () => {
  const a = newMonster({ body: 'yellow', noses: 1, nose: 'red', eyes: 2, eye: 'blue', ear: 'green', ears: 2, arm: 'orange', leg: 'purple', arms: 2, legs: 2 }), b = { ...a, noses: 3 };
  return [
    show({ pics: [monster(a)], t: 'The nose|?|adj:red' }, { t: isTrain3(a, 'nose') }, { pics: [monster(b)], t: 'The nose<they:s>|?|adj:red' }, { t: isTrain3(b, 'nose') }),
    show({ pics: [monster(a)], t: 'The ear<they:s>|?|adj:green' }, { t: isTrain3(a, 'ear') }, { pics: [monster({ ...a, ears: 1 })], t: 'The ear|?|adj:green' }, { t: isTrain3({ ...a, ears: 1 }, 'ear') }),
    sheet({ pic: monster(a), rows: [{ t: isTrain3(a, 'nose') }] }, { pic: monster(b), rows: [{ t: isTrain3(b, 'nose') }] }),
  ];
};
const isOrAre = () => monsters(8).map(({ m, p }) => { const n = countOf3(m, p); return quiz([monster(m)], `The ${p}${n === 1 ? '' : '<they:s>'} {${n === 1 ? '<it:is>' : '<they:are>'}} <adj:${m[p]}>.`, ['it:is', 'they:are'], n === 1 ? 0 : 1); });
const whatColour = () => monsters(8).map(({ m, p }) => { const l = shuffled([m[p], ...some(COLOURS3.filter(c => c !== m[p]), 2)]); return quiz([monster(m)], isText(m, p).replace(`<adj:${m[p]}>`, `{<adj:${m[p]}>}`), l.map(c => `adj:${c}`), l.indexOf(m[p])); });
// four monsters that differ in two things: only one fits both sentences
const whichMonster = () => Array.from({ length: 7 }, () => {
  const [p, q] = some(PARTS3, 2), base = newMonster(), [c1, c2] = [oneOf(COLOURS3.filter(c => c !== base[p] && c !== base.body)), oneOf(COLOURS3.filter(c => c !== base[q] && c !== base.body))];
  const l = shuffled([base, { ...base, [p]: c1 }, { ...base, [q]: c2 }, { ...base, [p]: c1, [q]: c2 }]), k = Math.floor(Math.random() * 4);
  return grid(`${isText(l[k], p)}   ${isText(l[k], q)}`, l.map(monster), k, { small: true });
});
const buildIsAre = () => monsters(8).map(({ m, p }) => order([monster(m)], isTrain3(m, p)));
const mendIsAre = () => monsters(8).map(({ m, p }, i) => { const n = countOf3(m, p); return fix([monster(m)], i % 4 === 3 ? `[The ${p}<they:s>/The ${p}]|they:are|adj:${m[p]}.`
  : n === 1 ? `The ${p}|[it:is/they:are]|adj:${m[p]}.` : `The ${p}<they:s>|[they:are/it:is]|adj:${m[p]}.`); });

// ─────────────────────────── C · This is, These are ───────────────────────────
const thisText = (en, n) => (n === 1 ? `<it:This is> <my:my> ${en}.` : `<they:These are> <my:my> ${en}<they:s>.`);
const thisTrain3 = (en, n) => (n === 1 ? `it:This|it:is|my:my|noun:${en}.` : `they:These|they:are|my:my|noun:${en}<they:s>.`);
const oneTwo = n => shuffled([['nose', 1], ['face', 1], ...some(TWO, 3).map(en => [en, 1]), ...shuffled(TWO).map(en => [en, 2])].slice(0, n + 3)).slice(0, n);
const learnThis = () => [
  show({ pics: [light('nose')], t: '?|?|my:my|noun:nose' }, { t: thisTrain3('nose', 1) }, { pics: [light('ear', 2)], t: '?|?|my:my|noun:ear<they:s>' }, { t: thisTrain3('ear', 2) }),
  show({ pics: [light('arm', 1)], t: thisTrain3('arm', 1) }, { pics: [light('arm', 2)], t: '?|?|my:my|noun:arm<they:s>' }, { t: thisTrain3('arm', 2) }, { pics: [light('face')], t: '?|?|my:my|noun:face' }, { t: thisTrain3('face', 1) }),
  sheet({ pic: light('nose'), rows: [{ t: thisTrain3('nose', 1) }] }, { pic: light('ear', 2), rows: [{ t: thisTrain3('ear', 2) }] }),
];
const sortThis = () => [0, 1].map(() => sort(oneTwo(8).map(([en, n]) => ({ pic: light(en, n), box: n - 1, label: n === 1 ? en : `${en}<they:s>`, full: thisText(en, n) })), ['it:This is', 'they:These are']));
const thisOrThese = () => oneTwo(8).map(([en, n]) => quiz([light(en, n)], thisText(en, n).replace(/^(<[^>]*>)/, '{$1}'), ['it:This is', 'they:These are'], n - 1));
const buildThis = () => oneTwo(8).map(([en, n]) => order([light(en, n)], thisTrain3(en, n)));
const mendThis = () => oneTwo(8).map(([en, n], i) => fix([light(en, n)], n === 1
  ? (i % 2 ? `it:This|[it:is/they:are]|my:my|noun:${en}.` : `[it:This/they:These]|it:is|my:my|noun:${en}.`)
  : (i % 2 ? `they:These|they:are|my:my|[noun:${en}s/noun:${en}].` : `[they:These/it:This]|they:are|my:my|noun:${en}s.`)));
const pointIt = () => shuffled(Object.keys(BODY)).map(en => { const n = BODY[en].length; return flash([light(en)], `{${thisText(en, n)}}`); });

// flow: steps = every press opens the next bit · listen = hear → answer · class = 3, 2, 1, show! → answer · student = pick a student → answer
const ROUNDS = {
  A: [
    { title: 'My body', icon: '🧍', flow: 'steps', make: bodyWords, hint: 'Touch it and say it' },
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnS, learn: true, hint: 'One: one finger · many: all fingers + sss' },
    { title: 'Listen!', icon: '👂', flow: 'listen', make: listenBody, hint: 'Do you hear the s? · show 1, 2, 3 or 4 fingers' },
    { title: 'Touch it!', icon: '👃', flow: 'listen', make: touchIt, hint: 'Listen and touch · one or two?' },
    { title: 'One or many?', icon: '🧺', flow: 'class', make: sortS, hint: 'Say the word, then click the box' },
    { title: 'Monster', icon: '👾', flow: 'class', make: howManyParts, hint: 'Count, then say it: with s or without?' },
    { title: 'Draw it', icon: '✏️', flow: 'steps', make: drawIt, hint: 'Read and draw · then look at the monster' },
  ],
  B: [
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnIsAre, learn: true, hint: 'One: is · many: are' },
    { title: 'is or are?', icon: '☝️', flow: 'class', make: isOrAre, hint: 'One finger: is · all fingers: are' },
    { title: 'What colour?', icon: '🎨', flow: 'student', make: whatColour, hint: 'Look and say the whole sentence' },
    { title: 'Which monster?', icon: '👾', flow: 'class', make: whichMonster, hint: 'Read both sentences · show 1, 2, 3 or 4 fingers' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildIsAre, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendIsAre, hint: 'Which wagon is right?' },
  ],
  C: [
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnThis, learn: true, hint: 'One: This is · many: These are' },
    { title: 'Two boxes', icon: '🧺', flow: 'class', make: sortThis, hint: 'Say the sentence, then click the box' },
    { title: 'This or These?', icon: '👀', flow: 'class', make: thisOrThese, hint: 'One finger: This is · all fingers: These are' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildThis, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendThis, hint: 'Which wagon is right?' },
    { title: 'Point and say', icon: '👉', flow: 'student', make: pointIt, hint: 'Point to it on your own body and say it' },
  ],
};
const PARTS = {
  A: { title: [['arm · arm', 'plain'], ['s', 'they']], pages: 'p. 16' },
  B: { title: [['The noses ', 'plain'], ['are', 'they'], [' …', 'plain']], pages: 'p. 17' },
  C: { title: [['This', 'it'], [' · ', 'plain'], ['These', 'they']], pages: 'pp. 18–19' },
};
const COVER = ['nose', 'hand', 'ear', 'eye', 'arm', 'leg'].map(thing);
startUnit();
