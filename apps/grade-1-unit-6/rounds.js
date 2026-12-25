// Unit 6 (Grade 1, Grammar Friends 1 pp. 30–33): I'm / You're … · Are you …? · Leo's teddy. The engine is shared/grade-1-unit.js, the kinds
// of cards and the short way to write sentences are in shared/grade-1-kinds.js. What each round is for: docs/grade-1-units.md.

const FAMILY = BANK.units.find(u => u.grade === 1 && u.number === 6).groups[0].words;
const ADULTS = ['mum', 'dad', 'grandma', 'grandpa', 'aunt', 'uncle'].map(thing);
const NAME6 = x => ({ sister: 'Mia', brother: 'Leo', leo: 'Leo', mia: 'Mia' }[x.en || x] || capital(x.en || x));  // Mum, Grandpa: like a name
const LOOKS6 = ['mum', 'dad', 'grandma', 'grandpa'].map(thing); // an aunt or an uncle says "I'm your aunt": the picture alone does not say the name
// somebody of the family who speaks 💬 or listens
const talker = (x, thumb = '💬') => (KID[x] ? { who: x, thumb } : { word: x, thumb });
const hears = x => (KID[x] ? { who: x, mirror: true } : { word: x });
const kidOf = who => (who === 'leo' ? 'brother' : 'sister');
const relation = (x, to) => (KID[x] ? kidOf(x) : x.en); // who x is for Leo or Mia
// eyes closed with a scarf
const BAND = { leo: { box: [-8, 40, 324, 330], w: 308, d: 'M36 152Q160 128 284 142L288 190Q160 180 40 200z', knot: [288, 164] }, mia: { box: [20, 30, 360, 366], w: 399, d: 'M84 168Q200 146 312 160L316 208Q200 196 88 216z', knot: [314, 182] } };
function blind(who) {
  const b = BAND[who], [x, y] = b.knot;
  return { ratio: b.box[2] / b.box[3], scene: `<svg viewBox="${b.box.join(' ')}" aria-hidden="true"><image href="../../${IMAGES}people/${who}.png" width="${b.w}" height="700"/><path d="M${x} ${y}l34-22 6 30zM${x} ${y}l26 34-32 8z" fill="#5f3f86"/><path d="${b.d}" fill="#7d55a5"/><path d="${b.d}" fill="none" stroke="#5f3f86" stroke-width="4"/></svg>` };
}

// ─────────────────────────── A · I'm, You're ───────────────────────────
const familyWords = () => shuffled(FAMILY).map(x => flash([x], `{<my:my> ${x.en}}`));

const learnIm = () => {
  const mum = thing('mum'), dad = thing('dad'), leo = 'leo', mia = 'mia';
  return [
    show({ pics: [talker(leo, '👈')], t: 'I|it:am|Leo.' }, { t: 'I|+it:’m|Leo.' }, { pics: [talker(mia, '👈')], t: 'I|+?|Mia' }, { t: 'I|+it:’m|Mia.' }, { pics: [talker(leo, '👉'), hears(mia)], t: 'You|they:are|Mia.' }, { t: 'You|+they:’re|Mia.' }),
    // the same two people, first one speaks, then the other
    show({ pics: [talker(dad, '👈'), hears(mia)], t: 'I|+it:’m|your:your|noun:dad.' }, { pics: [{ word: dad }, { who: mia, mirror: true, thumb: '👈' }], t: '?|my:my|noun:dad' }, { t: 'You|+they:’re|my:my|noun:dad.' },
      { pics: [talker(leo, '👉'), hears(mia)], t: '?|my:my|noun:sister' }, { t: 'You|+they:’re|my:my|noun:sister.' }),
    show({ pics: [talker(mia, '👈')], t: 'I|+it:’m|Mia.' }, { pics: [{ who: 'mia', thumb: '👈', mark: false }], t: 'I|+it:’m|?|Leo' }, { t: 'I|+it:’m|no:not|Leo.' },
      { pics: [talker(leo, '👉'), hears(mum)], t: 'You|+they:’re|my:my|noun:mum.' }, { pics: [talker(leo, '👉'), { ...hears(mum), mark: false }], t: 'You|?|my:my|noun:sister' }, { t: 'You|no:aren’t|my:my|noun:sister.' }),
    sheet({ pic: { big: '👈', frame: true }, rows: [{ t: 'I|+it:’m|Leo.', mark: true }, { t: 'I|+it:’m|no:not|Mia.', mark: false }] }, { pic: { big: '👉', frame: true }, rows: [{ t: 'You|+they:’re|Mia.', mark: true }, { t: 'You|no:aren’t|Leo.', mark: false }] }),
  ];
};
const whoTalks = () => shuffled(['leo', 'mia', ...LOOKS6]).concat(shuffled(['leo', 'mia', ...LOOKS6]).slice(0, 2)).map(x => {
  const all = ['leo', 'mia', ...LOOKS6], options = shuffled([x, ...some(all.filter(y => y !== x), 3)]);
  return grid(`{I<it:’m> ${NAME6(x)}.}`, options.map(o => (KID[o] ? { word: KID[o] } : o)), options.indexOf(x), { heard: `I’m ${NAME6(x)}.` });
});
// a grown-up and a child; who speaks?
const pairs6 = n => { const l = shuffled(ADULTS); return shuffled(Array.from({ length: n }, (_, i) => ({ adult: l[i % 6], kid: kids(i >> 1)[0], adultSpeaks: i % 2 === 0 }))); };
const imOrYoure = () => pairs6(10).map(({ adult, kid, adultSpeaks }, i) => (adultSpeaks
  ? quiz([talker(adult, '👈'), hears(kid)], `{I<it:’m>} <your:your> ${adult.en}.`, ['it:I’m 👈', 'they:You’re 👉'], 0)
  : quiz([talker(kid, '👉'), hears(i % 4 === 3 ? kids(kid === 'leo' ? 0 : 1)[1] : adult)], `{You<they:’re>} <my:my> ${i % 4 === 3 ? kidOf(kids(kid === 'leo' ? 0 : 1)[1]) : adult.en}.`, ['it:I’m 👈', 'they:You’re 👉'], 1)));
const areOrArent = () => { const l = shuffled(ADULTS); return halfTrue(8).map((yes, i) => { const x = l[i % 6], said6 = yes ? x : oneOf(ADULTS.filter(y => y !== x)), kid = kids(i)[0];
  return quiz([talker(kid, '👉'), hears(x)], `{${yes ? 'You<they:’re>' : 'You <no:aren’t>'}} <my:my> ${said6.en}${yes ? '.' : `. You<they:’re> <my:my> ${x.en}.`}`, ['they:You’re', 'no:You aren’t'], yes ? 0 : 1); }); };
const buildIm = () => pairs6(8).map(({ adult, kid, adultSpeaks }, i) => (adultSpeaks ? order([talker(adult, '👈'), hears(kid)], `I|+it:’m|your:your|noun:${adult.en}.`)
  : i % 3 === 0 ? order([talker(kid, '👉'), { ...hears(adult), mark: false }], `You|no:aren’t|my:my|noun:${kidOf(kids(kid === 'leo' ? 0 : 1)[1])}.`) : order([talker(kid, '👉'), hears(adult)], `You|+they:’re|my:my|noun:${adult.en}.`)));
const mendIm = () => pairs6(9).map(({ adult, kid, adultSpeaks }, i) => (adultSpeaks
  ? (i % 2 ? fix([talker(adult, '👈'), hears(kid)], `[I<it:’m>/I/I<it:’s>]|your:your|noun:${adult.en}.`) : fix([talker(adult, '👈'), hears(kid)], `I|+it:’m|[your:your/your:you]|noun:${adult.en}.`))
  : (i % 2 ? fix([talker(kid, '👉'), hears(adult)], `[You<they:’re>/You/You<it:’s>]|my:my|noun:${adult.en}.`) : fix([talker(kid, '👉'), { ...hears(adult), mark: false }], `You|[no:aren’t/no:not/no:isn’t]|my:my|noun:${kidOf(kids(kid === 'leo' ? 0 : 1)[1])}.`))));

// ─────────────────────────── B · Are you …? ───────────────────────────
const askTrain6 = en => `they:Are|you|my:my|noun:${en}?`, YES6 = 'Yes, I <it:am>.', NO6 = 'No, I<it:’m> <no:not>.', YES6_T = 'like:Yes,|I|it:am.', NO6_T = 'no:No,|I|+it:’m|no:not.';
const ask6 = en => `<they:Are> you <my:my> ${en}?`;
const learnAreYou = () => {
  const dad = thing('dad'), grandma = thing('grandma');
  return [
    show({ pics: [talker('mia', '👉'), hears(dad)], t: 'You|they:are|my:my|noun:dad.' }, { pics: [blind('mia'), hears(dad)], t: '?|you|my:my|noun:dad' }, { t: askTrain6('dad') }),
    show({ pics: [blind('mia'), hears(dad)], t: [askTrain6('dad'), ''] }, { pics: [blind('mia'), { word: dad, mark: true }], t: [askTrain6('dad'), 'like:Yes,|I|?'] }, { t: [askTrain6('dad'), YES6_T] },
      { pics: [blind('mia'), hears(grandma)], t: [askTrain6('mum'), ''] }, { pics: [blind('mia'), { word: grandma, mark: false }], t: [askTrain6('mum'), 'no:No,|I|+it:’m|?'] }, { t: [askTrain6('mum'), NO6_T] }),
    sheet({ pic: blind('leo'), rows: [{ t: askTrain6('mum') }, { t: YES6_T, mark: true }, { t: NO6_T, mark: false }] }),
  ];
};
const asks6 = n => { const l = shuffled([...ADULTS, 'kid']); return halfTrue(n).map((yes, i) => { const kid = kids(i)[0], x = l[i % 7] === 'kid' ? kids(i)[1] : l[i % 7], en = relation(x); return { kid, x, yes, about: yes ? en : oneOf([...ADULTS.map(a => a.en), kidOf(kids(i)[1])].filter(a => a !== en)) }; }); };
const yesNo6 = () => asks6(9).map(({ kid, x, yes, about }) => quiz([blind(kid), hears(x)], `${ask6(about)}   {${yes ? YES6 : NO6}}`, ['like:Yes, I am.', 'no:No, I’m not.'], yes ? 0 : 1));
const buildAre = () => asks6(8).map(({ kid, x, yes, about }, i) => (i % 2 ? order([blind(kid), hears(x)], yes ? YES6_T : NO6_T, { text: ask6(about) }) : order([blind(kid), hears(x)], askTrain6(relation(x)))));
const mendAre = () => asks6(9).map(({ kid, x, yes, about }, i) => [
  () => fix([blind(kid), hears(x)], `[they:Are/it:Is/do:Do]|you|my:my|noun:${relation(x)}?`),
  () => fix([blind(kid), hears(x)], `they:Are|[you/your:your]|my:my|noun:${relation(x)}?`),
  () => fix([blind(kid), hears(x)], yes ? 'like:Yes,|I|[it:am/they:are/it:is].' : 'no:No,|[I<it:’m>/I]|no:not.', { text: ask6(about) }),
][i % 3]());
const whoIsIt6 = () => kids(Math.round(Math.random())).concat(kids(0)).concat('mia').map(kid => { const o = shuffled([...ADULTS.slice(0, 5), kids(kid === 'leo' ? 0 : 1)[1]]), k = Math.floor(Math.random() * 6);
  return secret(o.map(x => (KID[x] ? { word: KID[x] } : x)), k, { cover: blind(kid), stem: '<they:Are> you <my:my> …?', q: i => ask6(relation(o[i])), yes: 'Yes, I <it:am>!', no: NO6 }); });
const playIt = () => [sheet({ pic: { big: '🙈', frame: true }, rows: [{ t: 'they:Are|you|…?' }, { t: YES6_T, mark: true }, { t: NO6_T, mark: false }] })];

// ─────────────────────────── C · Leo's teddy ───────────────────────────
const THINGS6 = ['teddy', 'book', 'bag', 'ball', 'kite', 'car', 'doll', 'puzzle', 'pencil case', 'umbrella'].map(thing);
const PEOPLE6 = ['leo', 'mia', ...ADULTS.slice(0, 4)];
const its6 = (x, t) => `It<it:’s> ${NAME6(x)}<my:’s> ${t.en}.`;
const asWord = x => (KID[x] ? { word: KID[x] } : x);
const owned = (x, t) => [asWord(x), { word: t, tag: NAME6(x) }];
const learnS6 = () => {
  const [teddy, book, bag] = THINGS6;
  return [
    show({ pics: ['leo'], t: 'This|it:is|Leo.' }, { pics: ['leo', teddy], t: 'This|it:is|Leo|noun:teddy' }, { pics: ['leo', { word: teddy, tag: 'Leo' }], t: 'This|it:is|Leo|+?|noun:teddy' }, { t: 'This|it:is|Leo|+my:’s|noun:teddy.' }),
    show({ pics: ['mia', { word: book, tag: 'Mia' }], t: 'This|it:is|Mia|+?|noun:book' }, { t: 'This|it:is|Mia|+my:’s|noun:book.' }, { pics: [thing('mum'), { word: bag, tag: 'Mum' }], t: 'This|it:is|?|noun:bag' }, { t: 'This|it:is|Mum|+my:’s|noun:bag.' },
      { pics: ['leo', 'mia'], t: 'Leo|it:is|?|noun:brother' }, { t: 'Leo|it:is|Mia|+my:’s|noun:brother.' }),
    sheet({ pic: 'leo', rows: [{ t: 'This|it:is|Leo.' }] }, { pic: { word: teddy, tag: 'Leo' }, rows: [{ t: 'This|it:is|Leo|+my:’s|noun:teddy.' }] }),
  ];
};
// four people, four things, four strings in a tangle
const STRING = ['#d8452a', '#2458a8', '#2f9e44', '#7d55a5'];
function tangle(people, things, to, only) {   // the people stand above, their things lie below
  const x = i => 250 + i * 400, path = i => `M${x(i)} 316C${x(i) - 40} 470 ${x(to[i]) + 40} 400 ${x(to[i])} 545`;
  const lines = people.map((_, i) => (only !== undefined && only !== i ? '' : `<path d="${path(i)}" fill="none" stroke="#fff" stroke-width="30"/><path d="${path(i)}" fill="none" stroke="${STRING[i]}" stroke-width="16" stroke-linecap="round"/>`));
  const fade = i => (only === undefined || only === i ? 1 : .25);
  return scene([...lines, ...people.map((p, i) => put(KID[p] ? p : p.en, x(i), 306, KID[p] ? 150 : 284, { cut: KID[p] ? .47 : 1, fade: fade(i) })), ...things.map((t, i) => put(t.en, x(i), 772, t.en === 'pencil case' ? 160 : 224, { fade: fade(to.indexOf(i)) }))], { w: 1700, h: 790 });
}
const whose = () => [0, 1].flatMap(() => {
  const people = some(PEOPLE6, 4), things = some(THINGS6, 4); let to; do to = shuffled([0, 1, 2, 3]); while (to.filter((x, i) => x === i).length > 1);
  return shuffled([0, 1, 2, 3]).map(j => { const i = to.indexOf(j); return quiz([tangle(people, things, to)], `It<it:’s> {${NAME6(people[i])}<my:’s>} ${things[j].en}.`, people.map(x => `plain:${NAME6(x)}’s`), i, { small: true, after: [tangle(people, things, to, i)] }); });
});
const leoLeos = () => { const p = shuffled(PEOPLE6), t = shuffled(THINGS6); return halfTrue(10).map((thingCard, i) => { const x = p[i % 6]; return quiz(thingCard ? [{ word: t[i], tag: NAME6(x) }] : [asWord(x)], `This <it:is> {${NAME6(x)}${thingCard ? '<my:’s>' : ''}}${thingCard ? ` ${t[i].en}` : ''}.`, [`plain:${NAME6(x)}`, `my:${NAME6(x)}’s`], thingCard ? 1 : 0); }); };
const listenS = () => { const t = shuffled(THINGS6); return Array.from({ length: 8 }, (_, i) => { const [x, y] = some(PEOPLE6, 2), a = t[i], b = t[(i + 1) % 10], options = shuffled([[x, a], [y, a], [x, b], [y, b]]), k = options.findIndex(o => o[0] === x && o[1] === a);
  return grid(`{${its6(x, a)}}`, options.map(([p, q]) => ({ word: q, tag: NAME6(p) })), k, { heard: bare(its6(x, a)) }); }); };
const buildS = () => { const p = shuffled(PEOPLE6), t = shuffled(THINGS6); return Array.from({ length: 8 }, (_, i) => order(owned(p[i % 6], t[i]), `This|it:is|${NAME6(p[i % 6])}|+my:’s|noun:${t[i].en}.`)); };
const mendS = () => { const p = shuffled(PEOPLE6), t = shuffled(THINGS6); return Array.from({ length: 8 }, (_, i) => { const n = NAME6(p[i % 6]); return fix(owned(p[i % 6], t[i]), i % 2 ? `This|it:is|[${n}<my:’s> <noun:${t[i].en}>/<noun:${t[i].en}> ${n}].`.replace(/<noun:([^>]*)>/g, '$1') : `This|it:is|[${n}<my:’s>/${n}]|noun:${t[i].en}.`); }); };
const writeS = () => { const p = shuffled(PEOPLE6), t = shuffled(THINGS6); return Array.from({ length: 8 }, (_, i) => flash(owned(p[i % 6], t[i]), `It<it:’s> {${NAME6(p[i % 6])}<my:’s>} ${t[i].en}.`)); };
const deskThings = () => shuffled(['pencil', 'rubber', 'bag', 'book', 'ruler', 'pen']).map(en => flash([{ word: thing(en), tag: '?' }], `This <it:is> …<my:’s> ${en}.`));

// flow: steps = every press opens the next bit · listen = hear → answer · class = 3, 2, 1, show! → answer · student = pick a student → answer
const ROUNDS = {
  A: [
    { title: 'My family', icon: '👨‍👩‍👧', flow: 'steps', make: familyWords, hint: 'Say it together' },
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnIm, learn: true, hint: 'I’m: hand on your heart · You’re: open hand' },
    { title: 'Who is it?', icon: '👂', flow: 'listen', make: whoTalks, hint: 'Who says it? · show 1, 2, 3 or 4 fingers' },
    { title: 'I’m or You’re?', icon: '👉', flow: 'class', make: imOrYoure, hint: 'Look at the hand and say it' },
    { title: 'are or aren’t?', icon: '🙅', flow: 'class', make: areOrArent, hint: 'Look who it is · You’re or You aren’t?' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildIm, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendIm, hint: 'Which wagon is right?' },
  ],
  B: [
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnAreYou, learn: true, hint: 'A question: Are jumps to the front' },
    { title: 'Yes or no?', icon: '👍', flow: 'class', make: yesNo6, hint: 'Answer for the person in the picture' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildAre, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendAre, hint: 'Which wagon is right?' },
    { title: 'Who are you?', icon: '🕵️', flow: 'student', make: whoIsIt6, hint: 'Ask “Are you my …?” · click that picture' },
    { title: 'Play it!', icon: '🙈', flow: 'steps', make: playIt, hint: 'Eyes closed: touch a friend and ask “Are you …?”' },
  ],
  C: [
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnS6, learn: true, hint: 'The little ’s says whose it is' },
    { title: 'Listen!', icon: '👂', flow: 'listen', make: listenS, hint: 'Listen, then show 1, 2, 3 or 4 fingers' },
    { title: 'Whose string?', icon: '🧶', flow: 'class', make: whose, hint: 'Follow the string with your eyes' },
    { title: 'Leo or Leo’s?', icon: '🏷️', flow: 'class', make: leoLeos, hint: 'A person: Leo · a thing: Leo’s …' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildS, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendS, hint: 'Which wagon is right?' },
    { title: 'Write it', icon: '✏️', flow: 'class', make: writeS, hint: 'Write it on your board, then look' },
    { title: 'In our class', icon: '✋', flow: 'student', make: deskThings, hint: 'Take a friend’s thing and say whose it is' },
  ],
};
const PARTS = {
  A: { title: [['I', 'plain'], ['’m', 'it'], [' · You', 'plain'], ['’re', 'they']], pages: 'pp. 30–31' },
  B: { title: [['Are', 'they'], [' you …?', 'plain']], pages: 'p. 32' },
  C: { title: [['Leo', 'plain'], ['’s', 'my'], [' teddy', 'plain']], pages: 'p. 33' },
};
const COVER = [thing('mum'), thing('grandpa'), thing('teddy'), thing('grandma'), thing('dad'), thing('uncle')];
startUnit();
