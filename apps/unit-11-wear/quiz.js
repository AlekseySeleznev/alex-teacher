// Unit 11 quiz questions (the quiz itself: shared/quiz.js). Made from CLOTHES and PEOPLE in data.js and the
// helpers in practice.js, so they always agree with the dialogues and Practice. Only pictures that have loaded are used.

const QUIZ_KINDS = {
  // a picture: ___ my gloves. This is / These are
  these() {
    const id = draw('quiz-these', everyday());
    const frame = pickOne(['___ my {x}.', '___ your {x}.', 'Look! ___ my new {x}.', '___ Sam’s {x}.']);
    return { ask: fillIn(frame, { x: wordOf(id) }), pics: [srcOf(clothesCard(id))],
      options: [{ text: 'This is' }, { text: 'These are' }], answer: isMany(id) ? 1 : 0, fixed: true };
  },
  // These are my ___. four pictures, only one of them "these" (or only one "this")
  find() {
    const id = draw('quiz-find', everyday());
    const others = shuffle((isMany(id) ? ones() : manys()).filter(o => !alike(o, id))).slice(0, 3);
    if (others.length < 3) return null;
    return { ask: `${thisIs(id)} my ___.`,
      options: [id, ...others].map(x => ({ pic: srcOf(clothesCard(x)), label: wordOf(x) })), answer: 0 };
  },
  // a picture: What's this? / What are these? It's a … / They're …
  whatIs() {
    const id = draw('quiz-these', everyday());
    return { ask: isMany(id) ? 'What are these?' : 'What’s this?', pics: [srcOf(clothesCard(id))],
      options: [{ text: `It’s ${withA(id)}.` }, { text: `They’re ${wordOf(id)}.` }], answer: isMany(id) ? 1 : 0, fixed: true };
  },
  // a person: What's she wearing? She's wearing a ___. (one in the picture, three not)
  wearing() {
    const people = peopleReady();
    if (!people.length) return null;
    const p = draw('quiz-people', people), id = pickOne(wearsReady(p));
    const others = shuffle(everyday().filter(o => !PEOPLE[p].wears.some(w => alike(w, o)))).slice(0, 3);
    if (others.length < 3) return null;
    return { ask: `That’s ${PEOPLE[p].name}. What’s ${heShe(p)} wearing?`, pics: [srcOf(personCard(p))],
      options: [id, ...others].map(x => ({ pic: srcOf(clothesCard(x)), label: wordOf(x) })), answer: 0 };
  },
  // a person: What's ___ wearing? he / she
  heShe() {
    const people = peopleReady();
    if (!people.length) return null;
    const p = draw('quiz-people', people);
    return { ask: `Look! That’s ${PEOPLE[p].name}. What’s ___ wearing?`, pics: [srcOf(personCard(p))],
      options: [{ text: 'he' }, { text: 'she' }], answer: PEOPLE[p].he ? 0 : 1, fixed: true };
  },
  // one sock or two socks (only once both pictures are there)
  oneOrMany() {
    const pairs = oneManyPairs();
    if (!pairs.length) return null;
    const manyId = pickOne(pairs), oneId = CLOTHES[manyId].one, id = pickOne([manyId, oneId]);
    return { ask: `Find: ${thisIs(id)} ${withA(id)}.`,
      options: [manyId, oneId].map(x => ({ pic: srcOf(clothesCard(x)), label: wordOf(x) })), answer: id === manyId ? 0 : 1 };
  },
};

// 10 questions: the kinds take turns in a new order each round, so every kind comes up
function makeQuiz() {
  const out = [];
  let kinds = [];
  for (let guard = 0; out.length < QUIZ_LENGTH && guard < 60; guard++) {
    if (!kinds.length) kinds = shuffle(Object.keys(QUIZ_KINDS));
    const q = QUIZ_KINDS[kinds.pop()]();
    if (q && !out.some(o => o.ask === q.ask && o.pics?.[0] === q.pics?.[0])) out.push(q);
  }
  return out;
}
