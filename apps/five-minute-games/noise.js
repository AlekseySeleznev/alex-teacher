// WHAT’S THAT NOISE?  The window is dark. The class hears something and says what it is; then the light goes on.
// Three small pictures under the window help (fingers: 1, 2, 3); H takes them away. The noises are in noises.js, the sentences in HEAR (data.js).
(() => {
  const ROUNDS = 6;
  const listen = wait => { const s = state; later(() => playNoise(s.items[s.i][0]), wait); };
  // the two wrong ones: with the same question if there are enough (he with he, she with she), so that the noise decides
  const choices = (list, item) => shuffle([item, ...shuffle(list.filter(x => x !== item)).sort((a, b) => (b[2] === item[2]) - (a[2] === item[2])).slice(0, 2)]);
  GAMES.noise = {
    name: 'What’s that noise?', art: () => DARK, has: n => Boolean(HEAR[n]),
    rules: () => [[DARK, 'Shh! Listen!'], [icon('listen'), 'What is it? Say it!']],
    helps: ['3 pictures', 'no pictures'],
    start: n => { const items = shuffle(HEAR[n]).slice(0, ROUNDS); return { i: 0, phase: 'dark', items, three: items.map(it => choices(HEAR[n], it)) }; },
    begin: () => listen(700),
    count: () => bookmark(state.i + 1, state.items.length),
    view: () => {
      const s = state, [, pic, ask, answer] = s.items[s.i], lit = s.phase === 'lit';
      return `<section class="noise p-${s.phase}"><p class="line">${lit ? `<em>${esc(answer)}</em>` : `${esc(ask)}`}</p>
        <div class="noise-row"><div class="room">${lit ? frame(pic) : '<div class="pic-box night"></div>'}${WINDOW(lit)}${lit ? '' : listenButton}</div>
          ${lit || helpNow() ? '' : `<div class="three">${s.three[s.i].map((it, k) => `<div>${frame(it[1])}<i class="finger">${k + 1}</i></div>`).join('')}</div>`}</div></section>`;
    },
    go: () => (state.phase === 'dark' ? 'Light on! ▶' : state.i + 1 < state.items.length ? 'Next ▶' : 'Finish ▶'),
    next: () => {
      const s = state;
      stopNoise();
      if (s.phase === 'dark') {
        s.phase = 'lit';
        render();
        cheer();
        return talk([s.items[s.i][3]], 900);
      }
      if (s.i + 1 === s.items.length) return finish();
      Object.assign(s, { i: s.i + 1, phase: 'dark', said: null });
      hush();
      uiSound.next();
      render();
      listen(800);
    },
    // L and the big button: the noise again; when the light is on, the sentence
    acts: { hear: () => hearAgain() },
    keys: { KeyL: () => hearAgain() },
  };
  function hearAgain() {
    if (state.phase === 'lit') return talk(state.said, 0);
    clearTimeout(state.timer);
    playNoise(state.items[state.i][0]);
  }
})();
