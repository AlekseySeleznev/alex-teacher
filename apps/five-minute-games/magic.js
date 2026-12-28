// THE MAGIC SCREEN. A sentence is on the screen, the whole class says it, and it happens (Space).
// Once in every game the screen does not hear well: "Pardon? Say it again!" (P does it whenever the teacher likes).
// Unit 13: one little duck gets bigger, faster, louder …; the other units change the picture. Sentences: MAGIC in data.js.
(() => {
  const ORDERS = 10;
  // the duck: three things from 1 to 5
  const CHANGE = { 'Bigger!': ['size', 1], 'Smaller!': ['size', -1], 'Faster!': ['speed', 1], 'Slower!': ['speed', -1], 'Louder!': ['voice', 1], 'Quieter!': ['voice', -1] };
  const can = (duck, order) => { const [what, by] = CHANGE[order]; return duck[what] + by >= 1 && duck[what] + by <= 5; };
  function nextOrder(s) {
    const good = Object.keys(CHANGE).filter(o => can(s.duck, o) && CHANGE[o][0] !== (s.order && CHANGE[s.order][0]));
    return any(good);
  }
  const VOICE_SIZE = [0, 2.6, 4, 6, 9, 14];
  const duckHtml = d => `<div class="pic-box duck-box"><div class="st park">
      <div class="duck-walk" style="--time:${[0, 16, 10, 6, 3.4, 1.7][d.speed]}s"><div class="duck" style="--h:${[0, 14, 26, 42, 62, 84][d.size]}cqh;--step:${[0, 1.4, 1, .6, .36, .2][d.speed]}s"><img src="${picSrc('duck')}" alt=""><b style="font-size:${VOICE_SIZE[d.voice]}cqh">Quack!</b></div></div></div></div>`;

  const text = () => (state.duck ? state.order : state.list[state.i][0]);
  const total = () => (state.duck ? ORDERS : state.list.length);
  function show() {
    const s = state;
    if (s.duck) s.order = nextOrder(s);
    s.phase = 'say';
    s.said = [text()];
    render();
  }
  GAMES.magic = {
    name: 'The magic screen', art: () => STARS, has: n => Boolean(MAGIC[n]),
    rules: () => [['<div class="shout">Say it!</div>', 'Say it together.'], [STARS, 'Look! It happens!']],
    helps: ['words', 'first letters'],
    start: n => {
      const m = MAGIC[n], list = m.duck ? null : shuffle(m.swap);
      return { i: 0, phase: 'say', list, duck: m.duck ? { size: 2, speed: 2, voice: 2 } : null, order: null, last: m.start || null, weather: m.weather, deaf: 1 + Math.floor(Math.random() * 3) };
    },
    begin: show,
    count: () => bookmark(state.i + 1, total()),
    view: () => {
      const s = state, done = s.phase === 'done', shown = done && s.list ? s.list[s.i][1] : s.last;
      const inside = s.duck ? duckHtml(s.duck) : shown ? frame(shown) : `<div class="pic-box empty">${STARS}</div>`;
      return `<section class="magic p-${s.phase}"><div class="magic-frame">${inside}${s.phase === 'pardon' ? `<div class="bubble pardon">${PARDON.replace('? ', '?<br>')}</div>` : ''}</div>
        <p class="magic-words">${helpNow() && !done ? firstLetters(text()) : esc(text())}</p></section>`;
    },
    drawn: () => { if (state.weather) weatherFx(state.phase === 'done' ? state.list[state.i][1].bg : null); },
    go: () => (state.phase === 'done' ? (state.i + 1 < total() ? 'Next ▶' : 'Finish ▶') : 'Magic! ▶'),
    next: () => {
      const s = state;
      if (s.phase === 'done') {
        if (s.list) s.last = s.list[s.i][1];
        if (s.i + 1 === total()) { weatherFx(null); return finish(); }
        s.i++;
        uiSound.next();
        return show();
      }
      if (s.i === s.deaf && s.phase === 'say') return pardon();
      if (s.duck) { const [what, by] = CHANGE[s.order]; s.duck[what] += by; }
      s.phase = 'done';
      render();
      uiSound.star();
      if (!CALM) setTimeout(() => { const box = app.querySelector('.magic-frame'); if (box) confettiBurst(box.getBoundingClientRect()); }, 60);
      if (s.duck) later(() => playNoise('quack', [0, .08, .18, .36, .65, 1][s.duck.voice]), 700);
      surpriseMaybe();
    },
    extra: { key: 'KeyP', text: '“Pardon?”', on: () => state.phase !== 'done', act: () => pardon() },
  };
  function pardon() {
    state.deaf = -1;
    state.phase = 'pardon';
    render();
    talk([PARDON], 100);
    state.said = [text()];
  }
})();
