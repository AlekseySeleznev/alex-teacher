// DO ONE, SAY ANOTHER (the improvisers' game "What are you doing?"). Everybody does the picture on the left. "What are you doing?"
// Everybody says the picture on the right, which is something else. Then that one moves to the left: now do it, and say the next.
(() => {
  const ROUNDS = 8;
  // do → ask → say → do (the picture that was said) …
  GAMES.mime = {
    name: 'Do one, say another', art: () => '<img class="art" src="../../bank/images/cast-new/sam/jumping.png" alt="">', has: n => Boolean(DO_AND_SAY[n]),
    rules: () => [['<img class="art" src="../../bank/images/cast-new/sam/jumping.png" alt="">', 'Do this.'], ['<div class="shout">I’m …ing!</div>', 'Say that!']],
    helps: ['words', 'first letters', 'no words'],
    start: n => ({ i: 0, phase: 'do', list: shuffle(DO_AND_SAY[n]).slice(0, ROUNDS + 1) }),
    count: () => bookmark(state.i + 1, ROUNDS),
    view: () => {
      const s = state, [now] = s.list[s.i], [then, words] = s.list[s.i + 1], say = s.phase === 'say';
      const line = s.phase === 'do' ? '' : s.phase === 'ask' ? esc(WHAT_DOING) : [esc, firstLetters, () => ''][helpNow()](words);
      return `<section class="do-say p-${s.phase}"><div class="half left"><h2>Do!</h2>${frame(now)}</div>
        <div class="half right"><h2>Say!</h2>${say ? frame(then) : '<div class="pic-box empty"><b>?</b></div>'}</div><p class="line">${line}</p></section>`;
    },
    go: () => ({ do: 'What are you doing? ▶', ask: 'Say! ▶', say: state.i + 1 < ROUNDS ? 'Now do it! ▶' : 'Finish ▶' }[state.phase]),
    next: () => {
      const s = state;
      if (s.phase === 'do') { s.phase = 'ask'; render(); return talk([WHAT_DOING], 100); }
      if (s.phase === 'ask') { hush(); s.phase = 'say'; s.said = [s.list[s.i + 1][1]]; uiSound.show(); return render(); }
      if (s.i + 1 === ROUNDS) return finish();
      Object.assign(s, { i: s.i + 1, phase: 'do', said: null });
      uiSound.next();
      render();
    },
  };
})();
