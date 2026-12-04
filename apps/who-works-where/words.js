// Word review for the start of a lesson: the words of the chosen dialogue.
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

const showWords = (tab = 'family') => showScreen('words', { tab });
const showWord = (tab, i) => showScreen('word', { tab, i });

// one big card at a time; going past either end returns to the whole list
function stepWord(delta) {
  const i = state.i + delta;
  if (i < 0 || i >= wordList(state.tab).length) showWords(state.tab); else showWord(state.tab, i);
}

const wordPicture = w => (w.picture ? `<img src="${w.picture}" alt="">` : '');

function renderWords() {
  const tabs = Object.entries(WORD_TABS).map(([id, name]) =>
    `<button class="tab ${state.tab === id ? 'on' : ''}" data-act="tab" data-t="${id}">${name}</button>`).join('');
  const list = wordList(state.tab);
  // activity names are long: four wider cards to a row, and the name may take two lines
  const columns = state.tab === 'activities' ? 4 : 5;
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
