// Unit 10's words for the word review (the review itself: shared/word-review.js).
// Uses data.js and helpers from index.html (state, render, showScreen, img).

const WORD_TABS = { weather: 'Weather', activities: 'Activities', things: 'Things', days: 'Days' };

function wordList(tab) {
  if (tab === 'days') return DAYS.map(name => ({ picture: null, name }));
  const names = { weather: Object.fromEntries(Object.keys(WEATHER).map(id => [id, id])), activities: ACTIVITIES, things: THINGS }[tab];
  return Object.entries(names).map(([id, name]) => ({ picture: img(tab, id), name }));
}

// three or four to a row, so that the pictures stay large
const WORD_COLUMNS = { weather: 3, activities: 4, things: 3, days: 4 };
