// Unit 10 quiz questions (the quiz itself: shared/quiz.js). Made from the unit's own words and rules
// (WEATHER, WEAR_THINGS, CAN_RULES in data.js; sky, ready, unlike, doing in practice.js), so they always
// agree with the dialogues and Practice. Only pictures that have loaded are used.

const QUIZ_KINDS = {
  // a weather picture: What's the weather like?
  weather() {
    const w = draw('quiz-weather', Object.keys(WEATHER));
    return { weather: w, ask: 'What’s the weather like?', pics: [srcOf(sky(w))],
      options: [w, ...unlike(w, 3)].map(x => ({ text: `It’s ${x}.` })), answer: 0 };
  },
  // a weather picture: Is it …? Yes, it is. / No, it isn't.
  isIt() {
    const w = draw('quiz-weather', Object.keys(WEATHER));
    const yes = Math.random() < 0.5, said = yes ? w : unlike(w, 1)[0];
    return { weather: w, ask: `Is it ${said}?`, pics: [srcOf(sky(w))],
      options: [{ text: 'Yes, it is.' }, { text: 'No, it isn’t.' }], answer: yes ? 0 : 1, fixed: true };
  },
  // a weather word: find its picture
  findWeather() {
    const w = draw('quiz-weather', Object.keys(WEATHER));
    return { weather: w, ask: `Find: It’s ${w}!`,
      options: [w, ...unlike(w, 3)].map(x => ({ pic: srcOf(sky(x)), label: x })), answer: 0 };
  },
  // It's cold. Put on your ___. (one thing for this weather, three that are not)
  wear() {
    const fits = Object.keys(WEATHER).filter(w => toPutReady(w).length && notToPutReady(w).length >= 3);
    if (!fits.length) return null;
    const w = draw('quiz-wear', fits);
    const right = pickOne(toPutReady(w)), wrong = shuffle(notToPutReady(w)).slice(0, 3);
    return { weather: w, ask: `It’s ${w}. Put on your ___.`, pics: [srcOf(sky(w))],
      options: [right, ...wrong].map(t => ({ pic: srcOf(WEAR_THINGS[t].card), label: t })), answer: 0 };
  },
  // It's hot. Don't put on your ___. (one thing not for this weather, three that are)
  dontPut() {
    const fits = Object.keys(WEATHER).filter(w => notToPutReady(w).length && toPutReady(w).length >= 3);
    if (!fits.length) return null;
    const w = draw('quiz-dont', fits);
    const right = pickOne(notToPutReady(w)), wrong = shuffle(toPutReady(w)).slice(0, 3);
    return { weather: w, ask: `It’s ${w}. Don’t put on your ___.`, pics: [srcOf(sky(w))],
      options: [right, ...wrong].map(t => ({ pic: srcOf(WEAR_THINGS[t].card), label: t })), answer: 0 };
  },
  // a weather and a thing: It's snowing. ___ your gloves. Put on / Don't put on
  putOrNot() {
    const pairs = Object.keys(WEAR_THINGS).filter(wearReady).flatMap(t =>
      [...WEAR_THINGS[t].put.map(w => ({ t, w, put: true })), ...WEAR_THINGS[t].dont.map(w => ({ t, w, put: false }))]);
    if (!pairs.length) return null;
    const x = draw('quiz-put', pairs);
    return { weather: x.w, ask: `It’s ${x.w}. ___ your ${x.t}.`, pics: [srcOf(sky(x.w)), srcOf(WEAR_THINGS[x.t].card)],
      options: [{ text: 'Put on', label: 'Put on' }, { text: 'Don’t put on', label: 'Don’t put on' }], answer: x.put ? 0 : 1, fixed: true };
  },
  // It's windy. Let's ___! (one thing to do in this weather, three not)
  letsGo() {
    const yesIn = w => Object.keys(CAN_RULES).filter(id => CAN_RULES[id].yes.includes(w) && ready(doing(id)));
    const noIn = w => Object.keys(CAN_RULES).filter(id => CAN_RULES[id].no.includes(w) && ready(doing(id)));
    const fits = Object.keys(WEATHER).filter(w => yesIn(w).length && noIn(w).length >= 3);
    if (!fits.length) return null;
    const w = draw('quiz-lets', fits);
    const right = pickOne(yesIn(w)), wrong = shuffle(noIn(w)).slice(0, 3);
    return { weather: w, ask: `It’s ${w}. Let’s ___!`, pics: [srcOf(sky(w))],
      options: [right, ...wrong].map(id => ({ pic: srcOf(doing(id)), label: doing(id).label })), answer: 0 };
  },
  // It's hot. Can we go swimming? Yes, you can. / No, you can't.
  canWe() {
    const pairs = Object.entries(CAN_RULES).flatMap(([id, r]) =>
      [...r.yes.map(w => ({ id, w, yes: true })), ...r.no.map(w => ({ id, w, yes: false }))])
      .filter(x => ready(doing(x.id)));
    if (!pairs.length) return null;
    const x = draw('quiz-can', pairs);
    return { weather: x.w, ask: `It’s ${x.w}. Can we ${doing(x.id).label}?`, pics: [srcOf(sky(x.w)), srcOf(doing(x.id))],
      options: [{ text: 'Yes, you can.' }, { text: 'No, you can’t.' }], answer: x.yes ? 0 : 1, fixed: true };
  },
};
const wearReady = name => ready(WEAR_THINGS[name].card) && name !== 'hat';
const toPutReady = w => Object.keys(WEAR_THINGS).filter(n => wearReady(n) && WEAR_THINGS[n].put.includes(w));
const notToPutReady = w => Object.keys(WEAR_THINGS).filter(n => wearReady(n) && WEAR_THINGS[n].dont.includes(w));

// 10 questions: the kinds take turns in a new order each round, so every kind comes up
function makeQuiz() {
  const out = [];
  let kinds = [];
  for (let guard = 0; out.length < QUIZ_LENGTH && guard < 60; guard++) {
    if (!kinds.length) kinds = shuffle(Object.keys(QUIZ_KINDS));
    const q = QUIZ_KINDS[kinds.pop()]();
    if (q && !out.some(o => o.ask === q.ask)) out.push(q);
  }
  return out;
}
