// Motion: small animations that help the lesson, in the picture-book style. Every one is about a second, calm,
// never stops the lesson, and is off under prefers-reduced-motion. Styles: shared/motion.css (loaded from here).
// Load it after shared/picture-book.js. What it does by itself on every page that loads it:
//   - a speech bubble puffs up from its speaker's side and its words come in reading time (5)
//   - the bookmark ribbon slides down when the step changes (7)
//   - going from the cover to a chapter and back turns a page (6)
//   - new pictures appear like a wash of paint (8, CSS only)
//   - a soft trail of paint behind the mouse (12); Shift+B switches it off and on (saved)
//   - now and then a few snowflakes (December, January) or raindrops (May to October) over a cover (14)
// What the apps call:
//   inkHtml(text)             letters written one after another, as with a pen (1)
//   motionAlive(img, words)   the picture of the right answer moves once, as fits the thing (2)
//   motionOneMany(img, many)  copies fan out from a "these" picture, a ring round a "this" one (3)
//   motionFly(el, fromRect)   an element flies in from where something was (a word tile to its place) (4)
//   starJarHtml(n, of), starJar(el)   the star jar on a "Well done!" page (9)
//   motionWonder(el), motionHighFive(left, right)   reactions of the speakers (11)

const MOTION_ROOT = (document.currentScript?.src || '').replace(/shared\/motion\.js.*$/, '');
(() => {
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = MOTION_ROOT + 'shared/motion.css';
  document.head.appendChild(css);
})();
const motionOff = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const sameScreenNow = () => document.body.classList.contains('same-screen');

// replays a CSS animation class on an element
function motionPlay(el, cls) {
  if (!el || motionOff()) return;
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
  el.addEventListener('animationend', () => el.classList.remove(cls), { once: true });
}

// ── 1. ink letters ─────────────────────────────────────────────
function inkHtml(text, { step = 55, start = 0 } = {}) {
  let k = 0;
  return [...String(text)].map(ch => (ch === ' ' ? '<span class="ink-space"> </span>'
    : `<span class="ink" style="--d:${start + step * k++}ms">${ch}</span>`)).join('');
}

// ── 2. the picture comes alive ─────────────────────────────────
const ALIVE_KINDS = [
  [/kite|wind|scarf|flag|hat|dress|skirt|tie|coat|hoodie|jumper|shirt/i, 'sway'],
  [/umbrella|balloon|cake|present|sandwich|pizza/i, 'puff'],
  [/clock|o.clock|past|quarter|time/i, 'tick'],
  [/swim|water|rain|snow|fish|beach|wash/i, 'wave'],
  [/ball|football|basketball|tennis|jump|bike|skate|boots|trainers|shoes|run|dance/i, 'bounce'],
];
function motionAlive(el, words = '') {
  if (!el) return;
  const kind = (ALIVE_KINDS.find(([re]) => re.test(words)) || [null, 'bob'])[1];
  motionPlay(el, 'alive-' + kind);
}

// ── 3. one or many ─────────────────────────────────────────────
function motionOneMany(img, many) {
  if (!img || motionOff()) return;
  const r = img.getBoundingClientRect();
  if (!r.width) return;
  if (!many) {
    const ring = document.createElement('div');
    const size = Math.max(r.width, r.height) * 1.05;
    Object.assign(ring.style, { left: r.left + r.width / 2 - size / 2 + 'px', top: r.top + r.height / 2 - size / 2 + 'px', width: size + 'px', height: size + 'px' });
    ring.className = 'one-ring';
    document.body.appendChild(ring);
    setTimeout(() => ring.remove(), 1000);
    return;
  }
  [-1, 1].forEach(side => {
    const ghost = img.cloneNode();
    ghost.className = 'many-ghost';
    Object.assign(ghost.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
    document.body.appendChild(ghost);
    ghost.animate([
      { opacity: .9, transform: 'none' },
      { opacity: .8, transform: `translateX(${side * r.width * .45}px) scale(.7) rotate(${side * 6}deg)`, offset: .45 },
      { opacity: 0, transform: 'scale(.9)' },
    ], { duration: 1100, easing: 'cubic-bezier(.3, .7, .4, 1)' }).onfinish = () => ghost.remove();
  });
}

// ── 4. fly in from somewhere (FLIP) ────────────────────────────
function motionFly(el, from, duration = 420) {
  if (!el || !from || motionOff()) return;
  const to = el.getBoundingClientRect();
  const dx = from.left + from.width / 2 - (to.left + to.width / 2), dy = from.top + from.height / 2 - (to.top + to.height / 2);
  el.animate([{ transform: `translate(${dx}px, ${dy}px) scale(1.15)` }, { transform: 'translate(0, -1vh) scale(1.08)', offset: .8 }, { transform: 'none' }],
    { duration, easing: 'cubic-bezier(.3, .7, .4, 1)' });
}

// ── 5. speech bubbles in reading time ──────────────────────────
// Each bubble puffs up after the one before; its words come one after another (about 2.5 words a second).
function motionBubbles(root) {
  let wait = 0;
  root.querySelectorAll('.say').forEach(say => {
    if (say.dataset.told) return;
    say.dataset.told = '1';
    say.style.setProperty('--d', wait + 'ms');
    say.classList.add('puff');
    let k = 0;
    const walker = document.createTreeWalker(say, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) texts.push(walker.currentNode);
    texts.forEach(t => {
      if (t.parentElement.closest('.gap, .ink, .mark, svg')) return;
      const parts = t.textContent.split(/(\s+)/);
      if (parts.length < 2 && !t.textContent.trim()) return;
      const frag = document.createDocumentFragment();
      parts.forEach(p => {
        if (!p) return;
        if (/^\s+$/.test(p)) { frag.append(p); return; }
        const w = document.createElement('span');
        w.className = 'wd';
        w.textContent = p;
        w.style.setProperty('--d', wait + 250 + 300 * k++ + 'ms');
        frag.append(w);
      });
      t.replaceWith(frag);
    });
    wait += 250 + 300 * k + 150;
  });
}

// ── 9. the star jar ────────────────────────────────────────────
const STAR_PATH = 'M12 2.5l2.8 6 6.5.7-4.9 4.4 1.4 6.4L12 16.8 6.2 20l1.4-6.4L2.7 9.2l6.5-.7z';
function starJarHtml(n, of) {
  const spots = Array.from({ length: n }, (_, k) => {
    const row = Math.floor(k / 3), col = k % 3;
    const x = 22 + col * 18 + (row % 2) * 9, y = 82 - row * 14;
    return `<g transform="translate(${x - 9} ${y - 9}) scale(.75)"><path d="${STAR_PATH}" fill="#f6c457" stroke="#3b2a1e" stroke-width="1.4" style="--d:${450 * k + 550}ms"/></g>`;
  }).join('');
  return `<div class="star-jar" data-stars="${n}">
    <svg viewBox="0 0 80 100" aria-hidden="true">
      <path d="M18 14h44v8c8 6 10 14 10 24v38c0 7-5 12-12 12H20c-7 0-12-5-12-12V46c0-10 2-18 10-24z" fill="rgba(255,255,255,.7)" stroke="#3b2a1e" stroke-width="3" stroke-linejoin="round"/>
      <rect x="14" y="6" width="52" height="10" rx="3" fill="#c9452a" stroke="#3b2a1e" stroke-width="3"/>
      <g class="jar-pile">${spots}</g>
    </svg><b>${n} of ${of}</b></div>`;
}
// stars fly from the middle of the page into the jar, one by one, as the pile grows
function starJar(el) {
  if (!el || motionOff()) return;
  const n = Number(el.dataset.stars) || 0;
  const jar = el.querySelector('svg').getBoundingClientRect();
  for (let k = 0; k < n; k++) {
    const star = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    star.setAttribute('viewBox', '0 0 24 24');
    star.classList.add('jar-star');
    star.innerHTML = `<path d="${STAR_PATH}" fill="#f6c457" stroke="#3b2a1e" stroke-width="1.4"/>`;
    Object.assign(star.style, { left: innerWidth / 2 + 'px', top: innerHeight * .35 + 'px', opacity: 0 });
    document.body.appendChild(star);
    const dx = jar.left + jar.width / 2 - innerWidth / 2, dy = jar.top + jar.height * .55 - innerHeight * .35;
    star.animate([
      { opacity: 0, transform: 'scale(.3)' },
      { opacity: 1, transform: `translate(${dx * .4}px, ${dy * .2 - innerHeight * .12}px) scale(1.3) rotate(90deg)`, offset: .5 },
      { opacity: .9, transform: `translate(${dx}px, ${dy}px) scale(.5) rotate(200deg)` },
    ], { duration: 650, delay: 450 * k, easing: 'cubic-bezier(.4, 0, .6, 1)', fill: 'both' }).onfinish = () => star.remove();
  }
}

// ── 11. reactions ──────────────────────────────────────────────
function motionWonder(el) { motionPlay(el, 'wonder'); }
function motionHighFive(left, right) {
  if (!left || !right || motionOff()) return;
  motionPlay(left, 'high-five-l');
  motionPlay(right, 'high-five-r');
  const a = left.getBoundingClientRect(), b = right.getBoundingClientRect();
  const clap = document.createElement('div');
  clap.className = 'five-clap';
  clap.textContent = 'High five!';
  Object.assign(clap.style, { left: (a.right + b.left) / 2 + 'px', top: Math.min(a.top, b.top) + 'px' });
  setTimeout(() => { document.body.appendChild(clap); setTimeout(() => clap.remove(), 950); }, 300);
}

// ── after every redraw: bubbles, the bookmark, the page turn ───
let motionLastMark = null, motionWasCover = null, motionLastLines = '';
// what the bubbles say, without the filled-in gaps: a gap filled on the same step must not replay them
function motionLines(app) {
  return [...app.querySelectorAll('.say')].map(s => {
    const c = s.cloneNode(true);
    c.querySelectorAll('.filled, .gap, .ink, .mark, .choice').forEach(x => x.remove());
    return c.textContent.replace(/\s+/g, ' ').trim();
  }).join('|');
}
function motionAfterRender() {
  const app = document.getElementById('app');
  if (!app || motionOff()) return;
  // 5: bubbles of a new step (a redraw of the same screen keeps them still)
  const lines = motionLines(app);
  if (!sameScreenNow() && lines !== motionLastLines) motionBubbles(app);
  else app.querySelectorAll('.say:not([data-told])').forEach(s => { s.dataset.told = '1'; });
  motionLastLines = lines;
  // 7: the ribbon, when its number changes
  const mark = app.querySelector('.bookmark');
  const now = mark ? mark.textContent : null;
  if (mark && now !== motionLastMark && motionLastMark !== null) motionPlay(mark, 'ribbon');
  motionLastMark = now;
  // 6: from the cover into a chapter, and back
  const cover = Boolean(app.querySelector('.cover-title'));
  if (motionWasCover !== null && cover !== motionWasCover) motionPlay(app, cover ? 'page-back' : 'page-turn');
  motionWasCover = cover;
}
(() => {
  const start = () => {
    const app = document.getElementById('app');
    if (!app) return;
    let queued = false;
    new MutationObserver(() => {
      if (queued) return;
      queued = true;
      queueMicrotask(() => { queued = false; motionAfterRender(); });
    }).observe(app, { childList: true, subtree: true });
    motionAfterRender();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

// ── 12. the brush trail ────────────────────────────────────────
(() => {
  const KEY = 'motion_brush';
  let on = true;
  try { on = localStorage.getItem(KEY) !== 'off'; } catch (e) { /* private window */ }
  let canvas = null, ctx = null, dots = [], running = false;
  const COLOURS = ['#f2b53a', '#23746f', '#c9452a', '#2f6fb5'];
  let colour = COLOURS[0], lastColourChange = 0;
  function setup() {
    canvas = document.createElement('canvas');
    canvas.id = 'brush-trail';
    document.body.appendChild(canvas);
    ctx = canvas.getContext('2d');
    const size = () => { canvas.width = innerWidth * devicePixelRatio; canvas.height = innerHeight * devicePixelRatio; };
    size();
    addEventListener('resize', size);
  }
  function frame() {
    const now = performance.now();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    dots = dots.filter(d => now - d.t < 650);
    dots.forEach(d => {
      const age = (now - d.t) / 650;
      ctx.globalAlpha = (1 - age) * .35;
      ctx.fillStyle = d.c;
      ctx.beginPath();
      ctx.arc(d.x * devicePixelRatio, d.y * devicePixelRatio, d.r * (1 - age * .5) * devicePixelRatio, 0, Math.PI * 2);
      ctx.fill();
    });
    if (dots.length) requestAnimationFrame(frame); else { running = false; ctx.clearRect(0, 0, canvas.width, canvas.height); }
  }
  addEventListener('mousemove', e => {
    if (!on || motionOff() || document.body.classList.contains('hide-cursor')) return;
    if (!canvas) setup();
    const now = performance.now();
    if (now - lastColourChange > 4000) { colour = COLOURS[Math.floor(Math.random() * COLOURS.length)]; lastColourChange = now; }
    const last = dots[dots.length - 1];
    if (last && Math.hypot(last.x - e.clientX, last.y - e.clientY) < 6) return;
    dots.push({ x: e.clientX, y: e.clientY, t: now, r: innerHeight * .012 + Math.random() * innerHeight * .006, c: colour });
    if (!running) { running = true; requestAnimationFrame(frame); }
  }, { passive: true });
  addEventListener('keydown', e => {
    if (!(e.shiftKey && e.code === 'KeyB')) return;
    on = !on;
    try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (err) { /* lasts until reload */ }
  });
})();

// ── 14. weather of the season over a cover ─────────────────────
(() => {
  const month = new Date().getMonth() + 1;
  const kind = month === 12 || month === 1 ? 'snow' : month >= 5 && month <= 10 ? 'drop' : null;
  if (!kind) return;
  const between = (a, b) => a + Math.random() * (b - a);
  function fall() {
    if (motionOff() || document.hidden || !document.querySelector('.cover-title, body.lesson-menu')) return;
    const count = kind === 'snow' ? 7 : 5;
    for (let k = 0; k < count; k++) {
      const bit = document.createElement('div');
      bit.className = 'sky-bit ' + kind;
      // raindrops run down the edges, snowflakes anywhere
      const x = kind === 'drop' ? (k % 2 ? between(1, 9) : between(91, 99)) : between(5, 95);
      bit.style.left = x + 'vw';
      bit.style.setProperty('--t', (kind === 'snow' ? between(8, 12) : between(2.5, 4)) + 's');
      bit.style.setProperty('--dx', between(-6, 6) + 'vw');
      bit.style.animationDelay = between(0, kind === 'snow' ? 3 : 1.5) + 's';
      document.body.appendChild(bit);
      bit.addEventListener('animationend', () => bit.remove());
    }
  }
  // once soon after the cover opens, then every few minutes
  setTimeout(fall, 6000);
  setInterval(fall, 3 * 60 * 1000);
})();
