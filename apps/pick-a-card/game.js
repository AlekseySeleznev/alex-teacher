// Pick a Card! A child chooses a card (what kind of task, how hard), the whole class thinks and answers, the child says
// the answer and gets the points. What is on the cards: data.js. Why the game is like this: docs/quiz-board.md.
//
// Saved in this browser only, for each class: 'pickacard_2_1' = { points: { number: all points }, turns: { number: how many
// times this child has chosen }, seen: [cards the class has had] }. Numbers only, never names. Never rename the key.
// The class size and today's absent children are Pair Maker's ('pairs_…' keys, shared/pair-pool.js).
//
// Keys: Space, Enter, →, the clicker: one step on · ← back · 1–5 the answer (on the board: the column, then the row)
//       W "Good!" · L listen again · Esc the teacher's buttons (shared/picture-book.js)
(() => {
  const POINTS = [10, 20, 30, 40], NUMBER_WORDS = ['ten', 'twenty', 'thirty', 'forty'];
  const SECOND = 10;       // points after a second try, with the help of the class
  const TURNS = 11;        // cards in a game: three games = 33 children
  const GOAL = 200;        // the goal of the whole class for one game
  const TRY = 'Try it';    // the class for trying the game out: nothing is saved
  const FIX_OK = 4;        // find the mistake: the answer 5 is "It's correct!"
  const COLUMNS = PICK_A_CARD.columns;
  const count = Object.assign(document.createElement('div'), { className: 'finger-count' });
  document.body.append(count);

  // ── WHAT IS SAVED ────────────────────────────────────────────
  const recordKey = cls => 'pickacard_' + cls.replace('/', '_');
  const isNumbers = o => o && typeof o === 'object' && !Array.isArray(o) && Object.values(o).every(Number.isFinite);
  function readRecord(cls) {
    const r = cls === TRY ? null : load(recordKey(cls));
    return { points: isNumbers(r?.points) ? r.points : {}, turns: isNumbers(r?.turns) ? r.turns : {}, seen: Array.isArray(r?.seen) ? r.seen : [] };
  }
  const writeRecord = () => { if (game.cls !== TRY) save(recordKey(game.cls), game.record); };
  const cfgOf = cls => (cls === TRY ? { ...DEFAULT_CFG } : loadCfg(cls));
  const everybody = cfg => Array.from({ length: cfg.total }, (_, k) => k + 1);
  function absentToday(cls) {
    const away = cls === TRY ? null : load(storeKey('absent', cls));
    return away && away.date === today() && Array.isArray(away.list) ? away.list : [];
  }
  // how many children have chosen since the last time everybody had
  function roundOf(cls) {
    const record = readRecord(cls), turns = everybody(cfgOf(cls)).map(n => record.turns[n] || 0), least = Math.min(...turns);
    const chosen = turns.filter(t => t > least).length;
    return { chosen: chosen || !least ? chosen : turns.length, total: turns.length };
  }

  // ── THE GAME ─────────────────────────────────────────────────
  // got: today's points { number: points } · won: { 'column-row': { n, points } } · away: who is not here
  let game = { screen: 'start' };
  function newGame(cls) {
    const record = readRecord(cls);
    game = { screen: 'board', cls, cfg: cfgOf(cls), record, away: absentToday(cls), board: deal(record), got: {}, won: {}, turn: 0, who: null, open: null, column: null };
  }

  // Sixteen cards: nothing the class has had before (until a pool is used up), and no picture twice on a board.
  // The smallest pools choose first.
  function deal(record) {
    const board = COLUMNS.map(() => []), shown = new Set();
    COLUMNS.flatMap((col, c) => col.pools.map((pool, r) => ({ c, r, pool, name: `${c}${r} ` }))).sort((a, b) => a.pool.length - b.pool.length).forEach(({ c, r, pool, name }) => {
      const seen = item => record.seen.includes(name + item.id);
      if (pool.every(seen)) record.seen = record.seen.filter(id => !id.startsWith(name));
      const free = pool.filter(item => !shown.has(item.pic));
      const item = pickOne([free.filter(x => !seen(x)), pool.filter(x => !seen(x)), pool].find(list => list.length));
      if (item.pic) shown.add(item.pic);
      board[c][r] = { ...item.make(), id: name + item.id };
    });
    return board;
  }

  const cardOf = o => game.board[o.c][o.r];
  const byFingers = card => !['say', 'write'].includes(card.kind);
  const together = () => Object.values(game.got).reduce((a, b) => a + b, 0);
  const isFree = (c, r) => !(`${c}-${r}` in game.won);

  // Who chooses: somebody who is here, has not chosen today and has had the fewest turns so far, so an absent child comes
  // first next time and in three games everybody has chosen once. A boy and a girl take turns.
  function call() {
    const all = everybody(game.cfg), here = all.filter(n => !game.away.includes(n)), waiting = here.filter(n => !(n in game.got));
    const from = [waiting, here, all].find(list => list.length), turns = n => game.record.turns[n] || 0;
    const least = Math.min(...from.map(turns)), next = from.filter(n => turns(n) === least);
    const group = next.filter(n => (n <= game.cfg.boys) === (game.turn % 2 === 0));
    game.who = pickOne(group.length ? group : next);
    uiSound.student();
  }
  // the called child is not at school: on today's list of absent children (Pair Maker's too), and somebody else is called
  function notHere() {
    if (game.screen !== 'board' || game.who === null) return;
    game.away = [...new Set([...absentToday(game.cls), ...game.away, game.who])];
    if (game.cls !== TRY) save(storeKey('absent', game.cls), { date: today(), list: game.away });
    call();
    render();
  }

  function openCard(c, r) {
    if (game.who === null || !isFree(c, r)) return;
    Object.assign(game, { open: { c, r, phase: 'think', tried: [], second: false, points: 0 }, screen: 'card', column: null });
    uiSound.open();
    render();
    hear(600);
  }
  // k: the answer the child said (null on cards without answers). A mistake: the same child tries again with the class's help
  function result(right, k = null) {
    const o = game.open;
    if (o.phase !== 'done') { stopCount(); o.phase = 'show'; }
    if (o.phase !== 'show' || o.tried.includes(k)) return;
    if (right) {
      o.phase = 'done';
      o.points = o.second ? SECOND : POINTS[o.r];
      render();
      tell(cardOf(o).after);
      cheer();
      surpriseMaybe();
      return;
    }
    uiSound.again();
    if (k !== null) o.tried.push(k);
    if (o.second) o.phase = 'done'; else o.second = true;
    render();
    if (o.phase === 'done') return tell(cardOf(o).after);
    const el = k !== null && app.querySelector(`[data-k="${k}"]`);
    if (el) el.style.animation = 'quiz-shake .45s ease';
  }
  const answer = k => result(k === cardOf(game.open).answer, k);

  let timer = null;
  function stopCount() { clearTimeout(timer); count.innerHTML = ''; }
  function countDown(n) {
    count.innerHTML = n ? `<b>${n}</b>` : '<b class="show">Show!</b>';
    uiSound[n ? 'count' : 'show']();
    timer = setTimeout(() => {
      if (n) return countDown(n - 1);
      stopCount();
      if (game.open?.phase === 'count') { game.open.phase = 'show'; render(); }
    }, n ? 850 : 1100);
  }

  // the points are saved as soon as the card is put back
  function closeCard() {
    const o = game.open, { points, turns, seen } = game.record, n = game.who, id = cardOf(o).id;
    game.won[`${o.c}-${o.r}`] = { n, points: o.points };
    game.got[n] = (game.got[n] || 0) + o.points;
    points[n] = (points[n] || 0) + o.points;
    turns[n] = (turns[n] || 0) + 1;
    if (!seen.includes(id)) seen.push(id);
    game.turn++;
    writeRecord();
    Object.assign(game, { open: null, who: null, screen: game.turn === TURNS ? 'scores' : 'board' });
    render();
    if (game.screen === 'scores') cheer({ big: true });
  }

  // Space: one step
  function next() {
    const o = game.open;
    if (game.screen === 'start') return;                      // the class is chosen with a click or 1, 2, 3
    if (game.screen === 'scores') return toStart();
    if (game.screen === 'board') {
      if (game.who === null) { call(); return render(); }
      return openCard(...pickOne(COLUMNS.flatMap((_, c) => POINTS.map((_, r) => [c, r])).filter(([c, r]) => isFree(c, r))));
    }
    if (o.phase === 'done') return closeCard();
    if (o.phase === 'think') {
      o.phase = byFingers(cardOf(o)) ? 'count' : 'show';
      render();
      if (o.phase === 'count') countDown(3);
      return;
    }
    if (o.phase === 'count') { stopCount(); o.phase = 'show'; return render(); }
    o.phase = 'done';                                         // nobody knew: the answer, no points
    render();
    tell(cardOf(o).after);
  }
  // ←: a card opened by mistake goes back to the board; the scores in the middle of a game close
  function back() {
    if (game.screen === 'card' && game.open.phase !== 'done') { stopCount(); speechSynthesis?.cancel(); Object.assign(game, { open: null, screen: 'board' }); }
    else if (game.screen === 'scores' && game.turn < TURNS) game.screen = 'board';
    else return;
    render();
  }
  function toStart() { stopCount(); game = { screen: 'start' }; render(); }

  // ── VOICE ────────────────────────────────────────────────────
  const tell = text => speak(text.replace(/<br>/g, ' '));
  function hear(wait = 0) {
    const o = game.open, text = o && cardOf(o).heard;
    if (text) setTimeout(() => game.open === o && tell(text), wait);
  }

  // ── SCREENS ──────────────────────────────────────────────────
  const gapped = (text, fill) => text.replace('___', fill ? `<span class="filled">${fill}</span>` : '<span class="gap wide">&nbsp;</span>');
  const whoHtml = what => `<span class="who-now"><b>${game.who}</b>${what}</span>`;
  const top = (out, title, extra = '') => `<header>${out}${where(title, bookmark(Math.min(game.turn + 1, TURNS), TURNS) + extra)}</header>`;
  const bar = (part, all) => `<span class="goal"><i style="width:${Math.min(100, part / all * 100)}%"></i></span>`;
  const goalHtml = (more = 0) => `<div class="together"><span>Together: ${together() + more}</span>${bar(together() + more, GOAL)}<span>${GOAL}</span></div>`;

  function startHtml() {
    const classes = CLASSES.map(cls => { const { chosen, total } = roundOf(cls);
      return `<button class="chapter" data-act="class" data-c="${cls}"><span class="class-name">${cls}</span>${bar(chosen, total)}<small>${chosen} of ${total} have chosen</small></button>`; }).join('');
    return `<div class="cover"><img class="host" src="${KIT_CAST}sam.png" alt="Sam">
      <div class="cover-middle"><div class="cover-unit">Unit ${PICK_A_CARD.unit}</div><h1 class="cover-title">Pick a Card!</h1>
        <div class="cover-pics">${PICK_A_CARD.cover.map(src => `<img src="${src}" alt="">`).join('')}</div>
        <nav class="chapters">${classes}</nav>
        <button class="small-btn" data-act="class" data-c="${TRY}">Try it (no points are saved)</button></div>
      <img class="host" src="${KIT_CAST}alice.png" alt="Alice"></div>`;
  }

  function boardHtml() {
    const cells = POINTS.map((p, r) => COLUMNS.map((col, c) => {
      const w = game.won[`${c}-${r}`];
      if (!w) return `<button class="pick" data-act="open" data-c="${c}" data-r="${r}" aria-label="${col.name} ${p}"><b>${p}</b><span class="stars">${icon('star').repeat(r + 1)}</span></button>`;
      return w.points ? `<button class="pick won" disabled><b>${w.n}</b><small>+${w.points}</small></button>` : `<button class="pick gone" disabled><b>${p}</b></button>`;
    }).join('')).join('');
    // the phrase to ask with: another free card as the example each time
    const called = game.who !== null, free = COLUMNS.flatMap((_, c) => POINTS.map((_, r) => [c, r])).filter(([c, r]) => isFree(c, r));
    const [c, r] = free[(game.turn * 5 + 1) % free.length];
    return `${top(wayHome('leave'), game.cls, called ? `${whoHtml('chooses')}<span class="ask-for">“${COLUMNS[c].name} for ${NUMBER_WORDS[r]}, please!”</span>` : '<span class="info">Who chooses now?</span>')}
      ${teacherBar('<button class="small-btn" data-act="scores">Scores</button>')}
      <section class="board ${called ? '' : 'wait'}">${COLUMNS.map((col, k) => `<div class="col-name ${game.column === k ? 'on' : ''}">${icon(col.icon)}<span>${col.name}</span></div>`).join('')}${cells}</section>
      <footer>${goalHtml()}<div class="foot-right">${called ? `<button class="small-btn" data-act="nothere">${game.who} isn’t here</button>` : ''}${nextButton(called ? 'Surprise card ▶' : 'Who chooses? ▶')}</div></footer>`;
  }

  // the letters of a word or of a few words: lines, the first letter if the card gives it
  const lettersHtml = card => `<div class="recall-word ${card.first ? '' : 'letters-only'} ${card.letters.length > 10 ? 'long' : ''}">${card.letters.split(' ').map(w =>
    `<span>${card.first ? w[0] : '<i></i>'}${'<i></i>'.repeat(w.length - 1)}</span>`).join(' ')}</div>`;

  function cardHtml() {
    const o = game.open, card = cardOf(o), done = o.phase === 'done', col = COLUMNS[o.c];
    const cls = k => (done && k === card.answer ? 'right' : done || o.tried.includes(k) ? 'wrong' : '');
    const button = (k, inner, extra = '') => `<button class="qopt ${extra} ${cls(k)}" data-act="answer" data-k="${k}"><b class="qn">${k + 1}</b>${inner}</button>`;
    const model = done ? `<div class="model"><small>${card.example ? 'For example:' : 'Say it together!'}</small>${card.after}</div>` : '';
    const listen = card.heard ? `<button class="hear" data-act="hear" aria-label="Listen again">${icon('listen')}</button>` : '';
    let stage;
    if (card.kind === 'pics') {
      stage = `<section class="quiz answers-pics ${done ? 'solved' : ''}"><div class="quiz-ask">${listen}${model || `<div class="say ${card.heard ? 'heard' : ''}">${card.ask}</div>`}</div>
        <div class="qopts n3">${card.options.map((src, k) => button(k, `<img src="${src}" alt="">`, 'pic')).join('')}</div></section>`;
    } else {
      // a question that was only heard is written once it is solved; of a long text only the sentence with the answer
      const line = done && card.heard && !card.proof ? card.heard : gapped(card.ask, done && card.kind === 'words' ? card.options[card.answer] : '');
      const small = card.title ? `<small>${done ? `“${card.proof}”` : card.title}</small>` : '';
      let side = `<div class="side-hear">${listen}<div class="say">${small}${line}</div></div>`;
      if (card.kind === 'words') side += `<div class="qopts">${card.options.map((x, k) => button(k, `<span>${x}</span>`)).join('')}</div>`;
      if (card.kind === 'next' && !done) side += `<div class="order-line"><span>${card.start}</span>${'<span class="slot"></span>'.repeat(card.options.length)}</div>
        <div class="fix-line">${card.options.map((x, k) => `<button class="fix-word ${cls(k)}" data-act="answer" data-k="${k}"><i class="n">${k + 1}</i>${x}</button>`).join('')}</div>`;
      if (card.kind === 'fix') {
        side += `<div class="fix-line">${card.words.map((w, k) => (done && k === card.answer ? `<span class="fix-word fixed"><s>${w}</s><b>${card.right}</b></span>`
          : `<button class="fix-word ${o.tried.includes(k) ? 'wrong' : ''}" ${done ? 'disabled' : ''} data-act="answer" data-k="${k}"><i class="n">${k + 1}</i>${w}</button>`)).join('')}</div>`;
        if (!done || card.answer === FIX_OK) side += button(FIX_OK, '<span>It’s correct!</span>', 'fix-ok');
      }
      if (!byFingers(card) && !done) {
        if (card.letters) side += lettersHtml(card);
        if (card.start) side += `<div class="start-with">${card.start}</div>`;
        if (o.phase === 'show') side += `${o.second ? '' : '<div class="memory-time" style="--s:10s"><i></i></div>'}
          <div class="judge"><button class="good" data-act="good">Good! +${o.second ? SECOND : POINTS[o.r]}</button><button data-act="notyet">Not yet</button></div>`;
      }
      // where the answer is in the list already, the sentence is not written twice
      stage = `<section class="quiz with-pic ${done ? 'solved' : ''}"><div class="cards n${card.pics.length}">${card.pics.map(src => `<div class="card"><img src="${src}" alt=""></div>`).join('')}</div>
        <div class="quiz-side">${side}${card.kind === 'words' ? '' : model}</div></section>`;
    }
    const doing = {
      think: { say: 'Think! Then tell your partner.', write: 'Think! Then write it in your notebook.' }[card.kind] || 'Think! Then show your fingers.',
      count: '3, 2, 1 …',
      show: o.second ? 'Help your friend!' : byFingers(card) ? 'Fingers up! Now say it.' : card.kind === 'write' ? 'Everybody writes.' : 'Tell your partner. Now say it.',
      done: 'Say it together! Were you right? Draw a star.',
    }[o.phase];
    const go = {
      think: byFingers(card) ? '3, 2, 1, Show! ▶' : card.kind === 'write' ? 'Everybody writes ▶' : 'Tell your partner ▶',
      count: 'Show! ▶', show: 'Show the answer', done: game.turn === TURNS - 1 ? 'Scores ▶' : 'Board ▶',
    }[o.phase];
    const mine = done ? `<button class="team-chip ${o.points ? 'got bump' : ''}" data-act="points" title="Change the points"><span>${game.who}</span><b>+${o.points}</b></button>` : '';
    // once it is done the points are kept, so the way out is the same as the yellow button
    const out = done ? wayOut(game.turn === TURNS - 1 ? 'Scores' : 'Board', 'next') : wayOut('Board', 'back');
    return `${top(out, `${col.name}<span class="chip-pts">${POINTS[o.r]}</span>`, `${whoHtml(o.second && !done ? `try again! +${SECOND}` : '')}<span class="info">${doing}</span>`)}
      ${stage}
      <footer><div class="foot-left">${mine}${goalHtml(o.points)}</div>${nextButton(go)}</footer>`;
  }

  // Every number in its own place, never sorted by points: a star for choosing, all the points so far; today's children in colour.
  function scoresHtml() {
    const { points, turns } = game.record, all = everybody(game.cfg), columns = all.length > 33 ? 10 : 11;
    const one = n => { const had = turns[n] > 0;
      return `<div class="one ${n in game.got ? 'now' : had ? 'had' : ''}"><b>${n}</b>${had ? `<span>${icon('star')}${points[n] || ''}</span>` : ''}</div>`; };
    const middle = game.turn < TURNS;
    const zero = game.cls === TRY || !Object.keys(turns).length ? '' : '<button class="small-btn" data-act="zero">Start from zero</button>';
    return `${middle ? wayOut('Board', 'back') : wayHome('next')}
      <div class="end"><div class="end-top"><img src="${KIT_CAST}sam.png" alt=""><h1 class="stamp-title">Well done${game.cls === TRY ? '' : `, ${game.cls}`}!</h1><img src="${KIT_CAST}alice.png" alt=""></div>
        <div class="everybody" style="--n:${columns};--rows:${Math.ceil(all.length / columns)}">${all.map(one).join('')}</div>${goalHtml()}</div>
      <footer><div class="foot-left">${zero}</div>${nextButton('Finish ▶')}</footer>`;
  }

  function render() {
    const o = game.open;
    sameScreen([game.screen, game.turn, o && [o.c, o.r, o.phase === 'done']]);
    document.body.classList.toggle('in-game', game.screen !== 'start');     // hides the Menu button; the way out stands in its place
    app.innerHTML = { start: startHtml, board: boardHtml, card: cardHtml, scores: scoresHtml }[game.screen]();
  }

  // ── MOUSE AND KEYS ───────────────────────────────────────────
  const ACTS = {
    next, back, nothere: notHere, hear: () => hear(),
    class: el => { newGame(el.dataset.c); render(); },
    open: el => openCard(Number(el.dataset.c), Number(el.dataset.r)),
    answer: el => { if (game.open.phase !== 'done') answer(Number(el.dataset.k)); },
    good: () => result(true), notyet: () => result(false),
    // the teacher corrects the points: the card's own → 10 → 0 → the card's own
    points: () => { const o = game.open, steps = [...new Set([POINTS[o.r], SECOND, 0])]; o.points = steps[(steps.indexOf(o.points) + 1) % steps.length]; render(); },
    scores: () => { game.screen = 'scores'; render(); },
    leave: el => { if (!game.turn || confirmed(el, 'Tap again to leave')) toStart(); },
    // the class's points and turns are gone for good, so two taps
    zero: el => { if (!confirmed(el, 'Tap again: all points to 0')) return; game.record = { points: {}, turns: {}, seen: game.record.seen }; writeRecord(); toStart(); },
  };
  document.addEventListener('click', e => {
    const el = e.target.closest('#app [data-act]');
    if (!el || tooSoon()) return;
    el.blur();
    ACTS[el.dataset.act](el);
  });
  document.addEventListener('mousedown', e => { if (e.button === 1) e.preventDefault(); });
  document.addEventListener('auxclick', e => { if (e.button === 1 && !tooSoon()) next(); });
  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    const ahead = [' ', 'Enter', 'ArrowRight', 'PageDown'].includes(e.key), behind = ['ArrowLeft', 'Backspace', 'PageUp'].includes(e.key);
    if (ahead || behind) { e.preventDefault(); if (!tooSoon()) (ahead ? next : back)(); return; }
    // by the key's place, so they work with a Thai or a Russian keyboard too
    const digit = /^(Digit|Numpad)[1-5]$/.test(e.code) ? Number(e.code.slice(-1)) - 1 : -1;
    if (game.screen === 'start') { if (digit >= 0 && digit < CLASSES.length && !tooSoon()) { newGame(CLASSES[digit]); render(); } return; }
    if (game.screen === 'card') {
      const card = cardOf(game.open);
      if (e.code === 'KeyL') return hear();
      if (game.open.phase === 'done') return;
      if (!byFingers(card)) { if (e.code === 'KeyW') result(true); return; }
      if (digit >= 0 && (digit < (card.options || card.words).length || (card.kind === 'fix' && digit === FIX_OK))) answer(digit);
      return;
    }
    if (game.screen === 'board' && game.who !== null && digit >= 0 && digit < 4) {      // the column first, then the row
      if (game.column === null) { game.column = digit; return render(); }
      const c = game.column;
      game.column = null;
      if (isFree(c, digit)) openCard(c, digit); else render();
    }
  });
  document.addEventListener('keyup', e => { if (e.key === ' ') e.preventDefault(); });

  const pictures = PICK_A_CARD.pictures();
  loadPictures(pictures);
  cheerPictures(() => pictures.filter(src => loaded.has(src) && !src.includes('/cast')));
  render();
})();
