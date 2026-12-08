// Unit 9's words for the word review (the review itself: shared/word-review.js).
// Uses data and helpers from index.html and free.js (state, render, FAMILY, JOBS, PLACES, DAYS, INVITES, BUSY, img).

// one Words chapter for the whole unit: the words of both dialogues
const WORD_TABS = { family: 'Family', jobs: 'Jobs', places: 'Places', days: 'Days', activities: 'Activities' };

// five to a row, so each woman stands above her partner: mum / dad, aunt / uncle ...
const FAMILY_ORDER = ['mum', 'aunt', 'grandma', 'sister', 'cousin', 'dad', 'uncle', 'grandpa', 'brother'];

// Jobs and Places are in the same order, so card 1 of Jobs works in card 1 of Places
function wordList(tab) {
  if (tab === 'family') return FAMILY_ORDER.map(id => ({ picture: img('family', id), name: id }));
  if (tab === 'days') return DAYS.map(name => ({ picture: null, name }));
  if (tab === 'activities') {
    return Object.entries({ ...INVITES, ...BUSY }).map(([id, name]) => ({ picture: img('activities', id), name }));
  }
  if (tab === 'jobs') return JOBS.map(j => ({ picture: img('workers', j.id), name: j.label }));
  return Object.entries(PLACES).map(([id, phrase]) => ({
    picture: img('places', id),
    name: phrase.replace(/^(in|on) /, ''),
  }));
}

// activity names are long: four wider cards to a row, and the name may take two lines (the rest: five)
const WORD_COLUMNS = { activities: 4 };
