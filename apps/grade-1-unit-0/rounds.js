// Starter (Grade 1, Grammar Friends 1 pp. 4–7): What's your name? · Who's this? · How are you? · How old are you? The engine is
// shared/grade-1-unit.js, the kinds of cards and the short way to write sentences are in shared/grade-1-kinds.js. What each round is
// for: docs/grade-1-units.md.

const FRIENDS0 = ['Lily', 'Rosa', 'Kim', 'Amy', 'Jack', 'Ben', 'Max', 'Nina'].map(thing);
const GROWN0 = ['mum', 'dad', 'grandma', 'grandpa'].map(thing);
const NAME0 = x => ({ leo: 'Leo', mia: 'Mia' }[x] || capital(x.en));
const word0 = x => KID[x] || x;
const CLASS0 = ['leo', 'mia', ...FRIENDS0];
const tagged0 = (x, tag = NAME0(x), more = {}) => ({ word: word0(x), tag, ...more });
const dark = x => ({ word: word0(x), cls: 'in-shadow' });
const FACE0 = { big: '🙂' };
const Q0 = {
  name: { ask: '<what:What><it:’s> <your:your> name?', train: 'what:What|+it:’s|your:your|noun:name?' },
  who: { ask: '<what:Who><it:’s> this?', train: 'what:Who|+it:’s|this?' },
  how: { ask: '<what:How> <they:are> you?', train: 'what:How|they:are|you?' },
  old: { ask: '<what:How> <adj:old> <they:are> you?', train: 'what:How|adj:old|they:are|you?' },
};
const A0 = {
  name: { say: x => `<my:My> name<it:’s> ${NAME0(x)}.`, train: x => `my:My|noun:name|+it:’s|${NAME0(x)}.` },
  who: { say: x => `This <it:is> ${NAME0(x)}.`, train: x => `This|it:is|${NAME0(x)}.` },
  how: { say: () => 'I<it:’m> fine, thank you.', train: () => 'I|+it:’m|like:fine,|thank you.' },
  old: { say: n => `I<it:’m> <adj:${NUMBER[n]}>.`, train: n => `I|+it:’m|adj:${NUMBER[n]}.` },
};
// the picture says which question it is: a name badge, a shadow, a face, a cake
const sign0 = (kind, x) => ({ name: () => tagged0(x, '?'), who: () => dark(x), how: () => FACE0, old: () => cake(x) }[kind]());
const answer0 = (kind, x) => ({ name: () => tagged0(x), who: () => tagged0(x), how: () => FACE0, old: () => cake(x) }[kind]());

// a birthday cake with n candles
function cake(n) {
  const gap0 = Math.min(66, 430 / Math.max(n, 1)), x = i => 400 + (i - (n - 1) / 2) * gap0, y = i => 226 + 12 * (1 - ((x(i) - 400) / 215) ** 2);
  const candle = i => `<g transform="translate(${x(i)} ${y(i)})"><rect x="-9" y="-92" width="18" height="92" rx="5" fill="${['#d8452a', '#2f9e44', '#2458a8', '#e08a1e'][i % 4]}"/><path d="M-9 -66l18 -12v14l-18 12zM-9 -34l18 -12v14l-18 12z" fill="#fff" opacity=".6"/><path d="M0 -92v-10" stroke="#5a4632" stroke-width="4"/><path d="M0 -142q22 26 0 42q-22 -16 0 -42z" fill="#f2b431"/><path d="M0 -122q10 12 0 20q-10 -8 0 -20z" fill="#e2622c"/></g>`;
  return scene([put('things/cake.webp', 400, 520, 330), ...Array.from({ length: n }, (_, i) => candle(i))], { w: 800, h: 540 });
}

// ─────────────────────────── A · What? Who? How? ───────────────────────────
const hello = () => ['leo', 'mia', ...shuffled(FRIENDS0).slice(0, 6)].map(x => flash([tagged0(x)], `Hello. {${A0.name.say(x)}}`));

const learnWhat = () => {
  const rosa = thing('Rosa'), ben = thing('Ben'), leo = 'leo', ask = { who: leo, thumb: '❓' };
  return [
    show({ pics: ['leo', tagged0(rosa, '?')], t: ['?|+it:’s|your:your|noun:name', ''] }, { pics: [ask, tagged0(rosa, '?')], t: [Q0.name.train, ''] }, { pics: [ask, tagged0(rosa)], t: [Q0.name.train, A0.name.train(rosa)] },
      { pics: [ask, tagged0(ben, '?')], t: [Q0.name.train, ''] }, { pics: [ask, tagged0(ben)], t: [Q0.name.train, 'my:My|noun:name|+it:’s|?'] }, { t: [Q0.name.train, A0.name.train(ben)] }),
    show({ pics: ['leo', dark('mia')], t: ['?|+it:’s|this', ''] }, { pics: [ask, dark('mia')], t: [Q0.who.train, ''] }, { pics: [ask, tagged0('mia')], t: [Q0.who.train, A0.who.train('mia')] },
      { pics: [ask, dark(thing('grandpa'))], t: [Q0.who.train, ''] }, { pics: [ask, tagged0(thing('grandpa'))], t: [Q0.who.train, 'This|it:is|?'] }, { t: [Q0.who.train, A0.who.train(thing('grandpa'))] }),
    show({ pics: ['leo', 'mia'], t: ['?|they:are|you', ''] }, { pics: [ask, 'mia'], t: [Q0.how.train, ''] }, { pics: [ask, { who: 'mia', yes: true }], t: [Q0.how.train, A0.how.train()] }),
    sheet({ pic: tagged0(rosa, '?'), rows: [{ t: Q0.name.train }, { t: 'my:My|noun:name|+it:’s|Rosa.' }] }, { pic: dark('mia'), rows: [{ t: Q0.who.train }, { t: 'This|it:is|Mia.' }] }, { pic: FACE0, rows: [{ t: Q0.how.train }, { t: 'I|+it:’m|like:fine.' }] }),
  ];
};
const KINDS0 = ['name', 'who', 'how'];
const kinds0 = n => { const people = shuffled([...CLASS0, ...GROWN0]); return shuffled(Array.from({ length: n }, (_, i) => ({ kind: KINDS0[i % 3], x: people[i % people.length] })).map(o => (o.kind === 'name' && GROWN0.includes(o.x) ? { ...o, x: oneOf(CLASS0) } : o))); };
const whatWhoHow = () => kinds0(9).map(({ kind, x }) => quiz([sign0(kind, x)], Q0[kind].ask.replace(/^<what:(\w+)>/, '{<what:$1>}'), ['what:What', 'what:Who', 'what:How'], KINDS0.indexOf(kind)));
const findAnswer0 = () => kinds0(9).map(({ kind, x }) => {
  const y = oneOf(CLASS0.filter(c => c !== x)), all = { name: A0.name.say(kind === 'name' ? x : y), who: A0.who.say(kind === 'who' ? x : y), how: A0.how.say() };
  const { options, answer } = shuffleOptions(KINDS0.map(k => bare(all[k])), KINDS0.indexOf(kind));
  return quiz([sign0(kind, x)], `${Q0[kind].ask}\n{${all[kind]}}`, options, answer, { small: true, after: [answer0(kind, x)] });
});
const listenNames = () => { const people = shuffled(CLASS0); return Array.from({ length: 8 }, (_, i) => {
  const x = people[i], options = shuffled([x, ...some(CLASS0.filter(y => y !== x), 3)]), text = i % 2 ? A0.who.say(x) : `Hello. ${A0.name.say(x)}`;
  return grid(`{${text}}`, options.map(o => tagged0(o)), options.indexOf(x), { heard: bare(text) });
}); };
const whoIsThis = () => shuffled([...some(FRIENDS0, 4), 'leo', 'mia', ...some(GROWN0, 3)]).map(x => peek(tagged0(x, '?'), `${Q0.who.ask}\n{${A0.who.say(x)}}`, 'shadow', { whole: tagged0(x) }));
const build0 = () => kinds0(9).map(({ kind, x }, i) => (i % 3 === 2 && kind !== 'how' ? order([answer0(kind, x)], A0[kind].train(x), { text: Q0[kind].ask }) : order([sign0(kind, x)], Q0[kind].train)));
const mend0 = () => kinds0(9).map(({ kind, x }, i) => {
  if (kind === 'name') return i % 2 ? fix([sign0('name', x)], '[what:What/what:Who/what:How]|+it:’s|your:your|noun:name?') : fix([answer0('name', x)], `[my:My/your:Your/I]|noun:name|+it:’s|${NAME0(x)}.`, { text: Q0.name.ask });
  if (kind === 'who') return i % 2 ? fix([sign0('who', x)], '[what:Who/what:What/what:How]|+it:’s|this?') : fix([answer0('who', x)], `This|[it:is/they:are]|${NAME0(x)}.`, { text: Q0.who.ask });
  return i % 2 ? fix([FACE0], '[what:How/what:Who/what:What]|they:are|you?') : fix([FACE0], 'I|[+it:’m/+it:’s]|like:fine,|thank you.', { text: Q0.how.ask });
});
const sayHello = () => sheet({ pic: { big: '👋', frame: true }, rows: [{ t: 'Hello.' }, { t: Q0.name.train }, { t: 'my:My|noun:name|+it:’s|…' }, { t: Q0.how.train }, { t: 'I|+it:’m|like:fine,|thank you.' }] });
const meet = () => { const l = shuffled(FRIENDS0); return [...[0, 1, 2].map(i => { const [a, b, c] = l.slice(i * 2, i * 2 + 3).map(x => x || l[0]);
  return chat([{ word: c, tag: NAME0(c) }], [{ who: a, x: `Hello. {<what:What><it:’s>} <your:your> name?` }, { who: b, x: `<my:My> name<it:’s> {${NAME0(b)}}. {<what:How>} <they:are> you?` }, { who: a, x: `I<it:’m> {fine}, thank you. {<what:Who><it:’s>} this?` }, { who: b, x: `This <it:is> {${NAME0(c)}}.` }]); }), sayHello()]; };

// ─────────────────────────── B · How old are you? ───────────────────────────
const candles = () => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => flash([cake(n)], `{<adj:${NUMBER[n]}>}`));
const learnOld = () => {
  const ask = { who: 'leo', thumb: '❓' }, lily = thing('Lily'), max = thing('Max');
  return [
    show({ pics: ['leo', lily, cake(0)], t: ['what:How|?|they:are|you', ''] }, { pics: [ask, lily, cake(0)], t: [Q0.old.train, ''] }, { pics: [ask, lily, cake(6)], t: [Q0.old.train, 'I|+it:’m|?'] }, { t: [Q0.old.train, A0.old.train(6)] },
      { pics: [ask, max, cake(4)], t: [Q0.old.train, 'I|+it:’m|?'] }, { t: [Q0.old.train, A0.old.train(4)] }),
    // two questions that look alike
    show({ pics: [ask, { who: 'mia', yes: true }], t: [Q0.how.train, ''] }, { t: [Q0.how.train, A0.how.train()] }, { pics: [ask, 'mia', cake(7)], t: ['what:How|?|they:are|you', ''] }, { t: [Q0.old.train, ''] }, { t: [Q0.old.train, A0.old.train(7)] }),
    sheet({ pic: FACE0, rows: [{ t: Q0.how.train }, { t: A0.how.train() }] }, { pic: cake(6), rows: [{ t: Q0.old.train }, { t: A0.old.train(6) }] }),
  ];
};
const ages = n => shuffled([2, 3, 4, 5, 6, 7, 8, 9, 10, 1]).slice(0, n);
const howOld = () => ages(9).map((n, i) => {
  const near = shuffled([n - 2, n - 1, n + 1, n + 2].filter(k => k > 0 && k <= 10)).slice(0, 2), { options, answer } = shuffleOptions([n, ...near].map(k => `adj:${NUMBER[k]}`));
  return quiz([FRIENDS0[i % 8], cake(n)], `${Q0.old.ask}   I<it:’m> {<adj:${NUMBER[n]}>}.`, options, answer);
});
const listenOld = () => ages(8).map(n => { const options = shuffled([n, ...some([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(k => Math.abs(k - n) > 1), 3)]);
  return grid(`{${A0.old.say(n)}}`, options.map(cake), options.indexOf(n), { heard: bare(A0.old.say(n)) }); });
const howOrOld = () => { const l = shuffled(CLASS0); return halfTrue(8).map((old, i) => { const n = ages(1)[0];
  return quiz(old ? [l[i], cake(n)] : [l[i], FACE0], old ? `{<what:How> <adj:old>} <they:are> you?   ${A0.old.say(n)}` : `{<what:How>} <they:are> you?   ${A0.how.say()}`, ['what:How', '<what:How> <adj:old>'], old ? 1 : 0); }); };
const buildOld = () => ages(8).map((n, i) => (i % 2 ? order([FRIENDS0[i], cake(n)], A0.old.train(n), { text: Q0.old.ask }) : order([FRIENDS0[i], cake(n)], Q0.old.train)));
const mendOld = () => ages(9).map((n, i) => [
  () => fix([FRIENDS0[i % 8], cake(n)], '[what:How/what:What/what:Who]|adj:old|they:are|you?'),
  () => fix([FRIENDS0[i % 8], cake(n)], `I|[+it:’m/+it:’s/+they:’re]|adj:${NUMBER[n]}.`, { text: Q0.old.ask }),
  () => fix([FRIENDS0[i % 8], cake(n)], 'what:How|adj:old|[they:are/it:is]|you?'),
][i % 3]());
const writeOld = () => ages(8).map((n, i) => flash([FRIENDS0[i], cake(n)], `${Q0.old.ask}   {${A0.old.say(n)}}`));
const aboutMe0 = () => [sheet({ pic: tagged0('leo', '?'), rows: [{ t: Q0.name.train }, { t: 'my:My|noun:name|+it:’s|…' }] }, { pic: cake(6), rows: [{ t: Q0.old.train }, { t: 'I|+it:’m|…' }] })];

// flow: steps = every press opens the next bit · listen = hear → answer · class = 3, 2, 1, show! → answer · student = pick a student → answer
const ROUNDS = {
  A: [
    { title: 'Hello!', icon: '👋', flow: 'steps', make: hello, hint: 'Wave and say it together' },
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnWhat, learn: true, hint: 'What: a name · Who: a person · How: a face' },
    { title: 'What, Who, How?', icon: '❓', flow: 'class', make: whatWhoHow, hint: 'Look at the picture · which word is first?' },
    { title: 'Find the answer', icon: '💬', flow: 'class', make: findAnswer0, hint: 'Read the question, find the answer' },
    { title: 'Listen!', icon: '👂', flow: 'listen', make: listenNames, hint: 'Listen, then show 1, 2, 3 or 4 fingers' },
    { title: 'Who’s this?', icon: '👤', flow: 'class', make: whoIsThis, hint: 'Look at the shadow and say who it is' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: build0, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mend0, hint: 'Which wagon is right?' },
    { title: 'Two friends talk', icon: '🗣️', flow: 'steps', make: meet, hint: 'Read it in pairs · then walk and talk to three friends' },
  ],
  B: [
    { title: 'Numbers', icon: '🕯️', flow: 'steps', make: candles, hint: 'Count the candles together' },
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnOld, learn: true, hint: 'How: a face · How old: a birthday cake' },
    { title: 'How old?', icon: '🎂', flow: 'class', make: howOld, hint: 'Count the candles, show the fingers' },
    { title: 'Listen!', icon: '👂', flow: 'listen', make: listenOld, hint: 'Listen, then show 1, 2, 3 or 4 fingers' },
    { title: 'How or How old?', icon: '🙂', flow: 'class', make: howOrOld, hint: 'A face or a cake? · read the answer too' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildOld, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendOld, hint: 'Which wagon is right?' },
    { title: 'Write it', icon: '✏️', flow: 'class', make: writeOld, hint: 'Write the answer on your board, then look' },
    { title: 'Ask a friend', icon: '🙋', flow: 'steps', make: aboutMe0, hint: 'Ask a friend, then answer' },
  ],
};
const PARTS = {
  A: { title: [['What', 'what'], [' · ', 'plain'], ['Who', 'what'], [' · ', 'plain'], ['How', 'what'], ['?', 'plain']], pages: 'pp. 4–5' },
  B: { title: [['How ', 'what'], ['old', 'adj'], [' are', 'they'], [' you?', 'plain']], pages: 'pp. 6–7' },
};
const COVER = [thing('Rosa'), thing('Ben'), picture('cake', 'things/cake.webp'), thing('teddy'), thing('Lily'), thing('ball')];
startUnit();
