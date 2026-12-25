// Review 3 (Grade 1, Grammar Friends 1 pp. 48–49): Units 7, 8 and 9 again: This is / These are his, her · Are they …? · I've got · Have you got …?
// The engine is shared/grade-1-unit.js, the kinds of cards and the short way to write sentences are in shared/grade-1-kinds.js. Until December
// 2026 this review had an engine of its own; the four rounds are the same, now with Remember, Build the train and Mend the train.

const CLOTHES3 = BANK.topics.filter(t => t.grade === 1 && /clothes$/.test(t.name)).flatMap(t => t.words), FOOD3 = BANK.units.find(u => u.grade === 1 && u.number === 9).groups[0].words;
const HIS3 = { leo: '<he:his>', mia: '<she:her>' }, OTHER3 = { leo: 'mia', mia: 'leo' };
const of3 = (who, en) => CLOTHES3.find(c => c.owner === who && c.en === en);
const thisIs = c => `${c.plural ? 'These <they:are>' : 'This <it:is>'} ${HIS3[c.owner]} ${c.en}.`;
const thisTrain = c => `${c.plural ? 'These|they:are' : 'This|it:is'}|${c.owner === 'leo' ? 'he:his' : 'she:her'}|noun:${c.en}.`;
const an3 = x => (x.article ? `<it:${x.article}> ` : '') + x.en, anT3 = x => `noun:${x.article ? x.article + ' ' : ''}${x.en}`;
const YES3 = 'Yes, I <do:have>.', NO3 = 'No, I <no:haven’t>.';
// a mix of one and many, Leo and Mia
const mix3 = n => { const many = shuffled(CLOTHES3.filter(c => c.plural)), one = shuffled(CLOTHES3.filter(c => !c.plural)); return shuffled(Array.from({ length: n }, (_, i) => (i % 2 ? many : one)[Math.floor(i / 2) % (i % 2 ? many : one).length])); };

// ─────────────────────────── A · his, her · Are they …? ───────────────────────────
const remember3 = () => {
  const [hat, shoes] = [of3('leo', 'hat'), of3('leo', 'shoes')], [hatM, shoesM] = [of3('mia', 'hat'), of3('mia', 'shoes')];
  const q = '<they:Are> they <he:his> socks?', socks = of3('leo', 'socks');
  return [
    show({ pics: ['leo', hat], t: '?|?|he:his|noun:hat' }, { t: thisTrain(hat) }, { pics: ['leo', shoes], t: '?|?|he:his|noun:shoes' }, { t: thisTrain(shoes) }),
    show({ pics: ['mia', hatM], t: 'This|it:is|?|noun:hat' }, { t: thisTrain(hatM) }, { pics: ['mia', shoesM], t: 'These|they:are|?|noun:shoes' }, { t: thisTrain(shoesM) }),
    sheet({ pic: socks, rows: [{ t: 'they:Are|they|he:his|noun:socks?' }, { t: 'like:Yes,|they|they:are.', mark: true }, { t: 'no:No,|they|no:aren’t.', mark: false }] }),
  ];
};
const thisThese = () => mix3(10).map(c => quiz([c.owner, c], thisIs(c).replace(/^(.*?>.*?>)/, '{$1}'), ['he:This is his', 'she:This is her', 'he:These are his', 'she:These are her'], (c.plural ? 2 : 0) + (c.owner === 'mia' ? 1 : 0), { small: true }));
// the thing hangs between the two of them: whose is it?
const areThey3 = () => { const many = CLOTHES3.filter(c => c.plural), l = shuffled([...many, ...many]); return halfTrue(l.length).map((yes, i) => { const c = l[i], asked = yes ? c.owner : OTHER3[c.owner];
  return quiz([c.owner, c], `<they:Are> they ${HIS3[asked]} ${c.en}?   {${yes ? 'Yes, they <they:are>' : 'No, they <no:aren’t>'}.}`, ['like:Yes, they are.', 'no:No, they aren’t.'], yes ? 0 : 1); }); };
const buildThis = () => mix3(8).map((c, i) => (i % 3 === 2 && c.plural ? order([c.owner, c], `they:Are|they|${c.owner === 'leo' ? 'he:his' : 'she:her'}|noun:${c.en}?`) : order([c.owner, c], thisTrain(c))));
const mendThis = () => mix3(8).map((c, i) => { const hers = c.owner === 'mia', be = c.plural ? 'they:are' : 'it:is';
  return i % 2 ? fix([c.owner, c], `${c.plural ? 'These' : 'This'}|${be}|[${hers ? 'she:her/he:his/she:she' : 'he:his/she:her/he:he'}]|noun:${c.en}.`)
    : fix([c.owner, c], `${c.plural ? '[These/This]' : '[This/These]'}|${be}|${hers ? 'she:her' : 'he:his'}|noun:${c.en}.`); });

// ─────────────────────────── B · I've got · Have you got …? ───────────────────────────
const rememberGot = () => {
  const [pear, egg] = ['pear', 'egg'].map(thing), box = lunch({ pear: 1, drink: 1 }), ask = x => `do:Have|you|got|${anT3(x)}?`;
  return [
    show({ pics: ['leo', pear], t: 'I|?|got|noun:a pear' }, { t: 'I|+do:’ve|got|noun:a pear.' }, { pics: ['leo', { word: egg, mark: false }], t: 'I|?|got|noun:an egg' }, { t: 'I|no:haven’t|got|noun:an egg.' }),
    show({ pics: ['leo', box], t: [ask(pear), ''] }, { t: [ask(pear), 'like:Yes,|I|do:have.'] }, { t: [ask(egg), ''] }, { t: [ask(egg), 'no:No,|I|no:haven’t.'] }),
  ];
};
// two lunch boxes; one child after the other says what is in the box: a or an?
const iveGot = () => { const food = some(FOOD3.filter(x => x.article), 6); return [0, 1].flatMap(r => { const has = food.slice(r * 3, r * 3 + 3), who = r ? 'mia' : 'leo', box = lunch(Object.fromEntries(has.map(x => [x.en, 1])), who);
  return has.map(x => quiz([box, x], `I<do:’ve> got {<it:${x.article}>} ${x.en}.`, ['it:a', 'it:an'], x.article === 'an' ? 1 : 0)); }); };
const haveYou = () => [0, 1].flatMap(r => { const food = shuffled(FOOD3), who = r ? 'leo' : 'mia', box = lunch(Object.fromEntries(food.slice(0, 3).map(x => [x.en, 1])), who);
  return halfTrue(5).map((yes, i) => { const x = yes ? food[i % 3] : food[3 + i]; return [x, yes]; }).filter(([x], i, l) => l.findIndex(y => y[0] === x) === i).map(([x, yes]) => quiz([who, box], `<do:Have> you got ${an3(x)}?   {${yes ? YES3 : NO3}}`, ['like:Yes, I have.', 'no:No, I haven’t.'], yes ? 0 : 1)); });
// the lunch box is closed: the class asks until the answer is yes
const closedBox = () => Array.from({ length: 5 }, () => { const l = some(FOOD3, 6), h = Math.floor(Math.random() * 6);
  return secret(l, h, { stem: '<do:Have> you got …?', q: i => `<do:Have> you got ${an3(l[i])}?`, yes: YES3, no: NO3, cover: thing('lunch box'), found: lunch({ [l[h].en]: 1 }, 'mia') }); });
const buildGot3 = () => { const l = shuffled(FOOD3); return halfTrue(8).map((yes, i) => { const who = i % 2 ? 'mia' : 'leo', x = l[i]; return i % 2 ? order([{ who, thumb: '❓' }, x], `do:Have|you|got|${anT3(x)}?`) : order([who, { word: x, mark: yes }], `I|${yes ? '+do:’ve' : 'no:haven’t'}|got|${anT3(x)}.`); }); };
const mendGot3 = () => { const l = shuffled(FOOD3); return halfTrue(8).map((yes, i) => { const who = i % 2 ? 'mia' : 'leo', x = l[i]; return i % 2 ? fix([{ who, thumb: '❓' }, x], `[do:Have/do:Do/they:Are]|you|got|${anT3(x)}?`)
  : yes ? fix([who, { word: x, mark: true }], `[I<do:’ve>/I/I<it:’m>]|got|${anT3(x)}.`) : fix([who, { word: x, mark: false }], `I|[no:haven’t/no:don’t/no:not]|got|${anT3(x)}.`); }); };

// flow: steps = every press opens the next bit · class = 3, 2, 1, show! → answer · student = pick a student → answer
const ROUNDS = {
  A: [
    { title: 'Remember', flow: 'steps', make: remember3, learn: true, hint: 'One: This is · two or more: These are' },
    { title: 'This or these?', flow: 'class', make: thisThese, hint: 'Look: Leo or Mia? One or many? Then say it' },
    { title: 'Are they …?', flow: 'class', make: areThey3, hint: 'Look who is in the picture, then answer' },
    { title: 'Build the train', flow: 'student', make: buildThis, hint: 'Click the words in order' },
    { title: 'Mend the train', flow: 'student', make: mendThis, hint: 'Which wagon is right?' },
  ],
  B: [
    { title: 'Remember', flow: 'steps', make: rememberGot, learn: true, hint: 'A question: Have jumps to the front' },
    { title: 'I’ve got', flow: 'class', make: iveGot, hint: 'a or an? Say the whole sentence' },
    { title: 'Have you got …?', flow: 'class', make: haveYou, hint: 'Look into the box and answer for the child' },
    { title: 'Closed lunch box', flow: 'student', make: closedBox, main: true, hint: 'Ask “Have you got …?” · click that food' },
    { title: 'Build the train', flow: 'student', make: buildGot3, main: true, hint: 'Click the words in order' },
    { title: 'Mend the train', flow: 'student', make: mendGot3, hint: 'Which wagon is right?' },
  ],
};
const PARTS = {
  A: { title: [['These ', 'plain'], ['are ', 'they'], ['his', 'he'], [' · ', 'plain'], ['Are ', 'they'], ['they …?', 'plain']], pages: 'p. 48' },
  B: { title: [['I', 'plain'], ['’ve', 'do'], [' got · ', 'plain'], ['Have', 'do'], [' you got …?', 'plain']], pages: 'p. 49' },
};
const COVER = [of3('leo', 'hat'), of3('mia', 'dress'), of3('leo', 'shoes'), thing('sandwich'), thing('apple'), thing('banana')];
startUnit();
