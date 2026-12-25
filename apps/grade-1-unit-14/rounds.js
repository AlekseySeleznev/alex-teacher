// Unit 14 (Grade 1, Grammar Friends 1 pp. 68–71): I can … / I can't … / Can it …? The engine is shared/grade-1-unit.js, the kinds of cards
// and the short way to write sentences are in shared/grade-1-kinds.js. What each round is for: docs/grade-1-units.md.

const VERBS = ['run', 'walk', 'jump', 'climb', 'swim', 'sing', 'dance', 'write', 'draw', 'cook', 'read'];
const TALK14 = picture('talk', 'actions/talk.webp'), BIRD = thing('bird'), FLY = picture('fly', 'surprises/bird-1.webp');   // “fly” = the bird with its wings up
// only what nobody can argue about: yes = it can, no = it can't
const FACTS = [
  ['bird', ['fly', 'sing'], ['write', 'cook']], ['fish', ['swim'], ['walk', 'climb', 'fly']], ['rabbit', ['run', 'jump'], ['fly', 'write']],
  ['cat', ['climb', 'jump', 'run'], ['fly', 'read']], ['dog', ['run', 'swim', 'jump'], ['fly', 'write']], ['snake', [], ['walk', 'run', 'fly', 'dance']],
  ['monkey', ['climb', 'run'], ['fly', 'cook']], ['frog', ['jump', 'swim'], ['fly', 'read']], ['parrot', ['fly'], ['write', 'cook']], ['elephant', ['walk'], ['fly', 'climb']],
].map(([en, yes, no]) => ({ animal: thing(en), yes, no }));
// n animals with something they can or can't do, half and half
const facts = n => {
  const yes = halfTrue(n), can = shuffled(FACTS.filter(f => f.yes.length)), cannot = shuffled(FACTS);
  return yes.map(y => { const f = y ? can.pop() : cannot.pop(); return { animal: f.animal, yes: y, verb: oneOf(y ? f.yes : f.no) }; });
};
// robots can do what the table says
const ROBOTS = ['red', 'blue', 'yellow', 'green', 'orange', 'purple'].map(c => picture(capital(c), `robots/${c}.webp`, { colour: c }));
const deed = verb => act(oneOf(['leo', 'mia']), verb);
const canWord = yes => (yes ? '<do:can>' : '<no:can’t>');
const canWagon = yes => (yes ? 'do:can' : 'no:can’t');
const shortCan = (it, yes) => (yes ? `Yes, ${it} <do:can>.` : `No, ${it} <no:can’t>.`);

// ─────────────────────────── A · I can / I can't ───────────────────────────
const actions = () => shuffled([...VERBS.map(deed), TALK14, FLY]).map(x => flash([x], `{${x.en}}`));

const learnCan = () => {
  const run = act('leo', 'run'), swim = act('leo', 'swim'), flap = { word: act('leo', 'flap'), mark: false }, bird = { word: FLY };
  return [
    show({ pics: [run], t: 'I|?|noun:run' }, { t: 'I|do:can|noun:run.' }, { pics: [swim], t: 'I|do:can|noun:swim.' }, { pics: [flap], t: 'I|?|noun:fly' }, { t: 'I|no:can’t|noun:fly.' },
      { pics: [bird], t: 'It|?|noun:fly' }, { t: 'It|do:can|noun:fly.' }, { pics: [{ word: BIRD }, { word: act('mia', 'write'), mark: false }], t: 'It|?|noun:write' }, { t: 'It|no:can’t|noun:write.' }),
    // only the first wagon changes: no -s anywhere
    show({ pics: [act('leo', 'swim')], t: 'I|do:can|noun:swim.' }, { t: 'he:He|do:can|noun:swim.' }, { pics: [act('mia', 'swim')], t: 'she:She|do:can|noun:swim.' }, { pics: [thing('dog')], t: 'it:It|do:can|noun:swim.' }),
    sheet({ pic: { word: run, mark: true }, rows: [{ t: 'I|do:can|noun:run.' }] }, { pic: flap, rows: [{ t: 'I|no:can’t|noun:fly.' }] }),
  ];
};

const listenCan = () => { const v = shuffled(VERBS); return halfTrue(8).map((yes, i) => {
  const pair = [v[i], v[(i + 4) % v.length]], who = kids(i)[0], options = shuffled(pair.flatMap(x => [true, false].map(m => ({ word: act(who, x), mark: m }))));
  const answer = options.findIndex(o => o.word.en === v[i] && o.mark === yes);
  return grid(`{I ${canWord(yes)} ${v[i]}.}`, options, answer, { heard: `I ${yes ? 'can' : 'can’t'} ${v[i]}.` });
}); };

const TF = ['like:👍 Yes!', 'no:👎 No!'];
const trueFalse = () => facts(8).map(({ animal: a, yes, verb }, i) => {
  const says = i % 3 !== 2;                                     // now and then the sentence is "can't"
  const right = says === yes;
  return quiz([a], `${capital(one(a))} ${canWord(says)} ${verb}.  {It ${canWord(yes)} ${verb}.}`, TF, right ? 0 : 1);
});

// four robots, two sentences that fit only one of them
const robotTable = n => {
  const people = some(ROBOTS, n), cols = some(VERBS, 4).map(deed), used = new Set();
  const rows = people.map(() => { let r; do r = cols.map(() => Math.random() < .5); while (used.has(String(r)) || new Set(r).size === 1); used.add(String(r)); return r; });
  return { people, cols, rows };
};
const whichRobot = () => Array.from({ length: 7 }, () => {
  for (;;) {
    const t = robotTable(4), target = Math.floor(Math.random() * 4), [a, b] = some([0, 1, 2, 3], 2), row = t.rows[target];
    const fits = k => t.rows.filter(r => k.every(i => r[i] === row[i])).length;
    if (fits([a, b]) === 1 && fits([a]) > 1) return tableCard(t, target, [a, b].map(i => `It ${canWord(row[i])} ${t.cols[i].en}.`).join('  '));
  }
});

const buildCan = () => shuffled([...facts(5).map(f => ({ pics: [f.animal, { word: deed2(f.verb), mark: f.yes }], t: `The ${f.animal.en}|${canWagon(f.yes)}|noun:${f.verb}.` })),
  ...some(VERBS, 4).map((v, i) => { const who = kids(i)[0], yes = i < 2; return { pics: [{ word: act(who, v), mark: yes }], t: `${who === 'leo' ? 'he:He' : 'she:She'}|${canWagon(yes)}|noun:${v}.` }; })]).map(x => order(x.pics, x.t));
const deed2 = verb => (verb === 'fly' ? FLY : deed(verb));

// Thai: "bin mai dai" (fly not can); English keeps can't in the middle, and nothing takes an -s
const mendCan = () => {
  const yes = shuffled(FACTS.filter(f => f.yes.length)), no = shuffled(FACTS);
  const pics = (f, v, ok) => [f.animal, { word: deed2(v), mark: ok }];
  return shuffled([
    ...[0, 1, 2].map(i => { const f = yes[i], v = oneOf(f.yes); return fix(pics(f, v, true), `It|do:can|[noun:${v}/noun:${v === 'fly' ? 'flies' : v + 's'}].`); }),
    ...[3, 4].map(i => { const f = yes[i], v = oneOf(f.yes); return fix(pics(f, v, true), `It|[do:can/do:cans/it:is]|noun:${v}.`); }),
    ...[0, 1, 2].map(i => { const f = no[i], v = oneOf(f.no); return fix(pics(f, v, false), `It|[no:can’t/no:no can/no:isn’t]|noun:${v}.`); }),
  ]);
};

const aboutMe14 = () => shuffled(VERBS).map(v => meCard(deed(v), { yes: `I <do:can> ${v}.`, no: `I <no:can’t> ${v}.`, marks: true }));

// ─────────────────────────── B · Can it …? ───────────────────────────
const learnCanIt = () => {
  const red = ROBOTS[0], dance = act('leo', 'dance'), fish = thing('fish'), q = 'do:Can|it|noun:dance?', f1 = { word: red }, d1 = { word: dance };
  const mia = { who: 'mia', mirror: true };
  return [
    show({ pics: [f1, d1], t: 'It|do:can|noun:dance.' }, { t: '?|it|noun:dance' }, { t: q }),
    show({ pics: ['leo', f1, mia], t: [q, ''] }, { pics: ['leo', { word: red, mark: true }, mia], t: [q, 'like:Yes,|it|?'] }, { t: [q, 'like:Yes,|it|do:can.'] },
      { pics: ['leo', { word: fish }, mia], t: ['do:Can|it|noun:walk?', ''] }, { pics: ['leo', { word: fish, mark: false }, mia], t: ['do:Can|it|noun:walk?', 'no:No,|it|?'] }, { t: ['do:Can|it|noun:walk?', 'no:No,|it|no:can’t.'] }),
    sheet({ pic: red, rows: [{ t: q }, { t: 'like:Yes,|it|do:can.', mark: true }, { t: 'no:No,|it|no:can’t.', mark: false }] }),
  ];
};
const whoWord = who => ({ leo: 'he', mia: 'she' }[who] || 'it');
const heSheIt = () => shuffled([...some(VERBS, 6).map((v, i) => [kids(i)[0], v]), ...facts(3).map(f => [f.animal, f.verb])]).map(([who, v]) => {
  const it = whoWord(who), pics = it === 'it' ? [who] : [{ word: act(who, v) }];
  return quiz(pics, `<do:Can> {<${it}:${it}>} ${v}?`, ['he:he', 'she:she', 'it:it'], ['he', 'she', 'it'].indexOf(it));
});
const yesNoCan = () => shuffled([...halfTrue(4).map((yes, i) => { const who = kids(i)[0], v = some(VERBS, 4)[i]; return { pics: [{ word: act(who, v), mark: yes }], it: whoWord(who), v, yes }; }),
  ...facts(6).map(f => ({ pics: [f.animal], it: 'it', v: f.verb, yes: f.yes }))]).map(({ pics, it, v, yes }) =>
  quiz(pics, `<do:Can> ${it} ${v}?  {${shortCan(it, yes)}}`, [`like:Yes, ${it} can.`, `no:No, ${it} can’t.`], yes ? 0 : 1));

const buildCanIt = () => facts(6).flatMap(({ animal, yes, verb }, i) => [
  order([{ who: kids(i)[0], thumb: '❓' }, animal, deed2(verb)], `do:Can|it|noun:${verb}?`),
  ...(i % 2 ? [order([animal, { word: deed2(verb), mark: yes }], yes ? 'like:Yes,|it|do:can.' : 'no:No,|it|no:can’t.', { text: `<do:Can> it ${verb}?` })] : []),
]);
const mendCanIt = () => {
  const f = facts(8), q = x => `<do:Can> it ${x.verb}?`;
  return f.map((x, i) => (i < 2 ? fix(['leo', x.animal, deed2(x.verb)], `[do:Can/do:Do/it:Is]|it|noun:${x.verb}?`)
    : i === 2 ? fix(['mia', x.animal, deed2(x.verb)], `do:Can|it|[noun:${x.verb}/noun:${x.verb === 'fly' ? 'flies' : x.verb + 's'}]?`)
    : fix([x.animal, { word: deed2(x.verb), mark: x.yes }], x.yes ? 'like:Yes,|it|[do:can/it:is/do:do].' : 'no:No,|it|[no:can’t/no:isn’t/no:don’t].', { text: q(x) })));
};
const secretRobot = () => Array.from({ length: 5 }, () => guessCard(robotTable(6), {
  stem: '<do:Can> it …?', q: v => `<do:Can> it ${v.en}?`, a: yes => shortCan('it', yes), reveal: r => `It’s the <adj:${r.colour}> robot!` }));
const askCan = () => { lastSpeaker = null; return shuffled(VERBS).map(v => askCard(deed(v), { q: `<do:Can> you ${v}?`, yes: 'Yes, I <do:can>.', no: 'No, I <no:can’t>.', marks: true })); };

// flow: steps = every press opens the next bit · listen = hear → answer · class = 3, 2, 1, show! → answer · student = pick a student → answer
const ROUNDS = {
  A: [
    { title: 'Actions', icon: '🏃', flow: 'steps', make: actions, hint: 'Say it and do it together' },
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnCan, learn: true, hint: 'can: nod · can’t: shake your head' },
    { title: 'Listen!', icon: '👂', flow: 'listen', make: listenCan, hint: 'can or can’t? · everybody shows 1, 2, 3 or 4 fingers' },
    { title: 'Is it true?', icon: '🤔', flow: 'class', make: trueFalse, hint: 'Everybody shows a thumb, then says it right' },
    { title: 'Which robot?', icon: '🤖', flow: 'student', make: whichRobot, hint: 'Read two sentences · find the robot' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildCan, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendCan, hint: 'Which wagon is right?' },
    { title: 'About me', icon: '🙋', flow: 'student', make: aboutMe14, hint: 'Say it about you · click ✓ or ✗ · R: next student' },
  ],
  B: [
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnCanIt, learn: true, hint: 'A question: Can jumps to the front' },
    { title: 'he, she or it?', icon: '👧', flow: 'class', make: heSheIt, hint: 'Look: a boy, a girl or an animal?' },
    { title: 'Yes or no?', icon: '👍', flow: 'class', make: yesNoCan, hint: 'Everybody shows a thumb and says the answer' },
    { title: 'Build the question', icon: '🧩', flow: 'student', make: buildCanIt, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendCanIt, hint: 'Which wagon is right?' },
    { title: 'Secret robot', icon: '🕵️', flow: 'student', make: secretRobot, hint: 'Click an action to ask · then click who goes away' },
    { title: 'Ask a friend', icon: '💬', flow: 'student', make: askCan, hint: 'Space: who asks · Space: who answers · click ✓ or ✗' },
  ],
};
const PARTS = {
  A: { title: [['I ', 'plain'], ['can', 'do'], [' · I ', 'plain'], ['can’t', 'no']], pages: 'pp. 68–69' },
  B: { title: [['Can', 'do'], [' it …?', 'plain']], pages: 'pp. 70–71' },
};
const COVER = [act('leo', 'run'), BIRD, act('mia', 'sing'), ROBOTS[1], act('leo', 'jump'), act('mia', 'draw')];
startUnit();
