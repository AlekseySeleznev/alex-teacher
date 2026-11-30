// Word review for the start of a lesson: the family, every job and every workplace with its name.
// Uses data and helpers from index.html (state, render, FAMILY, JOBS, PLACES, img).

const WORD_TABS = { family: 'Family', jobs: 'Jobs', places: 'Places' };

// five to a row, so each woman stands above her partner: mum / dad, aunt / uncle ...
const FAMILY_ORDER = ['mum', 'aunt', 'grandma', 'sister', 'cousin', 'dad', 'uncle', 'grandpa', 'brother'];

// Jobs and Places are in the same order, so card 1 of Jobs works in card 1 of Places
function wordList(tab) {
  if (tab === 'family') return FAMILY_ORDER.map(id => ({ picture: img('family', id), name: id }));
  if (tab === 'jobs') return JOBS.map(j => ({ picture: img('items', j.id), name: j.label }));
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

function renderWords() {
  const tabs = Object.entries(WORD_TABS).map(([id, name]) =>
    `<button class="tab ${state.tab === id ? 'on' : ''}" data-act="tab" data-t="${id}">${name}</button>`).join('');
  app.innerHTML = `
    <header><button class="back" data-act="back">◀ Back</button><div class="tabs">${tabs}</div><div class="info">Tap a card to see it big</div></header>
    <div class="word-grid" style="grid-template-rows: repeat(${Math.ceil(wordList(state.tab).length / 5)}, minmax(0, 1fr))">${wordList(state.tab).map((w, i) => `<button class="word-card" data-act="word" data-i="${i}">
      <img src="${w.picture}" alt=""><span>${w.name}</span></button>`).join('')}</div>`;
}

function renderWord() {
  const list = wordList(state.tab);
  const w = list[state.i];
  app.innerHTML = `
    <header><button class="back" data-act="grid">▦ All ${WORD_TABS[state.tab].toLowerCase()}</button><div></div><div class="info">${state.i + 1} / ${list.length}</div></header>
    <div class="word-big"><img src="${w.picture}" alt=""><span>${w.name}</span></div>
    <footer><button class="back" data-act="back">◀ Back</button><button class="next ready" data-act="next">Next ▶</button></footer>`;
}
