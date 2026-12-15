// Copy the dialogues: while the pairs talk, the rest of the class copies short dialogues into their
// notebooks, from a panel on the left of the pair screens. Three new dialogues are made from the templates
// below, one set per class and day (kept until "New" is pressed), so each lesson gets different ones.
// Uses data.js (CLOTHES, PEOPLE, ready …) and ../../shared/copy-panel.js (the panel, A, B).

const COPY_KEY = c => 'unit11_copy_' + c.replace('/', '_');

// Each template returns { lines, cards } or null when the pictures it needs are not there.
const COPY_TEMPLATES = [
  function today() {
    const one = shuffle(ones()), many = shuffle(manysWorn());
    if (one.length < 2 || many.length < 2) return null;
    return { cards: [one[0], many[0], one[1], many[1]].map(id => clothesCard(id)), lines: [
      A('What are you wearing today?'), B(`I’m wearing ${andList([one[0], many[0]])}.`),
      B('What are you wearing?'), A(`I’m wearing ${andList([one[1], many[1]])}.`),
      A(`I like your ${wordOf(many[0])}!`), B('Thank you!')] };
  },
  function look() {
    const people = peopleReady().filter(p => wearsReady(p).length >= 2);
    if (!people.length) return null;
    const p = pickOne(people), wears = shuffle(wearsReady(p)).slice(0, 2);
    return { cards: [personCard(p), ...wears.map(id => clothesCard(id))], lines: [
      A(`Look! That’s ${PEOPLE[p].name}.`), B(`What’s ${heShe(p)} wearing?`),
      A(`${HeShe(p)}’s wearing ${andList(wears)}.`), B(`I like ${PEOPLE[p].he ? 'his' : 'her'} ${wordOf(wears[0])}!`)] };
  },
  function lost() {
    const one = pickOne(ones()), many = pickOne(manys());
    if (!one || !many) return null;
    return { cards: [clothesCard(one, { mark: 'no' }), clothesCard(many, { mark: 'yes' })], lines: [
      A(`Is this your ${wordOf(one)}?`), B('No, it isn’t.'),
      A(`Are these your ${wordOf(many)}?`), B('Yes, they are. Thank you!')] };
  },
  function newThings() {
    const one = pickOne(ones()), many = pickOne(manys());
    if (!one || !many) return null;
    return { cards: [clothesCard(one), clothesCard(many)], lines: [
      A(`Look! This is my new ${wordOf(one)}.`), B('Wow! I like it!'),
      B(`These are my new ${wordOf(many)}.`), A('Wow! I like them!')] };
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
