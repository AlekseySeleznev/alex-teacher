// Unit 8 (Grade 1, Grammar Friends 1 pp. 40–43): Where's …? Where are …? · Is he / Is she / Are they in …? · upstairs, downstairs.
// The engine is shared/grade-1-unit.js, the kinds of cards and the short way to write sentences are in shared/grade-1-kinds.js.
// What each round is for: docs/grade-1-units.md.

const ROOMS = BANK.units.find(u => u.grade === 1 && u.number === 8).groups[0].words;
const INSIDE = ['bedroom', 'bathroom', 'living room', 'kitchen', 'dining room'], UP = ['bedroom', 'bathroom'], floorOf = room => (UP.includes(room) ? 'upstairs' : 'downstairs');

// ── who ── one or two people: how we ask, how we answer
const WHO8 = {
  leo: { name: 'Leo', ids: ['leo'], g: 'he' }, mia: { name: 'Mia', ids: ['mia'], g: 'she' }, mum: { name: 'Mum', ids: ['mum'], g: 'she' }, dad: { name: 'Dad', ids: ['dad'], g: 'he' },
  grandma: { name: 'Grandma', ids: ['grandma'], g: 'she' }, grandpa: { name: 'Grandpa', ids: ['grandpa'], g: 'he' },
  kids: { name: 'Leo and Mia', ids: ['leo', 'mia'], g: 'they' }, parents: { name: 'Mum and Dad', ids: ['mum', 'dad'], g: 'they' }, grands: { name: 'Grandma and Grandpa', ids: ['grandma', 'grandpa'], g: 'they' },
};
const ONES = ['leo', 'mia', 'mum', 'dad', 'grandma', 'grandpa'], TWOS = ['kids', 'parents', 'grands'];
const BE = { he: ['<he:He><it:’s>', 'he:He|+it:’s'], she: ['<she:She><it:’s>', 'she:She|+it:’s'], they: ['<they:They’re>', 'they:They|+they:’re'], it: ['It<it:’s>', 'It|+it:’s'] };
const LOW = { he: ['<he:he>', 'he:he'], she: ['<she:she>', 'she:she'], they: ['<they:they>', 'they:they'] };
const where8 = k => (WHO8[k].g === 'they' ? `<what:Where> <they:are> ${WHO8[k].name}?` : `<what:Where><it:’s> ${WHO8[k].name}?`);
const whereTrain8 = k => (WHO8[k].g === 'they' ? `what:Where|they:are|noun:${WHO8[k].name}?` : `what:Where|+it:’s|noun:${WHO8[k].name}?`);
const inText = (k, room) => `${BE[WHO8[k].g][0]} in the ${room}.`;
const inTrain = (k, room) => `${BE[WHO8[k].g][1]}|in|noun:the ${room}.`;
const askIn = (k, room) => `${WHO8[k].g === 'they' ? '<they:Are>' : '<it:Is>'} ${LOW[WHO8[k].g][0]} in the ${room}?`;
const askInTrain = (k, room) => `${WHO8[k].g === 'they' ? 'they:Are' : 'it:Is'}|${LOW[WHO8[k].g][1]}|in|noun:the ${room}?`;
const shortIn = (g, yes) => `${yes ? 'Yes' : 'No'}, ${LOW[g][0]} ${yes ? (g === 'they' ? '<they:are>' : '<it:is>') : g === 'they' ? '<no:aren’t>' : '<no:isn’t>'}.`;
const shortInTrain = (g, yes) => `${yes ? 'like:Yes' : 'no:No'},|${LOW[g][1]}|${yes ? (g === 'they' ? 'they:are' : 'it:is') : g === 'they' ? 'no:aren’t' : 'no:isn’t'}.`;
const SHORT8 = g => [`like:Yes, ${g} ${g === 'they' ? 'are' : 'is'}.`, `no:No, ${g} ${g === 'they' ? 'aren’t' : 'isn’t'}.`];

// ── pictures ──
const fileOf = room => `rooms/${room.replace(' ', '-')}`;
// (the children stand on the floor at y; the grown-ups are painted to the waist, so the edge of the picture, low, cuts them)
const standIn = (k, x, y, W1, h, low = y) => WHO8[k].ids.map((id, i, l) => put(id, x + (l.length === 1 ? 0 : (i - .5) * W1 * .42), KID[id] ? y : low, h * (KID[id] ? .98 : .86)));
// one room with somebody in it
const roomWith = (room, k) => scene([put(fileOf(room) + '.webp', 320, 440, 440), ...(k ? standIn(k, 330, 436, 640, 300, 446) : [])], { w: 640, h: 440 });
const faces = (k, more = {}) => WHO8[k].ids.map(id => (KID[id] ? { word: KID[id], ...more } : { word: thing(id), ...more }));
// the whole house and its garden: at = { room: who }
const HOUSE = { bedroom: [445, 160], bathroom: [755, 160], 'living room': [300, 372], kitchen: [600, 372], 'dining room': [900, 372] }, RW = 290, RH = 199.4;
function house(at = {}, { ring, floor, dark } = {}) {
  const rooms = Object.entries(HOUSE).map(([room, [x, y]]) => { const off = (floor && floorOf(room) !== floor); return `<g${off ? ' opacity=".22"' : ''}>${put(fileOf(room) + '.webp', x + RW / 2, y + RH, RH)}${dark ? `<rect x="${x}" y="${y}" width="${RW}" height="${RH}" fill="#2b2118" opacity=".0"/>` : ''}${at[room] ? standIn(at[room], x + RW / 2, y + RH - 2, RW, 142, y + RH).join('') : ''}</g>`; });
  const box = ([x, y], c, w1 = 9) => `<rect x="${x - 4}" y="${y - 4}" width="${RW + 8}" height="${RH + 8}" rx="8" fill="none" stroke="${c}" stroke-width="${w1}"/>`;
  return scene([`<path d="M0 0h1230v620H0z" fill="#cfe7ef"/><path d="M0 470h1230v150H0z" fill="#8fb45f"/>`, `<g${floor ? ' opacity=".35"' : ''}>${put('park/tree.webp', 74, 500, 230)}${put('things/flower.webp', 200, 560, 70)}</g>`, ...(at.garden ? standIn('' + at.garden, 150, 604, RW * .82, 165, 624) : []),
    `<path d="M280 372L430 262V372zM1210 372L1060 262V372z" fill="#c8552f"/><path d="M405 162L745 14 1085 162z" fill="#c8552f"/><path d="M405 162L745 14 1085 162" fill="none" stroke="#8f3a1e" stroke-width="12" stroke-linejoin="round"/><path d="M288 366h914v216H288zM433 152h624v216H433z" fill="#f3dcae" stroke="#8f3a1e" stroke-width="5"/>`,
    ...rooms, ring && HOUSE[ring] ? box(HOUSE[ring], '#d8452a', 11) : ring === 'garden' ? '<ellipse cx="146" cy="520" rx="140" ry="98" fill="none" stroke="#d8452a" stroke-width="11"/>' : ''], { w: 1230, h: 620 });
}
// people in the house, everybody once: { room: who }
const family = () => { const two = oneOf(TWOS), ones = shuffled(ONES.filter(o => !WHO8[two].ids.includes(o))), rooms = shuffled([...INSIDE, 'garden']); return Object.fromEntries([two, ...ones].map((k, i) => [rooms[i], k])); };
const roomOf = (at, k) => Object.keys(at).find(r => at[r] === k);
// n × [who, room]: one person and two people in turn
const people8 = n => { const a = shuffled(ONES), b = shuffled(TWOS), r = shuffled(ROOMS); return shuffled(Array.from({ length: n }, (_, i) => [i % 5 < 3 ? a[(i - (i / 5 | 0) * 2) % 6] : b[i % 3], r[i % 6].en])); };

// ─────────────────────────── A · Where's, Where are ───────────────────────────
const roomWords = () => shuffled(ROOMS).map(x => flash([roomWith(x.en)], `{<it:the> ${x.en}}`));
const learnWhere8 = () => {
  const mia = { who: 'mia', thumb: '🔎' }, dad = { word: thing('dad'), thumb: '🔎' };
  return [
    show({ pics: [mia, ...faces('grandma', { tag: '?' })], t: '?|noun:Grandma' }, { t: 'what:Where|it:is|noun:Grandma?' }, { t: whereTrain8('grandma') }, { pics: [mia, roomWith('kitchen', 'grandma')], t: [whereTrain8('grandma'), 'she:She|+it:’s|in|?'] }, { t: [whereTrain8('grandma'), inTrain('grandma', 'kitchen')] }),
    show({ pics: [dad, ...faces('kids', { tag: '?' })], t: 'what:Where|?|noun:Leo and Mia' }, { t: whereTrain8('kids') }, { pics: [dad, roomWith('garden', 'kids')], t: [whereTrain8('kids'), '?|?|in|noun:the garden'] }, { t: [whereTrain8('kids'), inTrain('kids', 'garden')] }),
    show({ pics: [roomWith('bathroom', 'leo')], t: [whereTrain8('leo'), ''] }, { t: [whereTrain8('leo'), inTrain('leo', 'bathroom')] }, { pics: [roomWith('living room', 'grands')], t: ['?|?|noun:Grandma and Grandpa', ''] }, { t: [whereTrain8('grands'), ''] }, { t: [whereTrain8('grands'), inTrain('grands', 'living room')] }),
    sheet({ pic: roomWith('kitchen', 'mum'), rows: [{ t: whereTrain8('mum') }, { t: inTrain('mum', 'kitchen') }] }, { pic: roomWith('garden', 'kids'), rows: [{ t: whereTrain8('kids') }, { t: inTrain('kids', 'garden') }] }),
  ];
};
const whereIsAre = () => shuffled([...ONES.slice(0, 5), ...TWOS, 'kids']).map(k => quiz(faces(k), `{${WHO8[k].g === 'they' ? '<what:Where> <they:are>' : '<what:Where><it:’s>'}} ${WHO8[k].name}?`, ['it:Where’s', 'they:Where are'], WHO8[k].g === 'they' ? 1 : 0));
const heSheThey = () => people8(9).map(([k, room]) => quiz([roomWith(room, k)], `${where8(k)}   {${BE[WHO8[k].g][0]}} in the ${room}.`, ['he:He’s', 'she:She’s', 'they:They’re'], ['he', 'she', 'they'].indexOf(WHO8[k].g)));
const listen8 = () => people8(8).map(([k, room]) => { const other = oneOf((WHO8[k].g === 'they' ? ONES : TWOS)), r2 = oneOf(ROOMS.map(r => r.en).filter(r => r !== room)), options = shuffled([[k, room], [other, room], [k, r2], [other, r2]]), i = options.findIndex(o => o[0] === k && o[1] === room);
  return grid(`{${inText(k, room)}}`, options.map(([a, b]) => roomWith(b, a)), i, { heard: bare(inText(k, room)) }); });
const inTheHouse = () => [0, 1].flatMap(() => { const at = family(); return shuffled(Object.values(at)).slice(0, 5).map(k => flash([house(at)], `${where8(k)}   {${inText(k, roomOf(at, k))}}`, { small: true, after: [house(at, { ring: roomOf(at, k) })] })); });
const build8 = () => people8(8).map(([k, room], i) => (i % 2 ? order([roomWith(room, k)], inTrain(k, room), { text: where8(k) }) : order(faces(k, { tag: '?' }), whereTrain8(k))));
const mend8 = () => people8(9).map(([k, room], i) => { const they = WHO8[k].g === 'they', name = WHO8[k].name; return [
  () => fix(faces(k), they ? `[what:Where <they:are>/what:Where<it:’s>]|noun:${name}?` : `[what:Where<it:’s>/what:Where <they:are>/what:Where]|noun:${name}?`),
  () => fix([roomWith(room, k)], they ? `[they:They’re/they:They/it:It’s]|in|noun:the ${room}.` : `[${WHO8[k].g}:${capital(WHO8[k].g)}’s/${WHO8[k].g}:${capital(WHO8[k].g)}/they:They’re]|in|noun:the ${room}.`, { text: where8(k) }),
  () => fix([roomWith(room, k)], `${BE[WHO8[k].g][1]}|[in/on]|noun:the ${room}.`, { text: where8(k) }),
][i % 3](); });

// ─────────────────────────── B · Is he in …? ───────────────────────────
const learnIsIn = () => {
  const leo = { who: 'leo', thumb: '❓' };
  return [
    show({ pics: [roomWith('kitchen', 'dad')], t: 'he:He|it:is|in|noun:the kitchen.' }, { t: '?|he:he|in|noun:the kitchen' }, { t: askInTrain('dad', 'kitchen') }, { pics: [roomWith('garden', 'grands')], t: 'they:They|they:are|in|noun:the garden.' }, { t: '?|they:they|in|noun:the garden' }, { t: askInTrain('grands', 'garden') }),
    show({ pics: [leo, roomWith('kitchen', 'dad')], t: [askInTrain('dad', 'kitchen'), ''] }, { t: [askInTrain('dad', 'kitchen'), shortInTrain('he', true)] }, { pics: [leo, roomWith('living room', 'mum')], t: [askInTrain('mum', 'bedroom'), ''] }, { t: [askInTrain('mum', 'bedroom'), 'no:No,|she:she|?'] }, { t: [askInTrain('mum', 'bedroom'), shortInTrain('she', false)] },
      { pics: [leo, roomWith('garden', 'grands')], t: [askInTrain('grands', 'kitchen'), ''] }, { t: [askInTrain('grands', 'kitchen'), 'no:No,|they:they|?'] }, { t: [askInTrain('grands', 'kitchen'), shortInTrain('they', false)] }),
    sheet({ pic: roomWith('kitchen', 'dad'), rows: [{ t: 'it:Is|he:he|in|noun:the …?' }, { t: shortInTrain('he', true), mark: true }, { t: shortInTrain('he', false), mark: false }] },
      { pic: roomWith('garden', 'grands'), rows: [{ t: 'they:Are|they:they|in|noun:the …?' }, { t: shortInTrain('they', true), mark: true }, { t: shortInTrain('they', false), mark: false }] }),
  ];
};
const asks8 = n => { const l = people8(n); return halfTrue(n).map((yes, i) => { const [k, room] = l[i]; return { k, room, yes, about: yes ? room : oneOf(ROOMS.map(r => r.en).filter(r => r !== room)), g: WHO8[k].g }; }); };
const yesNo8 = () => asks8(10).map(({ k, room, yes, about, g }) => quiz([roomWith(room, k)], `${askIn(k, about)}   {${shortIn(g, yes)}}`, SHORT8(g), yes ? 0 : 1));
const isHeAre = () => people8(9).map(([k, room]) => quiz([...faces(k)], `${where8(k)}   {${askIn(k, room).split(' in ')[0]}} in the ${room}?`, ['he:Is he', 'she:Is she', 'they:Are they'], ['he', 'she', 'they'].indexOf(WHO8[k].g)));
const buildIsIn = () => asks8(8).map(({ k, room, yes, about, g }, i) => (i % 2 ? order([roomWith(room, k)], shortInTrain(g, yes), { text: askIn(k, about) }) : order([roomWith(room, k)], askInTrain(k, room))));
const mendIsIn = () => asks8(9).map(({ k, room, yes, about, g }, i) => { const they = g === 'they'; return [
  () => fix([roomWith(room, k)], `[${they ? 'they:Are/it:Is' : 'it:Is/they:Are'}]|${LOW[g][1]}|in|noun:the ${room}?`),
  () => fix([roomWith(room, k)], `${they ? 'they:Are' : 'it:Is'}|[${LOW[g][1]}/${g === 'he' ? 'she:she' : 'he:he'}]|in|noun:the ${room}?`),
  () => fix([roomWith(room, k)], yes ? `like:Yes,|${LOW[g][1]}|[${they ? 'they:are/it:is' : 'it:is/they:are'}].` : `no:No,|${LOW[g][1]}|[${they ? 'no:aren’t/no:isn’t' : 'no:isn’t/no:aren’t'}].`, { text: askIn(k, about) }),
][i % 3](); });
const seek8 = () => shuffled([...some(ONES, 3), ...some(TWOS, 2)]).map(k => { const o = shuffled(ROOMS), i0 = Math.floor(Math.random() * 6), g = WHO8[k].g, two = WHO8[k].ids;
  return secret(o.map(r => roomWith(r.en)), i0, { cover: { ...scene(two.map((id, i) => put(id, 200 + (two.length === 1 ? 0 : (i - .5) * 190), 330, two.length === 1 ? 300 : 230)), { w: 400, h: 360 }), tag: '?' }, found: roomWith(o[i0].en, k), stem: where8(k), q: i => askIn(k, o[i].en), yes: shortIn(g, true).replace(/\.$/, '!'), no: shortIn(g, false) }); });

// ─────────────────────────── C · upstairs, downstairs ───────────────────────────
const upText = (k, f) => `${k in WHO8 ? BE[WHO8[k].g][0] : 'It<it:’s>'} <place:${f}>.`;
const learnUp = () => {
  const at = { bedroom: 'mia', bathroom: 'dad', kitchen: 'mum', 'living room': 'grands' };
  return [
    show({ pics: [house()], t: '?' }, { pics: [house({}, { floor: 'upstairs' })], t: 'place:upstairs' }, { pics: [house({}, { floor: 'downstairs' })], t: '?' }, { t: 'place:downstairs' }),
    show({ pics: [house(at, { ring: 'bedroom' })], t: [whereTrain8('mia'), ''] }, { t: [whereTrain8('mia'), 'she:She|+it:’s|place:upstairs.'] }, { pics: [house(at, { ring: 'kitchen' })], t: [whereTrain8('mum'), 'she:She|+it:’s|?'] }, { t: [whereTrain8('mum'), 'she:She|+it:’s|place:downstairs.'] },
      { pics: [house(at, { ring: 'living room' })], t: [whereTrain8('grands'), 'they:They|+they:’re|?'] }, { t: [whereTrain8('grands'), 'they:They|+they:’re|place:downstairs.'] }, { pics: [house({}, { ring: 'bathroom' })], t: ['what:Where|+it:’s|noun:the bathroom?', 'It|+it:’s|?'] }, { t: ['what:Where|+it:’s|noun:the bathroom?', 'It|+it:’s|place:upstairs.'] }),
    sheet({ pic: house({}, { floor: 'upstairs' }), rows: [{ t: 'place:upstairs' }] }, { pic: house({}, { floor: 'downstairs' }), rows: [{ t: 'place:downstairs' }] }),
  ];
};
const inside = () => { const at = family(); if (!at.garden) return at; const { garden, ...rest } = at, free = INSIDE.find(r => !rest[r]); return free ? { ...rest, [free]: garden } : rest; };
const standUp = () => [0, 1].flatMap(() => { const at = inside(); return some(Object.keys(at), 4).map(room => flash([{ big: '👂', frame: true }], `{${WHO8[at[room]].name} ${WHO8[at[room]].g === 'they' ? '<they:are>' : '<it:is>'} <place:${floorOf(room)}>.}`, { heard: `${WHO8[at[room]].name} ${WHO8[at[room]].g === 'they' ? 'are' : 'is'} ${floorOf(room)}.`, after: [house(at, { ring: room })] })); });
const upOrDown = () => [0, 1].flatMap(() => { const at = inside(); return [...some(Object.keys(at), 4).map(room => quiz([house(at)], `${where8(at[room])}   ${BE[WHO8[at[room]].g][0]} {<place:${floorOf(room)}>}.`, ['place:upstairs', 'place:downstairs'], UP.includes(room) ? 0 : 1, { small: true, after: [house(at, { ring: room })] })),
  ...some(INSIDE, 1).map(room => quiz([house()], `<what:Where><it:’s> the ${room}?   It<it:’s> {<place:${floorOf(room)}>}.`, ['place:upstairs', 'place:downstairs'], UP.includes(room) ? 0 : 1, { small: true, after: [house({}, { ring: room })] }))]; });
// look at the house, then the people hide
const remember8 = () => [0, 1].flatMap(() => { const at = inside(); return [flash([house(at)], 'Look and remember!', { small: true }), ...shuffled(Object.keys(at)).slice(0, 4).map(room => flash([house()], `${where8(at[room])}   {${inText(at[room], room)}}`, { small: true, after: [house({ [room]: at[room] }, { ring: room })] }))]; });
const write8 = () => [0, 1].flatMap(() => { const at = inside(); return some(Object.keys(at), 4).map(room => flash([house(at, { ring: room })], `${where8(at[room])}   {${upText(at[room], floorOf(room))}}\n{${inText(at[room], room)}}`, { small: true })); });

// flow: steps = every press opens the next bit · listen = hear → answer · class = 3, 2, 1, show! → answer · student = pick a student → answer
const ROUNDS = {
  A: [
    { title: 'My home', icon: '🏠', flow: 'steps', make: roomWords, hint: 'Say it together' },
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnWhere8, learn: true, hint: 'One: Where’s · two: Where are' },
    { title: 'Where’s or Where are?', icon: '☝️', flow: 'class', make: whereIsAre, hint: 'One finger: Where’s · two fingers: Where are' },
    { title: 'He’s, She’s, They’re', icon: '👫', flow: 'class', make: heSheThey, hint: 'Who is in the picture? One or two?' },
    { title: 'Listen!', icon: '👂', flow: 'listen', make: listen8, hint: 'Listen, then show 1, 2, 3 or 4 fingers' },
    { title: 'In the house', icon: '🏡', flow: 'student', make: inTheHouse, hint: 'Find them and say the whole sentence' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: build8, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mend8, hint: 'Which wagon is right?' },
  ],
  B: [
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnIsIn, learn: true, hint: 'A question: Is or Are jumps to the front' },
    { title: 'Is he, Is she, Are they?', icon: '❓', flow: 'class', make: isHeAre, hint: 'A man, a woman, or two people?' },
    { title: 'Yes or no?', icon: '👍', flow: 'class', make: yesNo8, hint: 'Everybody shows a thumb and says the answer' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildIsIn, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendIsIn, hint: 'Which wagon is right?' },
    { title: 'Hide and seek', icon: '🕵️', flow: 'student', make: seek8, hint: 'Ask “Is he in the …?” · click that room' },
  ],
  C: [
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnUp, learn: true, hint: 'Hand up: upstairs · hand down: downstairs' },
    { title: 'Stand up, sit down', icon: '🧍', flow: 'listen', make: standUp, hint: 'upstairs: stand up · downstairs: sit down' },
    { title: 'Up or down?', icon: '👆', flow: 'class', make: upOrDown, hint: 'Show it: hand up or hand down' },
    { title: 'Remember?', icon: '🧠', flow: 'student', make: remember8, hint: 'Look well, then the people hide' },
    { title: 'Write it', icon: '✏️', flow: 'class', make: write8, hint: 'Write two sentences, then look' },
  ],
};
const PARTS = {
  A: { title: [['Where', 'what'], ['’s', 'it'], [' · ', 'plain'], ['Where', 'what'], [' are', 'they']], pages: 'p. 40' },
  B: { title: [['Is', 'it'], [' ', 'plain'], ['she', 'she'], [' in …?', 'plain']], pages: 'pp. 41–42' },
  C: { title: [['upstairs', 'place'], [' …', 'plain']], pages: 'p. 43' },
};
const COVER = [thing('grandma'), thing('living room'), thing('dad'), thing('kitchen'), thing('mum'), thing('garden')];
startUnit();
