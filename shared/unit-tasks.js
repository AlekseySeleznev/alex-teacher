// More kinds of Practice tasks for the unit kit (load after shared/unit-practice.js, before the unit's data.js).
// Units 12–15 use them. Why these kinds: docs/units-12-15.md.
//
//   listenItem({ say, choices, answer, pictures?, cards?, ask? })   the sentence is only HEARD; it is written once solved
//   memoryItem({ scene: [cards], seconds?, lines, choices, answer }) look, the picture goes away, then the question
//   fixItem('She *were* wet.', 'was', card)                          one wrong word (*…*): tap it, it is put right
//   fixItem('She was wet.', null, card)                              no mistake: "It's correct"
//   readItem(text, question, choices, answer, proof)                 text = { title, picture, lines: [sentences], by? (the name under a letter) };
//                                                                    proof: the sentence that shows the answer
//   recallItem({ word, src })                                        say the word from memory; "Again later" brings it back
//   writeItem({ title, lines, words, model })                        sentence starts for the notebook, then a model
// rememberWords(unit, older) makes the Remember exercise: Book = this unit's words, Extra = words of older units, mixed.
// Extra card fields: times (the picture n times), scale (0–1: smaller than its neighbour).

const listenItem = item => ({ kind: 'listen', cards: [], keys: [], ...item });
const memoryItem = item => ({ seconds: 8, ...chooseItem(item), kind: 'memory' });
const readItem = (text, question, choices, answer, proof) => ({ kind: 'read', cards: [], keys: [], text, question, choices, answer, proof, say: text.lines[proof] });
const recallItem = word => ({ kind: 'recall', ...word, say: word.word });
const writeItem = item => ({ kind: 'write', ...item, say: item.model.join(' ') });

function fixItem(text, right, card) {
  const words = text.split(' ');
  const wrong = words.findIndex(w => w.startsWith('*'));
  const clean = words.map(w => w.replace(/\*/g, ''));
  const end = wrong >= 0 ? clean[wrong].match(/[.?,!]*$/)[0] : '';
  const good = clean.map((w, k) => (k === wrong ? right + end : w));
  return { kind: 'fix', card: noLabel(card), words: clean, good, answer: wrong, say: good.join(' ') };
}

// ── REMEMBER: words from the bank ──────────────────────────────
const unitWords = n => (bankUnit(n)?.groups || []).flatMap(g => g.words).filter(w => w.image)
  .map(w => ({ word: w.en, src: bankSrc(w.image), unit: n }));
function rememberWords(n, older) {
  return {
    name: 'Remember?', picture: { src: bankSrc('bank/images/cast-new/sam/thinking.png') },
    book: () => shuffle(unitWords(n)).slice(0, 8).map(recallItem),
    // a few from each older unit, in a mixed order
    make: () => shuffle(older.flatMap(u => shuffle(unitWords(u)).slice(0, Math.ceil(10 / older.length)))).slice(0, 10).map(recallItem),
  };
}

// ── HELPERS FOR THE UNITS' data.js ─────────────────────────────
// the friends and the family, for sentences about them (he: he / his)
const FOLK = {
  sam: { name: 'Sam', he: true }, alice: { name: 'Alice' }, ben: { name: 'Ben', he: true }, ruby: { name: 'Ruby' },
  zoe: { name: 'Zoe' }, omar: { name: 'Omar', he: true }, sister: { name: 'Lily' }, brother: { name: 'Jake', he: true },
  mum: { name: 'Mum' }, dad: { name: 'Dad', he: true }, grandma: { name: 'Grandma' }, grandpa: { name: 'Grandpa', he: true },
};
// the right answer among the others, in a new order
function among(right, others) {
  const choices = shuffle([right, ...others]);
  return { choices, answer: choices.indexOf(right) };
}
const yesNo = (yes, a, b) => ({ choices: [a, b], answer: yes ? 0 : 1 });

// a word of the unit. words: { word: src }. way 'word': the picture → three words; 'picture': the word → three
// pictures; 'hear': the word is only heard → three pictures. frame: 'It’s a ___.'
function wordItem(word, words, way = 'word', frame = '___', others) {
  const rest = others || shuffle(Object.keys(words).filter(w => w !== word)).slice(0, 2);
  const card = w => ({ src: words[w], label: w });
  if (way === 'word') return chooseItem({ cards: [{ src: words[word], label: '' }], lines: [frame], ...among(word, rest), say: frame.replace('___', word) });
  const { choices, answer } = among(word, rest);
  const item = { pictures: true, choices: choices.map(w => noLabel(card(w))), answer, fill: word, say: word };
  return way === 'hear' ? listenItem(item) : chooseItem({ ...item, lines: [word] });
}

// sounds: text and the voice only. hear: which of the two is said; same: a word with the same sound; odd: the different one
const hearItem = (word, other) => listenItem({ say: word, ask: 'Which word do you hear?', ...among(word, [other]) });
const sameItem = (word, right, others) => chooseItem({ lines: [`Which word sounds like <b class="sound">${word}</b>?`], ...among(right, others), say: `${word}, ${right}` });
const oddItem = (odd, same) => chooseItem({ lines: ['Which word has a different sound?'], ...among(odd, same), say: `${same.join(', ')}. ${odd}!` });
// pairs: [['cub', 'cube'], …]; a and b: words with the one and the other sound
function soundRound({ pairs, a, b }) {
  const sounds = shuffle([a, b, a, b]).map((list, k) => {
    const other = list === a ? b : a, [x, y, z] = shuffle(list), rest = shuffle(other);
    return k % 2 ? oddItem(rest[0], [x, y, z]) : sameItem(x, y, rest.slice(0, 2));
  });
  return shuffle([...shuffle(pairs).slice(0, 4).map(p => hearItem(...shuffle(p))), ...sounds]);
}

// ── WHAT A NEW ITEM DOES WHEN IT OPENS ─────────────────────────
let memoryTimer = null;
function openTask(item) {
  clearTimeout(memoryTimer);
  Object.assign(state, { phase: item.kind === 'memory' ? 'look' : '', showText: false });
  // the screen may be left before the time is up: only the item still on screen reacts
  const here = () => state.screen === 'exercise' && state.items[state.i] === item && !state.solved;
  if (item.kind === 'listen' || item.heard) setTimeout(() => here() && speak(item.say), 500);
  if (item.kind === 'memory') memoryTimer = setTimeout(() => here() && hideScene(), item.seconds * 1000);
}
function hideScene() {
  if (state.phase !== 'look') return;
  clearTimeout(memoryTimer);
  state.phase = 'ask';
  render();
}

// Space on a task: true when it has been dealt with. before: ahead of the student picker
// TASK_STEPS: more kinds, { kind: (item, before) => true / false } (shared/unit-scenes.js)
const TASK_STEPS = {};
function stepTask(item, before) {
  if (TASK_STEPS[item.kind]) return TASK_STEPS[item.kind](item, before);
  if (item.kind === 'memory' && state.phase === 'look') { hideScene(); return true; }
  if (before) return false;
  if (item.kind === 'recall' || item.kind === 'write') { solve(); render(); return true; }
  if (item.kind === 'fix') { tapWord(item.answer); return true; }
  return false;
}

function tapWord(k) {
  const item = state.items[state.i];
  if (state.solved || state.tried.includes(k)) return;
  if (k === item.answer) solve();
  else { state.missed = true; state.tried.push(k); state.shake = k; state.streak = 0; uiSound.again(); }
  render();
}

// buttons of these tasks (data-act)
const TASK_ACTS = {
  hear: () => speak(state.items[state.i].say),
  showtext: () => { state.showText = !state.showText; render(); },
  hide: hideScene,
  fixword: el => tapWord(Number(el.dataset.k)),
  // the word was not known yet: it comes back at the end of the round, without a star now
  again: () => {
    const { word, src, unit } = state.items[state.i];
    state.items.push(recallItem({ word, src, unit }));
    state.stars = Math.max(0, state.stars - 1);
    state.streak = 0;
    nextItem();
  },
};

// ── SCREENS ────────────────────────────────────────────────────
function listenHtml(item) {
  const open = state.solved || state.showText;
  const cards = item.cards.map(c => cardHtml(c, widest(item.cards))).join('');
  return `<div class="hear-row"><button class="hear" data-act="hear" aria-label="Listen">${icon('listen')}</button>
      <div class="say">${open ? item.say : item.ask || 'Listen!'}</div>
      ${state.solved ? '' : `<button class="small-btn" data-act="showtext">${state.showText ? 'Hide words' : 'Show words'}</button>`}</div>
    ${cards ? `<div class="cards">${cards}</div>` : ''}${choicesHtml(item)}`;
}

function memoryHtml(item) {
  const cards = `<div class="cards">${item.cards.map(c => cardHtml(c, widest(item.cards))).join('')}</div>`;
  const scene = `<div class="cards">${item.scene.map(c => cardHtml(c, widest(item.scene))).join('')}</div>`;
  if (state.phase === 'look') return `<div class="say memory-say">Look and remember!</div>${scene}
    <div class="memory-time" style="--s: ${item.seconds}s"><i></i></div>`;
  const lines = item.lines.map(t => `<div class="say">${gapHtml(t, item)}</div>`).join('');
  return `${state.solved ? scene : item.cards.length ? cards : '<div class="cards"><div class="card gone"><b>?</b></div></div>'}
    <div class="lines">${lines}</div>${choicesHtml(item)}`;
}

function fixHtml(item) {
  const words = item.words.map((w, k) => {
    if (state.solved && k === item.answer) return `<span class="fix-word fixed"><s>${w}</s><b>${item.good[k]}</b></span>`;
    return `<button class="fix-word ${state.tried.includes(k) ? 'wrong' : ''} ${state.shake === k ? 'shake' : ''}" data-act="fixword" data-k="${k}">${w}</button>`;
  }).join('');
  const ok = state.solved && item.answer === -1 ? 'right' : state.tried.includes(-1) ? 'wrong' : '';
  return `<div class="cards">${cardHtml(item.card)}</div><div class="fix-line">${words}</div>
    <div class="choices">${state.solved && item.answer !== -1 ? '' : `<button class="choice fix-ok ${ok} ${state.shake === -1 ? 'shake' : ''}" data-act="fixword" data-k="-1"><span class="yes">${MARKS.yes}</span><span>It’s correct!</span></button>`}</div>`;
}

function readHtml(item) {
  const lines = item.text.lines.map((l, k) => `<span class="${state.solved && k === item.proof ? 'proof' : ''}">${l}</span>`).join(' ');
  return `<div class="read-page"><div class="read-sheet"><h3>${item.text.title}</h3><p>${lines}</p>${item.text.by ? `<p class="read-by">${item.text.by}</p>` : ''}</div>
    <div class="read-side"><div class="read-pic"><img src="${item.text.picture}" alt=""></div><div class="say">${item.question}</div>${choicesHtml(item)}</div></div>`;
}

function recallHtml(item) {
  const hint = item.word.split(' ').map(w => w[0] + '<i></i>'.repeat(w.length - 1)).join('&nbsp; ');
  return `<div class="cards"><div class="card"><img src="${item.src}" alt=""></div></div>
    <div class="recall-word">${state.solved ? item.word : hint}</div>
    <div class="recall-row">${state.solved ? '<button class="back" data-act="again">↺ Again later</button>' : ''}</div>`;
}

function writeHtml(item) {
  const gap = t => t.replaceAll('___', '<span class="gap">&nbsp;</span>');
  return `<div class="write-sheet"><h3>${item.title}</h3>
    ${(state.solved ? item.model : item.lines).map(l => `<p>${gap(l)}</p>`).join('')}</div>
    <div class="write-words">${item.words.map(w => `<span>${w}</span>`).join('')}</div>`;
}

const TASK_HTML = { listen: listenHtml, memory: memoryHtml, fix: fixHtml, read: readHtml, recall: recallHtml, write: writeHtml };
