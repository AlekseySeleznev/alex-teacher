// THE MIND READER. A child who knows the secret goes out. The class chooses a card (the teacher clicks it). The child comes back, the cards
// light up one after another, the class asks ("Is it the table?") and the child always finds the right card. How?
// The secret is in the order of the cards; the screen never shows it. The teacher chooses it before the lesson ("For the teacher"):
//   red     our card comes right after the card with the red frame
//   third   our card is always the third question
//   jump    our card comes right after a card that jumps a little
(() => {
  const ROUNDS = 4, CARDS = 6, SECRET_KEY = 'fiveminutegames_secret';
  const COLOURS = ['#d02f25', '#2f6fb5', '#2f7d32', '#e8b400', '#7b4bb0', '#8b8379'];       // the first one is the red of the secret
  const SECRETS = {
    red: ['The red frame', 'Our card comes right after the card with the red frame.'],
    third: ['Number three', 'Our card is always the third question.'],
    jump: ['The jump', 'Our card comes right after a card that jumps a little.'],
  };
  let secret = 'red';
  try { secret = SECRETS[localStorage.getItem(SECRET_KEY)] ? localStorage.getItem(SECRET_KEY) : 'red'; } catch (e) { /* private window */ }

  const box = document.createElement('dialog');
  box.className = 'secret-box';
  document.body.append(box);
  function openSecret() {
    box.innerHTML = `<h2>For the teacher</h2><p>Before the lesson, tell one child the secret. The class must not see this window.</p>
      ${Object.entries(SECRETS).map(([id, [name, text]]) => `<button type="button" data-secret="${id}" class="${id === secret ? 'on' : ''}" aria-pressed="${id === secret}"><b>${name}</b>${text}</button>`).join('')}
      <button type="button" class="next ready" data-secret="">Close</button>`;
    if (!box.open) box.showModal();
  }
  box.addEventListener('click', e => {
    e.stopPropagation();
    const el = e.target.closest('[data-secret]');
    if (e.target === box || el?.dataset.secret === '') return box.close();
    if (!el) return;
    secret = el.dataset.secret;
    try { localStorage.setItem(SECRET_KEY, secret); } catch (x) { /* lasts until reload */ }
    openSecret();
  });
  box.addEventListener('keydown', e => e.stopPropagation());

  const deal = i => ({ i, phase: 'choose', cards: shuffle(READER[unit].cards).slice(0, CARDS), chosen: -1, order: [], k: -1, colours: [], said: null });
  // the cards come back in a new order: at which place is ours, and which card has the red frame?
  function makeOrder(s) {
    const ours = s.cards[s.chosen], others = shuffle(s.cards.filter(c => c !== ours));
    const place = secret === 'third' ? 2 : 2 + Math.floor(Math.random() * 3);
    const asked = [...others.slice(0, place), ours, ...others.slice(place)];
    s.cards = shuffle(s.cards);                                   // where they lie on the screen says nothing
    s.order = asked.map(c => s.cards.indexOf(c));
    s.ours = s.cards.indexOf(ours);
    const red = secret === 'red' ? s.order[place - 1] : any(s.order.filter(c => c !== s.ours));
    const rest = shuffle(COLOURS.slice(1));
    s.colours = s.cards.map((_, c) => (c === red ? COLOURS[0] : rest.pop()));
    s.jump = secret === 'jump' ? s.order[place - 1] : -1;
  }
  const now = () => state.order[state.k];
  GAMES.reader = {
    name: 'The mind reader', art: () => FAN, has: n => Boolean(READER[n]),
    rules: () => [[FAN, 'One friend goes out. We choose a card.'], ['<div class="shout">Is it …?</div>', 'Your friend comes back. Ask!']],
    bar: () => '<button class="small-btn" data-act="secret">For the teacher</button>',
    helps: ['words', 'first letters'],
    start: () => deal(0),
    count: () => bookmark(state.i + 1, ROUNDS),
    view: () => {
      const s = state, r = READER[unit], ask = s.k >= 0 ? questionOf(unit, s.cards[now()]) : '';
      const line = { choose: 'Choose a card. Shh!', back: 'Come back!', ask: helpNow() ? firstLetters(ask) : esc(ask), found: `<em>${r.yes}</em>` }[s.phase];
      return `<section class="reader p-${s.phase}"><p class="line">${line}</p>
        <div class="fan">${s.cards.map((c, k) => {
          const cls = [s.phase === 'choose' && k === s.chosen ? 'chosen' : '', s.phase === 'ask' && k === now() ? 'asked' : '', s.phase === 'ask' && k === now() && k === s.jump ? 'jumps' : '', s.phase === 'found' && k === s.ours ? 'found' : ''].join(' ');
          return `<button class="mr ${cls}" data-act="pick" data-k="${k}" style="--frame:${s.colours[k] || 'var(--edge)'}" ${s.phase === 'choose' ? '' : 'tabindex="-1"'} aria-label="${esc(c[1])}"><span class="in">${s.phase === 'back' ? '<b>?</b>' : pictureHtml(c[0])}</span></button>`;
        }).join('')}</div></section>`;
    },
    go: () => ({ choose: state.chosen < 0 ? '' : 'Come back! ▶', back: 'Ask! ▶', ask: 'Next ▶', found: state.i + 1 < ROUNDS ? 'One more ▶' : 'Finish ▶' }[state.phase]),
    next: () => {
      const s = state;
      if (s.phase === 'choose') {
        if (s.chosen < 0) return;
        makeOrder(s);
        s.phase = 'back';
        uiSound.open();
        return render();
      }
      if (s.phase === 'found') {
        if (s.i + 1 === ROUNDS) return finish();
        uiSound.next();
        return go({ screen: 'play', game: 'reader', ...deal(s.i + 1) });
      }
      if (s.phase === 'ask' && now() === s.ours) {
        s.phase = 'found';
        render();
        return cheer();
      }
      s.phase = 'ask';
      s.k++;
      s.said = [questionOf(unit, s.cards[now()])];
      uiSound.step();
      render();
    },
    acts: {
      secret: openSecret,
      pick: el => { if (state.phase !== 'choose') return; state.chosen = Number(el.dataset.k); uiSound.button(); render(); },
    },
    end: () => '<h1>How does your friend know?</h1><p class="end-line">Think and tell us!</p>',
  };
})();
