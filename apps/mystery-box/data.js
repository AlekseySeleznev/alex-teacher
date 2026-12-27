// Mystery Box: the cards, the questions and the facts. The game itself is game.js.
//
// One set for each unit (now only Unit 13; ?unit=13 opens it). A set has
//   cards      the things that can hide; six of them stand round the box, other ones each time. size: how big it is drawn, 1 = the biggest. Nothing may be drawn bigger
//              than a thing that is bigger in life, because the class looks at the cards when it says "bigger".
//   questions  what the class can ask the box. yes: the cards for which the answer is yes; for all the others it is no.
//              kind: how the question begins (ANSWERS below). sign: the little picture (signHtml in game.js).
//
// THE RULE FOR A FACT: it is true, and a child of seven cannot argue about it. So these are left out on purpose:
//   sheep and goat (about the same size), cow and horse (the same), faster / slower for anything but the horse,
//   louder for two loud animals, swimming (nearly every animal can), white (the cow is black and white).
//   No dog, cat, hamster or goldfish either: a dog may be small or big, the hamster is brown and white, the fish has a bowl.
// The things in a question stand on a card too, so everybody can look and compare.
//
// After a change:
//   1. the test:   /System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc data.js check.js   (in this folder)
//   2. the voice:  _sources/voice/record-mystery-box.py records what is missing

const LIMIT = 5;            // questions for one box
const ON_TABLE = 6;         // cards on the screen. Few things at once: the children are seven and read slowly
const OFFERED = 3;          // questions on the screen, all different (Alex, 2026-12-28: three, not four); when one was asked, a new one takes its place
const BANK = '../../bank/images/';

// "Is it bigger than a donkey?"
const than = (er, a, yes) => ({ id: `${er}-${a}`, kind: 'is', compare: er, than: a, rest: `${er} than a ${a}`, sign: er, yes });

const SETS = {
  13: {
    title: 'Look at all the animals!',
    // tone: only a little darker on the screen, so that the horse and the goat are clearly brown, not orange
    cards: {
      cow:    { src: BANK + 'unit-13/cow.webp',    size: 1 },
      horse:  { src: BANK + 'unit-13/horse.webp',  size: 1,   tone: 'saturate(.72) brightness(.84)' },
      donkey: { src: BANK + 'unit-13/donkey.webp', size: .86 },
      sheep:  { src: BANK + 'unit-13/sheep.webp',  size: .7 },
      goat:   { src: BANK + 'unit-13/goat.webp',   size: .7,  tone: 'saturate(.72) brightness(.84)' },
      goose:  { src: BANK + 'unit-13/goose.webp',  size: .58 },
      rabbit: { src: BANK + 'pets/rabbit.png',     size: .43 },
      frog:   { src: BANK + 'surprises/frog.png',  size: .3 },
    },
    questions: [
      { id: 'brown', kind: 'is',  rest: 'brown',      sign: 'brown', yes: ['horse', 'goat'] },
      { id: 'fly',   kind: 'can', rest: 'fly',        sign: 'fly',   yes: ['goose'] },
      { id: 'legs',  kind: 'has', rest: 'four legs',  sign: 'legs',  yes: ['cow', 'horse', 'donkey', 'sheep', 'goat', 'rabbit', 'frog'] },
      { id: 'curly', kind: 'has', rest: 'curly hair', sign: 'curly', yes: ['sheep'] },
      than('bigger', 'donkey',  ['cow', 'horse']),
      than('smaller', 'donkey', ['sheep', 'goat', 'goose', 'rabbit', 'frog']),
      than('bigger', 'goose',   ['cow', 'horse', 'donkey', 'sheep', 'goat']),
      than('smaller', 'goose',  ['rabbit', 'frog']),
      than('bigger', 'rabbit',  ['cow', 'horse', 'donkey', 'sheep', 'goat', 'goose']),
      than('smaller', 'rabbit', ['frog']),
      than('slower', 'horse',   ['cow', 'donkey', 'sheep', 'goat', 'goose', 'rabbit', 'frog']),
      than('louder', 'rabbit',  ['cow', 'horse', 'donkey', 'sheep', 'goat', 'goose', 'frog']),
    ],
  },
};

// ── THE SENTENCES (game.js shows them, the voice script records them) ──
const ANSWERS = {
  is:  { ask: 'Is it',      yes: 'Yes, it is!',  no: 'No, it isn’t!',  say: ['is', 'isn’t'] },
  can: { ask: 'Can it',     yes: 'Yes, it can!', no: 'No, it can’t!',  say: ['can', 'can’t'] },
  has: { ask: 'Has it got', yes: 'Yes, it has!', no: 'No, it hasn’t!', say: ['has got', 'hasn’t got'] },
};
const WHAT = 'What’s in the box?';
const questionText = q => `${ANSWERS[q.kind].ask} ${q.rest}?`;
// on the screen a long question stands on two short lines: "Is it bigger / than a donkey?", "Has it got / four legs?".
// The first line stays when the teacher takes some help away.
function questionLines(q) {
  const { ask } = ANSWERS[q.kind];
  if (q.compare) return [`${ask} ${q.compare}`, `than a ${q.than}?`];
  return q.rest.includes(' ') ? [ask, `${q.rest}?`] : [ask, `${q.rest}?`, 'one line'];
}
const answerText = (q, yes) => ANSWERS[q.kind][yes ? 'yes' : 'no'];
// why a card stays: "The goat isn’t bigger than a donkey."
const factText = (q, card) => (q.than === card ? `A ${card} and a ${card} are the same.`
  : `The ${card} ${ANSWERS[q.kind].say[q.yes.includes(card) ? 0 : 1]} ${q.rest}.`);
const goodbyeText = card => `Goodbye, ${card}!`;
const guessText = card => `Is it a ${card}?`;
const openText = card => `It’s a ${card}!`;
function allTexts(set) {
  const cards = Object.keys(set.cards);
  return [...new Set([WHAT, ...Object.values(ANSWERS).flatMap(a => [a.yes, a.no]), ...set.questions.map(questionText),
    ...cards.flatMap(c => [goodbyeText(c), guessText(c), openText(c)]), ...set.questions.flatMap(q => cards.map(c => factText(q, c)))])];
}

// ── WHICH CARDS AND QUESTIONS COME UP ──
// does the answer turn any of these cards over?
const hasNews = (q, cards) => cards.some(c => q.yes.includes(c)) && cards.some(c => !q.yes.includes(c));
// two questions that split the cards in the same way tell the class the same thing
const sameNews = (a, b, cards) => [0, cards.length].includes(cards.filter(c => a.yes.includes(c) === b.yes.includes(c)).length);
// the questions for these cards: an animal in a question stands on a card, and the answer is not the same for all
const questionsFor = (set, cards) => set.questions.filter(q => (!q.than || cards.includes(q.than)) && hasNews(q, cards));
// Three different questions: each has another word (bigger, smaller, brown …), and another animal too, if there is such a question.
const otherWord = (a, b) => a.sign !== b.sign;
const otherAnimal = (a, b) => !a.than || a.than !== b.than;
const allDifferent = (list, rule) => list.every((a, i) => list.slice(i + 1).every(b => rule(a, b)));
// The first three: two compare, one is easy; one of them at least turns over two cards or more, whatever the box says.
function goodStart(cards, list) {
  const compare = list.filter(q => q.compare), yes = q => cards.filter(c => q.yes.includes(c)).length;
  return compare.length === 2 && allDifferent(list, otherWord) && allDifferent(list, otherAnimal)
    && !list.some((a, i) => list.slice(i + 1).some(b => sameNews(a, b, cards)))
    && list.some(q => yes(q) >= 2 && yes(q) <= cards.length - 2);
}
function choicesOf(list, n) {
  if (!n) return [[]];
  return list.flatMap((x, i) => choicesOf(list.slice(i + 1), n - 1).map(rest => [x, ...rest]));
}
const goodStarts = (set, cards) => choicesOf(questionsFor(set, cards), OFFERED).filter(list => goodStart(cards, list));
// all tables of six cards that have a good start and enough questions: four may be asked before the last one, and three must still be on the screen
const goodTables = set => choicesOf(Object.keys(set.cards), ON_TABLE).filter(cards => questionsFor(set, cards).length >= LIMIT - 1 + OFFERED && goodStarts(set, cards).length);
// The questions for the next step, each in its place. A question that was asked goes, and so does one that can't help any more
// (its answer is the same for all the cards that still stand). New ones come: first those that help, then so that two compare and one is easy.
// So one question at least always helps, and five are enough for six cards.
function nextQuestions(set, cards, left, shown, asked) {
  const next = shown.map(q => (!asked.includes(q) && hasNews(q, left) ? q : null));
  while (next.length < OFFERED) next.push(null);
  next.forEach((kept, k) => {
    if (kept) return;
    const others = next.filter(Boolean), needsCompare = others.filter(q => q.compare).length < 2;
    const score = q => (hasNews(q, left) ? 8 : 0) + (others.every(o => otherAnimal(o, q)) ? 4 : 0) + (Boolean(q.compare) === needsCompare ? 2 : 0) + Math.random();
    const fresh = questionsFor(set, cards).filter(q => !asked.includes(q) && !others.includes(q)), better = fresh.filter(q => others.every(o => otherWord(o, q)));
    const free = better.length ? better : fresh;         // very late in a box the words may run out: then "bigger" may come twice, with two animals
    next[k] = free.map(q => [score(q), q]).sort((a, b) => b[0] - a[0])[0]?.[1] || null;
  });
  return next.filter(Boolean);
}
