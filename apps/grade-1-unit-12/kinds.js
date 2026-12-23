// Unit 12 (Grade 1): the kinds of cards that only this unit has. The content is in rounds.js, the engine in shared/grade-1-unit.js.

// ── two children talk: the question train on the left, the answer train on the right ──
DRAW.duo = (c, fresh) => {
  const now = c.frames[c.opened.size], before = c.opened.size && !fresh ? c.frames[c.opened.size - 1] : {};
  const row = (train, old, side, end) => {
    const t = trainRow(train || [W.I], { small: true, before: old || [], end });
    t.classList.add(side);
    if (!train) t.classList.add('off');               // keeps its place, so the picture does not jump
    else if (!old && !fresh) t.classList.add('pop');
    return t;
  };
  $('lines').append(row(now.q, before.q, 'left', now.end ?? '?'), row(now.a, before.a, 'right'));

  const left = now.q && !now.a && !now.self ? asker(now.from) : person(now.from, true, Boolean(now.self));
  if (now.self) left.appendChild(el('span', 'thumb', '👍'));
  const answered = now.yes !== undefined;
  const right = person(now.to, now.yes !== false, answered);
  right.classList.add('right-side');
  if (answered) {
    right.appendChild(el('span', 'thumb', now.yes ? '👍' : '👎'));
    if (before.yes !== now.yes) right.classList.add('flip');
  }
  const f = frameCard(now.word, now.count);
  if (before.word && before.word !== now.word) f.classList.add('pop');
  return [left, f, right];
};

// ── My plate ──
DRAW.plate = c => {
  const grid = el('div', 'options plates');
  c.foods.forEach((f, k) => {
    const n = c.picks.indexOf(k);
    const b = el('button', `option ${n >= 0 ? (n < 2 ? 'liked' : 'not-liked') : isOpen(c) ? 'dim' : ''}`);
    b.appendChild(herd(f, countOf(f)));
    if (n >= 0) b.appendChild(face(n < 2));
    grid.appendChild(press(b, () => {
      if (n >= 0 || isOpen(c)) return;
      c.asked = true;
      c.picks.push(k);
      openStep(c.picks.length - 1);
    }));
  });
  return [grid];
};
PICKED.plate = c => { c.picks = []; c.opened.clear(); c.asked = true; };

startUnit();
