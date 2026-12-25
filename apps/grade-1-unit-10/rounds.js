// Unit 10 (Grade 1, Grammar Friends 1 pp. 50–53): He's got / She's got / It's got · hasn't got. The engine is shared/grade-1-unit.js, the kinds
// of cards and the short way to write sentences are in shared/grade-1-kinds.js. Until December 2026 this unit had an engine of its own; the
// rounds are the same, now with Learn, a word round and Mend the train.

const UNIT10 = BANK.units.find(u => u.grade === 1 && u.number === 10), group10 = name => UNIT10.groups.find(g => g.name === name).words;
const FRIENDS = group10('Friends'), EYES = group10('Eyes'), THINGS10 = group10('Things'), ANIMALS10 = group10('Animals'), SHAPES10 = group10('Shapes');
const OPPOSITE = { long: 'short', short: 'long', curly: 'straight', straight: 'curly', blond: 'brown', brown: 'blond' };
const SUBJ10 = { he: '<he:He>', she: '<she:She>', it: '<it:It>' };

// ── pictures ── the eyes are small, so they are seen through a big round glass: [x, y, half width] on the picture, which is 700 high
const LOOK10 = { she: [312, 268, 178], he: [262, 282, 150] };
const eyesOf = x => {
  const [cx, cy, r] = LOOK10[x.who], wide = x.who === 'she' ? 650 : 472;
  return { ...x, ratio: 1.75, scene: `<svg viewBox="0 0 1225 700" aria-hidden="true"><path d="M0 0h1225v700H0z" fill="#fff"/><path d="M0 560h1225v140H0z" fill="#ecf3dc"/><image href="../../${x.image}" x="60" y="40" width="${wide * .86}" height="602"/>
    <clipPath id="glass"><circle cx="880" cy="330" r="270"/></clipPath><g clip-path="url(#glass)"><path d="M600 50h560v560H600z" fill="#d8965f"/><image href="../../${x.image}" x="${880 - cx * 270 / r}" y="${330 - cy * 270 / r}" width="${wide * 270 / r}" height="${700 * 270 / r}"/></g><circle cx="880" cy="330" r="270" fill="none" stroke="#2b2118" stroke-width="16"/></svg>` };
};
const friend = en => FRIENDS.find(f => f.en === en);

// ── sentences ── what somebody has got: [text, the same for a train]
const hairOf = (...words) => `${words.map(x => `<adj:${x}>`).join(' ')} hair`;
const gotText = (who, yes, what) => `${SUBJ10[who]}${yes ? '<do:’s>' : ' <no:hasn’t>'} got ${what}.`;
const gotTrain10 = (who, yes, what) => `${who}:${capital(who)}|${yes ? '+do:’s' : 'no:hasn’t'}|got|noun:${what}.`;
const clothes10 = c => `${c.plural ? '' : 'aeiou'.includes(c.colour[0]) ? 'an ' : 'a '}<adj:${c.colour}> ${c.en}`;
// one card's facts: a picture, who, and one thing that is true or not true about it: { pic, who, yes, what }
const about = {
  hair: yes => { const f = oneOf(FRIENDS), h = oneOf(f.hair); return { pic: f, who: f.who, yes, what: hairOf(yes ? h : OPPOSITE[h]) }; },
  eyes: yes => { const f = oneOf(EYES); return { pic: eyesOf(f), who: f.who, yes, what: `<adj:${yes ? f.eyes : oneOf(['brown', 'green', 'blue'].filter(c => c !== f.eyes))}> eyes` }; },
  legs: yes => { const a = oneOf(ANIMALS10.filter(x => !yes || x.legs)); return { pic: a, who: 'it', yes, what: `${NUMBER[yes ? a.legs : oneOf([4, 2].filter(n => n !== a.legs))]} leg<they:s>` }; },
  sides: yes => { const s = oneOf(SHAPES10.filter(x => !yes || x.sides)); return { pic: s, who: 'it', yes, what: `${NUMBER[yes ? s.sides : oneOf([4, 3].filter(n => n !== s.sides))]} side<they:s>` }; },
};
// n cards, the kinds in turn, half of them true, no sentence about the same picture twice
const facts10 = (n, kinds) => { const seen = new Set(), yes = halfTrue(n); return shuffled(Array.from({ length: n }, (_, i) => { let x; do x = about[kinds[i % kinds.length]](yes[i]); while (seen.has(x.pic.image)); seen.add(x.pic.image); return x; })); };

// ─────────────────────────── A · He's got, She's got ───────────────────────────
const hairWords = () => {
  const pair = (a, b, x, y) => show({ pics: [friend(a)], x: hairOf(x) }, { pics: [friend(a), friend(b)], x: `${hairOf(x)}   ·   ?` }, { x: `${hairOf(x)}   ·   ${hairOf(y)}` });
  return [pair('Nina', 'Amy', 'long', 'short'), pair('Rosa', 'Lily', 'curly', 'straight'), pair('Jack', 'Ben', 'blond', 'brown'), ...shuffled(['brown', 'green', 'blue']).map((c, i) => flash([eyesOf(EYES.find(x => x.eyes === c && x.who === (i % 2 ? 'he' : 'she')))], `{<adj:${c}> eyes}`))];
};
const learnHas = () => {
  const ball = thing('ball'), rosa = friend('Rosa'), kim = friend('Kim');
  return [
    show({ pics: ['leo', ball], t: 'I|+do:’ve|got|noun:a ball.' }, { pics: [{ who: 'mia', thumb: '👉' }, 'leo', ball], t: 'he:He|?|got|noun:a ball' }, { t: 'he:He|do:has|got|noun:a ball.' }, { t: 'he:He|+do:’s|got|noun:a ball.' }),
    show({ pics: [rosa], t: 'she:She|?|got|noun:long hair' }, { t: gotTrain10('she', true, 'long hair') }, { pics: [kim], t: 'she:She|?|got|noun:long hair' }, { t: 'she:She|do:has|no:not|got|noun:long hair.' }, { t: gotTrain10('she', false, 'long hair') }, { t: gotTrain10('she', true, 'short hair') }),
    sheet({ pic: rosa, rows: [{ t: gotTrain10('she', true, 'long hair') }] }, { pic: friend('Ben'), rows: [{ t: gotTrain10('he', false, 'long hair') }] }),
  ];
};
// four friends with their things; the sentence fits only one of them
const whoIsIt = () => Array.from({ length: 8 }, (_, i) => {
  const things = some(THINGS10, 4), people = shuffled([...some(FRIENDS.filter(f => f.who === 'she'), 2), ...some(FRIENDS.filter(f => f.who === 'he'), 2)]).map((f, k) => ({ ...f, has: things[k] }));
  const t = people[i % 4], other = people.find(p => p !== t && p.who === t.who), k = t.hair.findIndex((h, j) => h !== other.hair[j]);
  const clue = k < 0 || i % 3 === 2 ? gotText(t.who, true, `a ${t.has.en}`) : i % 3 ? gotText(t.who, false, hairOf(other.hair[k])) : gotText(t.who, true, hairOf(t.hair[k]));
  return grid(`${clue}   Who <it:is it>? {<name:${t.en}.>}`, people.map(p => ({ word: p, with: p.has, tag: p.en })), people.indexOf(t), { row: 3.3 });
});
const gotOrNot10 = () => facts10(9, ['hair', 'eyes', 'hair']).map(({ pic, who, yes, what }) => quiz([pic], gotText(who, yes, what).replace(/^(.*got)/, '{$1}'), [`do:${capital(who)}’s got`, `no:${capital(who)} hasn’t got`], yes ? 0 : 1));
const OWN10 = BANK.topics.filter(t => t.grade === 1 && /clothes$/.test(t.name)).flatMap(t => t.words);
const leoAndMia = () => shuffled(['leo', 'mia'].flatMap(o => some(OWN10.filter(c => c.owner === o), 4))).map(c => { const who = c.owner === 'leo' ? 'he' : 'she'; return quiz([c.owner, c], `{${SUBJ10[who]}<do:’s> got} ${clothes10(c)}.`, ['he:He’s got', 'she:She’s got'], who === 'he' ? 0 : 1); });
const trainFacts = kinds => facts10(8, kinds).map(({ pic, who, yes, what }) => order([pic], gotTrain10(who, yes, what)));
const buildHas = () => { const t = shuffled(THINGS10); return shuffled([...facts10(6, ['hair', 'eyes']).map(({ pic, who, yes, what }) => order([pic], gotTrain10(who, yes, what))), ...some(FRIENDS, 2).map((f, i) => order([f, t[i]], gotTrain10(f.who, true, `a ${t[i].en}`)))]); };
// Thai has one word for have and has, and no 's: "She have got", "She got"
const mendFacts = (kinds, n = 9) => facts10(n, kinds).map(({ pic, who, yes, what }, i) => { const S = capital(who);
  if (!yes) return fix([pic], `${who}:${S}|[no:hasn’t/no:haven’t/no:don’t]|got|noun:${what}.`);
  return i % 2 ? fix([pic], `[${who}:${S}<do:’s>/${who}:${S}/${who}:${S}<do:’ve>]|got|noun:${what}.`) : fix([pic], `${who}:${S}|[+do:’s/+they:’re/+do:’ve]|got|noun:${what}.`); });
const myFriend10 = () => shuffled(FRIENDS).map(f => flash([{ word: f, tag: f.en }], `This <it:is> ${f.en}.\n${SUBJ10[f.who]}<do:’s> got {${hairOf(...f.hair)}}.`));

// ─────────────────────────── B · It's got four sides ───────────────────────────
const shapeWords = () => shuffled(SHAPES10).map(s => flash([s], `{<it:a> ${s.en}}`));
const learnIt = () => {
  const [square, triangle, circle] = ['square', 'triangle', 'circle'].map(en => SHAPES10.find(s => s.en === en)), [cat, bird, fish] = ['cat', 'bird', 'fish'].map(en => ANIMALS10.find(a => a.en === en));
  const four = 'four side<they:s>', legs = 'four leg<they:s>';
  return [
    show({ pics: [square], t: `it:It|?|got|noun:${four}` }, { t: `it:It|do:has|got|noun:${four}.` }, { t: gotTrain10('it', true, four) }, { pics: [triangle], t: `it:It|?|got|noun:${four}` }, { t: gotTrain10('it', false, four) }, { t: gotTrain10('it', true, 'three side<they:s>') }),
    show({ pics: [cat], t: gotTrain10('it', true, legs) }, { pics: [bird], t: `it:It|?|got|noun:${legs}` }, { t: gotTrain10('it', false, legs) }, { t: gotTrain10('it', true, 'two leg<they:s>') }, { pics: [fish], t: `it:It|?|got|noun:${legs}` }, { t: gotTrain10('it', false, legs) }),
    sheet({ pic: square, rows: [{ t: gotTrain10('it', true, four) }] }, { pic: circle, rows: [{ t: gotTrain10('it', false, four) }] }),
  ];
};
// a square, a diamond and a rectangle have all got four sides, so they never stand side by side
const SIDES10 = { square: 'four side<they:s>', diamond: 'four side<they:s>', triangle: 'three side<they:s>', rectangle: 'two long side<they:s> and two short side<they:s>' };
const NAMED10 = SHAPES10.filter(s => SIDES10[s.en]);
const whichShape = () => shuffled([...NAMED10, ...NAMED10]).map(s => {
  const others = SHAPES10.filter(o => o !== s && !(o.sides === 4 && s.sides === 4 && s.en !== 'rectangle')), options = shuffled([s, ...some(others, 2)]);
  return grid(`${gotText('it', true, SIDES10[s.en])}\n{<it:It’s> <it:a> <name:${s.en}>.}`, options, options.indexOf(s));
});
const whatsThis10 = () => shuffled(NAMED10).map(s => flash([s], `What<it:’s> this?   {<it:It’s> <it:a> <name:${s.en}>.}\n{${gotText('it', true, SIDES10[s.en])}}`));
const heSheIt10 = () => { const it = facts10(4, ['legs', 'sides']), they = facts10(6, ['hair', 'eyes']); return shuffled([...it, ...they]).map(({ pic, who, yes, what }) => quiz([pic], gotText(who, yes, what).replace(/^(<\w+:\w+>)/, '{$1}'), ['he:He', 'she:She', 'it:It'], ['he', 'she', 'it'].indexOf(who))); };
const yesNo10 = () => facts10(8, ['legs', 'sides', 'hair', 'eyes']).map(({ pic, who, yes, what }) => quiz([pic], `${gotText(who, true, what)}\n{${yes ? '<like:Yes!>' : `<no:No!>  ${gotText(who, false, what)}`}}`, ['like:👍 Yes!', 'no:👎 No!'], yes ? 0 : 1));

// flow: steps = every press opens the next bit · listen = hear → answer · class = 3, 2, 1, show! → answer · student = pick a student → answer
const ROUNDS = {
  A: [
    { title: 'Hair and eyes', flow: 'steps', make: hairWords, hint: 'Say it together · show it on your own hair' },
    { title: 'Learn', flow: 'steps', make: learnHas, learn: true, hint: 'I’ve got → He’s got, She’s got' },
    { title: 'Who is it?', flow: 'class', make: whoIsIt, hint: 'Read, then everybody shows 1, 2, 3 or 4 fingers' },
    { title: 'got or hasn’t got?', flow: 'class', make: gotOrNot10, hint: 'Look and say the whole sentence' },
    { title: 'Leo and Mia', flow: 'class', make: leoAndMia, hint: 'He or she? Look who it is' },
    { title: 'Build the train', flow: 'student', make: buildHas, hint: 'Click the words in order' },
    { title: 'Mend the train', flow: 'student', make: () => mendFacts(['hair', 'eyes']), hint: 'Which wagon is right?' },
    { title: 'My friend', flow: 'student', make: myFriend10, main: true, hint: 'Say it about the child in the picture, then about a real friend' },
  ],
  B: [
    { title: 'Shapes', flow: 'steps', make: shapeWords, hint: 'Say it together and draw it in the air' },
    { title: 'Learn', flow: 'steps', make: learnIt, learn: true, hint: 'Count the sides and the legs' },
    { title: 'Which shape?', flow: 'class', make: whichShape, hint: 'Read, then everybody shows 1, 2 or 3 fingers' },
    { title: 'What’s this?', flow: 'student', make: whatsThis10, hint: 'Count the sides, then say it' },
    { title: 'He, she or it?', flow: 'class', make: heSheIt10, hint: 'A boy, a girl or a thing?' },
    { title: 'Yes or no?', flow: 'class', make: yesNo10, hint: 'Everybody shows a thumb, then says it right' },
    { title: 'Build the train', flow: 'student', make: () => trainFacts(['legs', 'sides']), hint: 'Click the words in order' },
    { title: 'Mend the train', flow: 'student', make: () => mendFacts(['legs', 'sides'], 8), hint: 'Which wagon is right?' },
  ],
};
const PARTS = {
  A: { title: [['He', 'he'], ['’s', 'do'], [' got · ', 'plain'], ['She', 'she'], ['’s', 'do'], [' got', 'plain']], pages: 'pp. 50–51' },
  B: { title: [['It', 'it'], ['’s', 'do'], [' got · ', 'plain'], ['It', 'it'], [' hasn’t', 'no'], [' got', 'plain']], pages: 'pp. 52–53' },
};
const COVER = ['Rosa', 'Jack', 'Lily', 'Ben'].map(friend).concat([SHAPES10[0], SHAPES10[2]]);
startUnit();
