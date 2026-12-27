// The New Year Party. Three places get ready for the party. In each one the class
//   1. says the six new words, 2. makes each word from its letters, 3. says what is in the place already,
//   4. reads "Put the star on the tree." and puts the thing there. Then everybody says "The star is on the tree."
// After a right answer there is no button: the class says the sentence, then the next task comes by itself (Space: at once).
// A thing in a wrong place stays there for a moment ("The star is under the tree."), so the class sees what the words mean.
// The words, the places and all positions are in data.js. Nothing is saved here; the class is the one of shared/classes.js.
//
// Keys: Space, Enter, the clicker: one step on (it shows the answer first) · → one letter as help · ← back
//       letters: make the word · 1–4: the numbered place · 0: who is next? · L: listen (not while the letters are typed)
(() => {
  const CALM = matchMedia('(prefers-reduced-motion: reduce)');
  const HOSTS = '../../bank/images/cast/';
  const LONGEST_MS = 6000;              // a thing in a wrong place comes back when the sentence is over, or after this time if there is no sound
  const REPEAT_MS = 3000;               // after the sentence of a right answer: time for the class to say it, then the next task comes
  const SURE_MS = 1200;                 // when a task came by itself, a late press on Space must not show its answer
  let cameAt = -SURE_MS;                // when the last task came by itself
  let state = { screen: 'cover' };
  let ready = [];                       // the places that are finished today
  let who = null;                       // the child who was called last

  // ── SENTENCES ────────────────────────────────────────────────
  const thing = word => PICS[word].name || 'the ' + word;
  const the = word => thing(word)[0].toUpperCase() + thing(word).slice(1);
  const order = (word, where) => `Put ${thing(word)} ${where}.`;
  const fact = (word, where) => `${the(word)} ${PICS[word].many ? 'are' : 'is'} ${where}.`;
  // the place words in colour: "on", "in front of" …
  const coloured = (text, where) => text.replace(where, where.replace(/^(.*?)(?= the )/, '<b>$1</b>'));
  const say = (text, wait = 0) => sayWords([text], undefined, wait);

  // ── A PLACE WITH ITS THINGS ──────────────────────────────────
  const place = () => PLACES[state.place];
  const words = p => p.steps.map(s => s.put);
  const spotOf = (p, step, where) => (where === step.where && step.at ? { ...p.spots[where], ...step.at } : p.spots[where]);
  function standing(word, spot) {
    const h = Math.min(PICS[word].h, spot.max || 100), cut = spot.cut || 0;
    return { h, cut, middle: spot.y - h * (1 - cut) / 2 };
  }
  function thingStyle(word, spot) {
    const { h, cut } = standing(word, spot);
    return `left:${spot.x}%;height:${h}%;bottom:${(100 - spot.y - h * cut).toFixed(2)}%;${cut ? `clip-path:inset(-20% -20% ${cut * 100}% -20%)` : ''}`;
  }
  const thingHtml = (p, step, where) => `<img src="${PICS[step.put].src}" alt="${step.put}" data-word="${step.put}" style="${thingStyle(step.put, spotOf(p, step, where))}">`;
  const partyHtml = (p, done, more = '') => `<div class="party" style="background-image:url('${p.image}')">${p.steps.slice(0, done).map(s => thingHtml(p, s, s.where)).join('')}${more}</div>`;

  // ── STEPS ────────────────────────────────────────────────────
  function go(next) {
    clearTimeout(state.timer);
    hush();
    state = { place: state.place, ...next };
    render();
  }
  function openPlace(k) {
    state = { place: k };
    for (const w of words(place())) new Image().src = PICS[w].src;
    uiSound.open();
    go({ screen: 'words' });
  }
  const mixed = word => {
    const letters = [...word];
    let out;
    do out = shuffle(letters); while (out.join('') === word);
    return out.map(ch => ({ ch, used: false }));
  };
  function openWord(i) {
    const word = words(place())[i];
    uiSound.next();
    go({ screen: 'make', i, word, letters: mixed(word), got: 0 });
    say(word, 500);
  }
  function openStep(i) {
    const p = place(), step = p.steps[i];
    // the places are numbered from left to right
    const spots = [step.where, ...step.not].map(where => ({ where, ...spotOf(p, step, where) })).sort((a, b) => a.x - b.x || a.y - b.y);
    go({ screen: 'build', i, step, spots, phase: 'ask', chosen: null, tray: state.tray || shuffle(words(p)) });
    uiSound.listen();
    say(order(step.put, step.where), 500);
  }

  // Space: one step on
  function next() {
    const s = state;
    if (s.screen === 'cover') return openPlace(PLACES.findIndex((_, k) => !ready.includes(k)) === -1 ? 0 : PLACES.findIndex((_, k) => !ready.includes(k)));
    if (s.screen === 'words') return openWord(0);
    if (s.screen === 'make') {
      if (s.got < s.word.length) return wholeWord();
      if (s.i + 1 < place().steps.length) return openWord(s.i + 1);
      uiSound.open();
      return go({ screen: 'names' });
    }
    if (s.screen === 'names') return openStep(0);
    if (s.screen === 'build') {
      if (s.phase === 'busy') return;
      if (s.phase === 'ask') return putThere(s.step.put, s.step.where, false);
      if (s.i + 1 < place().steps.length) return openStep(s.i + 1);
      if (!ready.includes(s.place)) ready.push(s.place);
      go({ screen: 'ready' });
      return cheer({ big: true });
    }
    if (s.screen === 'ready') {
      if (ready.length === PLACES.length) { go({ screen: 'end' }); say('Happy New Year!', 600); return cheer({ big: true }); }
      return openPlace(PLACES.findIndex((_, k) => !ready.includes(k)));
    }
    ready = [];
    go({ screen: 'cover' });
  }
  function back() {
    const s = state;
    if (s.screen === 'make') return s.i ? openWord(s.i - 1) : go({ screen: 'words' });
    if (s.screen === 'names') return openWord(place().steps.length - 1);
    if (s.screen === 'build' && s.phase !== 'busy') return s.i ? openStep(s.i - 1) : go({ screen: 'names' });
    if (s.screen === 'words' || s.screen === 'ready') go({ screen: 'cover' });
  }

  // ── MAKE THE WORD ────────────────────────────────────────────
  // a letter from the keyboard or from a tile (k: which tile)
  function letter(ch, k = -1) {
    const s = state;
    if (s.got >= s.word.length) return;
    const need = s.word[s.got].toLowerCase();
    if (ch.toLowerCase() !== need) {
      const tile = k >= 0 ? k : s.letters.findIndex(l => !l.used && l.ch.toLowerCase() === ch.toLowerCase());
      uiSound.again();
      const el = app.querySelector(tile >= 0 ? `[data-k="${tile}"]` : '.letters');
      if (el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
      return;
    }
    const tile = k >= 0 ? k : s.letters.findIndex(l => !l.used && l.ch.toLowerCase() === need);
    s.letters[tile].used = true;
    s.got++;
    s.from = s.got - 1;
    if (s.got === s.word.length) return wordDone(true);
    uiSound.step();
    render();
  }
  const oneLetter = () => letter(state.word[state.got] || '');
  // the class did not find it: all the letters at once, no cheer
  function wholeWord() {
    state.from = state.got;
    state.got = state.word.length;
    wordDone(false);
  }
  function wordDone(byClass) {
    render();
    if (byClass) { cheer(); surpriseMaybe(); } else uiSound.open();
    say(state.word, 700);
  }

  // ── PUT IT THERE ─────────────────────────────────────────────
  const party = () => app.querySelector('.party');
  // the picture flies from a point of the screen to its place
  function fly(img, from) {
    if (!from || CALM.matches) return;
    const r = img.getBoundingClientRect();
    if (!r.width) return;
    img.animate([{ transform: `translate(${from.x - r.left - r.width / 2}px, ${from.y - r.top - r.height / 2}px)` }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.3, .8, .4, 1)' });
  }
  const middleOf = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };

  // word: the thing that was taken; where: the place; byClass: false when Space shows the answer; from: where it was let go
  function putThere(word, where, byClass = true, from = null) {
    const s = state;
    if (s.screen !== 'build' || s.phase !== 'ask') return;
    const card = app.querySelector(`.thing[data-word="${word}"]`);
    if (word !== s.step.put) return wrongThing(card);
    const start = from || middleOf(card), right = where === s.step.where;
    s.phase = right ? 'done' : 'busy';
    s.chosen = null;
    card.classList.remove('chosen');
    card.classList.add('away');
    party().insertAdjacentHTML('beforeend', thingHtml(place(), s.step, where));
    const img = party().lastElementChild;
    img.decode?.().catch(() => {}).then(() => fly(img, start));
    if (right) {
      party().querySelectorAll('.spot').forEach(el => el.remove());
      line(fact(word, where), where, 'yes');
      app.querySelector('.side .splash-buttons').classList.add('gone');
      if (byClass) { cheer(); surpriseMaybe(); } else uiSound.open();
      return sayThenGoOn(fact(word, where), 800);
    }
    // a wrong place: everybody sees and hears where it is now, then it comes back
    uiSound.again();
    line(fact(word, where), where, 'oh');
    party().querySelector(`.spot[data-where="${where}"]`).classList.add('tried');
    const comeBack = () => {
      if (s !== state || s.phase !== 'busy') return;
      clearTimeout(s.timer);
      img.remove();
      card.classList.remove('away');
      s.phase = 'ask';
      line(order(word, s.step.where), s.step.where);
      say(order(word, s.step.where));
    };
    s.timer = setTimeout(comeBack, LONGEST_MS);
    sayWords([fact(word, where)], k => { if (k === -1) comeBack(); }, 450);
  }
  // the sentence, a pause in which the class says it, the next task. A window that is open (who is next?) holds it back.
  function sayThenGoOn(sentence, wait = 0) {
    const s = state;
    const goOn = () => {
      if (s !== state) return;
      if (document.querySelector('dialog[open]') || studentPicker.isOpen()) return after(REPEAT_MS);
      cameAt = performance.now();
      next();
    };
    const after = ms => { clearTimeout(s.timer); s.timer = setTimeout(goOn, ms); };
    after(LONGEST_MS + REPEAT_MS);      // if there is no sound at all
    sayWords([sentence], k => { if (k === -1 && s === state) after(REPEAT_MS); }, wait);
  }
  const justCame = () => performance.now() - cameAt < SURE_MS;
  function wrongThing(card) {
    const s = state;
    uiSound.again();
    s.chosen = null;
    app.querySelectorAll('.thing').forEach(el => el.classList.remove('chosen'));
    card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
  }
  function line(text, where, cls = '') {
    const el = app.querySelector('.line');
    el.className = `line pop ${cls}`;
    el.querySelector('span').innerHTML = coloured(text, where);
  }

  // a thing is dragged with the mouse or a finger; a short press only takes it, then a number is pressed
  app.addEventListener('pointerdown', e => {
    const card = e.target.closest('.thing');
    if (!card || e.button || state.screen !== 'build' || state.phase !== 'ask') return;
    e.preventDefault();
    const word = card.dataset.word, from = { x: e.clientX, y: e.clientY }, box = party();
    let ghost = null, near = null;
    const spots = [...box.querySelectorAll('.spot')].map(el => ({ el, where: el.dataset.where, ...middleOf(el) }));
    const move = ev => {
      if (!ghost) {
        if (Math.hypot(ev.clientX - from.x, ev.clientY - from.y) < 8) return;
        ghost = Object.assign(new Image(), { src: PICS[word].src, className: 'dragged' });
        ghost.style.height = Math.min(PICS[word].h, 30) / 100 * box.clientHeight + 'px';
        document.body.append(ghost);
        card.classList.add('away');
      }
      ghost.style.left = ev.clientX + 'px';
      ghost.style.top = ev.clientY + 'px';
      const byDistance = spots.map(p => ({ ...p, d: Math.hypot(p.x - ev.clientX, p.y - ev.clientY) })).sort((a, b) => a.d - b.d);
      near = byDistance[0].d < box.clientWidth * .13 ? byDistance[0] : null;
      spots.forEach(p => p.el.classList.toggle('near', near !== null && near.el === p.el));
    };
    const up = ev => {
      removeEventListener('pointermove', move);
      removeEventListener('pointerup', up);
      removeEventListener('pointercancel', up);
      if (state.screen !== 'build') return ghost?.remove();
      spots.forEach(p => p.el.classList.remove('near'));
      if (!ghost) {                                   // a short press: this thing is taken
        app.querySelectorAll('.thing').forEach(el => el.classList.toggle('chosen', el === card));
        state.chosen = word;
        return;
      }
      ghost.remove();
      card.classList.remove('away');
      dragEnd = performance.now();
      if (near && ev.type === 'pointerup' && state.phase === 'ask') putThere(word, near.where, true, { x: ev.clientX, y: ev.clientY });
    };
    addEventListener('pointermove', move);
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);
  });
  let dragEnd = 0;                                    // the click that comes after a drag is not a click

  // ── WHO IS NEXT ──────────────────────────────────────────────
  document.addEventListener('studentpicker:picked', e => {
    who = e.detail;
    const old = app.querySelector('.who-now'), html = whoHtml();
    if (old) old.outerHTML = html; else app.querySelector('.where')?.insertAdjacentHTML('beforeend', html);
  });
  document.addEventListener('classes:changed', () => { who = null; render(); });
  const whoHtml = () => (who ? `<span class="who-now" style="--c:var(--${who <= Classes.current().boys ? 'boy' : 'girl'})">${who}</span>` : '');

  // ── SCREENS ──────────────────────────────────────────────────
  const listen = '<button class="hear" data-act="hear" aria-label="Listen">' + icon('listen') + '</button>';
  const whoButton = '<button class="small-btn" data-act="who">Who is next?</button>';
  const top = (title, extra = '') => `<header>${wayHome('cover')}${where(title, extra + (['make', 'build'].includes(state.screen) ? whoHtml() : ''))}</header>`;
  const goText = () => {
    const s = state;
    if (s.screen === 'make') return s.got < s.word.length ? 'Show the word ▶' : s.i + 1 < place().steps.length ? 'Next word ▶' : 'To the picture ▶';
    return 'Show me ▶';
  };

  const SCREENS = {
    cover: () => `${teacherBar(`<button class="small-btn" data-act="classes">Class: ${Classes.current().name}</button>`)}
      <div class="cover"><img class="host" src="${HOSTS}sam.png" alt="Sam">
        <div class="cover-middle"><div class="cover-unit">Happy New Year!</div><h1 class="cover-title">The New Year Party</h1>
          <nav class="chapters">${PLACES.map((p, k) => `<button class="chapter place" data-act="place" data-p="${k}">${partyHtml(p, ready.includes(k) ? p.steps.length : 0)}<span>${p.title}</span>${ready.includes(k) ? `<b class="yes">${MARKS.yes}</b>` : ''}</button>`).join('')}</nav></div>
        <img class="host" src="${HOSTS}alice.png" alt="Alice"></div>`,

    words: () => `${top(place().title, '<span class="info">Listen and say.</span>')}
      ${teacherBar(`<button class="small-btn" data-act="picture">Go to the picture</button>`)}
      <section class="six">${words(place()).map((w, k) => `<button class="word-card" data-act="word" data-n="${k}"><img src="${PICS[w].src}" alt=""><span>${w}</span></button>`).join('')}</section>
      <footer>${listen}${nextButton('Make the words ▶')}</footer>`,

    make: () => {
      const { word, letters, got, from, i } = state, solved = got === word.length;
      return `${top('Make the word', bookmark(i + 1, place().steps.length))}
        ${teacherBar(`${whoButton}<button class="small-btn" data-act="picture">Go to the picture</button>`)}
        <section class="make"><div class="cards"><div class="card"><img src="${PICS[word].src}" alt=""></div></div>
          <div class="make-side">${listen}
            <div class="boxes build ${solved ? 'solved' : ''}" style="--n:${word.length}">${[...word].map((ch, k) => `<i class="${k < got && k >= from ? 'in' : ''}">${k < got ? ch : ''}</i>`).join('')}</div>
            <div class="letters">${letters.map((l, k) => `<button class="letter ${l.used || solved ? 'used' : ''}" data-act="letter" data-k="${k}">${l.ch}</button>`).join('')}</div></div></section>
        <footer><div class="splash-buttons">${stepBack()}${nextButton(goText())}</div></footer>`;
    },

    names: () => `${top(place().title)}
      <section class="build-screen names-only"><div class="line"><span>What can you see?</span></div>
        <div class="fit">${partyHtml(place(), 0, place().names.map(([w, x, y]) => `<button class="tag" data-act="name" data-w="${w}" style="left:${x}%;top:${y}%">${w}</button>`).join(''))}</div>
        <div class="side"><div class="splash-buttons">${stepBack()}${nextButton('Start ▶')}</div></div></section>`,

    build: () => {
      const { i, step, spots, phase, tray } = state, p = place();
      const done = phase === 'done', count = done ? i + 1 : i, placed = words(p).slice(0, count);
      const numbers = spots.map((s, k) => `<button class="spot" data-act="spot" data-where="${s.where}" style="left:${s.x}%;top:${standing(step.put, s).middle.toFixed(2)}%">${k + 1}</button>`).join('');
      return `${top(p.title, bookmark(i + 1, p.steps.length))}
        ${teacherBar(whoButton)}
        <section class="build-screen"><div class="line">${listen}<span>${coloured(done ? fact(step.put, step.where) : order(step.put, step.where), step.where)}</span></div>
          <div class="fit">${partyHtml(p, count, done ? '' : numbers)}</div>
          <div class="side"><div class="tray">${tray.map(w => `<div class="thing ${placed.includes(w) ? 'away' : ''}" data-word="${w}"><img src="${PICS[w].src}" alt="" draggable="false"></div>`).join('')}</div>
            <div class="splash-buttons ${done ? 'gone' : ''}">${stepBack()}${nextButton(done ? '' : goText())}</div></div></section>`;
    },

    ready: () => `${wayHome('cover')}
      <section class="ready-screen"><h1 class="stamp-title">${place().title} is ready!</h1><div class="fit">${partyHtml(place(), place().steps.length)}</div></section>
      <footer><span></span>${nextButton(ready.length === PLACES.length ? 'To the party ▶' : 'Next place ▶')}</footer>`,

    end: () => `${wayHome('cover')}<section class="party-end"><div class="hosts"><img src="${HOSTS}sam.png" alt="Sam"><div class="middle"><h1 class="stamp-title">Happy New Year!</h1></div><img src="${HOSTS}alice.png" alt="Alice"></div>
      <div class="three">${PLACES.map(p => partyHtml(p, p.steps.length)).join('')}</div></section>
      <footer><span></span>${nextButton('Finish ▶')}</footer>`,
  };
  function render() {
    const s = state;
    sameScreen([s.screen, s.place, s.i, s.screen === 'make' && s.got === s.word.length]);
    document.body.classList.toggle('in-game', s.screen !== 'cover');       // the Menu button stands on the cover only
    app.innerHTML = SCREENS[s.screen]();
  }

  // ── MOUSE AND KEYS ───────────────────────────────────────────
  function hear() {
    const s = state;
    if (s.screen === 'words') {
      const list = words(place()), cards = [...app.querySelectorAll('.word-card')];
      return sayWords(list, k => cards.forEach((el, n) => el.classList.toggle('now', n === k)), 0, 900);
    }
    if (s.screen === 'make') return say(s.word);
    if (s.screen !== 'build' || s.phase === 'busy') return;
    if (s.phase === 'done') sayThenGoOn(fact(s.step.put, s.step.where)); else say(order(s.step.put, s.step.where));
  }
  const ACTS = {
    next, back, hear, who: () => studentPicker.pick(),
    cover: () => go({ screen: 'cover' }),
    classes: () => Classes.open({ again: studentPicker.reset }),
    place: el => openPlace(Number(el.dataset.p)),
    picture: () => { uiSound.open(); go({ screen: 'names' }); },
    word: el => {
      const list = words(place());
      sayWords([list[el.dataset.n]], k => el.classList.toggle('now', k === 0));
    },
    name: el => say(el.dataset.w),
  };
  document.addEventListener('click', e => {
    const el = e.target.closest('#app [data-act]');
    if (!el || performance.now() - dragEnd < 60) return;
    el.blur();
    const act = el.dataset.act;
    // letters and numbers may come quickly one after another
    if (act === 'letter') return letter(state.letters[el.dataset.k].ch, Number(el.dataset.k));
    if (act === 'spot') return putThere(state.chosen || state.step.put, el.dataset.where);
    if (['next', 'back', 'cover', 'place', 'picture'].includes(act) && (tooSoon() || act === 'next' && justCame())) return;
    ACTS[act](el);
  });
  document.addEventListener('mousedown', e => { if (e.button === 1) e.preventDefault(); });
  document.addEventListener('auxclick', e => { if (e.button === 1) { e.preventDefault(); if (!tooSoon() && !justCame()) next(); } });

  // on the window and first of all: while a word is made, S and C are letters, not the surprises and the cheers
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector('dialog[open]') || studentPicker.isOpen()) return;
    const typed = /^Key([A-Z])$/.exec(e.code);
    if (state.screen === 'make' && typed) {
      e.stopPropagation();
      if (!e.repeat) letter(typed[1]);
      return;
    }
    if (e.code === 'KeyL') return e.repeat ? undefined : hear();
    if (e.code === 'Digit0' && ['make', 'build'].includes(state.screen)) return e.repeat ? undefined : studentPicker.pick();
    const n = /^(?:Digit|Numpad)([1-4])$/.exec(e.code);
    if (n && state.screen === 'build' && !e.repeat) return putThere(state.step.put, state.spots[n[1] - 1].where);
    if (n && state.screen === 'cover' && PLACES[n[1] - 1] && !e.repeat) return openPlace(n[1] - 1);
    if (e.key === 'ArrowRight' && state.screen === 'make' && state.got < state.word.length) { e.preventDefault(); return e.repeat ? undefined : oneLetter(); }
    const ahead = [' ', 'Enter', 'ArrowRight', 'PageDown'].includes(e.key), behind = ['ArrowLeft', 'Backspace', 'PageUp'].includes(e.key);
    if (!ahead && !behind) return;
    e.preventDefault();
    if (e.repeat || tooSoon() || ahead && justCame()) return;
    if (ahead) next(); else back();
  }, true);
  document.addEventListener('keyup', e => { if (e.key === ' ') e.preventDefault(); });

  cheerPictures(() => (state.place === undefined ? [] : words(place()).map(w => PICS[w].src)));
  window.HELP = { title: 'The New Year Party', about: 'Three places get ready for the party. Say the words, make them from their letters, then put every thing in its place.', rows: [
    ['Space', 'One step on. It also shows the answer. After a right answer the next task comes by itself.'],
    ['→', 'One letter as help.'],
    ['A|=…|Z', 'Make the word: the class spells it, you type it. Or a child clicks the letters.'],
    ['1|2|3|4', 'The place the class shows with fingers. Or a child drags the picture there.'],
    ['0', 'Who is next? A child from your class.'],
    ['L', 'Listen again (with the picture).'],
    ['←', 'One step back.'],
  ] };
  render();
})();
