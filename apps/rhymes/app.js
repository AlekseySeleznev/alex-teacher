// Rhymes: a five-minute warm-up. The words, sentences and pictures are in data.js.
//  · 5-minute warm-up (the big button, and Space on the cover): two rhymes on cards, three "Do they rhyme?", two silly rhymes.
//  · Rhyme cards: the paper cards on the screen. The letters come first: the first sound drops in beside the rhyme (h → at), the
//    class reads the word, Space opens the picture and says it. The rhyme never moves. Then the whole family is said together.
//    Letters first, because a word may be new: nobody can name a picture of a word they do not know, but everybody can read it.
//  · Do they rhyme?: two pictures. "3, 2, 1, Show!", thumbs up or down. Two words that do not rhyme begin alike (hat, hop).
//  · Odd one out: four pictures, three rhyme; the odd one begins like one of them. Fingers 1–4.
//  · First sound: the picture and _at: which letters are missing? Fingers 1–3.
//  · Rhyme pairs: eight cards to remember, then turn over. The children call the numbers. Two cards that rhyme stay open.
//  · Silly rhymes: "The cat is on the ___." The word that rhymes finishes the sentence and the picture.
// One colour = one rhyme, on every screen. The words are written only after the answer (W shows them all the time).
// A family can have more than four words: a round deals its key word and three others, the next round (or "More words", M) the rest.
// Space goes on, L says it again, 1–8 choose, W words on / off, M more words, V voice on / off, Backspace = the cover.
// index.html?set=4 opens set 4; without it the last set comes back.

const ROOT = '../../';
const SET_KEY = 'rhymes_set', WORDS_KEY = 'rhymes_words';
const GAMES = {
  cards: { name: 'Rhyme cards',    small: 'say it together',   icon: 'words' },
  yesno: { name: 'Do they rhyme?', small: 'thumbs up, down',   icon: 'pairs' },
  odd:   { name: 'Odd one out',    small: 'show fingers',      icon: 'listen' },
  first: { name: 'First sound',    small: 'show fingers',      icon: 'practice' },
  pairs: { name: 'Rhyme pairs',    small: 'find two cards',    icon: 'star' },
  silly: { name: 'Silly rhymes',   small: 'finish it, draw it', icon: 'dialogues' },
};
const nextGame = game => (GAMES[game] ? Object.keys(GAMES)[Object.keys(GAMES).indexOf(game) + 1] : undefined);   // after the warm-up: the cover
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const recall = key => { try { return localStorage.getItem(key); } catch (e) { return null; } };
const keep = (key, value) => { try { localStorage.setItem(key, value); } catch (e) { /* lasts until reload */ } };

// ── THE SET ────────────────────────────────────────────────────
// a word: { text, onset, rime, f } (f = its family, 0–3)
const WORDS = {};
const SETS = Object.fromEntries(Object.entries(RHYME_SETS).map(([n, set]) => [n, { ...set, families: set.families.map((text, f) => {
  const list = text.trim().split(/\s+/).map(w => {
    const [onset, rime] = w.split('-');
    return (WORDS[onset + rime] = { text: onset + rime, onset, rime, f });
  });
  const same = list.every(w => w.rime === list[0].rime);
  return { f, words: list, same };
}) }]));
const SET_NUMBERS = Object.keys(SETS).map(Number);
let setNumber = [Number(new URLSearchParams(location.search).get('set')), Number(recall(SET_KEY)), SET_NUMBERS[0]].find(n => SET_NUMBERS.includes(n));
const families = () => SETS[setNumber].families;
const setWords = () => families().flatMap(fam => fam.words);
// four words of a family for Rhyme cards: the key word, then three that were not dealt yet
const dealt = {};
function fourWords(fam, must) {              // must: a word that has to be one of the four
  const [first, ...rest] = fam.words, key = `${setNumber}-${fam.f}`;
  if (rest.length <= 3) return fam.words;
  let left = dealt[key] || [];
  if (rest.includes(must)) left = [must, ...left.filter(w => w !== must)];
  const three = left.slice(0, 3);
  three.push(...shuffle(rest.filter(w => !three.includes(w))).slice(0, 3 - three.length));
  const after = left.slice(3);
  dealt[key] = after.length ? after : shuffle(rest.filter(w => !three.includes(w)));
  return [first, ...three];
}
function useSet(n) {
  if (!SET_NUMBERS.includes(n)) return;
  setNumber = n;
  keep(SET_KEY, n);
  render();
}
let wordsOn = recall(WORDS_KEY) === 'on';

const wordHtml = w => `${esc(w.onset)}<span class="rime">${esc(w.rime)}</span>`;
// the name of a family: -at; when the letters differ, its first word (bear)
const familyHtml = fam => (fam.same ? `<span class="rime">-${esc(fam.words[0].rime)}</span>` : `<span>${wordHtml(fam.words[0])}</span>`);

// ── PICTURES ───────────────────────────────────────────────────
// an emoji, a number and a colour become a picture too, so every screen only knows <img>
const svgSrc = body => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="480" height="480">${body}</svg>`);
function picSrc(text) {
  const pic = RHYME_PICS[text] || '';
  if (/\.(webp|png|jpg|svg)(\?|$)/.test(pic)) return ROOT + pic;
  const [kind, value] = pic.split(':');
  if (kind === 'num') return svgSrc(`<text x="60" y="94" font-size="${value.length > 1 ? 86 : 100}" font-weight="900" text-anchor="middle" font-family="Arial Rounded MT Bold, Arial, sans-serif" fill="#f6c457" stroke="#3b2a1e" stroke-width="3.5" stroke-linejoin="round">${value}</text>`);
  if (kind === 'blot') return svgSrc(`<path d="M22 34 C34 8 62 18 78 16 C104 14 112 40 103 56 C98 68 110 84 96 98 C82 112 66 98 52 104 C30 113 10 100 14 78 C16 64 12 52 22 34 Z" fill="${value}" stroke="#3b2a1e" stroke-width="3.500"/><path d="M36 40 C42 30 52 28 60 29" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="6" stroke-linecap="round"/>`);
  const many = [...pic.replace(/\uFE0F|\u200D/g, '')].length > 1;
  return svgSrc(`<text x="60" y="${many ? 80 : 95}" font-size="${many ? 54 : 94}" text-anchor="middle">${pic}</text>`);
}
const img = (text, cls = '', style = '') => `<img class="${cls}" src="${picSrc(text)}" alt="" draggable="false" ${style && `style="${style}"`}>`;
const nudged = ([right, up] = [0, 0]) => `--nx: ${right}vh; --ny: ${up}vh`;

// ── THE VOICE ──────────────────────────────────────────────────
// sayWords, hush, loadEarly: shared/recorded-voice.js
// the elements with data-said="0", "1" … light up one after another
const light = k => app.querySelectorAll('[data-said]').forEach(el => el.classList.toggle('now', Number(el.dataset.said) === k));
onVoiceSwitch = () => app.querySelectorAll('.now').forEach(el => el.classList.remove('now'));      // key V, shared/voice-switch.js
function hear(wait = 0) {
  if (now()) sayWords(state.solved ? now().after || now().say : now().say, light, wait);
}
// a new question: a soft note first (it also wakes up speakers that sleep), then the words
function ask() {
  uiSound.listen();
  hear(700);
}

// ── THE ROUNDS ─────────────────────────────────────────────────
// a round uses every word before one comes again
function dealer(wordsOf = f => families()[f].words) {
  const piles = families().map(() => []);
  return f => {
    if (!piles[f].length) piles[f] = shuffle(wordsOf(f));
    return piles[f].pop();
  };
}
const texts = list => list.map(w => w.text);

// Two words that do not rhyme must still be close, or nobody has to listen: they begin alike (hat – hop, pig – pen), never big – rat.
// Their ends stay very different, so a "No" is a clear no.
const startSound = onset => onset.replace(/^sch?/, 'sk').replace(/^kn/, 'n').replace(/^wr/, 'r').replace(/^wh/, 'w')
  .replace(/^ph/, 'f').replace(/^qu/, 'kw').replace(/^sh/, 'S').replace(/^ch/, 'C').replace(/^th/, 'T').replace(/^c/, 'k');
const NEAR_SOUNDS = ['pb', 'tdT', 'kg', 'fv', 'szSCj', 'mn', 'rl', 'wv'];
function alike(a, b) {                       // 3 hat – hop, 2 snake – small, 1 pig – bat, 0 big – rat
  const x = startSound(a.onset), y = startSound(b.onset);
  return x === y ? 3 : x[0] === y[0] ? 2 : NEAR_SOUNDS.some(group => group.includes(x[0]) && group.includes(y[0])) ? 1 : 0;
}
// gives the closest pair of words from two families, then the next closest … ; f = one of the two must be from this family.
// Words of this round and pairs of the last round wait their turn; a pair comes twice in a round only when no other close one is left.
const lastClose = {};
function closePicker(list, game) {
  const before = lastClose[`${setNumber}-${game}`] || [], got = lastClose[`${setNumber}-${game}`] = [], busy = new Map();
  const all = list.flatMap((a, k) => list.slice(k + 1).filter(b => b.f !== a.f).map(b => ({ two: [a, b], id: a.text + '-' + b.text, like: alike(a, b), luck: Math.random() })));
  const cost = p => (p.like ? -p.like : 20) + p.luck + 3 * p.two.filter(w => busy.has(w)).length + (before.includes(p.id) ? 2 : 0) + (got.includes(p.id) ? 10 : 0);
  return f => {
    const [best] = all.filter(p => f === undefined || p.two.some(w => w.f === f)).sort((x, y) => cost(x) - cost(y));
    got.push(best.id);
    best.two.forEach(w => busy.set(w, true));
    return shuffle(best.two);
  };
}
// two words of a family, if possible not the ones in taken. near: two that begin alike (sing – swing), so that "the same beginning" never means "No"
function rhymingTwo(list, taken, near) {
  const cost = two => two.filter(w => taken.includes(w)).length - (near && alike(...two) > 1 ? 3 : 0);
  return shuffle(list.flatMap((a, k) => list.slice(k + 1).map(b => shuffle([a, b])))).sort((x, y) => cost(x) - cost(y))[0];
}
const askYesNo = (two, answer) => ({ two, answer, choices: ['Yes', 'No'], say: texts(two), words: two });

// one pair from every family, and four close pairs that do not rhyme
function makeYesNo() {
  const close = closePicker(setWords(), 'yesno'), no = [1, 2, 3, 4].map(() => close());
  const yes = shuffle(families()).map((fam, k) => rhymingTwo(fam.words, no.flat(), k < 2));
  return shuffle([...yes.map(two => askYesNo(two, 0)), ...no.map(two => askYesNo(two, 1))]);
}
// the warm-up asks about the words that were just read
function makeWarmYesNo() {
  const read = Object.values(warm.words).flat(), close = closePicker(read, 'ask'), first = close(), second = close();
  const twoNo = Math.random() < .5 && alike(...second) > 0 && !second.some(w => first.includes(w));
  const no = twoNo ? [first, second] : [first];
  const yes = shuffle(warm.fams).slice(0, 3 - no.length).map((f, k) => rhymingTwo(warm.words[f], no.flat(), k === 0));
  return shuffle([...yes.map(two => askYesNo(two, 0)), ...no.map(two => askYesNo(two, 1))]);
}
// three words that rhyme, and one that begins like one of them
function makeOdd() {
  const close = closePicker(setWords(), 'odd');
  return [...shuffle([0, 1, 2, 3]), undefined, undefined].map(f => {         // every family once, then the two closest pairs that are left
    const two = close(f), near = two.find(w => w.f === f) || two[0], odd = two.find(w => w !== near);
    const list = shuffle([odd, near, ...shuffle(families()[near.f].words.filter(w => w !== near)).slice(0, 2)]);
    return { choices: list, answer: list.indexOf(odd), say: texts(list), after: texts(list.filter(w => w !== odd)), words: list };
  });
}
// ball-oon and rob-ot have no first sound to add, so beginnings with a vowel stay out.
// The wrong letters come ONLY from the word's own family: then every letter makes a real word that was checked (letters of other families
// can make a bad word on the board). Letters that sound the same to a Thai ear (r / l, sh / ch, c / cl …) never stand together.
const oneSound = w => !/[aeiou]/.test(w.onset.replace('qu', 'q'));
const thaiEar = onset => onset.replace('wr', 'r').replace('kn', 'n').replace('wh', 'w').replace('ph', 'f').replace('qu', 'c').replace('k', 'c')
  .replace('th', 't').replace('sh', 'ch').replace('z', 's').replace('v', 'w').replace(/(.)[lr]$/, '$1').replace('l', 'r');
function makeFirst() {
  const deal = dealer();
  return shuffle([0, 1, 2, 3, 0, 1, 2, 3]).map(f => {
    let word = deal(f);
    while (!oneSound(word)) word = deal(f);
    const onsets = [word.onset], heard = [thaiEar(word.onset)];
    for (const { onset } of shuffle(families()[f].words.filter(oneSound))) {
      if (onsets.length === 3 || heard.includes(thaiEar(onset)) || RHYME_NEVER.includes(onset + word.rime)) continue;
      onsets.push(onset);
      heard.push(thaiEar(onset));
    }
    const choices = shuffle(onsets);
    return { word, choices, answer: choices.indexOf(word.onset), say: [word.text], words: [word] };
  });
}
function makeSilly() {
  const list = shuffle(SETS[setNumber].silly);
  return (warm ? list.filter(s => warm.fams.includes(WORDS[s.answer].f)).slice(0, 2) : list).map(s => {
    const choices = shuffle([s.answer, ...s.wrong.split(' ')]);
    return { ...s, choices, answer: choices.indexOf(s.answer), word: WORDS[s.answer], say: [s.say], after: [`${s.say} ${s.answer}.`], words: [WORDS[s.who], WORDS[s.answer]] };
  });
}
function makePairs() {
  const deal = dealer();
  return shuffle([0, 1, 2, 3].flatMap(f => [deal(f), deal(f)]));
}

// ── STATE ──────────────────────────────────────────────────────
// fingers, tried, asked: what shared/unit-fingers.js looks at
let state = { screen: 'cover' };
const now = () => state.items?.[state.i];
const freshItem = () => Object.assign(state, { fingers: '', tried: [], asked: false, solved: false });

// the 5-minute warm-up: fams = its two rhymes, words = the words read of each, close = two of them that begin alike. null = one game at a time
let warm = null;
const warmLast = {};     // the rhymes of the last warm-up of a set: the next one takes the other two
function startWarm() {
  const sentences = fams => SETS[setNumber].silly.filter(s => fams.includes(WORDS[s.answer].f)).length;
  const both = shuffle([[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]]).filter(fams => sentences(fams) >= 2);
  // two rhymes with words that begin alike; the two that are left for the next warm-up must have them too
  const linked = ([a, b]) => families()[a].words.some(x => families()[b].words.some(y => alike(x, y)));
  const good = both.filter(fams => linked(fams) && linked([0, 1, 2, 3].filter(f => !fams.includes(f))));
  const pairs = good.length ? good : both;
  const used = warmLast[setNumber] || [], old = fams => fams.filter(f => used.includes(f)).length;
  const fams = shuffle(pairs.sort((x, y) => old(x) - old(y))[0]);
  warmLast[setNumber] = fams;
  warm = { fams, words: {}, close: closePicker(fams.flatMap(f => families()[f].words), 'warm')() };
  openFamily(fams[0]);
}

function start(game) {
  warm = null;
  if (game === 'warm') startWarm(); else play(game);
}
function play(game) {
  hush();
  if (game === 'cards') return openFamily(0);
  if (game === 'pairs') {
    state = { screen: 'pairs', cards: makePairs(), peek: true, open: [], found: [] };
    render();
    return sayWords(texts(state.cards), light, 900, 250);
  }
  state = { screen: game, i: 0, items: { yesno: warm ? makeWarmYesNo : makeYesNo, odd: makeOdd, first: makeFirst, silly: makeSilly }[game]() };
  freshItem();
  render();
  ask();
}
function toCover() { hush(); warm = null; state = { screen: 'cover' }; render(); }
function finish(words) {
  const said = [...new Set(words)];
  hush();
  state = { screen: 'end', game: warm ? 'warm' : state.screen, words: families().flatMap(fam => said.filter(w => w.f === fam.f).slice(0, 4)) };
  render();
  cheer({ big: true });
}

// Rhyme cards: f = the family, words = the four dealt, i = the word, shown = its picture is open, all = the whole family
const familyNow = () => families()[state.f];
const cardFamilies = () => (warm ? warm.fams : [0, 1, 2, 3]);
const nextFamily = () => cardFamilies()[cardFamilies().indexOf(state.f) + 1];
const hasMore = () => state.screen === 'cards' && familyNow().words.length > state.words.length;
function openFamily(f) {
  hush();
  const read = warm?.words[f] || [];            // More words: these are read already
  const must = warm && !read.length ? warm.close.find(w => w.f === f) : null;
  state = { screen: 'cards', f, words: fourWords(families()[f], must), i: 0, shown: false, all: false };
  if (warm) warm.words[f] = [...new Set([...read, ...state.words])];
  loadEarly(texts(state.words));
  render();
  uiSound.next();
}
function nextCard() {
  const list = state.words;
  if (!state.shown) {
    state.shown = true;
    render();
    uiSound.step();
    motionAlive(app.querySelector('.strip-pic img'), list[state.i].text);
    return sayWords([list[state.i].text], () => {}, 250);
  }
  if (!state.all && state.i + 1 < list.length) {
    hush();
    Object.assign(state, { i: state.i + 1, shown: false });
    uiSound.next();
    return render();
  }
  if (!state.all) {
    state.all = true;
    render();
    uiSound.right();
    return chant(700);
  }
  surpriseMaybe();
  if (nextFamily() !== undefined) return openFamily(nextFamily());
  play(nextGame('cards'));
}
function cardBack() {
  hush();
  if (state.all) state.all = false;
  else if (state.shown && state.i === 0) state.shown = false;
  else if (state.i > 0) Object.assign(state, { i: state.i - 1, shown: true });
  render();
}
const chant = (wait = 0) => sayWords(texts(state.words), light, wait, 200);

// the questions
function goOn() {
  surpriseMaybe();
  const last = state.i + 1 >= state.items.length;
  if (last && warm) return state.screen === 'yesno' ? play('silly') : finish(Object.values(warm.words).flat());
  if (last) return finish(state.screen === 'silly' ? [...state.items.flatMap(item => item.words), ...shuffle(setWords())] : state.items.flatMap(item => item.words));
  state.i++;
  freshItem();
  render();
  ask();
}
function solve() {
  const from = app.querySelector('.scene .hero')?.getBoundingClientRect();
  state.solved = true;
  state.fingers = state.fingers && 'show';
  const letters = state.screen === 'first' ? app.querySelector(`.choice[data-k="${now().answer}"]`)?.getBoundingClientRect() : null;
  render();
  if (from) motionFly(app.querySelector('.scene .hero'), from, 700);
  if (letters) motionFly(app.querySelector('.first .onset'), letters, 550);
  cheer({ praiseBeside: { yesno: '.two', first: '.first', silly: '.line' }[state.screen] || '' });
  hear(700);
}
function choose(k) {
  const item = now();
  if (!item || state.solved || k >= item.choices.length || state.tried.includes(k)) return;
  if (k === item.answer) return solve();
  state.tried.push(k);       // a wrong answer: a soft knock, and the words once more
  uiSound.again();
  render();
  hear(600);
}

// Rhyme pairs: two open cards that rhyme stay, two that do not are turned back by Space (or by the next card)
function turn(k) {
  if (state.peek || state.found.includes(k) || state.open.includes(k) || k >= state.cards.length) return;
  if (state.open.length === 2) state.open = [];
  state.open.push(k);
  const [a, b] = state.open.map(n => state.cards[n]);
  const pair = b && a.f === b.f;
  if (pair) { state.found.push(...state.open); state.open = []; }
  render();
  sayWords(b ? [b.text, ...(pair ? [a.text, b.text] : [])] : [a.text], () => {}, b && !pair ? 600 : 300);
  if (!pair) return uiSound[b ? 'again' : 'step']();
  if (state.found.length < state.cards.length) cheer();
  else { uiSound.right(); setTimeout(() => state.screen === 'pairs' && uiSound.star(), 600); }
}

// Space, Enter, →
function forward() {
  const { screen } = state;
  if (screen === 'cover') return start('warm');
  if (screen === 'cards') return nextCard();
  if (screen === 'end') return nextGame(state.game) ? start(nextGame(state.game)) : toCover();
  if (screen === 'pairs') {
    if (state.peek) { hush(); state.peek = false; return render(); }
    if (state.found.length === state.cards.length) return finish(state.cards);
    if (state.open.length === 2) { state.open = []; render(); }
    return;
  }
  if (state.solved) return goOn();
  if (stepFingers(now())) { hush(); light(-1); return; }   // the count is not read over
  solve();
}

// ── SCREENS ────────────────────────────────────────────────────
const listenButton = `<button class="small-btn" data-act="listen" title="L: listen again">${icon('listen')} Listen</button>`;
const moreButton = '<button class="small-btn" data-act="more" title="M: other words with this rhyme">↻ More words</button>';
const wordsButton = () => `<button class="small-btn ${wordsOn ? '' : 'off'}" data-act="words" aria-pressed="${wordsOn}" title="W: show the words all the time">Abc</button>`;
const THUMB = 'M8 29h12v28H8z M24 30 L33 8 C38 8 41.5 12 40.5 17 L38.5 26 H51.5 C55.5 26 57.8 29 57 32.5 L53 50.5 C52.2 54.1 49.8 56 46.2 56 H24 z';
const thumb = way => `<svg class="thumb ${way}" viewBox="0 0 64 64" aria-hidden="true"><path d="${THUMB}"/></svg>`;
// what the class has to do now: big, over the cards, so that the last row can read it
const askLine = text => `<p class="ask" aria-live="polite">${text}</p>`;
// the three parts of the warm-up: the full dot is now
const trail = () => (warm ? `<span class="trail" title="5-minute warm-up">${['cards', 'yesno', 'silly'].map(part => `<i class="${part === state.screen ? 'on' : ''}"></i>`).join('')}</span>` : '');
const gameHead = (question, withWords = false) => `<header>${wayHome('cover')}${where(GAMES[state.screen].name, trail() + bookmark(state.i + 1, state.items.length))}</header>
  ${teacherBar(`${fingerSwitch(now())}${withWords ? wordsButton() : ''}${listenButton}`)}${askLine(question)}`;
const goText = () => (state.solved ? (state.i + 1 < state.items.length || (warm && state.screen === 'yesno') ? 'Next ▶' : 'Finish ▶') : hasFingers(now()) && !state.fingers ? '3, 2, 1 ▶' : 'Answer ▶');
const gameFoot = () => `<footer><span class="foot-left"></span>${fingerBanner()}${nextButton(goText())}</footer>`;
const choiceClass = (item, k) => (state.solved && k === item.answer ? 'right' : state.tried.includes(k) ? 'wrong' : '');
const seeWords = () => state.solved || wordsOn;

function renderCover() {
  const chapters = Object.entries(GAMES).map(([id, g]) => `<button class="chapter" data-act="start" data-game="${id}">${icon(g.icon)}<span>${g.name}</span><small>${g.small}</small></button>`);
  app.innerHTML = `
    <div class="cover">
      <img class="host" src="${ROOT}bank/images/cast/sam.png" alt="Sam">
      <div class="cover-middle">
        <h1 class="cover-title">Rhymes</h1>
        <nav class="sets" aria-label="Set">${[...new Set(SET_NUMBERS.map(n => SETS[n].name))].map(name => `<div class="set-group ${name === SETS[setNumber].name ? 'on' : ''}"><small>${name}</small><div>${SET_NUMBERS.filter(n => SETS[n].name === name).map(n => `<button class="set ${n === setNumber ? 'on' : ''}" data-act="set" data-n="${n}" aria-pressed="${n === setNumber}">${n}</button>`).join('')}</div></div>`).join('')}</nav>
        <nav class="families" aria-label="Rhyme cards">${families().map(fam => `<button class="family f${fam.f}" data-act="family" data-k="${fam.f}" title="Rhyme cards: ${esc(texts(fam.words).join(', '))}">${img(fam.words[0].text)}${familyHtml(fam)}</button>`).join('')}</nav>
        <button class="chapter main warm" data-act="start" data-game="warm" title="Space">${icon('medal')}<span>5-minute warm-up</span><small>2 rhymes · 3 questions · 2 silly rhymes</small></button>
        <nav class="chapters">${chapters.join('')}</nav>
      </div>
      <img class="host" src="${ROOT}bank/images/cast/alice.png" alt="Alice">
    </div>`;
}

function renderCards() {
  const fam = familyNow(), list = state.words, word = list[state.i];
  const tabs = `<nav class="tabs">${cardFamilies().map(f => families()[f]).map(x => `<button class="tab f${x.f} ${x.f === state.f ? 'on' : ''}" data-act="family" data-k="${x.f}">${familyHtml(x)}</button>`).join('')}</nav>`;
  const head = `<header>${wayHome('cover')}${where(GAMES.cards.name, trail() + tabs)}</header>${teacherBar(`${hasMore() ? moreButton : ''}${listenButton}`)}`;
  if (state.all) {
    app.innerHTML = `${head}${askLine('Clap and say!')}
      <section class="stage"><div class="sheet f${fam.f}">${list.map((w, k) => `<button class="big-card ${w.text.length > 5 ? 'long' : ''}" data-act="say" data-word="${w.text}" data-said="${k}"><span class="w">${wordHtml(w)}</span>${img(w.text)}</button>`).join('')}</div></section>
      <footer><span class="foot-left"></span><div class="splash-buttons">${stepBack('step-back')}${nextButton(nextFamily() !== undefined ? 'Next rhyme ▶' : `${GAMES.yesno.name} ▶`)}</div></footer>`;
    return;
  }
  // a new word: the old first letters fall out, the new ones drop in, wait a moment beside the rhyme and join it (h … at → hat)
  const before = !state.shown && state.i > 0 && fam.same ? `<span class="ghost">${esc(list[state.i - 1].onset)}</span>` : '';
  const fresh = state.shown ? '' : fam.same ? 'in' : 'in-all';
  app.innerHTML = `${head}${askLine(state.shown ? 'Say it together!' : 'Read it!')}
    <section class="stage cards f${fam.f}">
      <div class="strip">
        <div class="strip-word ${fresh}"><span class="onset-place">${before}<span class="onset ${word.onset.length > 3 ? 'long' : ''}">${esc(word.onset)}</span></span><span class="rime">${esc(word.rime)}</span></div>
        <div class="strip-pic ${state.shown ? 'new' : ''}">${state.shown ? img(word.text) : '<b class="closed">?</b>'}</div>
        ${state.shown && RHYME_ACTIONS.includes(word.text) ? '<span class="do-it">Do it!</span>' : ''}
      </div>
      <div class="minis">${list.map((w, k) => (k < state.i || (k === state.i && state.shown)
        ? `<button class="mini ${k === state.i ? 'last' : ''}" data-act="say" data-word="${w.text}">${img(w.text)}<span>${wordHtml(w)}</span></button>` : '<span class="mini empty"></span>')).join('')}</div>
    </section>
    <footer><span class="foot-left"></span><div class="splash-buttons">${state.i || state.shown ? stepBack('step-back') : ''}${nextButton(!state.shown ? 'Picture ▶' : state.i + 1 < list.length ? 'Next word ▶' : 'All together ▶')}</div></footer>`;
}

const picCard = (w, k) => `<button class="pic-card f${w.f} ${state.solved ? 'fam' : ''}" data-act="say" data-word="${w.text}" data-said="${k}">${img(w.text)}${seeWords() ? `<span class="w">${state.solved ? wordHtml(w) : esc(w.text)}</span>` : ''}</button>`;

function renderYesNo() {
  const item = now();
  app.innerHTML = `${gameHead('Listen. Do they rhyme?', true)}
    <section class="stage ${state.solved ? 'solved' : ''}">
      <div class="two ${item.answer ? 'no' : 'yes'}">${item.two.map(picCard).join('')}</div>
      <div class="choices thumbs">${item.choices.map((c, k) => `<button class="choice ${choiceClass(item, k)}" data-act="choose" data-k="${k}">${thumb(k ? 'down' : 'up')}${c}</button>`).join('')}</div>
    </section>${gameFoot()}`;
}

function renderOdd() {
  const item = now();
  // after the answer only the three that rhyme are said
  let said = 0;
  const cards = item.choices.map((w, k) => {
    const n = state.solved ? (k === item.answer ? '' : `data-said="${said++}"`) : `data-said="${k}"`;
    return `<button class="choice pic-card f${w.f} ${state.solved && k !== item.answer ? 'fam' : ''} ${choiceClass(item, k)}" data-act="choose" data-k="${k}" ${n}>${fingerHtml(item, k)}${img(w.text)}${seeWords() ? `<span class="w">${state.solved ? wordHtml(w) : esc(w.text)}</span>` : ''}</button>`;
  });
  app.innerHTML = `${gameHead('Which one does <u>not</u> rhyme?', true)}
    <section class="stage ${state.solved ? 'solved' : ''}"><div class="four choices">${cards.join('')}</div></section>
    ${gameFoot()}`;
}

function renderFirst() {
  const item = now(), w = item.word;
  app.innerHTML = `${gameHead('Listen. What is the first sound?')}
    <section class="stage ${state.solved ? 'solved' : ''} f${w.f}">
      <div class="first">
        <button class="pic-card" data-act="listen" data-said="0">${img(w.text)}</button>
        <div class="strip-word">${state.solved ? `<span class="onset ${w.onset.length > 3 ? 'long' : ''}">${esc(w.onset)}</span>` : '<span class="onset gap-tile"></span>'}<span class="rime">${esc(w.rime)}</span></div>
      </div>
      <div class="choices">${item.choices.map((c, k) => `<button class="choice letters ${choiceClass(item, k)}" data-act="choose" data-k="${k}">${fingerHtml(item, k)}${esc(c)}</button>`).join('')}</div>
    </section>${gameFoot()}`;
}

function renderSilly() {
  const item = now();
  app.innerHTML = `${gameHead(`What rhymes with <span class="f${item.word.f}">${wordHtml(WORDS[item.who])}</span>?`)}
    <section class="stage silly ${state.solved ? 'solved' : ''}">
      <div class="scene ${state.solved ? item.put : ''}">${state.solved ? img(item.word.text, 'thing', nudged(item.nudge)) : ''}${img(item.who, 'hero')}</div>
      <div class="line f${item.word.f}"><span>${sayHtml(item)}</span>${state.solved ? `<span>${wordHtml(item.word)}.</span>` : '<span class="slot-gap"></span>'}</div>
      <div class="choices">${item.choices.map((c, k) => `<button class="choice thing-choice f${WORDS[c].f} ${choiceClass(item, k)}" data-act="choose" data-k="${k}">${fingerHtml(item, k)}${img(c)}<span>${state.solved && k === item.answer ? wordHtml(WORDS[c]) : esc(c)}</span></button>`).join('')}</div>
    </section>${gameFoot()}`;
}
// the word to rhyme with has its colour from the start: "The c[at] is on the"
const sayHtml = item => esc(item.say).replace(new RegExp(`\\b${item.who}\\b`, 'gi'), found => {
  const { onset } = WORDS[item.who];
  return `${found.slice(0, onset.length)}<span class="rime">${found.slice(onset.length)}</span>`;
});

// the cards stay in the page, so that they can turn: only their classes change
function renderPairs() {
  const { cards, open, found, peek } = state;
  const done = found.length === cards.length;
  if (!app.querySelector('.board') || app.querySelector('.board').cards !== cards) {
    app.innerHTML = `<header>${wayHome('cover')}${where(GAMES.pairs.name)}</header>${askLine('')}
      <section class="board">${cards.map((w, k) => `<button class="flip open peek f${w.f}" data-act="turn" data-k="${k}" data-said="${k}" aria-label="Card ${k + 1}"><i class="back-face"><b>${k + 1}</b></i><i class="front-face">${img(w.text)}<span>${wordHtml(w)}</span></i></button>`).join('')}</section>
      <footer></footer>`;
    app.querySelector('.board').cards = cards;
  }
  app.querySelectorAll('.flip').forEach((el, k) => {
    el.classList.toggle('peek', peek);
    el.classList.toggle('found', found.includes(k));
    el.classList.toggle('no-pair', open.length === 2 && open.includes(k));
    el.classList.toggle('open', peek || open.includes(k) || found.includes(k));
    if (!peek) el.classList.remove('now');
  });
  const hint = peek ? 'Say them. Remember!' : done ? 'Say the pairs!' : open.length === 2 ? 'They don’t rhyme.' : open.length ? 'What rhymes with it?' : 'Say a number.';
  app.querySelector('.ask').textContent = hint;
  app.querySelector('footer').innerHTML = `<span class="foot-left"></span>${peek ? nextButton('Turn over ▶') : done ? nextButton('Finish ▶') : open.length === 2 ? nextButton('Turn back ▶') : ''}`;
}

function renderEnd() {
  const again = state.game === 'warm', next = nextGame(state.game), draws = state.game === 'silly';
  app.innerHTML = `${wayHome('cover')}
    <div class="splash"><h1 class="season-garland-here">${draws ? 'Now draw your own!' : 'Well done!'}</h1>
      <p class="say-them">${draws ? 'Choose two words that rhyme.' : 'Say them all!'}</p>
      <div class="again-words">${state.words.map(w => `<button class="word f${w.f}" data-act="say" data-word="${w.text}">${wordHtml(w)}</button>`).join('')}</div>
    </div>
    <footer><button class="back" data-act="start" data-game="${state.game}">↺ ${again ? 'Two other rhymes' : 'Again'}</button>${nextButton(next ? `${GAMES[next].name} ▶` : 'Finish ▶')}</footer>`;
}

const SCREENS = { cover: renderCover, cards: renderCards, yesno: renderYesNo, odd: renderOdd, first: renderFirst, pairs: renderPairs, silly: renderSilly, end: renderEnd };
function render() {
  sameScreen([state.screen, state.f, state.i, state.shown, state.all, state.solved, state.screen === 'cover' && setNumber]);
  document.body.classList.toggle('in-game', state.screen !== 'cover');
  drawFingers();
  SCREENS[state.screen]();
}

// ── INPUT ──────────────────────────────────────────────────────
function listen() {
  if (state.screen === 'cards') return state.all ? chant() : sayWords([state.words[state.i].text]);
  hear();
}
function switchWords() {
  wordsOn = !wordsOn;
  keep(WORDS_KEY, wordsOn ? 'on' : 'off');
  render();
}
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const { act, k, n, game, word } = el.dataset;
  el.blur();
  if (act === 'set') return useSet(Number(n));
  if (act === 'say') return sayWords([word], said => el.classList.toggle('now', said === 0));
  if (act === 'listen') return listen();
  if (act === 'words') return switchWords();
  if (TASK_ACTS[act]) return TASK_ACTS[act]();
  if (tooSoon()) return;
  if (act === 'next') forward();
  else if (act === 'more') openFamily(state.f);
  else if (act === 'start') start(game);
  else if (act === 'family') openFamily(Number(k));
  else if (act === 'choose') choose(Number(k));
  else if (act === 'turn') turn(Number(k));
  else if (act === 'cover') toCover();
  else if (act === 'step-back') cardBack();
});

document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const cover = state.screen === 'cover';
  if (e.code === 'KeyL' && !cover) return listen();
  if (e.code === 'KeyW' && ['yesno', 'odd'].includes(state.screen)) return switchWords();
  if (e.code === 'KeyM' && hasMore()) return e.repeat || tooSoon() ? null : openFamily(state.f);
  if (/^[1-9]$/.test(e.key) && (now() || state.screen === 'pairs')) {
    if (e.repeat || tooSoon()) return;
    return state.screen === 'pairs' ? turn(Number(e.key) - 1) : choose(Number(e.key) - 1);
  }
  if (cover && ['ArrowLeft', 'ArrowRight'].includes(e.key)) { e.preventDefault(); return useSet(setNumber + (e.key === 'ArrowRight' ? 1 : -1)); }
  if (state.screen === 'cards' && e.key === 'ArrowLeft') { e.preventDefault(); return tooSoon() ? null : cardBack(); }
  const ahead = [' ', 'Enter', 'ArrowRight', 'PageDown'].includes(e.key);
  const behind = ['Backspace', 'PageUp'].includes(e.key);
  if (!ahead && !behind) return;
  e.preventDefault();
  if (e.repeat || tooSoon()) return;
  if (ahead) forward(); else if (!cover) toCover();
});
document.addEventListener('keyup', e => { if (e.key === ' ') e.preventDefault(); });

cheerPictures(() => setWords().map(w => picSrc(w.text)));
render();
