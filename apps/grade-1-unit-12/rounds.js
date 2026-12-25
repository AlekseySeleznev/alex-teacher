// Unit 12 (Grade 1): what each round shows. The engine is shared/grade-1-unit.js, this unit's own kinds of cards are in kinds.js,
// words and pictures come from bank/grade-1/. What each round is for: docs/grade-1-unit-12.md.

const MEAL = [...groupOf(12, 'Food'), ...groupOf(12, 'Drinks')];
const LUNCH = groupOf(9, 'My lunch box').filter(f => ['tomato', 'apple', 'orange', 'banana', 'egg', 'biscuit', 'pear'].includes(f.en));
const BUDDIES = groupOf(10, 'Friends');
const food = en => [...MEAL, ...LUNCH].find(f => f.en === en);
const countOf = f => (f.mass ? 1 : 3);
// food under a lid: nobody knows yet what it is, so the question is "What …?"
const DISH = { en: 'dish', mass: true, svg: `<svg viewBox="0 0 400 300" aria-hidden="true"><g stroke="#4a2a1c" stroke-width="5" stroke-linejoin="round">
  <ellipse cx="200" cy="250" rx="186" ry="30" fill="#fdf6e6"/><path d="M48 240C48 130 116 70 200 70s152 60 152 170c-60 20-244 20-304 0z" fill="#e9b52b"/>
  <path d="M84 226c2-76 40-118 84-130" fill="none" stroke="#fdf0d2" stroke-width="12" stroke-linecap="round"/><circle cx="200" cy="52" r="20" fill="#e4432b"/></g>
  <text x="206" y="222" text-anchor="middle" font-family="Arial Rounded MT Bold, Nunito, sans-serif" font-weight="900" font-size="130" fill="#b5277a">?</text></svg>` };
// half of the list "yes", in any order
const halfYes = list => shuffled(list.map((_, i) => i % 2 === 0));
const LEO_MIA = i => (i % 2 ? ['mia', 'leo'] : ['leo', 'mia']);

// ── the sentences of this unit ──
const DO_LIKE = [['Do', 'do'], [' you ', 'plain'], ['like', 'like']];
const WHAT_LIKE = [['What', 'what'], [' do', 'do'], [' you ', 'plain'], ['like', 'like']];
const MARK = say('?', 'do');
const YES = [['Yes', 'like'], [', I ', 'plain'], ['do', 'do'], ['.', 'plain']];
const NO = [['No', 'no'], [', I ', 'plain'], ['don’t', 'no'], ['.', 'plain']];
const answerBits = yes => (yes ? YES : NO);
const likeBits = (f, yes = true) => [...(yes ? LIKE : DONT), [' ', 'plain'], ...manyBits(f), ['.', 'plain']];
const askBits = f => [...DO_LIKE, [' ', 'plain'], ...manyBits(f), ['?', 'do']];
const whatBits = [...WHAT_LIKE, ['?', 'do']];
const textOf = bits => bits.map(b => b[0]).join('');
const askText = f => textOf(askBits(f));
const answerText = yes => textOf(answerBits(yes));

// ── and their trains ──
const Do = w('Do', 'do'), you = w('you'), What = w('What', 'what'), smallDo = w('do', 'do');
const askTrain = (f, hidden) => [hidden ? W.hole : Do, you, W.like, f ? nounWagon(f) : W.hole];
const whatTrain = hidden => [hidden ? W.hole : What, smallDo, you, W.like];
const shortTrain = (yes, hidden) => [yes ? w('Yes,', 'like') : w('No,', 'no'), W.I, hidden ? W.hole : yes ? smallDo : W.dont];

const sheetSpeech = c => c.columns.flatMap(x => x.rows).filter((_, i) => c.opened.has(i)).map(r => trainText(r.train, r.end));
const duoSpeech = c => { const f = c.frames[c.opened.size]; return [trainText(f.q, f.end ?? '?'), trainText(f.a)].filter(Boolean); };

// ─────────────────────────── A · Do you like …? ───────────────────────────

// 1 · Food: rice (one word, no -s) or a carrot → carrots
const foods = () => shuffled([...MEAL, ...['tomato', 'apple', 'banana', 'orange'].map(food)]).map(f => (f.mass
  ? { kind: 'words', word: f, n: 1, lines: () => [[gap(f.en)]], speech: c => (c.opened.size ? f.en : '') }
  : { kind: 'words', word: f, n: 3,
      lines: c => [[gap(oneBits(f)), ...(c.opened.has(1) ? ['   →   ', gapAt(2, manyBits(f))] : [])]],
      speech: c => (c.opened.has(2) ? many(f) : c.opened.has(0) ? one(f) : '') }));

// 2 · s or no s?: 1, 2, 3 carrots take -s; rice cannot be counted. First two cards that show it, then the class decides.
// Fish, yogurt and ice cream are not asked here: they can be counted, so the rule would not help.
const sOrNoS = () => {
  const c = food('carrot'), r = food('rice');
  const f = (word, count, train) => ({ who: 'leo', yes: true, word, count, train, nums: true });
  const S = w('s', 'they', { part: true }), HOLE = w('?', 'hole', { part: true });
  const learn = [
    { kind: 'learn', flow: 'steps', frames: [
      f(c, 1, [w(oneBits(c), 'noun')]),
      f(c, 3, [w('carrot', 'noun'), HOLE]),
      f(c, 3, [w('carrot', 'noun'), S]),
      f(c, 3, likeTrain(c, true)),
    ] },
    { kind: 'learn', flow: 'steps', frames: [
      f(r, 1, null),
      f(r, 1, [w('rice', 'noun'), HOLE]),
      f(r, 1, [w('rice', 'noun')]),
      f(r, 1, likeTrain(r, true)),
    ] },
  ];
  const list = shuffled([...some(LUNCH.filter(x => !x.plural), 4), ...some(['milk', 'bread', 'meat', 'juice', 'rice'].map(food), 4)]);
  return [...learn, ...list.map(x => ({
    kind: 'choose', word: x, count: countOf(x), nums: true, n: 1, options: ['s', 'none'], answer: x.mass ? 'none' : 's',
    choices: { s: { colour: 'they', words: 's', thumb: '🖐️' }, none: { colour: 'plain', words: 'no s', thumb: '✊' } },
    lines: () => [[say(LIKE), ' ', say(x.en), gap(x.mass ? '' : 's', 'they'), '.']],
  }))];
};

// 3 · Learn: from "I like fish" to "Do you like fish?". The finger points at the other child: I → you; the blue wagon Do comes to the front;
// the same blue "do" comes back in the answer.
const learnDo = () => {
  const fish = food('fish'), carrot = food('carrot');
  const talk = (from, to, frames) => ({ kind: 'duo', speech: duoSpeech, frames: frames.map(f => ({ from, to, count: countOf(f.word), ...f })) });
  return [
    talk('leo', 'mia', [
      { word: fish },
      { word: fish, q: likeTrain(fish, true), end: '.', self: true },
      { word: fish, q: askTrain(fish, true) },               // Leo points at Mia: what is missing?
      { word: fish, q: askTrain(fish) },
      { word: fish, q: askTrain(fish), a: shortTrain(true), yes: true },
      { word: fish, q: askTrain(fish), a: shortTrain(false), yes: false },
    ]),
    talk('mia', 'leo', [
      { word: carrot, q: askTrain(carrot, true) },
      { word: carrot, q: askTrain(carrot) },
      { word: carrot, q: askTrain(carrot), a: shortTrain(true, true), yes: true },
      { word: carrot, q: askTrain(carrot), a: shortTrain(true), yes: true },
      { word: carrot, q: askTrain(carrot), a: shortTrain(false, true), yes: false },
      { word: carrot, q: askTrain(carrot), a: shortTrain(false), yes: false },
    ]),
    // only the last wagon changes
    talk('leo', 'mia', [['rice', true], ['milk', false], ['tomato', true], ['bread', false]].flatMap(([en, yes]) => {
      const f = food(en);
      return [{ word: f, q: askTrain(f) }, { word: f, q: askTrain(f), a: shortTrain(yes), yes }];
    })),
    // stays on the screen while the class writes in the book
    { kind: 'sheet', n: 3, speech: sheetSpeech, columns: [{ word: fish, count: 1, rows: [
      { train: askTrain(fish), end: '?' }, { train: shortTrain(true), yes: true }, { train: shortTrain(false), yes: false }] }] },
  ];
};

// 4 · Listen!: a question and its answer are only heard; four pictures, everybody shows 1–4 fingers
const listenAsk = () => {
  const list = shuffled([...MEAL, ...some(LUNCH, 3)]);
  return Array.from({ length: 8 }, (_, i) => {
    const pair = [list[i], list[(i + 1 + Math.floor(Math.random() * 4)) % list.length]];
    const options = shuffled(pair.flatMap(f => [true, false].map(yes => ({ word: f, count: countOf(f), yes }))));
    const answer = Math.floor(Math.random() * 4), { word, yes } = options[answer];
    return { kind: 'which', riddle: false, options, answer, n: 1, heard: [askText(word), answerText(yes)],
      lines: () => [[gap(askBits(word)), '   ', { ...gap(answerBits(yes)), i: 0 }]], small: true };
  });
};

// 5 · Yes or no?: the face tells, the class says it (book tasks 3 and 4)
const SHORT = { yes: { colour: 'like', words: 'Yes, I do.' }, nope: { colour: 'no', words: 'No, I don’t.' } };
const yesOrNo = () => {
  const list = shuffled([...some(MEAL, 6), ...some(LUNCH, 2)]), yes = halfYes(list);
  return list.map((f, i) => ({
    kind: 'choose', word: f, count: countOf(f), who: LEO_MIA(i)[1], yes: yes[i], n: 1,
    options: ['yes', 'nope'], answer: yes[i] ? 'yes' : 'nope', choices: SHORT,
    lines: () => [[say(askBits(f))], [gap(answerBits(yes[i]))]],
    speech: c => (c.opened.size ? [askText(f), answerText(yes[i])] : askText(f)),
  }));
};

// 6 · Build the question (book tasks 1 and 2); after every second question comes its answer
const builder = (train, end, more) => ({ kind: 'build', train, loose: mixed(train), n: train.length, end, speech: () => trainText(train, end), ...more });
const buildAsk = () => some([...MEAL, ...LUNCH], 6).flatMap((f, i) => {
  const [from, to] = LEO_MIA(i), yes = i % 4 === 1, look = { word: f, count: countOf(f) };
  return [
    builder(askTrain(f), '?', { ...look, who: from, asks: true }),
    ...(i % 2 ? [builder(shortTrain(yes), '.', { ...look, who: to, yes, lines: () => [[say(askBits(f))]] })] : []),
  ];
});

// 7 · Mend the train: the wagons children who speak Thai lose or swap most easily. Thai has no "do" in a question, and "yes" is the verb
// said again, so "Yes, I like" comes by itself; "have" comes from Unit 9 (Have you got …? Yes, I have).
const mendAsk = () => {
  const list = some([...MEAL, ...LUNCH], 8), plural = some([food('carrot'), ...LUNCH], 2);
  const q = (f, i, wrong) => ({ who: LEO_MIA(i)[0], asks: true, word: f, before: [], after: [you, W.like, nounWagon(f)], options: [Do, w(wrong, 'do')], end: '?' });
  const a = (f, i, yes, wrong) => ({ who: LEO_MIA(i)[0], yes, word: f, before: shortTrain(yes).slice(0, 2), after: [], options: [yes ? smallDo : W.dont, wrong], end: '.', asked1: f });
  const s = (f, i) => ({ who: LEO_MIA(i)[0], asks: true, word: f, before: [Do, you, W.like], after: [], options: [nounWagon(f), w(f.en, 'noun')], end: '?' });
  return shuffled([
    q(list[0], 0, 'Are'), q(list[1], 1, 'Have'), q(list[2], 0, 'Are'),
    a(list[3], 1, true, W.like), a(list[4], 0, true, W.like), a(list[5], 1, true, w('have', 'do')),
    a(list[6], 0, false, w('haven’t', 'no')), a(list[7], 1, false, w('haven’t', 'no')),
    s(plural[0], 0), s(plural[1], 1),
  ]).map(x => {
    const order = shuffled([0, 1]);
    const full = trainText([...x.before, x.options[0], ...x.after], x.end);
    return { kind: 'mend', ...x, count: countOf(x.word), options: order.map(k => x.options[k]), answer: order.indexOf(0), n: 1,
      lines: x.asked1 ? () => [[say(askBits(x.word))]] : undefined,
      speech: c => (c.opened.size ? (x.asked1 ? [askText(x.word), full] : full) : x.asked1 ? askText(x.word) : '') };
  });
};

// 8 · Ask a friend: one student asks, another gives a true answer, and then asks the next one. The numbers stay beside the faces.
const askFriend = () => {
  lastSpeaker = null;
  return some([...MEAL, ...LUNCH], 10).map(f => ({
    kind: 'ask', word: f, count: countOf(f), n: 1, free: true, choice: null, votes: { like: [], no: [] },
    lines: c => [
      [badge(c.asker), '  ', say(DO_LIKE), ' ', gap(manyBits(f)), MARK],
      [badge(c.student), '  ', gapAt(0, answerBits(c.choice !== 'no'))],
    ],
    speech: c => (c.opened.size ? [askText(f), answerText(c.choice !== 'no')] : ''),
  }));
};

// ─────────────────────────── B · What do you like? ───────────────────────────

// 1 · Learn: carrots? No. Fish? No. Then a lid is on the dish: the food at the end is not known, so What comes to the front.
const learnWhat = () => {
  const c = food('carrot'), fish = food('fish'), y = food('yogurt'), b = food('banana'), e = food('egg');
  const talk = (from, to, frames) => ({ kind: 'duo', speech: duoSpeech, frames: frames.map(f => ({ from, to, count: countOf(f.word), ...f })) });
  return [
    talk('leo', 'mia', [
      { word: c, q: askTrain(c) },
      { word: c, q: askTrain(c), a: shortTrain(false), yes: false },
      { word: fish, q: askTrain(fish) },
      { word: fish, q: askTrain(fish), a: shortTrain(false), yes: false },
      { word: DISH, q: askTrain(null), end: '' },
      { word: DISH, q: whatTrain() },
      { word: y, q: whatTrain(), a: likeTrain(y, true), yes: true },
    ]),
    talk('mia', 'leo', [
      { word: DISH, q: whatTrain(true) },
      { word: DISH, q: whatTrain() },
      { word: b, q: whatTrain(), a: likeTrain(b, true), yes: true },
      { word: e, q: whatTrain(), a: likeTrain(e, false), yes: false },
    ]),
    // the two questions side by side: a thumb is enough for one, the other needs a food
    { kind: 'sheet', n: 4, speech: sheetSpeech, columns: [
      { word: fish, count: 1, rows: [{ train: askTrain(fish), end: '?' }, { train: shortTrain(true), yes: true }] },
      { word: DISH, count: 1, rows: [{ train: whatTrain(), end: '?' }, { train: likeTrain(y, true), pic: y }] },
    ] },
  ];
};

// 2 · Find the answer: Yes / No, or a food? Everybody shows a thumb or a plate
const findAnswer = () => {
  const list = some([...MEAL, ...LUNCH], 8), what = halfYes(list), yes = shuffled(list.map((_, i) => i % 4 !== 0));
  return list.map((f, i) => {
    const other = oneOf([...MEAL, ...LUNCH].filter(x => x !== f));
    const short = answerText(yes[i]), long = `I like ${many(what[i] ? f : other)}.`;
    const right = what[i] ? likeBits(f) : answerBits(yes[i]);
    return { kind: 'choose', n: 1, who: LEO_MIA(i)[1], yes: what[i] || yes[i], options: ['short', 'long'], answer: what[i] ? 'long' : 'short',
      ...(what[i] ? { word: DISH, count: 1, reveals: { word: f, count: countOf(f) } } : { word: f, count: countOf(f) }),
      choices: { short: { colour: yes[i] ? 'like' : 'no', words: short, thumb: yes[i] ? '👍' : '👎' }, long: { colour: 'plain', words: long, thumb: '🤲' } },
      lines: () => [[say(what[i] ? whatBits : askBits(f))], [gap(right)]],
      speech: c => { const q = what[i] ? textOf(whatBits) : askText(f); return c.opened.size ? [q, textOf(right)] : q; } };
  });
};

// 3 · Find the question: the answer is there; which question was it?
const findQuestion = () => {
  const list = some([...MEAL, ...LUNCH], 8), what = halfYes(list), yes = shuffled(list.map((_, i) => i % 4 !== 0));
  return list.map((f, i) => {
    const other = oneOf([...MEAL, ...LUNCH].filter(x => x !== f));
    const right = what[i] ? whatBits : askBits(f), answer = what[i] ? likeBits(f) : answerBits(yes[i]);
    return { kind: 'choose', n: 1, who: LEO_MIA(i)[1], yes: what[i] || yes[i], word: f, count: countOf(f), long: true,
      options: shuffled(['what', 'ask']), answer: what[i] ? 'what' : 'ask',
      choices: { what: { colour: 'what', words: textOf(whatBits) }, ask: { colour: 'do', words: askText(what[i] ? other : f) } },
      lines: () => [[gap(right)], [say(answer)]],
      speech: c => (c.opened.size ? [textOf(right), textOf(answer)] : textOf(answer)) };
  });
};

// 4 · Build the train: all four sentences of the unit together (book task 5)
const buildAll = () => {
  const list = some([...MEAL, ...LUNCH], 8);
  return shuffled(['what', 'what', 'what', 'ask', 'ask', 'like', 'like', 'no']).map((kind, i) => {
    const f = list[i], look = { word: f, count: countOf(f), who: LEO_MIA(i)[0] };
    if (kind === 'what') return builder(whatTrain(), '?', { ...look, word: DISH, count: 1, asks: true });
    if (kind === 'ask') return builder(askTrain(f), '?', { ...look, asks: true });
    return builder(likeTrain(f, kind === 'like'), '.', { ...look, yes: kind === 'like' });
  });
};

// 5 · Look and talk: a table and a dialogue of four lines (book task 6). In every table two children like the same food,
// so one dialogue ends with "Yes, I do" and the other with "No, I don't".
const lookAndTalk = () => [0, 1, 2].flatMap(() => {
  const people = shuffled([...some(BUDDIES.filter(b => b.who === 'she'), 2), ...some(BUDDIES.filter(b => b.who === 'he'), 2)]);
  const cols = some([...MEAL, ...LUNCH], 3), k = shuffled([0, 1, 2]);
  const likes = [k[0], k[0], k[1], k[2]];
  const order = shuffled([0, 1, 2, 3]);                 // where each of the four stands in the table
  const table = { people: order.map(i => people[i]), cols, rows: order.map(i => cols.map((_, c) => c === likes[i])) };
  const talk = (p, q) => {                              // p asks first
    const f = cols[likes[q]], yes = likes[p] === likes[q], P = people[p], Q = people[q];
    const lines = [
      { who: P, parts: [gap(WHAT_LIKE), ', ', Q.en, MARK] },
      { who: Q, parts: [gap(likeBits(f))] },
      { who: Q, parts: [gap(askBits(f).slice(0, -1)), ', ', P.en, MARK] },
      { who: P, parts: [gap(answerBits(yes))] },
    ];
    return { kind: 'talk', ...table, n: 4, talk: lines, look: [null, order.indexOf(q), null, order.indexOf(p)],
      speech: c => lines.slice(0, c.opened.size).map(l => l.parts.map(plain).join('')) };
  };
  return shuffled([talk(...shuffled([0, 1])), talk(...shuffled([2, 3]))]);
});

// 6 · Secret friend: the app thinks of one of six children; the class asks "Do you like …?" and sends away who it cannot be
const secretFriend = () => Array.from({ length: 5 }, () => {
  const people = some(BUDDIES, 6), cols = some([...MEAL, ...LUNCH], 4);
  const rows = some(Array.from({ length: 14 }, (_, n) => n + 1), 6).map(n => cols.map((_, k) => Boolean(n >> k & 1)));
  return guessCard({ people, cols, rows, marks: false }, {
    stem: '<do:Do> you <like:like> …<do:?>', q: f => `<do:Do> you <like:like> ${tagged(manyBits(f))}<do:?>`,
    a: yes => tagged(answerBits(yes)), reveal: x => `I’m <name:${x.en}>!` });
});

// 7 · My plate: a picked student's own answer, with two foods and one they don't like
const myPlate = () => {
  const all = shuffled([...MEAL, ...LUNCH]);
  return Array.from({ length: 6 }, (_, i) => {
    const list = Array.from({ length: 8 }, (_, k) => all[(i * 8 + k) % all.length]);
    const bits = (c, i) => (c.picks[i] === undefined ? 'carrots' : manyBits(list[c.picks[i]]));
    return { kind: 'plate', foods: list, picks: [], n: 3, free: true, small: true,
      lines: c => [[say(whatBits)], [say(LIKE), ' ', gap(bits(c, 0)), ' and ', gap(bits(c, 1)), '.  ', say(DONT), ' ', gap(bits(c, 2)), '.']],
      speech: c => (c.opened.size < 3 ? textOf(whatBits)
        : [textOf(whatBits), `I like ${many(list[c.picks[0]])} and ${many(list[c.picks[1]])}. I don’t like ${many(list[c.picks[2]])}.`]) };
  });
};

// flow: steps = every press opens the next bit · listen = hear → answer · class = 3, 2, 1, show! → answer · student = pick a student → answer
const ROUNDS = {
  A: [
    { title: 'Food', icon: '🍚', flow: 'steps', make: foods, hint: 'Say it together' },
    { title: 's or no s?', icon: '🖐️', flow: 'class', make: sOrNoS, hint: '1, 2, 3 … → five fingers = s · a fist = no s' },
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnDo, learn: true, hint: 'Point: you … I · thumb up or down' },
    { title: 'Listen!', icon: '👂', flow: 'listen', make: listenAsk, hint: 'Listen, then everybody shows 1, 2, 3 or 4 fingers' },
    { title: 'Yes or no?', icon: '😊', flow: 'student', make: yesOrNo, hint: 'Ask together; one student looks at the face and answers' },
    { title: 'Build the question', icon: '🧩', flow: 'student', make: buildAsk, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendAsk, hint: 'Which wagon is missing?' },
    { title: 'Ask a friend', icon: '🙋', flow: 'student', make: askFriend, hint: 'Space: who asks · Space: who answers · click a face · R: next' },
  ],
  B: [
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnWhat, learn: true, hint: 'We don’t know the food: What …?' },
    { title: 'Find the answer', icon: '💬', flow: 'class', make: findAnswer, hint: 'Everybody shows: a thumb (Yes / No) or a plate (a food)' },
    { title: 'Find the question', icon: '❓', flow: 'student', make: findQuestion, hint: 'Read the answer. What was the question?' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildAll, hint: 'Click the words in order' },
    { title: 'Look and talk', icon: '👀', flow: 'student', make: lookAndTalk, hint: 'Look at the table · → opens one line' },
    { title: 'Secret friend', icon: '🕵️', flow: 'student', make: secretFriend, hint: 'Click a food to ask · then click the children who go away' },
    { title: 'My plate', icon: '🍽️', flow: 'student', make: myPlate, hint: 'Click two foods you like and one you don’t like' },
  ],
};
const PARTS = {
  A: { title: [['Do', 'do'], [' you ', 'plain'], ['like', 'like'], [' fish', 'plain'], ['?', 'do']], pages: 'pp. 58–59' },
  B: { title: whatBits, pages: 'pp. 60–61' },
};
const COVER = ['fish', 'carrot', 'yogurt', 'tomato', 'milk', 'banana'].map(food);
