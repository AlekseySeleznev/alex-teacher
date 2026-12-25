// Kinds of cards that many Grade 1 units use, and a short way to write their sentences. Load it after grade-1-unit.js and before rounds.js.
//
// A sentence:  '<it:There’s> a {big} bed.'      <colour:text> = coloured, {…} = a gap that opens with the answer, \n = a new line
// A train:     'There|+it:’s|noun:a bed.'       | between wagons, colour: in front, + = a small wagon, ? = a hole, the last . ? ! = the end mark
// To mend:     'There|[+it:’s/+they: are]|noun:a bed.'   the right wagon first; the app mixes them
//
// Pictures ("figures"): a word from the bank · { word, count } · 'leo' / 'mia' · { who, yes, thumb, mark } · { scene: scene([...]) } · a function
// Every maker below returns one card: show, flash, quiz, grid, order, fix, sort, peek, secret, chat, sheet, askCard, meCard, tableCard, guessCard.

// ── words and sentences ──
const IMAGES = 'bank/grade-1/images/';
const G1_WORDS = [...BANK.units.filter(u => u.grade === 1).flatMap(u => u.groups), ...BANK.topics.filter(g => g.grade === 1)].flatMap(g => g.words);
const thing = en => G1_WORDS.find(x => x.en === en && x.image) || G1_WORDS.find(x => x.en === en) || { en, emoji: '❓' };
const picture = (en, file, more = {}) => ({ en, image: IMAGES + file, ...more });
const KID = { leo: picture('Leo', 'people/leo.png'), mia: picture('Mia', 'people/mia.png') };
const act = (who, verb) => picture(verb, `actions/${who}-${verb.replace(/ /g, '-')}.webp`);

const bitsIn = (s, base = 'plain') => [...s.matchAll(/<(\w+):([^>]*)>|([^<]+)/g)].map(m => (m[1] ? [m[2], m[1]] : [m[3], base]));
const lineOf = (s, together) => s.split(/(\{[^}]*\})/).filter(Boolean).map(x => (x[0] !== '{' ? say(bitsIn(x)) : together ? gapAt(0, bitsIn(x.slice(1, -1))) : gap(bitsIn(x.slice(1, -1)))));
const linesOf = (s, together) => (s ? s.split('\n').map(x => lineOf(x, together)) : []);
const bare = s => s.replace(/<\w+:([^>]*)>/g, '$1').replace(/[{}]/g, '');
// for the voice: before the answer only the lines without a gap
const said = (s, open) => (s || '').split('\n').filter(x => x && (open || !x.includes('{'))).map(bare);

// the other way round: bits → the short way to write them; "three ball<they:s>"
const tagged = bits => bits.map(([t, c]) => (c === 'plain' ? t : `<${c}:${t}>`)).join('');
const NUMBER = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
const manyOf = (word, n) => `${n ? NUMBER[n] + ' ' : ''}${tagged(manyBits(word))}`;

const wagonOf = s => {
  const [, small, colour, text] = s.match(/^(\+?)(?:(\w+):)?([^]*)$/), more = small ? { part: true } : {};
  return text === '?' ? w('?', 'hole', more) : w(bitsIn(text), colour || 'plain', more);
};
function TR(s) {
  const end = /(^|[|+])\?$/.test(s) ? '' : (s.match(/[.?!]$/) || [''])[0];
  return { wagons: (end ? s.slice(0, -1) : s).split('|').map(wagonOf), end };
}
const trainSaid = s => { const { wagons, end } = TR(s); return trainText(wagons, end); };
const shuffleOptions = (options, answer = 0) => { const o = shuffled(options.map((_, i) => i)); return { options: o.map(i => options[i]), answer: o.indexOf(answer) }; };
// n answers, half of them true, in any order
const halfTrue = n => shuffled(Array.from({ length: n }, (_, i) => i % 2 === 0));
const kids = i => (i % 2 ? ['mia', 'leo'] : ['leo', 'mia']);

// ── scenes ── pictures put together: [what, x, y, height, { flip, cut, turn }]; x = the middle, y = the feet; cut .5 = only the top half
// is seen (somebody in a pool, a doll in a box)
function put(what, x, y, h, { flip, cut = 1, turn = 0, fade = 1 } = {}) {
  const word = typeof what !== 'string' ? what : what.includes('/') ? { image: IMAGES + what } : KID[what] || thing(what);
  const full = h / cut, wide = full * 2.6, left = x - wide / 2;
  const inside = word.image
    ? `<image href="../../${word.image}" width="${wide}" height="${full}" preserveAspectRatio="xMidYMax meet"/>`
    : `<text x="${wide / 2}" y="${full * .86}" font-size="${full * .92}" text-anchor="middle">${word.emoji}</text>`;
  const body = `<svg x="${left}" y="${y - h}" width="${wide}" height="${h}" viewBox="0 0 ${wide} ${h}">${inside}</svg>`;
  const t = `${flip ? `translate(${2 * x} 0) scale(-1 1)` : ''}${turn ? ` rotate(${turn} ${x} ${y - h / 2})` : ''}`;
  return `<g${t ? ` transform="${t}"` : ''}${fade < 1 ? ` opacity="${fade}"` : ''}>${body}</g>`;
}
const BACK = {
  none: () => '',
  table: (W1, H1) => `<path d="M0 ${H1 * .72}h${W1}v${H1}H0z" fill="#e9cfa4"/><path d="M0 ${H1 * .72}h${W1}v10H0z" fill="#d9b985"/>`,
  floor: (W1, H1) => `<path d="M0 0h${W1}v${H1}H0z" fill="#dfe9ea"/><path d="M0 ${H1 * .7}h${W1}v${H1}H0z" fill="#d8a878"/><path d="M0 ${H1 * .7 - 8}h${W1}v10H0z" fill="#fff8ec"/>`,
  room: (W1, H1) => `${BACK.floor(W1, H1)}<g transform="translate(${W1 * .44} ${H1 * .1})"><rect width="130" height="120" rx="6" fill="#fff8ec"/><rect x="11" y="11" width="108" height="98" fill="#a9d3e6"/><path d="M61 0h8v120h-8zM0 56h130v8H0z" fill="#fff8ec"/></g>`,
  park: (W1, H1) => `<path d="M0 0h${W1}v${H1}H0z" fill="#cfe7ef"/><circle cx="${W1 * .93}" cy="70" r="40" fill="#e9b52b"/><path d="M0 ${H1 * .62}q${W1 * .25}-60 ${W1 * .5} 0t${W1 * .5} 0V${H1}H0z" fill="#a9c77c"/><path d="M0 ${H1 * .7}q${W1 * .3}-30 ${W1 * .6} 0t${W1 * .4} 0V${H1}H0z" fill="#8fb45f"/>`,
  beach: (W1, H1) => `<path d="M0 0h${W1}v${H1}H0z" fill="#cfe7ef"/><circle cx="${W1 * .93}" cy="70" r="40" fill="#e9b52b"/><path d="M0 ${H1 * .4}h${W1}v${H1}H0z" fill="#5fb0cf"/><path d="M0 ${H1 * .56}q${W1 * .3}-40 ${W1 * .6} 0t${W1 * .4} 0V${H1}H0z" fill="#ecca85"/>`,
};
const scene = (items, { back = 'none', w: W1 = 1000, h: H1 = 560, over = '' } = {}) => ({
  ratio: W1 / H1,
  scene: `<svg viewBox="0 0 ${W1} ${H1}" aria-hidden="true">${(BACK[back] || (() => put(back, W1 / 2, H1, H1)))(W1, H1)}${items.map(i => (typeof i === 'string' ? i : put(...i))).join('')}${over}</svg>`,
});

// ── a lunch box, open ── has = { pear: 1, biscuit: 2 }; the name is on the front
const BOX9 = { leo: ['#2f62ad', '#1f4a8c', 'Leo'], mia: ['#e57fa8', '#c45c87', 'Mia'], mum: ['#3f9a8c', '#2c7368', 'Mum'], dad: ['#dd7526', '#a95413', 'Dad'] };
function lunch(has, who = 'leo', name = true) {
  const list = Object.entries(has).flatMap(([en, n]) => Array.from({ length: n }, () => en)), [c, d, label] = BOX9[who], n = list.length, step = Math.min(n < 3 ? 250 : 200, 620 / n), big = n < 3 ? 1.4 : n < 4 ? 1.15 : .95;
  const items = list.map((en, i) => put(en, 350 + (i - (n - 1) / 2) * step, 376, ({ sandwich: 150, biscuit: 140, drink: 205, pineapple: 220, banana: 150 }[en] || 160) * big));
  return { ...scene([`<path d="M84 20h532a30 30 0 0 1 30 26l22 166H32L54 46a30 30 0 0 1 30-26z" fill="${d}"/><path d="M96 44h508l20 160H76z" fill="${c}" opacity=".75"/><path d="M20 206h660v186H20z" fill="${d}"/>`, ...items,
    `<path d="M14 352h672v96a32 32 0 0 1-32 32H46a32 32 0 0 1-32-32z" fill="${c}"/>${name ? `<rect x="240" y="376" width="220" height="76" rx="38" fill="#fff2cf"/><text x="350" y="430" font-size="50" font-weight="800" text-anchor="middle" fill="#2b2118" font-family="inherit">${label}</text>` : ''}`], { w: 700, h: 490 }), has };
}

// ── figures ──
// (a word may have its own "who": "she"; only Leo and Mia are drawn as persons)
const specOf = x => (typeof x === 'string' ? (KID[x] ? { who: x } : { word: thing(x) }) : x.who && !KID[x.who] ? { ...x, word: x.word || x, who: undefined } : x);
// the picture without a frame
function inner(x0) {
  const x = specOf(x0);
  if (typeof x === 'function') return x();
  if (x.scene) { const s = el('div', 'scene-in'); s.innerHTML = x.scene; return s; }
  if (x.big === '🙂' || SIGNS[x.big]) return sign(x.big, 'big-sign');
  if (x.big) { const s = el('div', 'big-text'); s.appendChild(paint(el('span'), say(bitsIn(x.big)))); return s; }
  if (x.who) {
    const p = person(x.who, x.yes !== false, x.yes !== undefined);
    if (x.mirror) p.classList.add('right-side');
    if (x.thumb) p.appendChild(sign(x.thumb, 'thumb'));
    return p;
  }
  return herd(x.word || x, x.count || 1);
}
// a name under a picture (with the head of Leo or Mia, for children who cannot read it yet); "?" = who or where is it?
function nameTag(text) {
  if (text === '?') return el('b', 'ask-tag k-what', '?');
  const t = el('b', 'name-tag'), who = (text.match(/^(leo|mia)\b/i) || [])[1];
  if (who) t.appendChild(el('i', `head head-${who.toLowerCase()}`));
  t.append(...signed(text));
  return t;
}
function fig(x0) {
  const x = specOf(x0);
  let node = inner(x);
  if (!x.who || x.frame) {
    const f = el('div', 'card' + (x.scene ? ' scene' : '') + (x.tall ? ' tall' : ''));
    if (x.scene) f.style.aspectRatio = x.ratio;
    f.appendChild(node); node = f;
  }
  if (x.mark !== undefined) { node.appendChild(mark(x.mark, 'face corner')); node.classList.toggle('not', !x.mark); }
  if (x.tag) node.appendChild(nameTag(x.tag));
  if (x.thumb && !x.who) node.appendChild(sign(x.thumb, 'thumb'));
  if (x.cls) node.classList.add(...x.cls.split(' '));
  return node;
}
const figs = list => list.map(fig);

// ── Learn: the picture and the train change step by step ── each frame takes over what it does not change
// t = a train, or [question, answer]; x = a sentence instead of a train
const show = (...changes) => ({
  kind: 'show', flow: 'steps',
  frames: changes.reduce((all, ch) => [...all, { ...all.at(-1), say: undefined, ...ch }], []),
  lines: c => linesOf(c.frames[c.opened.size].x),
  speech: c => { const f = c.frames[c.opened.size]; return f.say || (f.t ? [].concat(f.t).filter(Boolean).map(trainSaid).filter(Boolean) : said(f.x, true)); },
});
DRAW.show = (c, fresh) => {
  const now = c.frames[c.opened.size], before = c.opened.size && !fresh ? c.frames[c.opened.size - 1] : {};
  const t = [].concat(now.t ?? []), old = [].concat(before.t ?? []);
  t.forEach((s, i) => {
    const { wagons, end } = TR(s || 'I.');
    const row = trainRow(wagons, { small: t.length > 1, before: old[i] ? TR(old[i]).wagons : [], stop: Boolean(end), end });
    if (t.length > 1) row.classList.add(i % 2 ? 'right' : 'left');
    if (!s) row.classList.add('off');                                // keeps its place, so the picture does not jump
    else if (!old[i] && !fresh) row.classList.add('pop');
    $('lines').appendChild(row);
  });
  return now.pics.map((p, i) => {
    const node = fig(p);
    if (!fresh && before.pics && before.pics[i] !== p) node.classList.add('pop');
    return node;
  });
};

// ── a picture, a sentence with a gap, words to click ──
const quiz = (pics, text, options, answer = 0, more = {}) => ({
  kind: 'quiz', n: 1, pics, options, answer, lines: () => linesOf(text, true), speech: c => said(text, isOpen(c)), ...more,
});
// without words to click: say it or write it, then look
const flash = (pics, text, more = {}) => quiz(pics, text, undefined, 0, more);
DRAW.quiz = c => (c.sideways ? [] : figs(isOpen(c) && c.after ? c.after : c.pics));
BOX.quiz = (c, box) => (c.options || []).forEach((o, k) => {
  const [, colour, text] = o.match(/^(?:(\w+):)?([^]*)$/);
  const b = el('button', `chip c-${tint(bare(text), colour)} ${tryClass(c, k, isOpen(c))}`);
  for (const t of signed(text)) b.appendChild(typeof t === 'string' ? paint(el('span'), say(bitsIn(t, 'own'))) : t);
  box.appendChild(press(b, () => choose(k)));
});

// ── pictures as answers ── 2, 3, 4 or 6; the keys 1–6 work too
const grid = (text, options, answer, more = {}) => ({
  kind: 'grid', n: 1, options, answer, lines: () => linesOf(text, true), speech: c => said(text, isOpen(c)), ...more,
});
function optionGrid(c, state, act1) {
  const n = c.options.length, box = el('div', `options many-${n}`);
  if (c.row) { box.classList.add('one-row'); box.style.aspectRatio = c.row; }                        // tall pictures: four side by side
  if (c.options.every(o => o.scene)) {                                // the frames take the shape of the scenes: no empty stripes at the sides
    const cols = { 2: 2, 3: 3, 4: c.options[0].ratio < 1.2 ? 4 : 2, 6: 3, 8: 4 }[n];
    if (cols === 4 && n === 4) box.classList.add('one-row');
    box.style.aspectRatio = c.options[0].ratio * cols / (n / cols);
    box.classList.add('scenes');
  }
  c.options.forEach((o, k) => {
    const b = el('button', `option ${o.scene ? 'scene' : ''} ${state(k)}`);
    b.append(inner(o), el('b', 'number', String(k + 1)));
    if (o.mark !== undefined) { b.appendChild(mark(o.mark, 'face')); b.classList.toggle('not', !o.mark); }
    if (o.tag) b.appendChild(nameTag(o.tag));
    if (o.with) { const h = el('span', 'holds'); h.appendChild(pic(o.with)); b.appendChild(h); }      // a friend with a ball
    box.appendChild(press(b, () => act1(k)));
  });
  return box;
}
DRAW.grid = c => [...figs(c.pics || []), optionGrid(c, k => tryClass(c, k, isOpen(c)), choose)];

// ── build and mend a train ──
const order = (pics, train, more = {}) => {
  const { wagons, end } = TR(train);
  return { kind: 'order', pics, train: wagons, end, loose: mixed(wagons), n: wagons.length, speech: c => [...said(more.text, true), ...(isOpen(c) ? [trainText(wagons, end)] : [])],
    lines: () => linesOf(more.text), ...more };
};
DRAW.order = c => {
  const done = c.opened.size, stand = c.train.map((x, i) => (i < done ? x : w('?', 'hole', { part: x.part })));
  const row = trainRow(stand, { go: isOpen(c), end: c.end, stop: isOpen(c) });
  if (done) row.children[done].classList.add('drop');
  $('lines').appendChild(row);
  return figs(c.pics);
};
BOX.order = BOX.build;

const fix = (pics, train, more = {}) => {
  const m = train.match(/^([^]*)\[([^]*?)\]([^]*)$/), [good, ...bad] = m[2].split('/');
  const full = TR(m[1] + good + m[3]), i = TR(m[1] + 'x').wagons.length - 1;
  const mixedUp = shuffleOptions([good, ...bad].map(wagonOf));
  return { kind: 'fix', n: 1, pics, before: full.wagons.slice(0, i), after: full.wagons.slice(i + 1), end: full.end, ...mixedUp, lines: () => linesOf(more.text),
    speech: c => [...said(more.text, true), ...(isOpen(c) ? [trainText(full.wagons, full.end)] : [])], ...more };
};
DRAW.fix = c => {
  const open = isOpen(c), hole = w('?', 'hole', { part: c.options.every(o => o.part) });
  const row = trainRow([...c.before, open ? c.options[c.answer] : hole, ...c.after], { go: open, end: c.end });
  if (open) row.children[c.before.length + 1].classList.add('drop');
  $('lines').appendChild(row);
  return figs(c.pics);
};
BOX.fix = BOX.mend;

// ── two boxes that fill up ── items: [{ pic, box: 0 | 1, label }], boxes: ['it:It’s', 'they:They’re']
const sort = (items, boxes, more = {}) => ({
  kind: 'sort', items, boxes, n: items.length,
  lines: c => { const x = items[Math.min(c.opened.size, items.length - 1)]; return more.ask ? linesOf(more.ask(x)) : []; },
  speech: c => { const x = items[c.opened.size - 1]; return x ? [bare(x.full || x.label)] : []; },
  next: (c, single) => {
    if (!single && !c.counted) { countDown(3); return true; }
    c.counted = false; openNext(); return true;
  },
  ...more,
});
DRAW.sort = c => {
  const k = c.opened.size, now = c.items[k];
  const boxes = c.boxes.map((b, i) => {
    const [, colour, text] = b.match(/^(?:(\w+):)?([^]*)$/);
    const node = el('button', `bin c-${colour || 'plain'} ${c.shaking === i ? 'shake' : ''}`);
    node.appendChild(el('b', 'bin-title', text));
    const list = el('div', 'bin-list');
    c.items.slice(0, k).forEach((x, j) => {
      if (x.box !== i) return;
      const one1 = el('span', 'bin-item' + (j === k - 1 ? ' pop' : ''));
      one1.append(inner(x.pic), paint(el('b'), say(bitsIn(x.label))));
      list.appendChild(one1);
    });
    node.appendChild(list);
    return press(node, () => {
      if (!now) return;
      stopCount();
      if (now.box === i) { c.counted = false; openStep(k); return; }
      c.shaking = i; draw(false); c.shaking = null; uiSound.again();
    });
  });
  return [boxes[0], ...(now ? [fig({ ...specOf(now.pic), tall: true })] : []), boxes[1]];
};

// ── What is it? ── a little bit of the picture (mode 'zoom') or its shadow, then the whole
const peek = (word, text, mode = 'zoom', more = {}) => ({
  kind: 'peek', word, mode, n: mode === 'zoom' ? 3 : 1, spotAt: [25 + Math.random() * 50, 30 + Math.random() * 45],
  lines: c => linesOf(text).map(l => l.map(p => (p.gap ? { ...p, i: c.n - 1 } : p))), speech: c => said(text, isOpen(c)), ...more,
});
DRAW.peek = c => {
  const k = c.opened.size, f = fig(isOpen(c) && c.whole ? c.whole : c.word), p = f.querySelector('.pic');   // whole = the picture with its name, seen at the end
  f.classList.add('peek');
  if (c.mode === 'zoom') { p.style.transformOrigin = `${c.spotAt[0]}% ${c.spotAt[1]}%`; p.style.scale = [6, 3.6, 2.2, 1][k]; }
  else if (!k) p.classList.add('shadow');
  return [f];
};

// ── What is behind the curtain? ── the class asks about one picture after another until the answer is yes
// q(i) = the question, yes / no = the answers, cover = what is seen before, found = what is seen at the end
const secret = (options, hidden, { q, yes, no, stem, ...more }) => ({
  kind: 'secret', n: 1, options, hidden, now: null, gone: [], small: true,
  lines: c => (c.now === null ? linesOf(stem) : [...linesOf(q(c.now)), lineOf(c.now === hidden ? yes : no)]),
  speech: c => (c.now === null ? '' : [bare(q(c.now)), bare(c.now === hidden ? yes : no)]),
  next: (c, single) => {
    if (!single && !c.asked) { c.asked = true; if (window.studentPicker && studentPicker.autoPick()) return true; }
    const left = options.map((_, i) => i).filter(i => !c.gone.includes(i)), wrong = left.filter(i => i !== hidden);
    askSecret(c, c.gone.length < 2 && wrong.length ? oneOf(wrong) : oneOf(left));
    return true;
  },
  undo: c => { if (!c.gone.length && c.now === null) return false; Object.assign(c, { gone: [], now: null, asked: false }); c.opened.clear(); return true; },
  ...more,
});
function askSecret(c, i) {
  if (isOpen(c) || c.gone.includes(i)) return;
  c.now = i; c.asked = false;
  if (i === c.hidden) { openStep(0); return; }
  c.gone.push(i); draw(false); uiSound.step();
}
DRAW.secret = c => {
  const open = isOpen(c), first = open ? c.found || c.options[c.hidden] : c.cover;
  const left = first ? [fig({ ...specOf(first), tall: true })] : [];
  if (!open && !c.cover) { const f = el('div', 'card tall curtain'); f.appendChild(el('b', '', '?')); left.push(f); }
  return [...left, optionGrid(c, k => (open ? (k === c.hidden ? 'right' : 'dim') : c.gone.includes(k) ? 'gone' : ''), k => askSecret(c, k))];
};

// ── a dialogue, line by line ── talk: [{ who: 'leo', x: '…{…}…' }]; beside it pictures or a table
const chat = (pics, talk, more = {}) => ({
  kind: 'talk', pics, n: talk.length, talk: talk.map(l => ({ who: KID[l.who] || l.who, parts: lineOf(l.x) })),
  speech: c => talk.slice(0, c.opened.size).map(l => bare(l.x)), ...more,
});
DRAW.talk = c => {
  const row = c.look ? c.look[c.opened.size] : null;             // the line of the table that has the answer
  const box = el('div', 'talk');
  c.talk.forEach((l, i) => {
    const line = el('div', 'talk-line' + (i === c.opened.size ? ' now' : ''));
    line.append(pic(l.who), el('b', '', l.who.en + ':'));
    const text = el('span', 'talk-text');
    for (const p of l.parts) {
      if (typeof p === 'string') { text.append(p); continue; }
      if (!p.gap) { paint(text, p); continue; }
      const g = el('span', 'gap' + (c.opened.has(i) ? ' open' : ''));
      if (c.opened.has(i)) paint(g, p); else g.style.width = `${plain(p).length * .52}em`;
      text.appendChild(g);
    }
    line.appendChild(text);
    box.appendChild(line);
  });
  return [...(c.pics ? figs(c.pics) : [likesTable(c, { rowState: i => (row == null ? '' : i === row ? 'right' : 'dim') })]), box];
};

// ── the sheet that stays on the screen while the class writes ── columns: [{ pic, rows: [{ t: a train, yes, mark }] }]
const sheet = (...columns) => ({
  kind: 'sheet', flow: 'steps', n: columns.reduce((n, x) => n + x.rows.length, 0), columns,
  speech: c => columns.flatMap(x => x.rows).filter((_, i) => c.opened.has(i)).map(r => trainSaid(r.t)),
});
DRAW.sheet = c => {
  let i = 0;
  return c.columns.map(x => {
    const col = el('div', 'column sheet' + (c.columns.length === 1 ? ' wide' : ''));
    const rows = el('div', 'rows');
    for (const r of x.rows) {
      const line = el('div', 'sheet-row' + (c.opened.has(i++) ? '' : ' off')), t = r.t ? TR(r.t) : { wagons: r.train, end: r.end };
      if (r.yes !== undefined) line.appendChild(face(r.yes, 'face-in'));
      if (r.mark !== undefined) line.appendChild(mark(r.mark, 'face-in'));
      if (r.pic) line.appendChild(pic(r.pic));
      line.appendChild(trainRow(t.wagons, { small: true, end: t.end, stop: t.end !== '' }));
      rows.appendChild(line);
    }
    col.append(x.pic ? fig({ ...specOf(x.pic), frame: true }) : frameCard(x.word, x.count), rows);
    return col;
  });
};

// ── Ask a friend: the one who answered asks the next one ── the numbers stay beside the faces
let lastSpeaker = null;
const badge = n => say(n ? String(n) : '?', (n ? (isBoy(n) ? 'boy' : 'girl') : 'none') + ' badge');
const askCard = (picture1, { q, yes, no, ...more }) => {
  const { word, count = 1 } = picture1.word ? picture1 : { word: picture1 };
  return { kind: 'ask', word, count, n: 1, free: true, choice: null, votes: { like: [], no: [] },
    lines: c => [[badge(c.asker), '  ', ...lineOf(q)], [badge(c.student), '  ', gapAt(0, bitsIn(c.choice !== 'no' ? yes : no))]],
    speech: c => (c.opened.size ? [bare(q), bare(c.choice !== 'no' ? yes : no)] : bare(q)), ...more };
};
DRAW.ask = c => DRAW.me(c);
PICKED.ask = (c, n) => {
  if (!c.asker) { c.asker = n; c.asked = false; return; }        // the next Space picks who answers
  if (c.student) { c.asker = c.student; c.choice = null; c.opened.clear(); }
  c.student = lastSpeaker = n;
  c.asked = true;
};
// About me: a picked student's own answer
const meCard = (picture1, { yes, no, ...more }) => {
  const { word, count = 1 } = picture1.word ? picture1 : { word: picture1 };
  return { kind: 'me', word, count, n: 1, free: true, choice: null, votes: { like: [], no: [] },
    lines: c => [[gapAt(0, bitsIn(c.choice === 'no' ? no : yes))]],
    speech: c => (c.opened.size ? bare(c.choice === 'no' ? no : yes) : ''), ...more };
};

// ── a table with ticks and crosses: which one is it? ──
const tableCard = (table, target, text, more = {}) => ({
  kind: 'table', marks: true, ...table, target, n: 1, lines: () => linesOf(text), noGap: true, speech: () => said(text, true), ...more,
});

// ── Who is it? ── the app thinks of one line of a table; the class asks about a column and sends away who it cannot be
// q(column) = the question, a(yes) = the answer, reveal(one) = the last sentence
const guessCard = (table, { q, a, stem, reveal, ...more }) => ({
  kind: 'guess', marks: true, ...table, secret: Math.floor(Math.random() * table.people.length), n: 1, out: [], asked1: [], food: null, waiting: false, wrongName: null,
  lines: c => {
    const open = c.food !== null, me = c.people[c.secret];
    if (isOpen(c)) return [lineOf(q(c.cols[c.food])), lineOf(reveal(me))];
    return open ? [lineOf(q(c.cols[c.food])), lineOf(a(c.rows[c.secret][c.food]))] : linesOf(stem);
  },
  speech: c => (isOpen(c) ? bare(reveal(c.people[c.secret])) : c.food === null ? '' : [bare(q(c.cols[c.food])), bare(a(c.rows[c.secret][c.food]))]),
  next: guessNext,
  undo: c => { if (!c.asked1.length) return false; c.opened.clear(); Object.assign(c, { out: [], asked1: [], food: null, waiting: false }); return true; },
  ...more,
});
const stillIn = c => c.people.map((_, i) => i).filter(i => !c.out.includes(i));
const cannotBe = (c, i) => c.rows[i][c.food] !== c.rows[c.secret][c.food];
function askColumn(c, k) {
  if (isOpen(c) || c.waiting || c.asked1.includes(k)) return;
  Object.assign(c, { food: k, waiting: true, asked: true, wrongName: null });
  c.asked1.push(k);
  draw(false); uiSound.step();
}
// everybody who it cannot be has gone: the next question, or the end
function sendAway(c, list) {
  c.out.push(...list);
  c.wrongName = null;
  if (!stillIn(c).some(i => cannotBe(c, i))) { c.waiting = false; c.asked = false; }
  if (!c.waiting && stillIn(c).length === 1) { openStep(0); return; }
  draw(false); uiSound.step();
}
// Space: a student → (they ask; click the column, or Space asks a good question) → the others go away → …
function guessNext(c, single) {
  if (c.waiting) { sendAway(c, stillIn(c).filter(i => cannotBe(c, i))); return true; }
  if (!single && !c.asked) { c.asked = true; if (window.studentPicker && studentPicker.autoPick()) return true; }
  const left = stillIn(c), balance = k => Math.abs(left.filter(i => c.rows[i][k]).length - left.length / 2);
  askColumn(c, c.cols.map((_, k) => k).filter(k => !c.asked1.includes(k)).sort((a, b) => balance(a) - balance(b))[0]);
  return true;
}
DRAW.guess = c => {
  const open = isOpen(c), friend = el('div', 'card secret');
  friend.appendChild(open ? pic(c.people[c.secret]) : el('b', 'k-what', '?'));
  return [friend, likesTable(c, {
    rowState: i => (c.out.includes(i) ? 'dim' : open ? 'right' : c.wrongName === i ? 'wrong shake' : ''),
    colState: k => (k === c.food ? 'asked' : ''),
    colPress: k => askColumn(c, k),
    rowPress: i => {
      if (!c.waiting || c.out.includes(i)) return;
      if (cannotBe(c, i)) { sendAway(c, [i]); return; }
      c.wrongName = i; draw(false); c.wrongName = null; uiSound.again();
    },
  })];
};
