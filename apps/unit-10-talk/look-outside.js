// Look outside!: one Thai house fills the screen and the weather over it slowly changes.
// Round 1: "What's the weather like?" · Space · "It's raining!" · Space · the next weather.
// Round 2 asks the same and adds the clothes: "___ your boots." · Space · "Put on your boots!"
//
// The six pictures (bank/images/cast-new/weather/) are the same drawing in six weathers, so a slow cross-fade
// changes only the weather. A canvas over them moves: rain and rings in the puddles, snow, leaves, the palms and
// the kite in the wind, the glow of the sun, waves of hot air on the road, mist on a cold day.
// The pictures themselves are not changed. Under prefers-reduced-motion the canvas stays empty.
// Uses data.js (WEATHER, WEAR_THINGS), practice.js (ready, srcOf, speak, pickOne), index.html (state, showScreen, app).

const LOOK_PICS = '../../bank/images/cast-new/weather/';
const LOOK_FADE = 2.2;                       // seconds for the weather to change
const LOOK_W = 1800, LOOK_H = 1200;          // size of the pictures; everything on the canvas uses their pixels
const LOOK_POS = [.5, .6];                   // which part stays when the screen is wider than the picture

const lookImgs = {};
const lookLeaves = new Image();
function loadLookPictures() {
  Object.keys(WEATHER).forEach(w => {
    if (lookImgs[w]) return;
    lookImgs[w] = new Image();
    lookImgs[w].alt = '';
    lookImgs[w].src = `${LOOK_PICS}${w}.jpg`;
  });
  if (!lookLeaves.src) lookLeaves.src = 'images/look/leaves.png';
}

// ── THE ROUNDS ─────────────────────────────────────────────────
// a new order every time; the same weather never comes twice in a row, also when a new round starts
function lookOrder(not) {
  let order;
  do { order = shuffle(Object.keys(WEATHER)); } while (order[0] === not);
  return order;
}

// clothes for round 2: "Don't put on" for up to three weathers, "Put on" for the others, nothing twice
function lookClothes(order) {
  const used = new Set(), out = {};
  let donts = 0;
  const names = Object.keys(WEAR_THINGS).filter(n => ready(WEAR_THINGS[n].card));
  shuffle(order).forEach(w => {
    const fits = kind => names.filter(n => WEAR_THINGS[n][kind].includes(w) && !used.has(WEAR_THINGS[n].card.id || n));
    let put = donts >= 3 || !fits('dont').length;
    if (put && !fits('put').length) put = false;
    const options = fits(put ? 'put' : 'dont');
    if (!options.length) return;             // no picture: this weather only gets its sentence
    const name = pickOne(options);
    used.add(WEAR_THINGS[name].card.id || name);
    if (!put) donts++;
    out[w] = { name, put };
  });
  return out;
}

function startLook(round = 1) {
  loadLookPictures();
  const order = lookOrder(lookNow);
  state = { screen: 'look', round, order, i: 0, step: 0, clothes: round === 2 ? lookClothes(order) : {} };
  history = [];
  render();
}

const lookSteps = () => (state.clothes[state.order[state.i]] ? 3 : 2);
const lookAnswer = ({ name, put }) => `${put ? 'Put on' : 'Don’t put on'} your ${name}!`;

function lookForward() {
  if (state.step < lookSteps() - 1) {
    state.step++;
    const w = state.order[state.i];
    render();
    uiSound.open();
    speak(state.step === 1 ? `It’s ${w}!` : lookAnswer(state.clothes[w]));
    return;
  }
  if (state.i < state.order.length - 1) { state.i++; state.step = 0; uiSound.next(); return render(); }
  showScreen('lookdone', { round: state.round });
  cheer({ big: true });
}

function lookBack() {
  if (state.step) state.step--;
  else if (state.i) { state.i--; state.step = lookSteps() - 1; }
  else return showScreen('start');
  render();
}

// ── THE SCREEN ─────────────────────────────────────────────────
function renderLook() {
  const w = state.order[state.i], thing = state.clothes[w];
  showLook(w);
  const answer = `It’s <b>${w}</b>${thing && state.step ? '.' : '!'}`;
  let said = '';
  if (state.step === 0) said = `<div class="look-say ask ${state.i ? 'later' : ''}">What’s the weather like?</div>`;
  else if (!thing) said = `<div class="look-say answer">${answer}</div>`;
  else {
    const card = WEAR_THINGS[thing.name].card, done = state.step === 2;
    said = `<div class="look-say">${answer}</div>
      <div class="look-wear ${done ? (thing.put ? 'yes' : 'no') : ''}">
        <div class="look-pic"><img src="${srcOf(card)}" alt="">${done ? MARKS[thing.put ? 'yes' : 'no'] : ''}</div>
        <div class="look-line">${done ? `<b>${thing.put ? 'Put on' : 'Don’t put on'}</b>` : '<span class="gap">&nbsp;</span>'} your ${thing.name}${done ? '!' : '.'}</div>
      </div>`;
  }
  app.innerHTML = `
    ${teacherBar(`<span class="look-count">${state.i + 1} of ${state.order.length}</span>
      <button class="small-btn" data-act="look-exit">Unit 10</button>${backButton}`)}
    <div class="look-words">${said}</div>
    <footer><span></span>${nextButton('Next ▶')}</footer>`;
}

function renderLookDone() {
  const one = state.round === 1;
  splash(`<div class="hosts"><img src="../../bank/images/cast/sam.png" alt="">
      <div class="middle"><h1 class="stamp-title">${one ? 'Well done!' : 'Great job!'}</h1>
        <div class="line">${one ? 'Now let’s put on our clothes.' : 'You are ready for any weather!'}</div></div>
      <img src="../../bank/images/cast/alice.png" alt=""></div>`,
    `<button class="back" data-act="look" data-round="1">${icon('new')} Weather again</button>
     ${nextButton(one ? 'Clothes ▶' : 'New clothes ▶')}`,
    '<button class="small-btn" data-act="look-exit">Unit 10</button>');
}

// ── THE HOUSE AND ITS WEATHER ──────────────────────────────────
let lookNow = null;          // the weather on the screen now (it stays known after leaving, for the next order)
let lookOpen = false;
let lookFrame = 0, lookLast = 0;
// The weathers being drawn, the newest last: { pic, a, k, up, bend, run }. a: how far the picture has come (0 → 1);
// k: how strong its rain, snow … is (0 → 1 while it comes, back to 0 when the next weather comes)
let lookParts = [];

const lookBox = document.createElement('div');
lookBox.id = 'look';
lookBox.setAttribute('aria-hidden', 'true');
lookBox.innerHTML = '<div class="look-pics"></div><canvas></canvas>';
document.body.prepend(lookBox);
const lookCanvas = lookBox.querySelector('canvas');
const lookCtx = lookCanvas.getContext('2d');
const lookLayer = document.createElement('canvas');      // a picture on its way in, already bent by its wind

function showLook(w) {
  const first = !lookOpen;
  if (first) {
    lookOpen = true;
    document.body.classList.add('look');
    lookBox.querySelector('.look-pics').replaceChildren();
    lookParts = [];
    lookLast = 0;
    sizeLook();
    lookFrame = requestAnimationFrame(drawLook);
  } else if (w === lookNow) return;
  lookNow = w;
  const pic = lookImgs[w];
  const come = () => {
    if (!lookOpen || lookNow !== w) return;       // the teacher has already gone on
    const box = lookBox.querySelector('.look-pics');
    const now = !box.children.length;             // the first picture is simply there
    pic.style.transition = 'none';
    pic.style.opacity = now ? 1 : 0;
    box.append(pic);
    if (!now) {
      void pic.offsetWidth;
      pic.style.transition = `opacity ${reducedMotion() ? .3 : LOOK_FADE}s ease-in-out`;
      pic.style.opacity = 1;
      setTimeout(() => {                          // what is under a picture that has fully come is not needed
        if (!lookOpen || pic.style.opacity !== '1') return;
        while (pic.parentNode === box && box.firstChild !== pic) box.firstChild.remove();
      }, LOOK_FADE * 1000 + 100);
    }
    lookParts.forEach(p => { p.up = false; });
    if (!reducedMotion()) {
      const copy = lookCopy(pic);
      lookParts.push({ pic: copy, a: now ? 1 : 0, k: now ? 1 : 0, up: true, ...LOOK_FX[w](copy) });
    }
  };
  (pic.decode ? pic.decode() : Promise.resolve()).then(come, come);
}

// Drawing hundreds of rows from the <img> itself makes the browser unpack the JPEG again and again (3 frames
// a second), so each weather is unpacked once into a canvas.
function lookCopy(pic) {
  const el = document.createElement('canvas');
  el.width = LOOK_W; el.height = LOOK_H;
  el.getContext('2d').drawImage(pic, 0, 0, LOOK_W, LOOK_H);
  return el;
}

function hideLook() {
  if (!lookOpen) return;
  lookOpen = false;
  document.body.classList.remove('look');
  cancelAnimationFrame(lookFrame);
  lookParts = [];
}

function sizeLook() {
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  [lookCanvas, lookLayer].forEach(el => {
    el.width = Math.round(innerWidth * dpr);
    el.height = Math.round(innerHeight * dpr);
  });
}
addEventListener('resize', () => { if (lookOpen) sizeLook(); });

function drawLook(ms) {
  if (!lookOpen) return;
  const t = ms / 1000, gone = lookLast ? Math.min(t - lookLast, .4) : 0, dt = Math.min(gone, .05);
  lookLast = t;
  const c = lookCtx, W = lookCanvas.width, H = lookCanvas.height;
  const s = Math.max(W / LOOK_W, H / LOOK_H);     // the same as object-fit: cover
  const place = ctx => { ctx.globalAlpha = 1; ctx.setTransform(s, 0, 0, s, (W - LOOK_W * s) * LOOK_POS[0], (H - LOOK_H * s) * LOOK_POS[1]); };
  const paint = (ctx, p) => { place(ctx); ctx.drawImage(p.pic, 0, 0, LOOK_W, LOOK_H); if (p.bend) p.bend(ctx, t); };
  const soft = x => x * x * (3 - 2 * x);

  lookParts.forEach(p => {
    p.a = Math.min(1, p.a + gone / LOOK_FADE);
    p.k = Math.max(0, Math.min(1, p.k + (p.up ? gone : -gone) / LOOK_FADE));
  });
  // a picture that has fully come hides everything under it
  const top = lookParts.reduce((at, p, i) => (p.a === 1 ? i : at), 0);
  lookParts = lookParts.filter((p, i) => i >= top || p.k > 0);
  const from = lookParts.reduce((at, p, i) => (p.a === 1 ? i : at), 0);

  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, W, H);
  lookParts.slice(from).forEach(p => {
    if (p.a === 1) return paint(c, p);
    paint(lookLayer.getContext('2d'), p);
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalAlpha = soft(p.a);
    c.drawImage(lookLayer, 0, 0);
  });
  lookParts.forEach(p => {
    c.save();
    place(c);
    p.run(c, t, dt, soft(p.k));
    c.restore();
  });
  lookFrame = requestAnimationFrame(drawLook);
}

// ── WHAT MOVES ─────────────────────────────────────────────────
// each maker gets the picture and returns run(ctx, time, dt, alpha) for what falls and flies, and
// bend(ctx, time) for parts of the picture that move
const lookRand = (a, b) => a + Math.random() * (b - a);
const lookMany = (n, make) => Array.from({ length: n }, (_, k) => make(k));

// a part of the picture bends in thin rows: shift(y, t) says how far each row moves sideways
function lookBend(c, pic, [x0, y0, x1, y1], t, shift) {
  const row = 3;
  for (let y = y0; y < y1; y += row) c.drawImage(pic, x0, y, x1 - x0, row + 1, x0 + shift(y, t), y, x1 - x0, row + 1);
}

// a small painted thing (the kite, a leaf) cut out with soft edges, so it can bob over its own place
function lookPatch(pic, [x0, y0, x1, y1], pad) {
  const w = x1 - x0 + pad * 2, h = y1 - y0 + pad * 2, el = document.createElement('canvas');
  el.width = w; el.height = h;
  const p = el.getContext('2d');
  p.drawImage(pic, x0 - pad, y0 - pad, w, h, 0, 0, w, h);
  p.globalCompositeOperation = 'destination-in';
  [[w, 0], [0, h]].forEach(([gx, gy]) => {
    const g = p.createLinearGradient(0, 0, gx, gy), soft = pad * .5 / (gx || gy);
    g.addColorStop(0, 'transparent'); g.addColorStop(soft, '#000');
    g.addColorStop(1 - soft, '#000'); g.addColorStop(1, 'transparent');
    p.fillStyle = g;
    p.fillRect(0, 0, w, h);
  });
  return { el, x: (x0 + x1) / 2, y: (y0 + y1) / 2, w, h, at: lookRand(0, 6) };
}

const PUDDLES = [[270, 1135, 105, 22], [660, 1140, 250, 32], [1080, 1118, 58, 14], [1295, 1145, 170, 22]];
const WINDY_LEAVES = [[862, 430, 946, 472], [990, 490, 1046, 522], [1082, 535, 1122, 567], [1136, 603, 1210, 648],
  [1402, 368, 1430, 398], [1640, 352, 1682, 374], [960, 466, 988, 494]];

const LOOK_FX = {
  raining(pic) {
    // near drops are longer, faster and brighter; all fall along the painted streaks
    const drops = lookMany(240, k => { const near = k / 240;
      return { x: lookRand(0, 2150), y: lookRand(-150, LOOK_H), len: 35 + near * 75, v: 1050 + near * 850, a: .22 + near * .4, wide: .9 + near * 1.3 }; });
    const rings = [];
    let wait = 0;
    const bend = (c, t) => lookBend(c, pic, [130, 120, 840, 590], t, y => (590 - y) / 470 * 2.5 * Math.sin(t * 1.6 + y * .004));
    const run = (c, t, dt, k) => {
      c.strokeStyle = '#f2f4ee';
      c.lineCap = 'round';
      drops.forEach(d => {
        d.y += d.v * dt; d.x -= d.v * dt * .26;
        if (d.y > LOOK_H + 20) { d.y = lookRand(-200, -d.len); d.x = lookRand(0, 2150); }
        c.globalAlpha = d.a * k; c.lineWidth = d.wide;
        c.beginPath(); c.moveTo(d.x, d.y); c.lineTo(d.x + d.len * .26, d.y - d.len); c.stroke();
      });
      wait -= dt;
      while (wait < 0) {
        wait += .035;
        const [x, y, rx, ry] = pickOne(PUDDLES), a = lookRand(0, 6.283), r = Math.sqrt(Math.random()) * .85;
        rings.push({ x: x + Math.cos(a) * rx * r, y: y + Math.sin(a) * ry * r, age: 0, size: lookRand(12, 26) });
      }
      for (let i = rings.length - 1; i >= 0; i--) {
        const o = rings[i];
        o.age += dt / .75;
        if (o.age >= 1) { rings.splice(i, 1); continue; }
        c.globalAlpha = (1 - o.age) * .85 * k; c.lineWidth = 1.8;
        c.beginPath(); c.ellipse(o.x, o.y, o.size * o.age, o.size * o.age * .32, 0, 0, 6.283); c.stroke();
        if (o.age < .25) { c.beginPath(); c.moveTo(o.x, o.y); c.lineTo(o.x, o.y - 9 * (1 - o.age * 3)); c.stroke(); }
      }
    };
    return { bend, run };
  },

  snowing() {
    const flakes = lookMany(230, k => { const near = (k / 230) ** 2.2;
      return { x: lookRand(-40, LOOK_W + 40), y: lookRand(-20, LOOK_H), r: 1.8 + near * 9, v: 38 + near * 85,
        sway: lookRand(8, 30), at: lookRand(0, 6.283), slow: lookRand(.4, .9) }; });
    return { run(c, t, dt, k) {
      c.fillStyle = '#fffdf8';
      flakes.forEach(f => {
        f.y += f.v * dt;
        if (f.y > LOOK_H + 15) { f.y = -15; f.x = lookRand(-40, LOOK_W + 40); }
        c.globalAlpha = .92 * k;
        c.beginPath(); c.arc(f.x + Math.sin(t * f.slow + f.at) * f.sway, f.y, f.r, 0, 6.283); c.fill();
      });
    } };
  },

  windy(pic) {
    const kite = lookPatch(pic, [1128, 226, 1306, 306], 26);
    const still = WINDY_LEAVES.map(b => lookPatch(pic, b, 14));
    const fly = () => ({ x: -80, y: lookRand(80, 1000), v: lookRand(260, 520), size: lookRand(.7, 1.5), kind: Math.floor(Math.random() * 5),
      wave: lookRand(20, 70), at: lookRand(0, 6.283), turn: lookRand(1.5, 4) * (Math.random() < .5 ? 1 : -1) });
    const leaves = lookMany(20, () => ({ ...fly(), x: lookRand(-80, LOOK_W) }));
    const patch = (c, p, dx, dy, a) => { c.save(); c.translate(p.x + dx, p.y + dy); c.rotate(a); c.drawImage(p.el, -p.w / 2, -p.h / 2); c.restore(); };
    const gustAt = t => .65 + .35 * Math.sin(t * .9) * Math.sin(t * .37 + 1);      // the wind comes in gusts
    const bend = (c, t) => {
      const gust = gustAt(t);
      lookBend(c, pic, [130, 120, 840, 590], t, y => (590 - y) / 470 * gust * (9 * Math.sin(t * 3.1 + y * .011) + 3 * Math.sin(t * 7.3 + y * .03)));
      lookBend(c, pic, [1212, 340, LOOK_W, 760], t, y => (760 - y) / 420 * gust * 6 * Math.sin(t * 2.6 + y * .009));
      patch(c, kite, 8 * Math.sin(t * 1.3), 8 * Math.sin(t * 1.9 + 1), .03 * Math.sin(t * 1.6));
      still.forEach(p => patch(c, p, 4 * Math.sin(t * 2.3 + p.at), 4 * Math.sin(t * 3.1 + p.at), .08 * Math.sin(t * 2.7 + p.at)));
    };
    const run = (c, t, dt, k) => {
      if (!lookLeaves.naturalWidth) return;
      const gust = gustAt(t);
      c.globalAlpha = k;
      leaves.forEach(l => {
        l.x += l.v * (.6 + gust * .8) * dt;
        if (l.x > LOOK_W + 90) Object.assign(l, fly());
        c.save();
        c.translate(l.x, l.y + Math.sin(t * 1.7 + l.at) * l.wave);
        c.rotate(Math.sin(t * l.turn + l.at) * .9);
        c.scale(l.size, l.size * (.55 + .45 * Math.cos(t * l.turn * 1.3 + l.at)));     // it tumbles
        c.drawImage(lookLeaves, l.kind * 96, 0, 96, 96, -48, -48, 96, 96);
        c.restore();
      });
    };
    return { bend, run };
  },

  sunny() {
    const birds = lookMany(3, k => ({ x: 300 + k * 60, y: 330 + (k % 2) * 34 + k * 6, at: k * 1.3 }));
    return { run(c, t, dt, k) {
      lookSun(c, 1348, 220, 330 + 45 * Math.sin(t * 1.3), '255, 226, 120', (.5 + .14 * Math.sin(t * 1.3)) * k);
      c.strokeStyle = '#3b2a1e'; c.lineWidth = 2; c.lineCap = 'round';
      birds.forEach(b => {
        b.x += 46 * dt;
        if (b.x > LOOK_W + 60) b.x = -60;
        const y = b.y + Math.sin(t * .7 + b.at) * 12, up = 5 + 6 * Math.sin(t * 7 + b.at);
        c.globalAlpha = .85 * k;
        c.beginPath(); c.moveTo(b.x - 15, y - up); c.quadraticCurveTo(b.x - 6, y - up * .8 - 2, b.x, y);
        c.quadraticCurveTo(b.x + 6, y - up * .8 - 2, b.x + 15, y - up); c.stroke();
      });
    } };
  },

  hot(pic) {
    // the painted waves on the road swim, stronger towards us
    const bend = (c, t) => lookBend(c, pic, [0, 985, LOOK_W, LOOK_H], t, y => Math.min(1, (y - 985) / 90) * (4 * Math.sin(y * .07 - t * 2.6) + 2 * Math.sin(y * .19 + t * 3.7)));
    const run = (c, t, dt, k) => {
      // rings of heat go out from the sun
      lookSun(c, 1345, 219, 380 + 60 * Math.sin(t * 1.1), '255, 120, 40', (.42 + .16 * Math.sin(t * 1.1)) * k);
      c.strokeStyle = 'rgb(255, 214, 120)';
      for (let i = 0; i < 3; i++) {
        const age = (t * .16 + i / 3) % 1;
        c.globalAlpha = Math.sin(age * Math.PI) * .4 * k; c.lineWidth = 12 - 6 * age;
        c.beginPath(); c.arc(1345, 219, 80 + age * 260, 0, 6.283); c.stroke();
      }
    };
    return { bend, run };
  },

  cold() {
    const mist = lookMany(12, () => ({ x: lookRand(-300, LOOK_W + 300), y: lookRand(740, 1010), w: lookRand(260, 460), h: lookRand(45, 85),
      v: lookRand(14, 34), a: lookRand(.25, .5) }));
    const frost = lookMany(60, () => ({ x: lookRand(20, LOOK_W - 20), y: lookRand(985, 1085), at: lookRand(0, 6.283), v: lookRand(1, 2.4), r: lookRand(4, 9) }));
    return { run(c, t, dt, k) {
      mist.forEach(m => {
        m.x += m.v * dt;
        if (m.x > LOOK_W + m.w) m.x = -m.w;
        c.save();
        c.translate(m.x, m.y); c.scale(m.w, m.h);
        const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
        g.addColorStop(0, 'rgba(236, 243, 250, 1)'); g.addColorStop(1, 'rgba(236, 243, 250, 0)');
        c.globalAlpha = m.a * k; c.fillStyle = g;
        c.beginPath(); c.arc(0, 0, 1, 0, 6.283); c.fill();
        c.restore();
      });
      c.strokeStyle = '#fff'; c.lineWidth = 1.8; c.lineCap = 'round';
      frost.forEach(f => {
        const on = Math.max(0, Math.sin(t * f.v + f.at)) ** 4;
        if (on < .02) return;
        c.globalAlpha = on * k;
        const r = f.r * on;
        c.beginPath(); c.moveTo(f.x - r, f.y); c.lineTo(f.x + r, f.y); c.moveTo(f.x, f.y - r); c.lineTo(f.x, f.y + r); c.stroke();
      });
    } };
  },
};

function lookSun(c, x, y, r, rgb, a) {
  const g = c.createRadialGradient(x, y, 66, x, y, r);
  g.addColorStop(0, `rgba(${rgb}, 1)`); g.addColorStop(.45, `rgba(${rgb}, .35)`); g.addColorStop(1, `rgba(${rgb}, 0)`);
  c.save();
  c.globalAlpha = a; c.fillStyle = g;
  c.beginPath(); c.arc(x, y, r, 0, 6.283); c.arc(x, y, 70, 0, 6.283, true); c.fill();
  c.restore();
}
