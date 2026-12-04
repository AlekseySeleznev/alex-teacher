// Word review for the start of a lesson.
// Uses data.js and helpers from index.html (state, render, showScreen, img).

const WORD_TABS = { weather: 'Weather', activities: 'Activities', things: 'Things', days: 'Days' };

function wordList(tab) {
  if (tab === 'days') return DAYS.map(name => ({ picture: null, name }));
  const names = { weather: Object.fromEntries(Object.keys(WEATHER).map(id => [id, id])), activities: ACTIVITIES, things: THINGS }[tab];
  return Object.entries(names).map(([id, name]) => ({ picture: img(tab, id), name }));
}

const showWords = (tab = 'weather') => showScreen('words', { tab });
const showWord = (tab, i) => showScreen('word', { tab, i });

// one big card at a time; going past either end returns to the whole list
function stepWord(delta) {
  const i = state.i + delta;
  if (i < 0 || i >= wordList(state.tab).length) showWords(state.tab); else showWord(state.tab, i);
}

const wordPicture = w => (w.picture ? `<img src="${w.picture}" alt="">` : '');
// three or four to a row, so that the pictures stay large
const WORD_COLUMNS = { weather: 3, activities: 4, things: 3, days: 4 };

function renderWords() {
  const tabs = Object.entries(WORD_TABS).map(([id, name]) =>
    `<button class="tab ${state.tab === id ? 'on' : ''}" data-act="tab" data-t="${id}">${name}</button>`).join('');
  const list = wordList(state.tab);
  const columns = WORD_COLUMNS[state.tab];
  app.innerHTML = `
    <header>${where('Words')}<div class="tabs">${tabs}</div></header>${teacherBar(backButton)}
    <div class="word-grid ${state.tab}" style="grid-template-columns: repeat(${columns}, minmax(0, 1fr)); grid-template-rows: repeat(${Math.ceil(list.length / columns)}, minmax(0, 1fr))">${list.map((w, i) =>
      `<button class="word-card" data-act="word" data-i="${i}">${wordPicture(w)}<span>${w.name}</span></button>`).join('')}</div>`;
}

function renderWord() {
  const list = wordList(state.tab);
  const w = list[state.i];
  app.innerHTML = `
    <header>${where(WORD_TABS[state.tab], bookmark(state.i + 1, list.length))}</header>
    ${teacherBar(`<button class="back" data-act="grid">▦ All ${WORD_TABS[state.tab].toLowerCase()}</button>${backButton}`)}
    <div class="word-big ${state.tab}">${wordPicture(w)}<span>${w.name}</span></div>
    <footer><span></span><button class="next ready" data-act="next">Next ▶</button></footer>`;
}
