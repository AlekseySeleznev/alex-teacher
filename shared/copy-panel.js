// The copy panel: on the pair screens the left half is a sheet of exercise-book paper with a short
// dialogue; while one pair talks, the rest of the class copies it into their notebooks.
// Three dialogues per class and day (kept until "New" is pressed), so each lesson gets different ones.
//
// The app defines, before the panel is drawn:
//   COPY_KEY(cls)   the localStorage key for a class (never rename it)
//   makeCopySet()   three dialogues: [{ cards: [{ ..., mark?: 'yes' | 'no' }], lines: [{ who: 'A' | 'B', text }] }]
//   srcOf(card)     the picture of a card
// A sheet may also be "Look and write" (Unit 11): head and name (instead of "Copy" and "Dialogue 1"), lines without
// who, words (the rows of words at the bottom), colours
// ({ red: '#e0543d' }: how the colour words are painted), and fixed: true when the set never changes. {word} in a line is a gap,
// and instead of "New" there is an "Answer" button (data-act="copyanswer" → toggleCopyAnswer()) that fills the gaps.
//   copyStillGood(set)   optional: false when a kept set is of an old kind, then a new one is made
// and has room, load, save and today (pool.js), MARKS and icon (picture-book.js).
// The page needs <div id="copy-panel"></div> and body.split on the pair screens.
// Buttons: data-act="copyprev" / "copynext" / "newcopy" → stepCopy(-1) / stepCopy(1) / newCopySet().

const A = text => ({ who: 'A', text }), B = text => ({ who: 'B', text });

// { key, set: [dialogues], i: the one on show }, kept per class and day
// (the key may also change with the app's dialogue, so each dialogue keeps its own set)
let copyNow = null;
function copySet(fresh = false) {
  if (!room) return null;
  const key = COPY_KEY(room.cls);
  if (!fresh && copyNow && copyNow.key === key && copyNow.set.length) return copyNow;
  const kept = load(key);
  copyNow = !fresh && kept && kept.date === today() && Array.isArray(kept.set) && kept.set.length
    && (typeof copyStillGood !== 'function' || copyStillGood(kept.set))
    ? { key, set: kept.set, i: kept.i || 0 }
    : { key, set: makeCopySet(), i: 0 };
  saveCopy();
  return copyNow;
}
const saveCopy = () => save(copyNow.key, { date: today(), set: copyNow.set, i: copyNow.i });

function stepCopy(delta) {
  const c = copySet();
  c.i = (c.i + delta + c.set.length) % c.set.length;
  c.answer = false;           // the next sheet comes with empty gaps
  saveCopy();
  renderCopyPanel();
}

function toggleCopyAnswer() {
  const c = copySet();
  c.answer = !c.answer;
  renderCopyPanel();
}

function newCopySet() {
  copySet(true);
  renderCopyPanel();
}

// the colour words of a sheet in their own colour
const paintWords = (text, colours = {}) => text.split(' ').map(w => (colours[w]
  ? `<em class="cp-colour" style="color: ${colours[w]}">${w}</em>` : w)).join(' ');

function renderCopyPanel() {
  const panel = document.getElementById('copy-panel');
  const c = copySet();
  if (!c || !c.set.length) { panel.innerHTML = ''; lastCopyHtml = ''; return; }
  const d = c.set[c.i];
  const pics = d.cards.map(card => `<div class="cp-pic ${card.mark || ''}"><img src="${srcOf(card)}" alt="">${card.mark ? MARKS[card.mark] : ''}</div>`).join('');
  const lines = d.lines.map(l => `<div class="cp-line">${l.who ? `<b class="copy-who ${l.who}">${l.who}</b>` : ''}<span>${l.text.replace(/\{(.+?)\}/g, (_, words) => (c.answer ? `<b class="filled">${paintWords(words, d.colours)}</b>` : '<i class="gap">&nbsp;</i>'))}</span></div>`).join('');
  const words = d.words ? `<div class="cp-words">${d.words.map(row => `<div>${row.map(w => `<span>${paintWords(w, d.colours)}</span>`).join('')}</div>`).join('')}</div>` : '';
  const dots = c.set.map((_, k) => `<i class="dot ${k === c.i ? 'now' : ''}"></i>`).join('');
  const html = `
    <div class="cp-head"><b>${icon('practice')} ${d.head || 'Copy'}</b><span>${d.name || `Dialogue ${c.i + 1}`}</span>${d.fixed ? `<button class="small-btn" data-act="copyanswer" aria-pressed="${Boolean(c.answer)}">${c.answer ? 'Hide answer' : '✓ Answer'}</button>` : `<button class="small-btn" data-act="newcopy">${icon('new')} New</button>`}</div>
    <div class="cp-sheet ${d.words ? 'write' : ''}">
      <div class="cp-pics">${pics}</div>
      <div class="cp-lines">${lines}</div>${words}
    </div>
    <div class="cp-nav"><button class="cp-arrow" data-act="copyprev" aria-label="Previous">◀</button>
      <div class="dots">${dots}</div><button class="cp-arrow" data-act="copynext" aria-label="Next">▶</button></div>`;
  // the app redraws the panel on every step of the pair's dialogue: only touch it when the sheet itself
  // changes, so its ticks and crosses do not stamp again
  if (html === lastCopyHtml && panel.firstElementChild) return;
  lastCopyHtml = html;
  panel.innerHTML = html;
  fitCopySheet();
}
let lastCopyHtml = '';

// A long dialogue (six lines, some on two rows) is taller than the sheet: make its text and pictures
// smaller together, step by step, until every line is on the paper, in height and in width (--fit in picture-book.css).
function fitCopySheet() {
  const sheet = document.querySelector('#copy-panel .cp-sheet');
  if (!sheet || !sheet.offsetHeight) return;   // the panel is hidden: the observer below calls again when it shows
  const lines = sheet.querySelector('.cp-lines');
  const fits = () => lines.scrollWidth <= lines.clientWidth && lines.firstElementChild.offsetTop >= lines.offsetTop
    && lines.lastElementChild.offsetTop + lines.lastElementChild.offsetHeight <= lines.offsetTop + lines.offsetHeight;
  for (let fit = 100; fit >= 50; fit -= 2) {
    sheet.style.setProperty('--fit', fit / 100);
    if (fits()) return;
  }
}
new ResizeObserver(fitCopySheet).observe(document.getElementById('copy-panel'));   // shown, or the window resized
document.fonts.ready.then(fitCopySheet);
document.fonts.addEventListener('loadingdone', fitCopySheet);
