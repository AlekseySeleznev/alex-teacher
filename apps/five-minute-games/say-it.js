// Three games with one list of sentences (SENTENCES in data.js).
//
// PARROT, ARE YOU SURE?  The parrot says something about the picture. Right: the class says it too. Wrong: everybody is quiet.
//   Then the screen shows the sentence and the right one. The class plays together against the parrot: a star, or a nut for the parrot.
// OH NO, IT ISN’T!  Robot is always wrong. The class tells him, Robot does not believe it, the class says it louder, Robot is sorry.
// DON’T WAKE THE TIGER!  One sentence is secret. George says sentences, the class says them after him, but nobody says the secret one.
(() => {
  const ROUNDS = 8, ROBOT_ROUNDS = 6;
  const okMark = `<span class="yes">${MARKS.yes}</span>`, noMark = `<span class="no">${MARKS.no}</span>`;

  // ── THE PARROT ───────────────────────────────────────────────
  // four or five of the eight sentences are right, never more than two of one kind in a row
  function rightOrWrong(n) {
    for (;;) {
      const list = shuffle(Array.from({ length: n }, (_, k) => k % 2 === 0));
      if (!list.some((x, k) => k > 1 && x === list[k - 1] && x === list[k - 2])) return list;
    }
  }
  const saidByParrot = () => { const [, yes, no] = state.items[state.i]; return state.truth[state.i] ? yes : no; };
  const ask = () => talk([['parrot', saidByParrot()]], 700);
  GAMES.parrot = {
    name: 'Parrot, are you sure?', art: parrotHtml, has: () => true,
    rules: () => [[parrotHtml(), 'Listen to the parrot.'], [okMark, 'Right? Say it!'], [noMark, 'Wrong? Shh!']],
    start: n => ({ i: 0, phase: 'ask', items: shuffle(SENTENCES[n]).slice(0, ROUNDS), truth: rightOrWrong(ROUNDS), won: [] }),
    begin: ask,
    count: () => tally(state.won, state.items.length, state.i),
    view: () => {
      const [pic, yes, no] = state.items[state.i], open = state.phase === 'open', right = state.truth[state.i];
      return `<section class="two-sides">${frame(pic)}
        <div class="talker"><div class="bubble ${open ? (right ? 'right' : 'wrong') : ''}">${open ? `<p>${esc(right ? yes : no)}</p>${right ? okMark : noMark}` : listenButton}</div>
          ${open && !right ? `<p class="truth">${esc(yes)}</p>` : ''}
          <div class="who-talks" data-voice="parrot">${parrotHtml()}</div></div></section>`;
    },
    go: () => (state.phase === 'ask' ? 'Right or wrong? ▶' : state.i + 1 < state.items.length ? 'Next ▶' : 'Finish ▶'),
    next: () => {
      const s = state;
      if (s.phase === 'ask') {
        s.phase = 'open';
        s.won[s.i] = 'star';
        render();
        cheer({ star: true });
        return talk([s.items[s.i][1]], 700);
      }
      if (s.i + 1 === s.items.length) return finish();
      Object.assign(s, { i: s.i + 1, phase: 'ask' });
      uiSound.next();
      render();
      ask();
    },
    extra: {
      key: 'KeyT', text: 'The parrot tricked us', on: () => state.phase === 'open' && state.won[state.i] === 'star',
      act: () => { state.won[state.i] = 'nut'; uiSound.again(); render(); },
    },
    end: () => `<h1 class="stamp-title">Well done!</h1><div class="score"><div>${state.won.filter(w => w === 'star').map(() => icon('star')).join('')}</div>
      <div class="nuts">${parrotHtml()}${state.won.filter(w => w === 'nut').map(() => NUT).join('') || '<b>No nuts!</b>'}</div></div>`,
  };

  // ── OH NO, IT ISN’T! ─────────────────────────────────────────
  // robot (he is wrong) → class → robot again → class, louder → sorry
  const robotSays = () => {
    const s = state;
    talk([['robot', s.items[s.i][2]]], 600, k => { if (k === -1 && s === state && s.phase === 'robot') classTurn('class'); });
    s.wait = setTimeout(() => { if (s === state && s.phase === 'robot') classTurn('class'); }, 6000);      // no voice in this browser
  };
  function classTurn(phase) { clearTimeout(state.wait); state.phase = phase; state.said = null; render(); uiSound.count(); }
  const classLines = () => { const [, yes, , short] = state.items[state.i]; return state.phase === 'louder' ? [ohNo(short), yes] : [ohNo(short)]; };
  GAMES.ohno = {
    name: 'Oh no, it isn’t!', art: robotHtml, has: () => true,
    rules: () => [[robotHtml(), 'Robot is wrong.'], ['<div class="shout">Oh no!</div>', 'Tell him!'], ['<div class="shout big">OH NO!</div>', 'Say it louder!']],
    helps: ['words', 'first letters', 'no words'],
    start: n => ({ i: 0, phase: 'robot', items: shuffle(SENTENCES[n]).slice(0, ROBOT_ROUNDS) }),
    begin: robotSays,
    count: () => bookmark(state.i + 1, state.items.length),
    view: () => {
      const s = state, [pic, , no, short] = s.items[s.i], sorry = s.phase === 'sorry', again = ['again', 'louder'].includes(s.phase);
      const words = t => (helpNow() === 0 ? esc(t) : helpNow() === 1 ? firstLetters(t) : '').replace(/^(.*?, )(.*)$/, '$1<span>$2</span>');     // "Oh no, | she isn’t!"
      const mine = ['class', 'louder'].includes(s.phase);
      return `<section class="two-sides">${frame(pic)}
        <div class="quarrel"><div class="robot-line"><div class="who-talks" data-voice="robot">${robotHtml(sorry ? 'robot-looking' : 'robot')}</div>
            <div class="bubble robot">${sorry ? SORRY : again ? esc(ohYes(short)) : esc(no)}</div></div>
          <div class="class-line ${mine ? '' : 'later'} ${s.phase === 'louder' ? 'louder' : ''}"><div class="bubble ours">${helpNow() === 2 ? '<b class="you">You!</b>' : classLines().map(t => `<p>${words(t)}</p>`).join('')}</div></div>
          ${sorry ? `<div class="class-line"><div class="bubble ours right"><p>${esc(s.items[s.i][1])}</p></div></div>` : ''}</div></section>`;
    },
    go: () => ({ robot: '', class: 'Robot ▶', again: '', louder: 'Robot ▶', sorry: state.i + 1 < state.items.length ? 'Next ▶' : 'Finish ▶' }[state.phase]),
    next: () => {
      const s = state, short = s.items[s.i][3];
      if (s.phase === 'robot') { hush(); return classTurn('class'); }
      if (s.phase === 'class') {
        s.phase = 'again';
        render();
        talk([['robot', ohYes(short)]], 200, k => { if (k === -1 && s === state && s.phase === 'again') classTurn('louder'); });
        s.wait = setTimeout(() => { if (s === state && s.phase === 'again') classTurn('louder'); }, 6000);
        return;
      }
      if (s.phase === 'again') { hush(); return classTurn('louder'); }
      if (s.phase === 'louder') {
        s.phase = 'sorry';
        render();
        cheer();
        return talk([['robot', SORRY]], 500);
      }
      if (s.i + 1 === s.items.length) return finish();
      Object.assign(s, { i: s.i + 1, phase: 'robot' });
      uiSound.next();
      render();
      robotSays();
    },
    // L in the class's turn: George says the class's line
    keys: { KeyL: () => talk(state.said || classLines(), 0) },
  };

  // ── THE TIGER ────────────────────────────────────────────────
  // sentences that sound nearly like the secret one are the fun of it: at least two of them come
  const near = (a, b) => { const x = a.toLowerCase().split(/\W+/), y = new Set(b.toLowerCase().split(/\W+/)); return x.filter(w => y.has(w)).length / Math.max(x.length, y.size); };
  function tigerGame(n, not) {
    // Unit 13 compares animals: there everybody knows what is true, so only the true sentences come
    const all = [...new Set(SENTENCES[n].flatMap(s => (n === 13 ? [s[1]] : [s[1], s[2]])))];
    const item = any(SENTENCES[n].filter(s => s[1] !== not)), secret = item[1];
    const others = shuffle(all.filter(t => t !== secret)).sort((a, b) => near(b, secret) - near(a, secret));
    const list = shuffle([...others.slice(0, 2), ...shuffle(others.slice(2)).slice(0, 4)]);
    // the secret one: the third, fourth or fifth, and once more near the end
    const first = 2 + Math.floor(Math.random() * 2);
    list.splice(first, 0, secret);
    list.splice(first + 2 + Math.floor(Math.random() * 3), 0, secret);
    return { i: -1, phase: 'secret', item, secret, list, awake: false, woke: 0 };
  }
  const nowSaid = () => (state.i < 0 ? state.secret : state.list[state.i]);
  const sayNow = () => talk([nowSaid()], state.i < 0 ? 700 : 350);
  GAMES.tiger = {
    name: 'Don’t wake the tiger!', art: () => tigerHtml(false), has: () => true,
    rules: () => [[icon('listen'), 'Listen and say it.'], [tigerHtml(false), 'Our secret sentence? Shh!']],
    helps: ['no words', 'words'],
    start: n => tigerGame(n, state.secret),
    begin: sayNow,
    count: () => (state.i < 0 ? '' : bookmark(state.i + 1, state.list.length)),
    view: () => {
      const s = state;
      if (s.phase === 'secret') return `<section class="secret-one"><h1>Our secret sentence</h1>${frame(s.item[0])}<p>${listenButton}${esc(s.secret)}</p></section>`;
      const words = s.awake ? '' : s.phase === 'quiet' ? `<p class="shh">${icon('star')}Shh! Well done!</p>` : helpNow() ? `<p>${esc(nowSaid())}</p>` : listenButton;
      return `<section class="tiger-room ${s.awake ? 'awake' : ''}"><div class="said">${words}</div>${tigerHtml(s.awake)}${s.awake ? '<b class="roar">ROAR!</b>' : '<b class="zzz"><i>z</i><i>z</i><i>z</i></b>'}</section>`;
    },
    go: () => (state.phase === 'secret' ? 'Remember it! ▶' : state.awake ? 'Sleep, tiger! ▶' : state.i + 1 < state.list.length || (state.phase === 'said' && nowSaid() === state.secret) ? 'Next ▶' : 'Finish ▶'),
    next: () => {
      const s = state;
      if (s.awake) { s.awake = false; uiSound.step(); return render(); }
      if (s.phase === 'said' && nowSaid() === s.secret) {      // it was the secret one, and nobody said it
        s.phase = 'quiet';
        hush();
        uiSound.star();
        return render();
      }
      if (s.i + 1 === s.list.length) return finish();
      Object.assign(s, { i: s.i + 1, phase: 'said' });
      render();
      sayNow();
    },
    extra: {
      key: 'KeyW', text: 'The tiger wakes up', on: () => state.phase !== 'secret' && !state.awake,
      act: () => { hush(); state.awake = true; state.woke++; render(); playNoise('roar'); },
    },
    end: () => `<h1 class="stamp-title">Well done!</h1>${state.woke ? '' : '<p class="end-line">The tiger is sleeping!</p>'}<div class="end-tiger">${tigerHtml(false)}</div>`,
    again: 'A new secret',
  };
})();
