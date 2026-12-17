// Unit 11's words for the word review (the review itself: shared/word-review.js).
// Two tabs: the clothes we say "This is …" about, and the ones we say "These are …" about.
// Only pictures that have loaded are shown, so a new clothes picture joins by itself.

const WORD_TABS = { one: 'This is a …', many: 'These are …', people: 'Who’s that?' };

function wordList(tab) {
  if (tab === 'people') return Object.keys(PEOPLE).filter(p => ready(personCard(p)))
    .map(p => ({ picture: srcOf(personCard(p)), name: PEOPLE[p].name }));
  const ids = everydayAll().filter(id => (tab === 'one' ? !isMany(id) : isMany(id) && !isCopies(id)));
  return ids.map(id => ({ picture: srcOf(clothesCard(id)), name: wordOf(id) }));
}

const WORD_COLUMNS = { one: 5, many: 4, people: 5 };
