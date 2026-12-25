// Unit 4 (Grade 1, Grammar Friends 1 pp. 22–25): He's / She's a … · Is he / Is she a …? The engine is shared/grade-1-unit.js, the kinds of
// cards and the short way to write sentences are in shared/grade-1-kinds.js. What each round is for: docs/grade-1-units.md.

const JOBS = BANK.units.find(u => u.grade === 1 && u.number === 4).groups[0].words;
// one person with a job: g = 'he' or 'she'
const job = (x, g) => ({ ...x, g, image: x.he && x.she ? `${IMAGES}jobs/${x.en}-${g}.webp` : x.image });
const MEN = JOBS.filter(x => x.he).map(x => job(x, 'he')), WOMEN = JOBS.filter(x => x.she).map(x => job(x, 'she'));
const both = (n, ok = () => true) => shuffled([...some(MEN.filter(ok), Math.ceil(n / 2)), ...some(WOMEN.filter(ok), Math.floor(n / 2))]);
const G = { he: { big: '<he:He>', small: '<he:he>', wagon: 'he:He', low: 'he:he', other: 'she' }, she: { big: '<she:She>', small: '<she:she>', wagon: 'she:She', low: 'she:she', other: 'he' } };
const aJob = x => `<it:${x.article}> ${x.en}`;
const isText4 = x => `${G[x.g].big}<it:’s> ${aJob(x)}.`;
const isTrain4 = x => `${G[x.g].wagon}|+it:’s|noun:${x.article} ${x.en}.`;
const ask4 = (x, g = x.g) => `<it:Is> ${G[g].small} ${aJob(x)}?`;
const askTrain4 = (x, g = x.g) => `it:Is|${G[g].low}|noun:${x.article} ${x.en}?`;
const short4 = (g, yes) => (yes ? `Yes, ${G[g].small} <it:is>.` : `No, ${G[g].small} <no:isn’t>.`);
const shortTrain4 = (g, yes) => (yes ? `like:Yes,|${G[g].low}|it:is.` : `no:No,|${G[g].low}|no:isn’t.`);
const SHORT4 = g => [`like:Yes, ${g} is.`, `no:No, ${g} isn’t.`];
// another job for the same he or she; a vet and a doctor, a pilot and a policeman look alike, so they never meet
const NEAR = { doctor: ['vet', 'nurse'], vet: ['doctor'], nurse: ['doctor'], zookeeper: ['farmer', 'vet'], farmer: ['zookeeper'], policeman: ['pilot'], policewoman: ['pilot'], pilot: ['policeman', 'policewoman'], postman: ['policeman'] };
const otherJob = x => oneOf((x.g === 'he' ? MEN : WOMEN).filter(y => y.en !== x.en && !(NEAR[x.en] || []).includes(y.en)));

// ─────────────────────────── A · He's, She's ───────────────────────────
const jobWords = () => shuffled(JOBS).map(x => flash(['he', 'she'].filter(g => x[g]).map(g => job(x, g)), `{${aJob(x)}}`));

const learnHe = () => {
  const j = (en, g) => job(thing(en), g), cop = j('policeman', 'he'), doc = j('doctor', 'she'), farmer = [j('farmer', 'he'), j('farmer', 'she')], pencil = thing('pencil');
  return [
    show({ pics: ['leo'], t: 'he:He' }, { pics: ['mia'], t: 'she:She' }, { pics: [cop], t: '?' }, { t: 'he:He' }, { pics: [doc], t: '?' }, { t: 'she:She' }),
    show({ pics: [cop], t: 'he:He|it:is|noun:a policeman.' }, { t: isTrain4(cop) }, { pics: [doc], t: 'she:She|it:is|noun:a doctor.' }, { t: isTrain4(doc) },
      { pics: [farmer[0]], t: '?|+it:’s|noun:a farmer' }, { t: isTrain4(farmer[0]) }, { pics: [farmer[1]], t: '?|+it:’s|noun:a farmer' }, { t: isTrain4(farmer[1]) }),
    // a thing is it
    show({ pics: [cop], t: isTrain4(cop) }, { pics: [doc], t: isTrain4(doc) }, { pics: [pencil], t: '?|+it:’s|noun:a pencil' }, { t: 'It|+it:’s|noun:a pencil.' }),
    sheet({ pic: 'leo', rows: [{ t: 'he:He|+it:’s|noun:a pupil.' }] }, { pic: 'mia', rows: [{ t: 'she:She|+it:’s|noun:a pupil.' }] }),
  ];
};
const heSheIt = () => shuffled([...some(MEN, 4), ...some(WOMEN, 4), ...['pencil', 'ball', 'book'].map(en => ({ ...thing(en), article: 'a', g: 'it' }))]).map(x =>
  quiz([x], `{${x.g === 'it' ? 'It' : G[x.g].big}<it:’s>} ${aJob(x)}.`, ['he:He’s', 'she:She’s', 'plain:It’s'], ['he', 'she', 'it'].indexOf(x.g)));
const TWICE = JOBS.filter(x => x.he && x.she);
const listenJobs = () => shuffled(TWICE).concat(some(TWICE, 1)).map((x, i) => {
  const other = oneOf(TWICE.filter(y => y !== x && !(NEAR[x.en] || []).includes(y.en))), options = shuffled([x, other].flatMap(y => [job(y, 'he'), job(y, 'she')]));
  const k = options.findIndex(o => o.en === x.en && o.g === (i % 2 ? 'he' : 'she'));
  return grid(`{${isText4(options[k])}}`, options, k, { heard: bare(isText4(options[k])) });
});
const closeJobs = () => both(8).map(x => peek(x, `{${isText4(x)}}`));
const buildHe = () => both(8).map(x => order([x], isTrain4(x)));
const mendHe = () => both(9).map((x, i) => fix([x], [
  `[${G[x.g].wagon}/${G[G[x.g].other].wagon}]|+it:’s|noun:${x.article} ${x.en}.`,
  `${G[x.g].wagon}|+it:’s|[noun:${x.article} ${x.en}/noun:${x.en}].`,
  `[${G[x.g].wagon}<it:’s>/${G[x.g].wagon}]|noun:${x.article} ${x.en}.`,
][i % 3]));
const writeHe = () => both(8).map(x => flash([x], `{${G[x.g].big}<it:’s> <it:${x.article}>} ${x.en}.`));

// ─────────────────────────── B · Is he …? Is she …? ───────────────────────────
const learnIsHe = () => {
  const cop = job(thing('policeman'), 'he'), nurse = job(thing('nurse'), 'she'), leo = { who: 'leo', thumb: '❓' };
  return [
    show({ pics: [cop], t: 'he:He|it:is|noun:a policeman.' }, { t: '?|he:he|noun:a policeman' }, { t: askTrain4(cop) }, { pics: [nurse], t: 'she:She|it:is|noun:a nurse.' }, { t: '?|she:she|noun:a nurse' }, { t: askTrain4(nurse) }),
    show({ pics: [leo, cop], t: [askTrain4(cop), ''] }, { t: [askTrain4(cop), 'like:Yes,|he:he|?'] }, { t: [askTrain4(cop), shortTrain4('he', true)] },
      { pics: [leo, nurse], t: [askTrain4(thing('teacher'), 'she'), ''] }, { t: [askTrain4(thing('teacher'), 'she'), 'no:No,|she:she|?'] }, { t: [askTrain4(thing('teacher'), 'she'), shortTrain4('she', false)] }),
    sheet({ pic: cop, rows: [{ t: askTrain4(cop) }, { t: shortTrain4('he', true), mark: true }, { t: shortTrain4('he', false), mark: false }] },
      { pic: nurse, rows: [{ t: askTrain4(nurse) }, { t: shortTrain4('she', true), mark: true }, { t: shortTrain4('she', false), mark: false }] }),
  ];
};
const asks4 = (n, ok) => { const l = both(n, ok); return halfTrue(n).map((yes, i) => ({ x: l[i], yes, about: yes ? l[i] : otherJob(l[i]) })); };
const yesNo4 = () => asks4(10).map(({ x, yes, about }) => quiz([x], `${ask4(about, x.g)}   {${short4(x.g, yes)}}`, SHORT4(x.g), yes ? 0 : 1));
// the shadow of these four is only a head and shoulders: nobody can say the job
const PLAIN_SHADOW = ['doctor', 'vet', 'housewife', 'pupil'];
const shadows4 = () => asks4(8, x => !PLAIN_SHADOW.includes(x.en)).map(({ x, yes, about }) => peek(x, `${ask4(about, x.g)}   {${short4(x.g, yes)}}`, 'shadow'));
const buildIsHe = () => asks4(8).map(({ x, yes, about }, i) => (i % 2 ? order([x], shortTrain4(x.g, yes), { text: ask4(about, x.g) }) : order([{ who: kids(i / 2)[0], thumb: '❓' }, x], askTrain4(x))));
const mendIsHe = () => asks4(9).map(({ x, yes, about }, i) => [
  () => fix([{ who: 'leo', thumb: '❓' }, x], `it:Is|[${G[x.g].low}/${G[G[x.g].other].low}]|noun:${x.article} ${x.en}?`),
  () => fix([{ who: 'mia', thumb: '❓' }, x], `[it:Is/do:Do]|${G[x.g].low}|noun:${x.article} ${x.en}?`),
  () => fix([x], yes ? `like:Yes,|${G[x.g].low}|[it:is/it:it].` : `no:No,|${G[x.g].low}|[no:isn’t/no:not].`, { text: ask4(about, x.g) }),
][i % 3]());
const behindDoor = () => shuffled(['he', 'she', 'he', 'she', 'he']).map(g => {
  const o = some(g === 'he' ? MEN : WOMEN, 6), k = Math.floor(Math.random() * 6);
  return secret(o, k, { cover: thing('door'), stem: `<it:Is> ${G[g].small} a …?`, q: i => ask4(o[i]), yes: short4(g, true).replace('.', '!'), no: short4(g, false) });
});
const mimeIt = () => ['he', 'she'].map(g => sheet({ pic: { big: '🎭', frame: true }, rows: [{ t: `it:Is|${G[g].low}|a …?` }, { t: shortTrain4(g, true), mark: true }, { t: shortTrain4(g, false), mark: false }] }));

// flow: steps = every press opens the next bit · listen = hear → answer · class = 3, 2, 1, show! → answer · student = pick a student → answer
const ROUNDS = {
  A: [
    { title: 'Jobs', icon: '🧑‍🚒', flow: 'steps', make: jobWords, hint: 'Say it together' },
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnHe, learn: true, hint: 'A man or a boy: he · a woman or a girl: she' },
    { title: 'He, She or It?', icon: '👫', flow: 'class', make: heSheIt, hint: 'He’s: left hand · She’s: right hand · It’s: a fist' },
    { title: 'Listen!', icon: '👂', flow: 'listen', make: listenJobs, hint: 'Listen, then everybody shows 1, 2, 3 or 4 fingers' },
    { title: 'Look closely', icon: '🔍', flow: 'steps', make: closeJobs, hint: 'He’s a …? She’s a …? · every press shows more' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildHe, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendHe, hint: 'Which wagon is right?' },
    { title: 'Write it', icon: '✏️', flow: 'class', make: writeHe, hint: 'Write it on your board, then look' },
  ],
  B: [
    { title: 'Learn', icon: '🚂', flow: 'steps', make: learnIsHe, learn: true, hint: 'A question: Is jumps to the front' },
    { title: 'Yes or no?', icon: '👍', flow: 'class', make: yesNo4, hint: 'Everybody shows a thumb and says the answer' },
    { title: 'Shadows', icon: '🌗', flow: 'student', make: shadows4, hint: 'Look at the shadow and answer' },
    { title: 'Build the train', icon: '🧩', flow: 'student', make: buildIsHe, hint: 'Click the words in order' },
    { title: 'Mend the train', icon: '🔧', flow: 'student', make: mendIsHe, hint: 'Which wagon is right?' },
    { title: 'Behind the door', icon: '🚪', flow: 'student', make: behindDoor, hint: 'Ask “Is he a …?” · click that picture' },
    { title: 'Mime it!', icon: '🎭', flow: 'steps', make: mimeIt, hint: 'One child plays a job, the class asks' },
  ],
};
const PARTS = {
  A: { title: [['He', 'he'], ['’s', 'it'], [' · ', 'plain'], ['She', 'she'], ['’s', 'it'], [' a …', 'plain']], pages: 'pp. 22–23' },
  B: { title: [['Is', 'it'], [' ', 'plain'], ['he', 'he'], [' · ', 'plain'], ['she', 'she'], [' a …?', 'plain']], pages: 'pp. 24–25' },
};
const COVER = [job(thing('fireman'), 'he'), job(thing('doctor'), 'she'), job(thing('pilot'), 'he'), job(thing('teacher'), 'she'), job(thing('farmer'), 'he'), job(thing('policewoman'), 'she')];
startUnit();
