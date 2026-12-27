// Words: the word review at the start of a lesson, the same in every unit. A grid of picture cards per tab;
// a card opens it big, Next goes through them one by one, past either end returns to the grid.
// The unit gives: WORD_TABS ({ id: 'Tab name' }, the first one opens), wordList(tab) ([{ picture, name }]),
// WORD_COLUMNS ({ tab: cards per row }, 5 when not given), and state, showScreen.
// Uses shared/lesson-kit.js (app, backButton) and shared/picture-book.js (where, bookmark, teacherBar).

const showWords = (tab = Object.keys(WORD_TABS)[0]) => showScreen('words', { tab });
const showWord = (tab, i) => showScreen('word', { tab, i });

// one big card at a time; going past either end returns to the whole list
function stepWord(delta) {
  const i = state.i + delta;
  uiSound.next();
  if (i < 0 || i >= wordList(state.tab).length) showWords(state.tab); else showWord(state.tab, i);
}

const wordPicture = w => (w.picture ? `<img src="${w.picture}" alt="">` : '');

function renderWords() {
  const tabs = Object.entries(WORD_TABS).map(([id, name]) =>
    `<button class="tab ${state.tab === id ? 'on' : ''}" data-act="tab" data-t="${id}">${name}</button>`).join('');
  const list = wordList(state.tab);
  const columns = WORD_COLUMNS[state.tab] || 5;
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
