// Copy the dialogues: while the pairs talk, the rest of the class copies short dialogues into their
// notebooks, from a panel on the left of the pair screens. Three new dialogues are made from the templates
// below, one set per class and day (kept until "New" is pressed), so each lesson gets different ones.
// Uses data.js, practice.js (ready, srcOf, pickOne) and ../../shared/copy-panel.js (the panel, A, B).

const COPY_KEY = c => 'unit10_copy_' + c.replace('/', '_');

// activities done indoors: never "Let's … !" as the answer to bad weather outside
const INDOORS = ['read-book', 'watch-tv', 'play-game'];
const outdoor = id => !INDOORS.includes(id);

const canDo = w => Object.keys(CAN_RULES).filter(id => ready(doing(id)) && CAN_RULES[id].yes.includes(w));
const cannotDo = w => Object.keys(CAN_RULES).filter(id => ready(doing(id)) && CAN_RULES[id].no.includes(w));
const toPut = w => Object.keys(WEAR_THINGS).filter(n => ready(WEAR_THINGS[n].card) && WEAR_THINGS[n].put.includes(w));
const notToPut = w => Object.keys(WEAR_THINGS).filter(n => ready(WEAR_THINGS[n].card) && WEAR_THINGS[n].dont.includes(w));
const act = id => doing(id).label;

// what someone says when good weather turns bad
const SURPRISE = {
  raining: ['I haven’t got my umbrella!', thingCard('umbrella')],
  cold:    ['Put on your coat!', wearCard('coat')],
  windy:   ['My hat! Catch it!', thingCard('my-hat')],
};

// Each template returns { lines, cards } or null when the pictures it needs are not there.
const COPY_TEMPLATES = [
  function friends() {
    const w = pickOne(Object.keys(WEATHER).filter(w => canDo(w).some(outdoor) && toPut(w).length));
    if (!w) return null;
    const id = pickOne(canDo(w).filter(outdoor)), thing = pickOne(toPut(w));
    return { cards: [weatherCard(w), doing(id), wearCard(thing)], lines: [
      A('What’s the weather like today?'), B(`It’s ${w}.`), A(`Let’s ${act(id)}!`),
      B('Great idea!'), A(`Put on your ${thing}.`), B('OK!')] };
  },
  function askMum() {
    const w = pickOne(Object.keys(WEATHER).filter(w => cannotDo(w).length && canDo(w).length));
    if (!w) return null;
    const no = pickOne(cannotDo(w)), yes = pickOne(canDo(w));
    return { cards: [weatherCard(w), doing(no, { mark: 'no' }), doing(yes, { mark: 'yes' })], lines: [
      A(`Mum, can we ${act(no)}?`), B(`No, you can’t. It’s ${w}.`), A(`Can we ${act(yes)}?`),
      B('Yes, you can.'), A('Thank you, Mum!')] };
  },
  function surprise() {
    const first = pickOne(['sunny', 'hot'].filter(w => canDo(w).some(outdoor)));
    // from hot weather straight to cold would be silly
    const second = pickOne(Object.keys(SURPRISE).filter(w => first === 'sunny' || w !== 'cold'));
    if (!first) return null;
    const id = pickOne(canDo(first).filter(outdoor));
    const [reaction, card] = SURPRISE[second];
    return { cards: [weatherCard(first), doing(id), weatherCard(second), card], lines: [
      A(`It’s ${first}. Let’s ${act(id)}!`), B('Great idea!'), A(`Oh no! Now it’s ${second}!`),
      B(reaction), A('Let’s go home.'), B('OK.')] };
  },
  function goOutside() {
    const w = pickOne(Object.keys(WEATHER).filter(w => toPut(w).length && notToPut(w).length));
    if (!w) return null;
    const dont = pickOne(notToPut(w)), put = pickOne(toPut(w));
    return { cards: [weatherCard(w), wearCard(dont, { mark: 'no' }), wearCard(put, { mark: 'yes' })], lines: [
      A('Can I go outside, please?'), B('What’s the weather like?'), A(`It’s ${w}.`),
      B(`Don’t put on your ${dont}. Put on your ${put}.`), A('OK. Bye!')] };
  },
];

// three dialogues, each from a different template
function makeCopySet() {
  const set = [];
  for (const k of shuffle(COPY_TEMPLATES.map((_, k) => k))) {
    const made = COPY_TEMPLATES[k]();
    if (made) set.push(made);
    if (set.length === 3) break;
  }
  return set;
}

// the panel itself (copySet, stepCopy, newCopySet, renderCopyPanel) is in ../../shared/copy-panel.js
