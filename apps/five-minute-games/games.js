// Quick Games: the frame round the games. One unit, a few short games with the sentences of this unit; every game is played by the whole class.
// A game is an object in GAMES (say-it.js, magic.js, mind-reader.js, noise.js, do-and-say.js):
//   name, small, art()     its card on the cover          has(unit)      is there something for this unit?
//   rules                  two or three [picture, words] on its first screen
//   start(unit)            the state of a new game        view()         the screen
//   next(), back()         Space and ← (back may be missing; it returns false when there is nothing before)
//   go()                   the words on the yellow button
//   extra                  { key, text(), act }           one quiet button of the teacher at the bottom left
//   helps                  the words of the Help button, one for each step of H (state of H: helpNow())
//   acts, keys             more clicks and keys            end(), again   the last screen
//
// Keys: Space, Enter, →, the clicker: go on · ←: back · L: listen · H: help · 0: a student's number · the extra keys of a game stand in Help
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const HOSTS = '../../bank/images/cast/', HELP_KEY = 'fiveminutegames_help';
const GAMES = {}, ORDER = ['parrot', 'ohno', 'tiger', 'magic', 'reader', 'noise', 'mime'];
const UNITS = Object.keys(SENTENCES).map(Number);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const any = list => list[Math.floor(Math.random() * list.length)];

let unit = Number(new URLSearchParams(location.search).get('unit'));
if (!UNITS.includes(unit)) unit = 1;
let state = { screen: 'cover' };
const game = () => GAMES[state.game];
const gamesOf = n => ORDER.filter(id => GAMES[id].has(n));

// ── HELP: how much the screen shows (remembered for each game) ──
let helps = {};
try { helps = JSON.parse(localStorage.getItem(HELP_KEY)) || {}; } catch (e) { /* private window */ }
const helpNow = () => (helps[state.game] || 0) % (game()?.helps?.length || 1);
function moreHelp() {
  if (!game()?.helps) return;
  helps[state.game] = (helpNow() + 1) % game().helps.length;
  try { localStorage.setItem(HELP_KEY, JSON.stringify(helps)); } catch (e) { /* lasts until reload */ }
  render();
}
// "It’s next to the box!" → the first letter of every word: the children say the whole sentence, the screen only reminds them
const firstLetters = text => esc(text).replace(/[A-Za-z][A-Za-z’]*/g, w => `<i class="fl"><b>${w[0]}</b>${w.length > 1 ? `<u style="width:${(Math.min(w.length, 9) * .42).toFixed(2)}em"></u>` : ''}</i>`);

// ── PICTURES: see the head of data.js ───────────────────────────
function pictureHtml(p) {
  if (typeof p !== 'string') return stageHtml(p);
  const own = drawThing(p);
  return own ? `<span class="drawn">${own.html}</span>` : `<img src="${picSrc(p)}" alt="" draggable="false">`;
}
const frame = (p, cls = '') => `<div class="pic-box ${cls} ${typeof p === 'string' ? 'thing' : ''}">${pictureHtml(p)}</div>`;

// ── VOICES ─────────────────────────────────────────────────────
// All is George's voice; the parrot's is a little faster and higher, the robot's slower and deeper.
// talk(['Hello!', ['parrot', 'Hello!']])     whoever speaks now ([data-voice]) moves a little
const VOICES = { george: [1, true], parrot: [1.2, false], robot: [.88, false] };
function talk(list, wait = 300, said) {
  const lines = list.map(x => (Array.isArray(x) ? x : ['george', x]));
  state.said = list;
  sayWords(lines.map(l => l[1]), k => {
    const who = k < 0 ? '' : lines[k][0], [rate, keep] = VOICES[who || 'george'];
    player.defaultPlaybackRate = rate;
    player.preservesPitch = keep;
    app.querySelectorAll('[data-voice]').forEach(el => el.classList.toggle('speaks', el.dataset.voice === who));
    said?.(k);
  }, wait);
}
const listenButton = '<button class="hear" data-act="hear" aria-label="Listen again">' + icon('listen') + '</button>';

// ── FROM SCREEN TO SCREEN ──────────────────────────────────────
const later = (fn, ms) => { const s = state; clearTimeout(s.timer); s.timer = setTimeout(() => { if (s === state) fn(); }, ms); };
function go(next) {
  clearTimeout(state.timer);
  hush();
  stopNoise();
  state = next;
  render();
}
const cover = () => go({ screen: 'cover' });
const openGame = id => { uiSound.open(); go({ screen: 'rules', game: id }); };
function play() {
  const id = state.game;
  uiSound.next();
  go({ screen: 'play', game: id, ...GAMES[id].start(unit) });
  game().begin?.();
}
function finish(more = {}) {
  go({ ...state, screen: 'end', ...more });
  cheer({ big: true });
}
function next() {
  if (state.screen === 'cover') return openGame(gamesOf(unit)[0]);
  if (state.screen === 'rules' || state.screen === 'end') return play();
  game().next();
}
function back() {
  if (state.screen === 'play' && game().back && game().back() !== false) return;
  if (state.screen === 'rules') cover();
}

// ── SCREENS ────────────────────────────────────────────────────
const helpButton = () => (game()?.helps ? `<button class="small-btn" data-act="help" title="H">Help: ${game().helps[helpNow()]}</button>` : '');
// a row of small places: what is done and how it went ('star', 'nut' or nothing yet)
const tally = (list, n, at) => `<div class="tally">${Array.from({ length: n }, (_, k) => `<i class="${k === at ? 'now' : ''}">${list[k] === 'nut' ? NUT : list[k] ? icon('star') : ''}</i>`).join('')}</div>`;
const SCREENS = {
  cover: () => {
    const list = gamesOf(unit);
    return `${teacherBar(`<button class="small-btn" data-act="classes">Class: ${Classes.current().name}</button>`)}
      <div class="cover five-cover">
        <nav class="units" aria-label="Unit">${UNITS.map(n => `<button class="unit ${n === unit ? 'on' : ''}" data-act="unit" data-n="${n}" aria-pressed="${n === unit}" title="Unit ${n}: ${esc(TITLES[n])}">${n}</button>`).join('')}</nav>
        <div><h1 class="cover-title">Quick Games</h1><p class="cover-line">Unit ${unit}: ${esc(TITLES[unit])}</p></div>
        <nav class="games n${list.length}" aria-label="Games">${list.map(id => `<button class="chapter" data-act="game" data-id="${id}">${GAMES[id].art()}<span>${GAMES[id].name}</span></button>`).join('')}</nav>
      </div>`;
  },
  rules: () => `<header>${wayHome('cover')}</header>${teacherBar(game().bar?.() || '')}
    <section class="rules"><h1>${game().name}</h1>
      <div class="rule-row">${game().rules().map(([pic, words]) => `<div class="rule"><div class="rule-pic">${pic}</div><span>${words}</span></div>`).join('')}</div></section>
    <footer><span></span>${nextButton('Start ▶')}</footer>`,
  play: () => `<header>${wayHome('cover')}${where(game().name, game().count?.() || '')}</header>${teacherBar(helpButton())}
    ${game().view()}
    <footer>${game().extra && game().extra.on() ? `<button class="small-btn quiet" data-act="extra">${game().extra.text}</button>` : '<span></span>'}
      <div class="splash-buttons">${game().back ? stepBack() : ''}${game().go() ? nextButton(game().go()) : ''}</div></footer>`,
  end: () => `<header>${wayHome('cover')}</header><section class="end"><div class="hosts"><img src="${HOSTS}sam.png" alt="Sam"><div class="middle">${game().end?.() || '<h1 class="stamp-title">Well done!</h1>'}</div><img src="${HOSTS}alice.png" alt="Alice"></div></section>
    <footer><span></span>${nextButton(`${game().again || 'Play again'} ▶`)}</footer>`,
};
function render() {
  const s = state;
  // the same step drawn again (help, a small change) must not play its entrance a second time
  sameScreen([s.screen, s.game, unit, s.i, s.phase]);
  document.body.classList.toggle('in-game', s.screen !== 'cover');
  document.body.dataset.game = s.game || '';
  app.innerHTML = SCREENS[s.screen]();
  if (s.screen === 'play') game().drawn?.();
}

// ── MOUSE AND KEYS ─────────────────────────────────────────────
const ACTS = {
  next, back, cover: el => { if (state.screen !== 'play' || confirmed(el, 'Leave this game?')) cover(); },
  help: moreHelp, extra: () => game().extra.act(),
  hear: () => { if (state.said) talk(state.said, 0); },
  game: el => openGame(el.dataset.id),
  unit: el => { unit = Number(el.dataset.n); uiSound.button(); render(); },
  classes: () => Classes.open({ again: studentPicker.reset }),
};
document.addEventListener('click', e => {
  const el = e.target.closest('#app [data-act]');
  if (!el) return;
  if (e.detail) el.blur();                          // after the mouse Space belongs to the game again
  if (el.dataset.act === 'next' && tooSoon()) return;
  (game()?.acts?.[el.dataset.act] || ACTS[el.dataset.act])(el);
});
document.addEventListener('mousedown', e => { if (e.button === 1) e.preventDefault(); });
document.addEventListener('auxclick', e => { if (e.button === 1) { e.preventDefault(); if (!tooSoon()) next(); } });
document.addEventListener('classes:changed', () => { if (state.screen === 'cover') render(); });
const onButton = e => e.target.closest?.('button:focus-visible');
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector('dialog[open]') || studentPicker.isOpen()) return;
  const inPlay = state.screen === 'play', extra = inPlay && game().extra;
  const once = fn => { e.preventDefault(); if (!e.repeat) fn(); };
  if ([' ', 'Enter', 'ArrowRight', 'PageDown'].includes(e.key)) {
    if ([' ', 'Enter'].includes(e.key) && onButton(e)) return;
    return once(() => { if (!tooSoon()) next(); });
  }
  if (['ArrowLeft', 'Backspace', 'PageUp'].includes(e.key)) return once(back);
  if (inPlay && game().keys?.[e.code]) return once(game().keys[e.code]);
  if (e.code === 'KeyL' && inPlay) return once(ACTS.hear);
  if (e.code === 'KeyH' && inPlay) return once(moreHelp);
  if (e.key === '0' && state.screen !== 'cover') return once(() => studentPicker.pick());
  if (extra && e.code === extra.key && extra.on()) once(extra.act);
});
cheerPictures(() => SENTENCES[unit].map(s => s[0]).filter(p => typeof p === 'string' && !drawThing(p)).map(picSrc));

window.HELP = {
  title: 'Quick Games',
  about: 'Short games for the end of a lesson. The whole class speaks at the same time.',
  rows: [
    ['Space|→', 'go on'], ['←', 'back'], ['L', 'listen again'], ['H', 'more or less help on the screen'], ['0', 'a student’s number'],
    ['T', 'Parrot: the parrot tricked the class (it gets a nut)'],
    ['W', 'Tiger: somebody said the secret sentence, the tiger wakes up'],
    ['P', 'Magic screen: “Pardon?”, the class says it again'],
    ['=Mind reader', 'before the lesson, tell one child the secret (button “For the teacher”)'],
  ],
};
