// Unit 15 (Grade 1, Grammar Friends 1 pp. 72–75): Let's … / Run! / Don't run! The engine is shared/grade-1-unit.js, the kinds of cards
// and the short way to write sentences are in shared/grade-1-kinds.js. What each round is for: docs/grade-1-units.md.

const BEACH = BANK.units.find(u => u.grade === 1 && u.number === 15).groups[0].words;
// what we can do together: verb + the rest; "with" = the thing that gives the idea
const IDEAS = [
  { verb: 'play', rest: 'football', with: 'football' }, { verb: 'make', rest: 'a sandcastle', with: 'bucket' }, { verb: 'find', rest: 'shells', with: 'shell' },
  { verb: 'have', rest: 'an ice lolly', with: 'ice lolly' }, { verb: 'go', rest: 'in a boat', with: 'boat' }, { verb: 'swim', rest: 'in the sea', with: 'sea' }, { verb: 'fly', rest: 'a kite', with: 'kite' },
].map(x => ({ ...x, all: `${x.verb} ${x.rest}` }));
const LETS = '<like:Let’s>', GOOD = 'That’s a good idea!';
const doing = (who, x) => act(who, x.all);
const both = x => [doing('leo', x), doing('mia', x)];

// ── signs ── a round sign; "no" has the red ring and the bar
const sign15 = (verb, ban, who = 'leo') => ({
  ratio: 1, verb, ban,
  scene: `<svg viewBox="0 0 600 600" aria-hidden="true"><circle cx="300" cy="300" r="262" fill="#fff" stroke="${ban ? '#d8452a' : '#2f9e44'}" stroke-width="${ban ? 46 : 26}"/><image href="../../${IMAGES}actions/${who}-${verb.replace(/ /g, '-')}.webp" x="104" y="104" width="392" height="392"/>${ban ? '<path d="M118 118l364 364" stroke="#d8452a" stroke-width="40" opacity=".85"/>' : ''}</svg>`,
});
// orders the class can really do in the classroom
const DO_IT = ['stand up', 'sit down', 'jump', 'dance', 'sing', 'run', 'swim', 'read', 'draw', 'write', 'look', 'wait'];
const SIGNS15 = ['run', 'swim', 'climb', 'play football', 'jump', 'sing', 'draw', 'sleep'];

// ─────────────────────────── A · Let's … ───────────────────────────
const beachWords = () => shuffled(BEACH).map(x => flash([x], x.en === 'sea' || x.en === 'beach' ? `{the ${x.en}}` : x.mass ? `{${x.en}}` : `{<it:${x.article}> ${x.en}}`));

const learnLets = () => {
  const [ball, castle, , lolly, boat] = IDEAS, one1 = x => [doing('leo', x)];
  return [
    show({ pics: one1(ball), t: 'noun:play football' }, { pics: both(ball), t: '?|noun:play football' }, { t: 'like:Let’s|noun:play football!' }, { t: ['like:Let’s|noun:play football!', 'That’s|noun:a good idea!'] }),
    show({ pics: both(castle), t: 'like:Let’s|noun:make a sandcastle!' }, { pics: both(boat), t: 'like:Let’s|noun:go in a boat!' }, { pics: both(lolly), t: 'like:Let’s|noun:have an ice lolly!' }, { t: ['like:Let’s|noun:have an ice lolly!', 'That’s|noun:a good idea!'] }),
    sheet({ pic: doing('mia', castle), rows: [{ t: 'like:Let’s|noun:make a sandcastle!' }] }, { pic: doing('leo', ball), rows: [{ t: 'like:Let’s|noun:play football!' }] }),
  ];
};

const listenLets = () => [...shuffled(IDEAS), oneOf(IDEAS)].map((x, i) => {
  const options = shuffled([x, ...some(IDEAS.filter(y => y !== x), 3)]);
  return grid(`{${LETS} ${x.all}!}`, options.map(y => doing(kids(i)[0], y)), options.indexOf(x), { heard: `Let’s ${x.all}!` });
});

const whichVerb = () => [...shuffled(IDEAS), oneOf(IDEAS)].map(x => {
  const words = shuffled([x, ...some(IDEAS.filter(y => y !== x), 2)]);
  return quiz(both(x), `${LETS} {${x.verb}} ${x.rest}!`, words.map(y => `plain:${y.verb}`), words.indexOf(x));
});

const buildLets = () => shuffled(IDEAS).map(x => order(both(x), `like:Let’s|noun:${x.verb}|noun:${x.rest}!`));
const ING = { play: 'playing', make: 'making', find: 'finding', have: 'having', go: 'going', swim: 'swimming', fly: 'flying' };
const mendLets = () => shuffled(IDEAS).map((x, i) => (i % 2
  ? fix(both(x), `[like:Let’s/like:Let/noun:We]|noun:${x.all}!`)
  : fix(both(x), `like:Let’s|[noun:${x.verb}/noun:to ${x.verb}/noun:${ING[x.verb]}]|noun:${x.rest}!`)));

// a thing gives the idea: a bucket → Let's make a sandcastle!
const ALSO = { sea: ['go'], boat: ['swim'], bucket: ['find'], shell: ['make'] }; // ideas that would fit this thing too: never offered as wrong
const ideaFor = () => shuffled(IDEAS).map(x => {
  const l = shuffled([x, ...some(IDEAS.filter(y => y !== x && !(ALSO[x.with] || []).includes(y.verb)), 2)]), w1 = thing(x.with);
  return quiz([w1], `{${LETS} ${x.all}!}`, l.map(y => `like:Let’s ${y.all}!`), l.indexOf(x), { small: true, after: both(x) });
});
const goodIdea = () => shuffled(IDEAS).map((x, i) => { const [a, b] = kids(i); return flash([a, { word: thing(x.with) }, { who: b, mirror: true }], `{${LETS} ${x.all}!}   {${GOOD}}`, { small: true }); });

// ─────────────────────────── B · Do it! Don't do it! ───────────────────────────
const doIt = () => shuffled(DO_IT).map((v, i) => flash([act(kids(i)[0], v)], `{${capital(v)}!}`, { heard: `${capital(v)}!`, pics: [{ big: '👂', frame: true }], after: [act(kids(i)[0], v)] }));

const learnDont = () => [
  show({ pics: [act('leo', 'run')], t: 'noun:Run!' }, { pics: [sign15('run', true)], t: '?|noun:run' }, { t: 'no:Don’t|noun:run!' }),
  show({ pics: [act('mia', 'swim')], t: 'noun:Swim!' }, { pics: [sign15('swim', true, 'mia')], t: '?|noun:swim' }, { t: 'no:Don’t|noun:swim!' }, { pics: [sign15('climb', true)], t: 'no:Don’t|noun:climb!' }, { pics: [sign15('climb', false)], t: 'noun:Climb!' }),
  sheet({ pic: sign15('run', false), rows: [{ t: 'noun:Run!' }] }, { pic: sign15('run', true), rows: [{ t: 'no:Don’t|noun:run!' }] }),
];

// "Jump!": everybody jumps. "Don't jump!": everybody stands still like a stone
const doOrFreeze = () => { const v = shuffled(['jump', 'dance', 'run', 'swim', 'sing', 'draw', 'climb', 'read', 'write', 'cook']); return halfTrue(10).map((yes, i) => {
  const text = yes ? `${capital(v[i])}!` : `<no:Don’t> ${v[i]}!`;
  return grid(`{${text}}`, [sign15(v[i], false, kids(i)[0]), sign15(v[i], true, kids(i)[0])], yes ? 0 : 1, { heard: bare(text) });
}); };

const whichSign = () => shuffled(SIGNS15).map(v => {
  const l = shuffled([v, ...some(SIGNS15.filter(x => x !== v), 3)]);
  return grid(`<no:Don’t> ${v}!`, l.map(x => sign15(x, true)), l.indexOf(v));
});

const SAY = [
  { pic: 'catch', x: 'Catch the ball!' }, { pic: 'find the ball', x: 'Find the ball!' }, { pic: 'run', x: 'Run!' }, { pic: 'wait', x: 'Wait!' },
  { pic: 'look', x: 'Look at the star!' }, { pic: 'read', x: 'Read the book!' }, { pic: 'draw', x: 'Draw a house!' }, { pic: 'fly a kite', x: 'Fly the kite!' },
];
const whatToSay = () => shuffled(SAY).map((s, i) => {
  const l = shuffled([s, ...some(SAY.filter(y => y !== s && !(s.x + y.x).match(/ball.*ball/)), 2)]);
  return quiz([act(kids(i)[0], s.pic)], `{${s.x}}`, l.map(y => `plain:${y.x}`), l.indexOf(s));
});

const buildDont = () => shuffled([
  [act('leo', 'catch'), 'Catch|noun:the|noun:ball!'], [act('mia', 'find the ball'), 'Find|noun:the|noun:ball!'], [act('leo', 'read'), 'Read|noun:the|noun:book!'],
  [sign15('run', true), 'no:Don’t|noun:run!'], [sign15('swim', true, 'mia'), 'no:Don’t|noun:swim|in the sea!'], [sign15('play football', true), 'no:Don’t|noun:play|noun:football!'],
  [sign15('draw', true, 'mia'), 'no:Don’t|noun:draw|in the book!'], [sign15('sit down', true), 'no:Don’t|noun:sit|noun:down!'],
]).map(([p, t]) => order([p], t));

const RUNNING = { run: 'running', swim: 'swimming', climb: 'climbing', jump: 'jumping', sing: 'singing', draw: 'drawing', sleep: 'sleeping' };
const mendDont = () => shuffled(Object.keys(RUNNING)).map((v, i) => fix([sign15(v, true, kids(i)[0])], i % 2 ? `no:Don’t|[noun:${v}/noun:${RUNNING[v]}/noun:to ${v}]!` : `[no:Don’t/no:No/no:Not]|noun:${v}!`));

const writeIt = () => shuffled(['run', 'swim', 'climb', 'jump', 'sing', 'draw', 'sleep', 'dance']).map((v, i) => flash([sign15(v, true, kids(i)[0])], `${capital(v)}!   →   {<no:Don’t> ${v}!}`));

// flow: steps = every press opens the next bit · listen = hear → answer · class = 3, 2, 1, show! → answer · student = pick a student → answer
const ROUNDS = {
  A: [
    { title: 'At the beach', icon: '🏖️', flow: 'steps', make: beachWords, hint: 'Say it together' },
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnLets, learn: true, hint: 'Two of us: Let’s … · take a friend’s hand' },
    { title: 'Listen!', icon: '👂', flow: 'listen', make: listenLets, hint: 'Listen, then everybody shows 1, 2, 3 or 4 fingers' },
    { title: 'Which word?', icon: '🔤', flow: 'class', make: whichVerb, hint: 'play, make, find …? · say the whole sentence' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildLets, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendLets, hint: 'Which wagon is right?' },
    { title: 'I’ve got an idea!', icon: '💡', flow: 'student', make: ideaFor, hint: 'Look at the thing · what can we do?' },
    { title: 'Good idea!', icon: '👫', flow: 'student', make: goodIdea, hint: 'One says the idea · the class answers' },
  ],
  B: [
    { title: 'Do it!', icon: '🤸', flow: 'listen', make: doIt, hint: 'Listen and do it · then look' },
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnDont, learn: true, hint: 'Red sign: Don’t … · cross your arms' },
    { title: 'Do it or freeze!', icon: '🧊', flow: 'listen', make: doOrFreeze, hint: 'Jump! = do it · Don’t jump! = stand still' },
    { title: 'Which sign?', icon: '🚫', flow: 'class', make: whichSign, hint: 'Everybody shows 1, 2, 3 or 4 fingers' },
    { title: 'What do you say?', icon: '🗣️', flow: 'student', make: whatToSay, hint: 'Look at the picture · choose the words' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildDont, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendDont, hint: 'Which wagon is right?' },
    { title: 'Write it', icon: '✏️', flow: 'class', make: writeIt, hint: 'Write the sign on your board, then look' },
  ],
};
const PARTS = {
  A: { title: [['Let’s', 'like'], [' play!', 'plain']], pages: 'pp. 72–73' },
  B: { title: [['Run! · ', 'plain'], ['Don’t', 'no'], [' run!', 'plain']], pages: 'pp. 74–75' },
};
const COVER = ['sandcastle', 'crab', 'boat', 'shell', 'ice lolly', 'bucket'].map(thing);
startUnit();
