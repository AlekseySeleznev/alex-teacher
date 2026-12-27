// Tasks where the place, the speaker or a secret decides the words. Load after shared/unit-fingers.js, before the unit's
// data.js; needs shared/scene.js. Units 1–3 use them. Why these kinds: docs/units-1-3.md.
//
//   sceneItem({ scene, bubble?, lines?, choices, answer, say })    a little stage and words to choose; the ___ may be in the bubble
//   spotItem({ scene, spots, answer, say, heard?, after? })        a sentence, read or only heard; the answers are numbered PLACES on the stage.
//        spots: [{ x, y, w, h, items?, back? }] (back: the place is behind the furniture, z under 3); after: what comes on the stage when the place is found (things, a link)
//   secretItem({ peek, seconds?, two?, ask, hints?, places?, say })  one student (two: a pair) sees a card, the others shut their eyes, then ask.
//        places: [{ x, y, name, back? }] on room (peek.scene without the hidden thing): a tap on a "?" looks there; answer: which one is right
//   surveyItem({ q, src, one, many, short, max? })                 the class asks itself: count the hands (or the windows), one press on the number;
//        one / many: '{n} child can swim.' / '{n} children can swim.'; short: the words on the chart; max: the biggest number (the class today by default)
//   chartItem(title)                                               the numbers of this round's surveys as bars, to say sentences about
//   gridItem({ people, acts, can, lines, choices, answer, say })   who can do what (✓ ✗): read the table to answer
//   doItem({ cue, line, fill?, card, say })                        everybody does it with real things or acts it; Space shows the picture

const sceneItem = item => ({ lines: [], ...chooseItem(item), kind: 'onstage' });
const spotItem = item => ({ kind: 'spot', cards: [], keys: [], ...item, choices: item.spots.map((s, k) => ({ src: `place ${k + 1}`, label: '' })) });
const secretItem = item => ({ kind: 'secret', seconds: 5, hints: [], ...item });
const surveyItem = item => ({ kind: 'survey', count: null, ...item, say: item.q });
const chartItem = title => ({ kind: 'chart', title, say: title });
const gridItem = item => ({ ...chooseItem(item), kind: 'grid' });
// a gap for one or two letters inside a word: inWord('c___t')
const inWord = text => `<span class="in-word">${text}</span>`;
const doItem = item => ({ kind: 'do', ...item });

// ── HOW THEY GO ON (Space) ─────────────────────────────────────
// true when the press has been dealt with; before: ahead of the fingers and the student picker
const classSize = () => {
  const c = practiceClass || CLASSES[0], cfg = loadCfg(c), away = load(storeKey('absent', c));
  return cfg.total - (away && away.date === today() ? away.list.length : 0);
};
const solveNow = () => { solve(); render(); return true; };

function openPeek(item) {
  state.phase = 'peek';
  render();
  clearTimeout(memoryTimer);
  memoryTimer = setTimeout(() => { if (state.screen === 'exercise' && state.items[state.i] === item && state.phase === 'peek') closePeek(); }, item.seconds * 1000);
}
function closePeek() {
  clearTimeout(memoryTimer);
  state.phase = 'guess';
  uiSound.next();
  render();
}

Object.assign(TASK_STEPS, {
  // the picker first says who sees the secret, then: eyes shut and peek, guess, show
  secret(item, before) {
    if (before && !state.asked) return false;
    if (!state.phase) openPeek(item);
    else if (state.phase === 'peek') closePeek();
    else solveNow();
    return true;
  },
  // the picker says who asks the class; without a number the first Space reminds the teacher to count, the next one goes on
  survey(item, before) {
    if (before) return false;
    if (item.count === null) {
      if (state.phase === 'wait') { state.solved = true; nextItem(); return true; }
      state.phase = 'wait';
      state.shake = 'count';
      render();
      return true;
    }
    item.say = surveySentence(item);
    return solveNow();
  },
  chart(item, before) {
    if (before) return false;
    const top = chartTop();
    if (top) item.say = surveySentence(top);
    return solveNow();
  },
  do: (item, before) => (before ? false : solveNow()),
});

function surveySentence({ count, one, many }) {
  const text = (count === 1 ? one : many).replace('{n}', count || 'no');
  return text[0].toUpperCase() + text.slice(1);
}
const surveyRows = () => state.items.filter(x => x.kind === 'survey' && x.count !== null);
// the biggest number, when only one row has it
function chartTop() {
  const rows = surveyRows(), most = Math.max(0, ...rows.map(r => r.count)), top = rows.filter(r => r.count === most);
  return most && top.length === 1 ? top[0] : null;
}
const surveyMax = item => item.max || classSize();

Object.assign(TASK_ACTS, {
  count: el => { state.items[state.i].count = Number(el.dataset.n); uiSound.step(); render(); },
  look: el => {
    const k = Number(el.dataset.k), item = state.items[state.i];
    if (state.solved || state.phase !== 'guess' || state.tried.includes(k)) return;
    if (k === item.answer) solve(); else { state.tried.push(k); state.shake = k; uiSound.again(); }
    render();
  },
});
// ↑ and ↓ change the number too
document.addEventListener('keydown', e => {
  const d = { ArrowUp: 1, ArrowDown: -1 }[e.key], item = state.screen === 'exercise' && state.items[state.i];
  if (!d || !item || item.kind !== 'survey' || state.solved) return;
  e.preventDefault();
  item.count = Math.min(surveyMax(item), Math.max(0, (item.count ?? 0) + d));
  render();
});

// ── SCREENS ────────────────────────────────────────────────────
const taskLines = item => (item.lines.length ? `<div class="lines">${item.lines.map(t => `<div class="say">${gapHtml(t, item)}</div>`).join('')}</div>` : '');

function sceneTaskHtml(item) {
  const bubble = item.bubble && { ...item.bubble, text: gapHtml(item.bubble.text, item) };
  return `${sceneHtml({ ...item.scene, bubble })}${taskLines(item)}${choicesHtml(item)}`;
}

function spotHtml(item) {
  const spots = item.spots.map((s, k) => {
    const how = state.solved && k === item.answer ? 'right' : state.tried.includes(k) ? 'wrong' : '';
    return `<button class="sc-spot ${s.items ? '' : 'empty'} ${s.back ? 'back' : ''} ${how} ${state.shake === k ? 'shake' : ''}" data-act="choose" data-k="${k}" aria-label="Place ${k + 1}"
      style="left: ${sceneX(s.x)}; bottom: ${sceneY(s.y)}; width: ${sceneX(s.w)}; height: ${sceneY(s.h)}"><b>${k + 1}</b></button>`;
  }).join('');
  const after = state.solved && item.after ? item.after : {};
  const scene = { ...item.scene, link: after.link, html: spots, items: [...item.scene.items, ...item.spots.flatMap(s => s.items || []), ...(after.items || [])] };
  const open = !item.heard || state.solved || state.showText;
  return `<div class="hear-row">${item.heard ? `<button class="hear" data-act="hear" aria-label="Listen">${icon('listen')}</button>` : ''}
      <div class="say">${open ? item.say : item.ask || 'Listen! Where is it?'}</div>
      ${item.heard && !state.solved ? `<button class="small-btn" data-act="showtext">${state.showText ? 'Hide words' : 'Show words'}</button>` : ''}</div>
    ${sceneHtml(scene)}`;
}

function secretHtml(item) {
  const picture = c => (c.scene ? sceneHtml(c.scene) : `<div class="cards">${(c.cards || [c]).map(x => cardHtml(x, widest(c.cards || [c]))).join('')}</div>`);
  if (!state.phase) {
    return `<div class="secret-who"><img src="${KIT_ROOT}shared/cues/look.png" alt=""><div class="say">${item.two ? 'You and a friend' : 'One student'}: look at the secret!</div>
      <div class="say">Everybody: close your eyes!</div></div>`;
  }
  if (state.phase === 'peek') return `<div class="say memory-say">${item.word}</div>${picture(item.peek)}<div class="memory-time" style="--s: ${item.seconds}s"><i></i></div>`;
  const ask = `<div class="secret-ask"><div class="say">${item.ask.replace('___', state.solved ? `<b class="filled">${item.right}</b>` : '<span class="gap">&nbsp;</span>')}</div>
    <div class="secret-answers">${item.answers.map((a, k) => `<span class="${k ? 'no' : 'yes'}">${MARKS[k ? 'no' : 'yes']}</span><b>${a}</b>`).join('')}</div></div>`;
  if (item.places) {
    const marks = state.solved ? '' : item.places.map((p, k) => `<button class="sc-look ${p.back ? 'back' : ''} ${state.tried.includes(k) ? 'wrong' : ''} ${state.shake === k ? 'shake' : ''}" data-act="look" data-k="${k}"
      style="left: ${sceneX(p.x)}; bottom: ${sceneY(p.y)}" aria-label="${p.name}">?</button>`).join('');
    return `${ask}${sceneHtml(state.solved ? item.peek.scene : { ...item.room, html: marks })}
      ${state.solved || !item.hints.length ? '' : `<div class="secret-row">${item.hints.map(h => `<span>${h}</span>`).join('')}</div>`}`;
  }
  return `${ask}${state.solved ? picture(item.peek) : `<div class="secret-hints">${item.hints.map(h => `<span>${h}</span>`).join('')}</div>`}`;
}

function surveyHtml(item) {
  const total = surveyMax(item);
  const numbers = Array.from({ length: total + 1 }, (_, n) => `<button class="${n === item.count ? 'on' : ''}" data-act="count" data-n="${n}">${n}</button>`).join('');
  return `<div class="survey-top"><div class="card"><img src="${item.src}" alt=""></div>
    <div class="survey-side"><div class="say">${item.q}</div>
      <div class="survey-count ${state.shake === 'count' ? 'shake' : ''}"><b>${item.count ?? '?'}</b><span>${state.solved ? '' : item.count === null ? (item.how || 'Guess first! Then hands up and count.') : ''}</span></div>
      <div class="say survey-say ${state.solved ? '' : 'wait'}">${state.solved ? surveySentence(item) : '&nbsp;'}</div></div></div>
    <div class="survey-numbers" style="--n: ${Math.ceil((total + 1) / 2)}">${numbers}</div>`;
}

function chartHtml(item) {
  const rows = surveyRows(), most = Math.max(1, ...rows.map(r => r.count)), top = chartTop();
  return `<div class="say chart-title">${item.title}</div><div class="chart-rows">${rows.map(r => `<img src="${r.src}" alt=""><span>${r.short}</span>
      <div class="chart-bar ${state.solved && top === r ? 'top' : ''}"><i style="width: ${(r.count / most * 100).toFixed(1)}%"></i><b>${r.count}</b></div>`).join('')}</div>
    <div class="say chart-say ${state.solved ? '' : 'wait'}">${state.solved && top ? surveySentence(top) : 'Say a sentence!'}</div>`;
}

function gridHtml(item) {
  const head = item.acts.map(a => `<th><img src="${a.src}" alt=""><span>${a.label}</span></th>`).join('');
  const rows = item.people.map((p, r) => `<tr class="${state.solved && item.row === r ? 'now' : ''}"><th>${p.src ? `<img src="${p.src}" alt="">` : ''}<span>${p.name}</span></th>
    ${item.can[r].map((c, k) => `<td class="${state.solved && item.row === r && (item.cells || []).includes(k) ? 'now' : ''}"><span class="${c ? 'yes' : 'no'}">${MARKS[c ? 'yes' : 'no']}</span></td>`).join('')}</tr>`).join('');
  return `<table class="can-grid"><thead><tr><th></th>${head}</tr></thead><tbody>${rows}</tbody></table>${taskLines(item)}${choicesHtml(item)}`;
}

function doHtml(item) {
  const text = item.line.replace('___', state.solved && item.fill ? `<b class="filled">${item.fill}</b>` : '<span class="gap">&nbsp;</span>');
  return `<div class="do-cue">${item.cue}</div><div class="say do-line">${text}</div>
    <div class="cards">${state.solved ? (item.cards || [item.card]).map(c => cardHtml(c, widest(item.cards || [item.card]))).join('') : '<div class="card gone"><b>?</b></div>'}</div>`;
}

Object.assign(TASK_HTML, { onstage: sceneTaskHtml, spot: spotHtml, secret: secretHtml, survey: surveyHtml, chart: chartHtml, grid: gridHtml, do: doHtml });
