// Unit 5 (Grade 1, Grammar Friends 1 pp. 26–29): Where's …? · in, on, under. The engine is shared/grade-1-unit.js, the kinds of cards
// and the short way to write sentences are in shared/grade-1-kinds.js. What each round is for: docs/grade-1-units.md.

const PARK = BANK.units.find(u => u.grade === 1 && u.number === 5).groups[0].words;
const TOYS5 = ['ball', 'teddy', 'doll', 'car', 'train', 'kite'];

// ── the park ── a = width : height of the picture; in / on / under = where a toy goes: [x, y, height] as parts of the picture,
// + cut (how much of the toy is seen) or 'behind' (the toy is drawn first)
const PLACES5 = {
  swing: { a: .904, h: 470, on: [.505, .655, .29], under: [.505, 1.01, .24] },
  slide: { a: 1.012, h: 450, on: [.37, .69, .25], under: [.58, 1.01, .27] },
  seesaw: { a: 2.675, h: 240, on: [.27, .53, .52], under: [.82, 1.02, .5] },
  tree: { a: .857, h: 500, under: [.78, 1.01, .25] },
  pool: { a: 1.877, h: 330, in: [.5, .64, .36, .66] },
  net: { a: 1.219, h: 390, in: [.5, .97, .36, 'behind'] },
  'toy box': { a: .955, h: 400, in: [.5, .47, .38, .7], file: 'things/toy-box-open.webp', back: 'floor' },
};
const spotOf = (en, prep, x, y, h) => { const p = PLACES5[en], [px, py, ph] = p[prep]; return [x + (px - .5) * p.a * h, y - h + py * h, ph * h]; };
// one thing of the park with somebody or something in, on or under it; what = null: only the place, with a ring where to look
function placed(en, prep, what, x, y, h, big) {
  const p = PLACES5[en], here = put(p.file || en, x, y, h);
  if (!prep) return [here];
  let [tx, ty, th] = spotOf(en, prep, x, y, h); const more = p[prep][3];
  if (big) th *= big;
  if (!what) return [here, `<ellipse cx="${tx}" cy="${ty - th / 2}" rx="${th * .72}" ry="${th * .66}" fill="#fff" fill-opacity=".55" stroke="#d8452a" stroke-width="${h / 45}" stroke-dasharray="${h / 22} ${h / 30}"/>`];
  const tall = KID[what] ? { swing: 1.75, slide: 1.45, tree: 1.9, pool: 1.25 }[en] || 1 : 1;
  const it = put(what, tx, ty, th * tall, typeof more === 'number' ? { cut: KID[what] ? .5 : more } : {});
  if (more === 'behind') return [it, here];
  return [here, it, prep === 'in' && en === 'pool' ? `<path d="M${tx - th * .8} ${ty}q${th * .2}-${th * .14} ${th * .4} 0t${th * .4} 0 ${th * .4} 0 ${th * .4} 0" fill="none" stroke="#fff" stroke-width="${h / 48}" stroke-linecap="round"/>` : ''];
}
const look5 = (en, prep, what) => ({ ...scene(placed(en, prep, what, 450, 535, PLACES5[en].h), { back: PLACES5[en].back || 'park', w: 900 }), key: [en, prep, what].join() });
const SPOTS = Object.entries(PLACES5).flatMap(([en, p]) => ['in', 'on', 'under'].filter(q => p[q]).map(prep => ({ en, prep })));
const KIDSPOTS = [{ en: 'swing', prep: 'on' }, { en: 'pool', prep: 'in' }, { en: 'tree', prep: 'under' }, { en: 'slide', prep: 'under' }];
// n places, every one of in / on / under in turn
const spots = n => { const by = { in: shuffled(SPOTS.filter(s => s.prep === 'in')), on: shuffled(SPOTS.filter(s => s.prep === 'on')), under: shuffled(SPOTS.filter(s => s.prep === 'under')) }; return shuffled(Array.from({ length: n }, (_, i) => { const l = by[['in', 'on', 'under'][i % 3]]; return l[Math.floor(i / 3) % l.length]; })); };

// ── sentences ──
const NAMES5 = { leo: 'Leo', mia: 'Mia' }, SUBJ = { leo: '<he:He>', mia: '<she:She>' }, SUBJ_W = { leo: 'he:He', mia: 'she:She' };
const nameOf5 = what => NAMES5[what] || `the ${what}`;
const where5 = what => `<what:Where><it:’s> ${nameOf5(what)}?`;
const whereTrain = what => `what:Where|+it:’s|noun:${nameOf5(what)}?`;
const itsAt = (what, s) => `${SUBJ[what] || 'It'}<it:’s> <place:${s.prep}> the ${s.en}.`;
const itsTrain5 = (what, s) => `${SUBJ_W[what] || 'It'}|+it:’s|place:${s.prep}|noun:the ${s.en}.`;
const toyAt = i => TOYS5[i % TOYS5.length];

// ─────────────────────────── A · Where's …? ───────────────────────────
const parkWords = () => shuffled(PARK).map(x => flash([x], `{<it:${x.article}> ${x.en}}`));

const learnWhere = () => {
  const ball = thing('ball'), leo = { who: 'leo', thumb: '🔎' }, mia = { who: 'mia', thumb: '🔎' }, A1 = { en: 'pool', prep: 'in' }, A2 = { en: 'slide', prep: 'under' };
  return [
    show({ pics: [leo, { word: ball, tag: '?' }], t: '?|noun:the ball' }, { t: 'what:Where|it:is|noun:the ball?' }, { t: whereTrain('ball') }),
    show({ pics: [leo, look5('pool')], t: [whereTrain('ball'), ''] }, { pics: [leo, look5('pool', 'in', 'ball')], t: [whereTrain('ball'), 'It|+it:’s|?|?'] }, { t: [whereTrain('ball'), itsTrain5('ball', A1)] },
      { pics: [mia, look5('slide')], t: [whereTrain('teddy'), ''] }, { pics: [mia, look5('slide', 'under', 'teddy')] }, { t: [whereTrain('teddy'), itsTrain5('teddy', A2)] }),
    show({ pics: [mia, look5('swing')], t: [whereTrain('leo'), ''] }, { pics: [mia, look5('swing', 'on', 'leo')], t: [whereTrain('leo'), '?|+it:’s|place:on|noun:the swing'] }, { t: [whereTrain('leo'), itsTrain5('leo', KIDSPOTS[0])] },
      { pics: [leo, look5('tree')], t: [whereTrain('mia'), ''] }, { pics: [leo, look5('tree', 'under', 'mia')], t: [whereTrain('mia'), '?|+it:’s|place:under|noun:the tree'] }, { t: [whereTrain('mia'), itsTrain5('mia', KIDSPOTS[2])] }),
    sheet({ pic: look5('pool', 'in', 'ball'), rows: [{ t: whereTrain('ball') }, { t: itsTrain5('ball', A1) }] }),
  ];
};
const itHeShe = () => { const t = shuffled(TOYS5), s = spots(3), k = shuffled(KIDSPOTS); return shuffled([...s.map((x, i) => [t[i], x]), ['leo', k[0]], ['leo', k[1]], ['leo', k[2]], ['mia', k[3]], ['mia', k[0]], ['mia', k[2]]]).map(([what, s1]) =>
  quiz([look5(s1.en, s1.prep, what)], `${where5(what)}   {${SUBJ[what] || 'It'}<it:’s>} <place:${s1.prep}> the ${s1.en}.`, ['plain:It’s', 'he:He’s', 'she:She’s'], what === 'leo' ? 1 : what === 'mia' ? 2 : 0)); };
const listenWhere = () => { const o = shuffled(TOYS5); return spots(8).map((s, i) => {
  const what = toyAt(o.indexOf(o[i % 6])), rest = shuffled(SPOTS.filter(x => x !== s)), pair = SPOTS.find(x => x.en === s.en && x.prep !== s.prep); // the same place, another word: only the little word helps
  const options = shuffled([s, ...(pair ? [pair] : []), ...rest.filter(x => x !== pair && x.en !== s.en)].slice(0, 4)), k = options.indexOf(s);
  return grid(`${where5(what)}   {${itsAt(what, s)}}`, options.map(x => look5(x.en, x.prep, what)), k, { heard: [bare(where5(what)), bare(itsAt(what, s))] });
}); };
const askLeoMia = i => { const s = KIDSPOTS[i % 4], what = i % 2 ? 'mia' : 'leo'; return { what, s }; };
const mixed5 = n => shuffled([...spots(n - 2).map((s, i) => ({ what: toyAt(i), s })), askLeoMia(Math.floor(Math.random() * 4)), askLeoMia(4 + Math.floor(Math.random() * 4) + 1)]);
const buildWhere = () => mixed5(8).map(({ what, s }, i) => { const seen = look5(s.en, s.prep, what);
  return i % 3 === 0 ? order([{ who: what === 'leo' ? 'mia' : 'leo', thumb: '🔎' }, NAMES5[what] ? { ...specOf(what), tag: '?', frame: true } : { word: thing(what), tag: '?' }], whereTrain(what)) : order([seen], itsTrain5(what, s), { text: where5(what) }); });
const mendWhere = () => mixed5(9).map(({ what, s }, i) => { const seen = look5(s.en, s.prep, what), sub = SUBJ_W[what] || 'It';
  if (i % 3 === 0) return fix([seen], `[what:Where<it:’s>/what:Where/what:What<it:’s>]|noun:${nameOf5(what)}?`);
  if (i % 3 === 1) return fix([seen], `[${sub}<it:’s>/${sub}]|place:${s.prep}|noun:the ${s.en}.`, { text: where5(what) });
  return fix([seen], `${sub}|+it:’s|place:${s.prep}|[noun:the ${s.en}/noun:${s.en}].`, { text: where5(what) });
});

// ─────────────────────────── B · in, on, under ───────────────────────────
const learnIn = () => {
  const t = (what, en, prep) => `noun:The ${what}|it:is|place:${prep}|noun:the ${en}.`, gapT = (what, en) => `noun:The ${what}|it:is|?|noun:the ${en}`;
  return [
    show({ pics: [look5('toy box')], t: 'place:in' }, { pics: [look5('toy box', 'in', 'teddy')], t: gapT('teddy', 'toy box') }, { t: t('teddy', 'toy box', 'in') }, { pics: [look5('pool', 'in', 'ball')], t: gapT('ball', 'pool') }, { t: t('ball', 'pool', 'in') }),
    show({ pics: [look5('swing')], t: 'place:on' }, { pics: [look5('swing', 'on', 'teddy')], t: gapT('teddy', 'swing') }, { t: t('teddy', 'swing', 'on') }, { pics: [look5('seesaw', 'on', 'train')], t: gapT('train', 'seesaw') }, { t: t('train', 'seesaw', 'on') }),
    show({ pics: [look5('swing', 'on', 'teddy')], t: t('teddy', 'swing', 'on') }, { pics: [look5('swing', 'under', 'teddy')], t: gapT('teddy', 'swing') }, { t: t('teddy', 'swing', 'under') }, { pics: [look5('slide', 'under', 'kite')], t: gapT('kite', 'slide') }, { t: t('kite', 'slide', 'under') }),
    sheet({ pic: look5('toy box', 'in', 'ball'), rows: [{ t: 'place:in|noun:the box' }] }, { pic: look5('swing', 'on', 'ball'), rows: [{ t: 'place:on|noun:the swing' }] }, { pic: look5('swing', 'under', 'ball'), rows: [{ t: 'place:under|noun:the swing' }] }),
  ];
};
// with a pencil, a book and a bag on every desk
const doIt5 = () => { let last = ''; return Array.from({ length: 9 }, (_, i) => {
  const prep = ['in', 'on', 'under'][i % 3], to = prep === 'in' ? oneOf(['bag', 'pencil case', 'book']) : oneOf(['book', 'chair', 'bag'].filter(x => x !== last)), what = oneOf(['pencil', 'rubber', 'pen', 'hand'].filter(x => !(prep === 'in' && to === 'book' && x === 'hand')));
  last = to;
  return flash([{ big: '👂', frame: true }], `{Put your ${what} <place:${prep}> your ${to}!}`, { heard: `Put your ${what} ${prep} your ${to}!` });
}).sort(() => Math.random() - .5); };
const PREPS = ['place:in', 'place:on', 'place:under'];
const inOnUnder = () => spots(9).map((s, i) => { const what = toyAt(i); return quiz([look5(s.en, s.prep, what)], `The ${what}<it:’s> {<place:${s.prep}>} the ${s.en}.`, PREPS, PREPS.indexOf('place:' + s.prep)); });
const whichPicture = () => Array.from({ length: 7 }, (_, i) => { // the same two places, on or under
  const [a, b] = some(['swing', 'slide', 'seesaw'], 2), what = toyAt(i), options = shuffled([a, b].flatMap(en => ['on', 'under'].map(prep => ({ en, prep })))), k = Math.floor(Math.random() * 4);
  return grid(`The ${what}<it:’s> <place:${options[k].prep}> the ${options[k].en}.`, options.map(x => look5(x.en, x.prep, what)), k);
});
// the whole park: five toys, one question after another about the same picture
const BIG = { slide: [215, 420, 350], swing: [560, 420, 360], tree: [1010, 330, 300], pool: [330, 640, 200], seesaw: [900, 610, 190] };
function park(all, ring) {
  const items = Object.keys(BIG).flatMap(en => { const here = all.filter(t => t.s.en === en); const base = placed(en, null, null, ...BIG[en]); return [...base, ...here.flatMap(t => placed(en, t.s.prep, t.what, ...BIG[en], 1.3).slice(1))]; });
  const r = ring && spotOf(ring.s.en, ring.s.prep, ...BIG[ring.s.en]).map((v, i) => (i === 2 ? v * 1.3 : v));
  return scene(items, { back: 'park', w: 1260, h: 660, over: r ? `<ellipse cx="${r[0]}" cy="${r[1] - r[2] / 2}" rx="${r[2] * .85}" ry="${r[2] * .8}" fill="none" stroke="#d8452a" stroke-width="9"/>` : '' });
}
const inThePark = () => [0, 1].flatMap(() => {
  // one toy in every place, so no toy hides another one
  const places = shuffled(Object.keys(BIG)).map(en => ({ en, prep: oneOf(['in', 'on', 'under'].filter(q => PLACES5[en][q])) }));
  const all = shuffled(TOYS5).slice(0, 5).map((what, i) => ({ what, s: places[i] }));
  return all.map(t => flash([park(all)], `${where5(t.what)}   {${itsAt(t.what, t.s)}}`, { small: true, after: [park(all, t)] }));
});
const buildIn = () => spots(8).map((s, i) => { const what = toyAt(i); return order([look5(s.en, s.prep, what)], `noun:The ${what}|it:is|place:${s.prep}|noun:the ${s.en}.`); });
const hideSeek = () => some(TOYS5, 5).map(what => { const o = some(SPOTS, 6), k = Math.floor(Math.random() * 6);
  return secret(o.map(s => look5(s.en, s.prep, null)), k, { cover: { word: thing(what), tag: '?' }, found: look5(o[k].en, o[k].prep, what), stem: where5(what), q: i => `<it:Is> it <place:${o[i].prep}> the ${o[i].en}?`, yes: 'Yes, it <it:is>!', no: 'No, it <no:isn’t>.' }); });
const writeIn = () => spots(8).map((s, i) => { const what = toyAt(i); return flash([look5(s.en, s.prep, what)], `${where5(what)}   {It<it:’s> <place:${s.prep}>} the ${s.en}.`); });

// flow: steps = every press opens the next bit · listen = hear → answer · class = 3, 2, 1, show! → answer · student = pick a student → answer
const ROUNDS = {
  A: [
    { title: 'At the park', icon: '🛝', flow: 'steps', make: parkWords, hint: 'Say it together' },
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnWhere, learn: true, hint: 'Hand over your eyes: Where’s …?' },
    { title: 'It’s, He’s or She’s?', icon: '👫', flow: 'class', make: itHeShe, hint: 'A thing: It’s · Leo: He’s · Mia: She’s' },
    { title: 'Listen!', icon: '👂', flow: 'listen', make: listenWhere, hint: 'Listen, then everybody shows 1, 2, 3 or 4 fingers' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildWhere, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendWhere, hint: 'Which wagon is right?' },
  ],
  B: [
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnIn, learn: true, hint: 'Show it with two hands: in, on, under' },
    { title: 'Do it!', icon: '🎒', flow: 'listen', make: doIt5, hint: 'Listen and do it with your own things' },
    { title: 'in, on or under?', icon: '📦', flow: 'class', make: inOnUnder, hint: 'Show it with two hands and say it' },
    { title: 'Which picture?', icon: '🖼️', flow: 'class', make: whichPicture, hint: 'Read, then show 1, 2, 3 or 4 fingers' },
    { title: 'In the park', icon: '🌳', flow: 'student', make: inThePark, hint: 'Find it and say: It’s … the …' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildIn, hint: 'Click the words in order' },
    { title: 'Hide and seek', icon: '🕵️', flow: 'student', make: hideSeek, hint: 'Ask “Is it … the …?” · click that place' },
    { title: 'Write it', icon: '✏️', flow: 'class', make: writeIn, hint: 'Write it on your board, then look' },
  ],
};
const PARTS = {
  A: { title: [['Where', 'what'], ['’s', 'it'], [' the ball?', 'plain']], pages: 'p. 26' },
  B: { title: [['in', 'place'], [' · ', 'plain'], ['on', 'place'], [' · ', 'plain'], ['under', 'place']], pages: 'pp. 27–29' },
};
const COVER = ['swing', 'slide', 'tree', 'ball', 'teddy', 'kite'].map(thing);
startUnit();
