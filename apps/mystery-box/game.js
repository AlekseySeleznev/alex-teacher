// Mystery Box. An animal hides in the box, six cards stand round it, and the class has five questions.
//   1. Four questions are on the screen. A child asks one ("Is it bigger than a donkey?"), the teacher clicks it, the box answers.
//   2. The CLASS says which cards go away. The teacher turns them over; the game never does it by itself. A card that must
//      stay comes back, and the line says why ("The goat isn’t bigger than a donkey."). "Ready" shows what was missed.
//   3. "Is it a donkey?" opens the box. A wrong guess costs a question. After the five questions the class can still guess,
//      as often as it likes, and the box opens in any case. No clock, no points, nothing to lose.
// The screen shows only what the class needs for this step: while it works on one question, the others are not there.
// Words, facts and the choice of cards and questions are in data.js. Saved in the browser: how much help the questions show, and whether the voice is on.
//
// Keys: Space, Enter, the clicker: the yellow button · 1–4: a question · G: guess · 0: who asks? · H: less help · L: listen · M: voice on or off
//       Tab and Enter reach every card and every button.
(() => {
  const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HOSTS = '../../bank/images/cast/', CUES = '../../shared/cues/';
  const ROUNDS = 3;                                 // boxes in one game
  const THINK_MS = CALM ? 400 : 1100;               // the box shakes, then it answers
  const HELP_NAMES = ['Whole question', 'First words', 'Picture only'], HELP_KEY = 'mysterybox_help', VOICE_KEY = 'mysterybox_voice';

  const wanted = new URLSearchParams(location.search).get('unit');
  const unit = SETS[wanted] ? wanted : Object.keys(SETS)[0];
  const SET = SETS[unit], NAMES = Object.keys(SET.cards);
  let help = 0;
  try { help = Math.max(0, HELP_NAMES.indexOf(localStorage.getItem(HELP_KEY))); } catch (e) { /* private window */ }

  // the voice, like Mute on a remote: once it is off nothing is spoken, today or next week, until it is switched on again. The other sounds stay.
  let voiceOn = true;
  try { voiceOn = localStorage.getItem(VOICE_KEY) !== 'off'; } catch (e) { /* private window */ }

  // phase: ask → think → sort (→ missed) → ask … → guess → think → open
  let state = { screen: 'cover' };

  // ── WHAT COMES UP ────────────────────────────────────────────
  // every animal once before any comes again, and never the same one twice in a row
  let bag = [], last = null;
  function nextAnimal() {
    if (!bag.length) {
      bag = shuffle(NAMES);
      if (bag[bag.length - 1] === last) bag.unshift(bag.pop());
    }
    return (last = bag.pop());
  }
  const tables = goodTables(SET);
  const any = list => list[Math.floor(Math.random() * list.length)];

  // ── PICTURES ─────────────────────────────────────────────────
  const look = name => `--s:${SET.cards[name].size};${SET.cards[name].tone ? `--tone:${SET.cards[name].tone}` : ''}`;
  const picture = name => `<img src="${SET.cards[name].src}" alt="" style="${look(name)}" draggable="false">`;
  // the box, painted like our pictures: flat colour that does not quite reach the thin, uneven ink line. The parts are apart, so that
  // the lid can fly off and the animal can stand between them. #ink-hand (below) makes line and paint a little shaky.
  const BOX = {
    inside: '<path class="paint" d="M38 95 L56 76 C100 73 150 74 186 77 L203 95 Z" fill="#1d4743"/><path class="edge" d="M35 95 L54 74 C100 71 150 72 188 75 L206 95"/>',
    front: `<path class="paint" d="M37 95 C82 91 160 92 204 95 C203 130 201 170 199 202 C150 208 90 207 44 203 C41 170 38 130 37 95Z" fill="#4a9a90"/>
      <path class="paint" d="M37 95 C82 91 160 92 204 95 L203 112 C150 119 88 118 38 111Z" fill="#1f5f59" opacity=".45"/>
      <path class="paint" d="M50 122 C62 118 78 118 86 121 C80 146 80 170 84 196 C70 198 58 197 52 194 C49 170 48 146 50 122Z M176 130 C184 128 190 130 192 134 C190 156 188 176 186 192 C180 194 174 192 172 188 C174 168 174 150 176 130Z" fill="#fff" opacity=".2"/>
      <path class="paint" d="M43 184 C95 194 150 192 200 184 L198 201 C150 207 92 206 44 202Z" fill="#123f3b" opacity=".28"/>
      <path class="edge" d="M34 92 C82 88 160 89 207 93 C206 130 203 172 201 205 C150 211 90 210 41 206 C38 170 35 130 34 92"/>
      <path class="edge thin" d="M57 206 C59 180 57 150 56 128 M186 207 C187 190 189 172 190 150"/>
      <text x="121" y="189">?</text>`,
    lid: `<path class="paint" d="M25 63 C80 58 164 59 216 64 C218 74 217 84 215 94 C160 99 82 98 27 95 C23 85 23 74 25 63Z" fill="#d0613f"/>
      <path class="paint" d="M34 70 C80 65 118 66 150 68 C148 73 146 76 140 77 C104 75 66 76 36 79Z" fill="#fff" opacity=".28"/>
      <path class="paint" d="M27 88 C82 92 160 93 216 87 L215 94 C160 99 82 98 27 95Z" fill="#7c2f1a" opacity=".35"/>
      <path class="edge" d="M22 61 C80 55 164 56 219 62 C222 72 221 86 218 97 C160 102 82 101 24 98 C20 86 20 74 22 61"/>
      <path class="paint" d="M104 57 C98 40 107 28 121 28 C135 28 143 41 137 57 L128 57 C131 46 129 38 121 38 C112 38 109 46 113 57Z" fill="#e0a83a"/>
      <path class="edge" d="M104 57 C98 40 107 28 121 28 C135 28 143 41 137 57 M113 57 C109 46 112 38 121 38 C129 38 131 46 128 57"/>`,
  };
  const box = (parts, cls = '') => `<svg class="box ${cls}" viewBox="14 22 214 190" aria-hidden="true"><g filter="url(#ink-hand)">${parts.map(p => BOX[p]).join('')}</g></svg>`;
  const wholeBox = cls => box(['front', 'lid'], cls);
  document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="ink-hand" x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`);
  const ink = (paths, view = '0 0 120 80') => `<svg viewBox="${view}" aria-hidden="true" fill="none" stroke="#3b2a1e" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
  // the easy questions
  const DRAWN = {
    brown: ink('<path d="M22 46 C14 26 36 10 58 14 C74 4 104 14 102 34 C114 52 92 70 74 64 C56 78 26 70 22 46Z" fill="#8a5a33"/><path d="M42 30 C50 24 58 24 64 26" stroke="#b98a5c"/>'),
    fly: ink('<path d="M60 58 C50 22 28 10 8 12 C10 22 14 28 20 32 C16 34 16 38 26 44 C24 48 32 54 60 58Z" fill="#fff"/><path d="M60 58 C70 22 92 10 112 12 C110 22 106 28 100 32 C104 34 104 38 94 44 C96 48 88 54 60 58Z" fill="#fff"/><path d="M34 74 C44 68 50 68 56 72 M66 72 C74 66 82 68 88 74" stroke="#2f6fb5"/>'),
    // an animal without a face, its four legs in colour
    legs: ink('<path d="M31 46 V73 M46 48 V73 M76 48 V73 M91 46 V73" stroke-width="11"/><path d="M31 46 V72 M46 48 V72 M76 48 V72 M91 46 V72" stroke="#c9452a" stroke-width="5.5"/><path d="M26 22 C40 17 70 17 88 20 C94 14 98 9 106 8 C114 9 117 17 112 23 C107 28 102 28 98 32 C99 40 97 46 92 49 C74 53 44 53 28 49 C20 42 19 29 26 22Z" fill="#ece0c4"/><path d="M22 28 C14 30 11 38 13 46"/>'),
    curly: ink('<path d="M14 46 C6 24 32 14 36 34 C39 50 18 52 22 38 C28 14 58 12 58 34 C57 50 38 50 42 38 C48 12 80 12 80 34 C79 50 60 50 64 38 C70 14 108 14 104 42 C100 60 82 54 88 42" stroke="#8a5a33" stroke-width="5"/><path d="M20 66 C44 72 78 72 100 66" stroke="#c9b48e"/>'),
  };
  // the box is "it": a big box and a small donkey = bigger than a donkey
  function signHtml(q) {
    if (!q.compare) return `<span class="sign">${DRAWN[q.sign]}</span>`;
    const more = {
      louder: ink('<path d="M10 24 C16 32 16 44 10 52 M24 14 C36 30 36 48 24 62 M40 6 C56 28 56 52 40 72" stroke="#c9452a" stroke-width="7"/>', '0 0 60 80').replace('<svg', '<svg class="waves"'),
      slower: ink('<path d="M4 10 H100" stroke-dasharray="12 10"/><path d="M100 2 L114 10 L100 18"/>', '0 0 120 20').replace('<svg', '<svg class="road"'),
    }[q.compare] || '';
    return `<span class="sign ${q.compare}">${wholeBox()}${picture(q.than)}${more}</span>`;
  }

  // ── STEPS ────────────────────────────────────────────────────
  const inside = () => state.cards.filter(c => !state.out.has(c));       // the cards that still stand
  const left = () => Math.max(0, LIMIT - state.asked);                   // questions the class still has; a wrong guess is one too
  const mustGo = card => { const { q, yes } = state.now; return !state.out.has(card) && q.yes.includes(card) !== yes; };
  const later = (fn, ms) => { const s = state; clearTimeout(s.timer); s.timer = setTimeout(() => { if (s === state) fn(); }, ms); };
  const speak = (list, wait = 0) => { if (voiceOn) sayWords(list, undefined, wait); };
  const say = (list, wait = 0) => { state.said = list; speak(list, wait); };

  function go(next) {
    clearTimeout(state.timer);
    hush();
    state = next;
    render();
  }
  function start() {
    uiSound.open();
    openRound(0, []);
  }
  function openRound(round, found) {
    const hidden = nextAnimal(), cards = shuffle(any(tables.filter(t => t.includes(hidden)))), shown = shuffle(any(goodStarts(SET, cards)));
    // shown: the questions on the screen; seen: these and the ones before them
    go({ screen: 'play', round, found, hidden, cards, shown, seen: [...shown], out: new Set(), asked: 0, now: null, chosen: null, who: null, phase: 'ask' });
    if (round) uiSound.next();
    line(WHAT);
    say([WHAT], 600);
  }
  // the class is ready for the next question, or for the guess
  function goOn() {
    const s = state, cards = inside();
    if (s.now) {                                    // a new question takes the place of the one that was asked
      const more = newQuestions(SET, s.cards, cards, s.seen), k = s.shown.indexOf(s.now.q);
      if (more.length) { s.shown[k] = any(more); s.seen.push(s.shown[k]); } else s.shown.splice(k, 1);
    }
    Object.assign(s, { now: null, chosen: null, who: null, bubble: null });
    if (cards.length === 1) return choose(cards[0]);
    if (!left()) return startGuess();
    s.phase = 'ask';
    line(WHAT);
    say([WHAT], 300);
    paint();
  }

  function ask(id) {
    const s = state, q = s.shown.find(x => x.id === id);
    if (s.phase !== 'ask' || !q || !left()) return;
    Object.assign(s, { phase: 'think', chosen: null, now: { q, yes: q.yes.includes(s.hidden) } });
    s.answer = () => {
      s.asked++;
      s.phase = 'sort';
      s.bubble = answerText(q, s.now.yes);
      line('Which animals go away?', '', true);
      say([s.bubble]);
      paint();
    };
    think();
  }
  function think() {
    hush();
    uiSound.listen();
    state.bubble = null;
    line('Ask the box!');
    paint();
    later(state.answer, THINK_MS);
  }

  // a card is clicked while the class is sorting
  function turn(card) {
    const s = state, { q } = s.now;
    if (s.out.has(card)) return;
    if (mustGo(card)) {
      s.out.add(card);
      uiSound.step();
      line(goodbyeText(card));
      say([goodbyeText(card)], 200);
      return paint();
    }
    uiSound.again();
    line(factText(q, card).replace(q.rest, `<b>${q.rest}</b>`));
    say([factText(q, card)], 350);
    const el = cardEl(card);
    el.classList.remove('stays');
    void el.offsetWidth;
    el.classList.add('stays');
    setTimeout(() => el.classList.remove('stays'), 1500);
  }
  // "Ready": first the cards the class forgot are shown, the second time they go away
  function ready() {
    const s = state, forgotten = inside().filter(mustGo);
    if (s.phase === 'sort' && forgotten.length) {
      s.phase = 'missed';
      uiSound.open();
      if (forgotten.length === 1) {
        line(factText(s.now.q, forgotten[0]).replace(s.now.q.rest, `<b>${s.now.q.rest}</b>`));
        say([factText(s.now.q, forgotten[0])], 300);
      } else line('Look again!');
      return paint();
    }
    if (forgotten.length) {
      forgotten.forEach(c => s.out.add(c));
      uiSound.step();
    } else if (s.phase === 'sort') {
      cheer();
      surpriseMaybe();
    }
    goOn();
  }

  // the guess: the card is chosen first, so that the class can say "Is it a goat?", then the box is asked
  function choose(card) {
    const s = state;
    if (s.out.has(card)) return;
    if (s.chosen === card && s.phase === 'guess') return guess();
    Object.assign(s, { phase: 'guess', chosen: card, bubble: null });
    line('Ask the box!');
    s.said = [guessText(card)];
    paint();
  }
  function startGuess() {
    Object.assign(state, { phase: 'guess', chosen: null });
    line('Which animal is it?');
    paint();
  }
  function guess() {
    const s = state, card = s.chosen;
    s.phase = 'think';
    s.answer = () => {
      if (card === s.hidden) return openBox(true);
      s.phase = 'no';
      s.bubble = ANSWERS.is.no;
      s.asked++;
      s.out.add(card);
      line(goodbyeText(card));
      say([s.bubble, goodbyeText(card)]);
      paint();
      later(goOn, 3200);
    };
    think();
  }
  function openBox(byClass) {
    const s = state;
    Object.assign(s, { phase: 'open', bubble: null, now: null, chosen: null });
    s.found.push(s.hidden);
    line(`<em>${openText(s.hidden)}</em>`, 'yes');
    paint();
    const stage = app.querySelector('.reveal');
    stage.innerHTML = `<div class="open-box">${box(['inside'])}${picture(s.hidden)}${box(['front'])}${box(['lid'], 'lid-off')}</div>`;
    stage.hidden = false;
    if (byClass) {
      cheer({ star: true });
      if (!CALM) setTimeout(() => { if (s === state) confettiBurst(stage.getBoundingClientRect()); }, 450);
    } else uiSound.open();
    say(byClass ? [ANSWERS.is.yes, openText(s.hidden)] : [openText(s.hidden)], 700);
  }

  // Space and the yellow button
  function next() {
    const s = state;
    if (s.screen === 'cover') return start();
    if (s.screen === 'end') return go({ screen: 'cover' });
    if (s.phase === 'ask') return s.who ? startGuess() : studentPicker.pick();
    if (s.phase === 'think') { clearTimeout(s.timer); return s.answer(); }
    if (s.phase === 'no') return goOn();
    if (s.phase === 'sort' || s.phase === 'missed') return ready();
    if (s.phase === 'guess') return s.chosen ? guess() : left() ? back() : openBox(false);
    if (s.round + 1 < ROUNDS) return openRound(s.round + 1, s.found);
    go({ screen: 'end', found: s.found });
    cheer({ big: true });
  }
  // from the guess back to the questions
  function back() {
    const s = state;
    if (s.phase !== 'guess' || !left() || inside().length === 1 || !s.shown.length) return;
    Object.assign(s, { phase: 'ask', chosen: null });
    askLine();
    paint();
  }
  const askLine = () => line(state.who ? `<i class="who-now" style="--c:var(--${state.who <= Classes.current().boys ? 'boy' : 'girl'})">${state.who}</i>Ask the box!` : WHAT);

  // ── WHO ASKS ─────────────────────────────────────────────────
  document.addEventListener('studentpicker:picked', e => {
    if (state.screen !== 'play') return;
    state.who = e.detail;
    if (state.phase === 'ask') askLine();
    paint();
  });
  document.addEventListener('classes:changed', () => {
    if (state.screen === 'cover') return render();
    if (state.screen === 'play') { state.who = null; if (state.phase === 'ask') askLine(); paint(); }
  });

  // ── SCREENS ──────────────────────────────────────────────────
  const listen = `<button class="hear" data-act="hear" aria-label="Listen">${icon('listen')}</button>`;
  const SPEAKER = '<path d="M3 9.5h4l5-4.5v14l-5-4.5H3z" fill="currentColor"/>', WAVES = '<path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>', CROSSED = '<path d="M16 9.5l5 5M21 9.5l-5 5"/>';
  const voiceText = () => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${SPEAKER}${voiceOn ? WAVES : CROSSED}</svg>${voiceOn ? 'Voice on' : 'Voice off'}`;
  const voiceButton = () => `<button class="small-btn voice ${voiceOn ? '' : 'off'}" data-act="voice" title="M: the voice on or off">${voiceText()}</button>`;
  const helpButton = () => `<button class="small-btn" data-act="help" title="H: less help">Help: ${HELP_NAMES[help]}</button>`;
  const SCREENS = {
    cover: () => `${teacherBar(`<button class="small-btn" data-act="classes">Class: ${Classes.current().name}</button>${helpButton()}${voiceButton()}`)}
      <div class="cover"><img class="host" src="${HOSTS}sam.png" alt="Sam">
        <div class="cover-middle"><div class="cover-unit">Unit ${unit}</div><h1 class="cover-title">Mystery Box</h1><div class="cover-line">${SET.title}</div>${wholeBox('wobbles')}</div>
        <img class="host" src="${HOSTS}alice.png" alt="Alice"></div>
      <footer><span></span>${nextButton('Start ▶')}</footer>`,

    play: () => {
      const cards = state.cards.map(c => `<button class="animal" data-act="card" data-card="${c}"><span class="turn"><span class="face"><span class="pic">${picture(c)}</span><span>${c}</span></span><span class="reverse">${wholeBox()}</span></span></button>`);
      cards.splice(3, 0, `<div class="middle"><div class="shaker">${wholeBox()}</div><div class="bubble" hidden></div></div>`);
      return `<header>${wayHome('cover')}${where('What is it?', `${bookmark(state.round + 1, ROUNDS)}<div class="tickets"></div>`)}</header>
        ${teacherBar(helpButton() + voiceButton())}
        <div class="line">${listen}<span></span><img class="cue" src="${CUES}thumbs-up.png" alt="" hidden></div>
        <section class="board"><div class="ring cards">${cards.join('')}</div>
          <div class="side"><div class="asks"></div><div class="splash-buttons">${stepBack()}${nextButton('')}</div></div><div class="reveal" hidden></div></section>`;
    },

    end: () => `${wayHome('next')}<section class="end"><div class="hosts"><img src="${HOSTS}sam.png" alt="Sam"><div class="middle"><h1 class="stamp-title">Well done!</h1></div><img src="${HOSTS}alice.png" alt="Alice"></div>
      <div class="found">${state.found.map(c => `<div><div class="pic">${picture(c)}</div><span>${c}</span></div>`).join('')}</div></section>
      <footer><span></span>${nextButton('Play again ▶')}</footer>`,
  };
  function render() {
    const s = state;
    sameScreen([s.screen, s.round, s.hidden]);
    document.body.classList.toggle('in-game', s.screen !== 'cover');       // the Menu button stands on the cover only
    app.innerHTML = SCREENS[s.screen]();
    if (s.screen === 'play') paint();
  }

  const cardEl = card => app.querySelector(`[data-card="${card}"]`);
  function line(html, cls = '', cue = false) {
    const el = app.querySelector('.line');
    el.className = `line ${cls}`;
    void el.offsetWidth;
    el.classList.add('pop');
    el.querySelector('span').innerHTML = html;
    el.querySelector('.cue').hidden = !cue;
  }
  const goText = () => {
    const s = state;
    if (s.phase === 'ask') return s.who ? 'We know it! ▶' : 'Who asks? ▶';
    if (s.phase === 'sort') return 'Ready ▶';
    if (s.phase === 'missed') return 'Goodbye! ▶';
    if (s.phase === 'guess') return s.chosen ? 'Ask the box ▶' : left() ? '◀ More questions' : 'Open the box ▶';
    if (s.phase === 'open') return s.round + 1 < ROUNDS ? 'Next box ▶' : 'Finish ▶';
    return '…';
  };
  // the side of the questions: four to choose from, or the one the class works on now
  const lines = (q, whole) => {
    const [first, rest, one] = questionLines(q);
    return `${first}${one ? ' ' : '<br>'}${whole ? rest : '<i class="gap"></i>?'}`;
  };
  function sideHtml() {
    const s = state;
    if (s.phase === 'open') return '';
    if (s.phase === 'ask') return s.shown.map(q => `<button class="q" data-act="ask" data-q="${q.id}" aria-label="${questionText(q)}">${signHtml(q)}<span class="tx">${lines(q, !help)}</span></button>`).join('');
    const [sign, text] = s.now ? [signHtml(s.now.q), lines(s.now.q, true)]
      : s.chosen ? [`<span class="guessed">${picture(s.chosen)}</span>`, `Is it<br>${help ? 'a <i class="gap"></i>' : `a ${s.chosen}`}?`]
        : ['', 'Is it<br>a <i class="gap"></i>?'];
    return `<div class="one">${sign}<div class="tx">${text}</div></div>`;
  }
  // The board is drawn once for each box; after that only what changes is painted, so that a card can turn over and nothing jumps.
  function paint() {
    const s = state, sorting = ['sort', 'missed'].includes(s.phase), guessing = ['ask', 'guess'].includes(s.phase);
    for (const card of s.cards) {
      const el = cardEl(card), out = s.out.has(card);
      el.classList.toggle('out', out);
      el.classList.toggle('chosen', s.chosen === card);
      el.classList.toggle('missed', s.phase === 'missed' && mustGo(card));
      el.classList.toggle('can', !out && (sorting || guessing));
      el.tabIndex = out ? -1 : 0;
      el.setAttribute('aria-label', out ? `${card}, turned over` : card);
      if (out && el === document.activeElement) el.blur();
    }
    // the box moves only while the class thinks about it, not while it looks at the cards
    app.querySelector('.board').classList.toggle('opened', s.phase === 'open');
    app.querySelector('.shaker').className = `shaker ${s.phase === 'think' ? 'thinks' : s.phase === 'ask' ? 'wobbles' : ''}`;
    const bubble = app.querySelector('.bubble');
    bubble.hidden = !s.bubble;
    if (s.bubble) {
      bubble.className = `bubble ${/^Yes/.test(s.bubble) ? 'yes' : 'no'}`;
      bubble.innerHTML = s.bubble.replace(/^(\w+,) /, '<b>$1</b> ');
    }
    const asks = app.querySelector('.asks'), html = sideHtml(), before = [...asks.querySelectorAll('.q')].map(el => el.dataset.q);
    asks.classList.toggle('signs-only', help === 2);
    if (asks.dataset.html !== html) {
      asks.dataset.html = html;
      asks.innerHTML = html;
      // only what is new comes in with a little pop
      asks.querySelectorAll('.q').forEach(el => el.classList.toggle('new', before.length > 0 && !before.includes(el.dataset.q)));
    }
    const button = app.querySelector('.side .next');
    button.textContent = goText();
    // a card is chosen: "Back" returns to the questions (without a card the yellow button itself does)
    app.querySelector('.side .step-back').hidden = !(s.phase === 'guess' && s.chosen && left() && inside().length > 1 && s.shown.length);
    button.classList.toggle('ready', !['think', 'no'].includes(s.phase) && !(s.phase === 'guess' && !s.chosen && left()));
    const tickets = app.querySelector('.tickets');
    tickets.innerHTML = Array.from({ length: LIMIT }, (_, k) => `<i class="${k < left() ? '' : 'used'}">?</i>`).join('');
    tickets.setAttribute('aria-label', `${left()} questions`);
    app.querySelector('[data-act="help"]').textContent = `Help: ${HELP_NAMES[help]}`;
    app.querySelector('.hear').hidden = !voiceOn;            // no voice, no Listen button
  }

  // ── MOUSE AND KEYS ───────────────────────────────────────────
  function lessHelp() {
    help = (help + 1) % HELP_NAMES.length;
    try { localStorage.setItem(HELP_KEY, HELP_NAMES[help]); } catch (e) { /* lasts until reload */ }
    if (state.screen === 'play') paint(); else if (state.screen === 'cover') render();
  }
  function switchVoice() {
    voiceOn = !voiceOn;
    if (!voiceOn) hush();
    try { localStorage.setItem(VOICE_KEY, voiceOn ? 'on' : 'off'); } catch (e) { /* lasts until reload */ }
    const button = app.querySelector('.voice');
    button.innerHTML = voiceText();
    button.classList.toggle('off', !voiceOn);
    if (state.screen === 'play') paint();
  }
  const ACTS = {
    next, back, help: lessHelp, voice: switchVoice, who: () => studentPicker.pick(),
    hear: () => { if (state.said && state.phase !== 'think') speak(state.said); },
    classes: () => Classes.open({ again: studentPicker.reset }),
    cover: el => { if (confirmed(el, 'Leave this game?')) go({ screen: 'cover' }); },
    ask: el => ask(el.dataset.q),
    card: el => { if (['sort', 'missed'].includes(state.phase)) turn(el.dataset.card); else if (['ask', 'guess'].includes(state.phase)) choose(el.dataset.card); },
  };
  document.addEventListener('click', e => {
    const el = e.target.closest('#app [data-act]');
    if (!el) return;
    if (e.detail) el.blur();                          // after the mouse Space belongs to the game again; after Tab the focus stays
    if (['next', 'ask'].includes(el.dataset.act) && tooSoon()) return;
    ACTS[el.dataset.act](el);
  });
  document.addEventListener('mousedown', e => { if (e.button === 1) e.preventDefault(); });
  document.addEventListener('auxclick', e => { if (e.button === 1) { e.preventDefault(); if (!tooSoon()) next(); } });

  // a button that was reached with Tab is pressed by Space and Enter, as everywhere
  const onButton = e => e.target.closest?.('button:focus-visible');
  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector('dialog[open]') || studentPicker.isOpen()) return;
    const once = fn => { if (!e.repeat) fn(); };
    if (e.code === 'KeyH' && state.screen !== 'end') return once(lessHelp);
    if (e.code === 'KeyM' && state.screen !== 'end') return once(switchVoice);
    if (state.screen === 'play') {
      if (e.code === 'KeyL') return once(ACTS.hear);
      if (e.code === 'Digit0' || e.code === 'Numpad0') return once(ACTS.who);
      if (e.code === 'KeyG' && state.phase === 'ask') return once(startGuess);
      const n = /^(?:Digit|Numpad)([1-4])$/.exec(e.code);
      if (n && state.shown[n[1] - 1]) return once(() => ask(state.shown[n[1] - 1].id));
    }
    if ([' ', 'Enter'].includes(e.key) && onButton(e)) return;
    const ahead = [' ', 'Enter', 'ArrowRight', 'PageDown'].includes(e.key), behind = ['ArrowLeft', 'Backspace', 'PageUp'].includes(e.key);
    if (!ahead && !behind) return;
    e.preventDefault();
    if (e.repeat || tooSoon()) return;
    if (ahead) next(); else if (state.screen === 'play') back();
  });
  document.addEventListener('keyup', e => { if (e.key === ' ' && !onButton(e)) e.preventDefault(); });

  for (const c of NAMES) new Image().src = SET.cards[c].src;
  cheerPictures(() => NAMES.map(c => SET.cards[c].src));
  window.HELP = { title: 'Mystery Box', about: 'The class asks the box and guesses the animal.', rows: [
    ['Space', 'The yellow button.'],
    ['1|2|3|4', 'The question a child asks. Everybody says it again.'],
    ['=Click a card', 'Turn it over when the class says so.'],
    ['=Ready', 'Shows the cards the class forgot.'],
    ['G', 'We know it! Choose a card, then ask the box.'],
    ['0', 'Who asks? A child from your class.'],
    ['H', 'Less help with the questions, in three steps.'],
    ['L', 'Listen again.'],
    ['M', 'Voice off or on. It stays so until you change it.'],
  ] };
  render();
})();
