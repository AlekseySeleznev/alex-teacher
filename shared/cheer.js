// A cheer for a right answer: the student who answered (their speaker or badge) hops, the one who asked
// nods, a praise word is stamped by the pictures ("Great!", "Well done!" …), and now and then a little
// burst of confetti comes out of the right answer. cheer({ big: true }) at the end of an exercise or a
// dialogue: everybody hops and one of the big shows below plays (confetti, fireworks, balloons, a plane with
// a banner, a disco …), every one of them once before any comes again.
// Everything is short (about a second, a big show 3-5), never stops the lesson (Next works at once, and the big
// show fades away) and sits in its own layer above the app, so a redraw of the screen does not replay it.
// Off under prefers-reduced-motion. Teacher: C plays the next big show in turn, on any screen.
// Call it right after the right answer's render(); styles in shared/picture-book.css, the big shows' in
// shared/cheer.css (loaded from here).
// It also plays the sound (shared/ui-sounds.js): a right answer, the end of a round for a big one, or, with
// cheer({ star: true }), a twinkle for something special. The app adds no sound of its own.
// cheerPictures(() => [srcs]): the app's own pictures, for the show where they come down as cards.

const PRAISE = ['Great!', 'Well done!', 'Super!', 'Brilliant!', 'Good job!', 'Excellent!', 'Yes!', 'Fantastic!', 'Perfect!'];
const CONFETTI_COLOURS = ['#f6c457', '#23746f', '#c9452a', '#2f6fb5', '#2f7d32'];
const CONFETTI_CHANCE = 0.4;          // a small burst after an ordinary right answer
let lastPraise = '';
const CHEER_ROOT = (document.currentScript?.src || '').replace(/shared\/cheer\.js.*$/, '');
document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: CHEER_ROOT + 'shared/cheer.css' }));

function cheer({ big = false, praiseBeside = '', star = false } = {}) {
  window.uiSound?.[big ? 'end' : star ? 'star' : 'right']?.();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // just after the render that drew the right answer (a timer, not a frame: it also runs in a hidden tab)
  setTimeout(() => {
    if (big) { bigShow(); return; }
    // who answered hops, who asked nods (Unit 10 speakers, Unit 9 student badges)
    const app = document.getElementById('app');
    app.querySelectorAll('.speaker.right, .actor.listens').forEach((el, k) => playOnce(el, 'cheer-hop', k * 120));
    app.querySelectorAll('.speaker.left, .actor.asks').forEach(el => playOnce(el, 'cheer-nod', 150));
    praiseStamp(praiseBeside);
    if (Math.random() < CONFETTI_CHANCE) {
      const right = app.querySelector('.choice.right, .option.right, .qopt.right, .build');
      if (right) confettiBurst(right.getBoundingClientRect());
    }
  }, 30);
}

// a class that plays its animation once and goes again, so the element can cheer again later
function playOnce(el, cls, delay = 0) {
  setTimeout(() => {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    el.addEventListener('animationend', () => el.classList.remove(cls), { once: true });
  }, delay);
}

function cheerLayer() {
  let layer = document.getElementById('cheer');
  if (!layer) {
    layer = document.createElement('div');
    layer.id = 'cheer';
    layer.setAttribute('aria-hidden', 'true');
    document.body.append(layer);
  }
  return layer;
}

// the praise word: by default stamped across the top-left corner of the pictures, where a card has white
// margin (the tick sits on the top right, the title chip above, the asker's head to the left);
// praiseBeside: a selector to stamp it just to the right of instead (Unit 9: the row of answers)
function praiseStamp(beside) {
  const word = PRAISE.filter(w => w !== lastPraise)[Math.floor(Math.random() * (PRAISE.length - 1))];
  lastPraise = word;
  const stamp = document.createElement('div');
  stamp.className = 'praise';
  stamp.textContent = word;
  cheerLayer().append(stamp);
  const w = stamp.offsetWidth, h = stamp.offsetHeight;
  const next = beside && document.querySelector(`#app ${beside}`);
  const b = next && next.getBoundingClientRect();
  let x, y;
  if (b && b.right + innerWidth * 0.02 + w < innerWidth * 0.97) {
    x = b.right + innerWidth * 0.02; y = b.top + b.height / 2 - h / 2;
  } else {
    const pics = document.querySelector('#app .cards, #app .pictures, #app .qopts');
    const r = pics ? pics.getBoundingClientRect() : { left: innerWidth * 0.5, top: innerHeight * 0.3 };
    x = Math.max(innerWidth * 0.01, r.left - w * 0.3); y = Math.max(innerHeight * 0.1, r.top + h * 0.15);
  }
  stamp.style.left = x + 'px';
  stamp.style.top = y + 'px';
  setTimeout(() => stamp.remove(), 1600);
}

function confettiPiece(x, y, vars, ms) {
  const bit = document.createElement('i');
  bit.className = 'confetti';
  bit.style.left = x + 'px';
  bit.style.top = y + 'px';
  bit.style.background = CONFETTI_COLOURS[Math.floor(Math.random() * CONFETTI_COLOURS.length)];
  bit.style.animationDuration = ms + 'ms';
  for (const [k, v] of Object.entries(vars)) bit.style.setProperty(k, v);
  cheerLayer().append(bit);
  setTimeout(() => bit.remove(), ms + 100);
}
const rand = (lo, hi) => lo + Math.random() * (hi - lo);

// a small burst out of the right answer
function confettiBurst(r) {
  const x = r.left + r.width / 2, y = r.top + r.height / 3;
  for (let k = 0; k < 26; k++) {
    confettiPiece(x + rand(-r.width / 3, r.width / 3), y,
      { '--dx': rand(-14, 14) + 'vw', '--up': rand(-22, -8) + 'vh', '--down': rand(6, 18) + 'vh', '--spin': rand(-540, 540) + 'deg' }, 1100);
  }
}

// ── THE BIG SHOWS ──────────────────────────────────────────────
// Each one puts its pieces into its own box and returns how long it runs (ms). Every piece gets its whole
// animation at once (delays, no timers), so taking the box away ends the show cleanly.
// New show: add a function to CHEER_SHOWS.

// the surprises' pictures (grade 1 has its own: shared/surprises.js knows which)
const cheerPic = name => typeof surpriseSrc === 'function' ? surpriseSrc(name) : `${CHEER_ROOT}bank/images/surprises/${name}.png`;
let cheerPicturesOf = () => [];
function cheerPictures(list) { cheerPicturesOf = list; }

const CHEER_SHOWS = (() => {
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const colour = () => pick(CONFETTI_COLOURS);
  const drawn = name => cheerPic(name);
  const vw = x => innerWidth * x / 100, vh = y => innerHeight * y / 100;
  const word = () => pick(['Great!', 'Super!', 'Bravo!', 'Wow!', 'Yes!']);

  // one piece: where it starts (px), its look, its keyframes and timing
  function put(box, cls, x, y, frames, timing, html = '') {
    const el = document.createElement('div');
    el.className = cls;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.innerHTML = html;
    box.append(el);
    el.animate(frames, { fill: 'both', easing: 'linear', ...timing });
    return el;
  }
  const paint = (el, c) => { el.style.setProperty('--c', c); return el; };

  // thrown up and pulled down again: the frames of a real flight (speeds in px per second)
  function flight(vx, vy, seconds, spin, gravity = vh(150)) {
    const frames = [];
    for (let k = 0; k <= 10; k++) {
      const t = seconds * k / 10;
      const slow = (1 - Math.exp(-1.3 * t)) / 1.3;           // the air holds light paper back
      frames.push({ translate: `${vx * slow}px ${vy * slow + gravity * t * t / 2}px`, rotate: `${spin * k / 10}deg`, opacity: k < 9 ? 1 : 0 });
    }
    return frames;
  }
  // paper bits out of one point
  function bits(box, x, y, n, delay, power = 45) {
    for (let k = 0; k < n; k++) {
      const a = rand(0, Math.PI * 2), v = vh(rand(power * .3, power));
      hidden(paint(put(box, 'cheer-bit', x, y, flight(Math.cos(a) * v, Math.sin(a) * v - vh(15), 1.1, rand(-600, 600), vh(90)), { duration: 1100, delay }), colour()), delay);
    }
  }
  // not there at all until its turn comes
  function hidden(el, delay) {
    if (delay > 0) el.animate([{ visibility: 'hidden' }, { visibility: 'hidden' }], { duration: delay });
    return el;
  }
  const hosts = () => [...document.querySelectorAll('#app .speaker, #app .actor, #app .hosts > img, #app .host')];

  return {
    // confetti falls over the whole page
    confetti(box) {
      for (let k = 0; k < 90; k++) {
        const ms = rand(1800, 2600);
        paint(put(box, 'cheer-bit', rand(0, innerWidth), -30, [
          { translate: '0 0', rotate: '0deg', opacity: 1 }, { opacity: 1, offset: .85 },
          { translate: `${vw(rand(-8, 8))}px ${vh(rand(95, 110))}px`, rotate: rand(-720, 720) + 'deg', opacity: 0 },
        ], { duration: ms, delay: rand(0, 700) }), colour());
      }
      return 3400;
    },

    // rockets go up and open as a ring, a star, a heart or a flower
    fireworks(box) {
      const shapes = {
        ring: a => [Math.cos(a), Math.sin(a)],
        flower: a => { const r = .65 + .35 * Math.cos(5 * a); return [r * Math.cos(a), r * Math.sin(a)]; },
        star: (a, k) => { const r = k % 4 === 0 ? 1.15 : k % 4 === 2 ? .5 : .78; return [r * Math.cos(a - Math.PI / 2), r * Math.sin(a - Math.PI / 2)]; },
        heart: a => [Math.sin(a) ** 3, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16],
      };
      const names = Object.keys(shapes).sort(() => Math.random() - .5);
      [18, 72, 45, 86, 32, 62].forEach((at, r) => {
        const x = vw(at + rand(-4, 4)), y = vh(rand(16, 40)), start = r * 480, up = 650;
        const main = CONFETTI_COLOURS[r % CONFETTI_COLOURS.length];
        paint(put(box, 'cheer-rocket', x, innerHeight, [{ translate: '0 0', opacity: 1, easing: 'cubic-bezier(.2, .7, .5, 1)' }, { opacity: 1, offset: .85 }, { translate: `0 ${y - innerHeight}px`, opacity: 0 }],
          { duration: up, delay: start }), main);
        const t = start + up - 40;
        paint(put(box, 'cheer-flash', x, y, [{ scale: 0, opacity: .9 }, { scale: 1, opacity: 0 }], { duration: 420, delay: t, easing: 'ease-out' }), main);
        const shape = shapes[names[r % names.length]], size = vh(rand(17, 23)), n = 28;
        for (let k = 0; k < n * 2; k++) {
          const inner = k >= n, a = Math.PI * 2 * (k % n) / n, [sx, sy] = shape(a, k % n), s = size * (inner ? .55 : 1);
          paint(put(box, `cheer-spark ${inner ? 'small' : ''}`, x, y, [
            { translate: '0 0', scale: .3, opacity: 0, easing: 'cubic-bezier(.1, .8, .3, 1)' }, { scale: 1, opacity: 1, offset: .08 },
            { translate: `${sx * s}px ${sy * s}px`, scale: 1, opacity: 1, offset: .55, easing: 'ease-in' },
            { translate: `${sx * s * 1.08}px ${sy * s * 1.08 + vh(7)}px`, scale: .2, opacity: 0 },
          ], { duration: 1500, delay: t }), inner ? '#f6c457' : main);
        }
      });
      return 4700;
    },

    // two party poppers in the bottom corners, twice each: paper and curly streamers
    poppers(box) {
      const curl = '<svg viewBox="0 0 20 90"><path d="M10 3q14 10 0 21t0 21 0 21 0 21" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>';
      const cone = `<svg viewBox="0 0 100 130"><path d="M50 126 12 30q38-22 76 0z" fill="#f6c457" stroke="#3a2a1e" stroke-width="5" stroke-linejoin="round"/>
        <path d="M22 56q28-14 56 0l-7 18q-21-10-42 0zM36 91q14-7 28 0l-6 16q-8-4-16 0z" fill="#c9452a"/><ellipse cx="50" cy="28" rx="38" ry="13" fill="#23746f" stroke="#3a2a1e" stroke-width="5"/></svg>`;
      [0, 1].forEach(side => {
        const dir = side ? -1 : 1, size = vh(20), x = side ? innerWidth - size * 1.05 : size * .1, y = innerHeight - size * 1.25, tilt = 38 * dir;
        const shots = side ? [750, 2050] : [500, 1800];
        const kick = at => [{ rotate: tilt + 'deg', translate: '0 0', scale: '1 1', offset: (at - 120) / 3600 }, { rotate: tilt + 'deg', translate: `${-dir * vh(2)}px ${vh(3)}px`, scale: '1.12 .8', offset: at / 3600 },
          { rotate: tilt + 'deg', translate: '0 0', scale: '1 1', offset: (at + 260) / 3600 }];
        put(box, 'cheer-cone', x, y, [{ rotate: tilt + 'deg', translate: `0 ${vh(30)}px`, scale: '1 1' }, ...shots.flatMap(kick),
          { rotate: tilt + 'deg', translate: '0 0', scale: '1 1', offset: .88 }, { rotate: tilt + 'deg', translate: `0 ${vh(30)}px`, scale: '1 1' }], { duration: 3600 }, cone);
        const mx = x + size / 2 + dir * size * .4, my = y + size * .2;
        shots.forEach(at => {
          for (let k = 0; k < 42; k++) {
            const streamer = k % 6 === 0, a = rand(48, 78) * Math.PI / 180, v = vh(rand(130, 250));
            hidden(paint(put(box, streamer ? 'cheer-curl' : 'cheer-bit', mx, my,
              flight(dir * Math.cos(a) * v * 1.5, -Math.sin(a) * v, 2.2, rand(-700, 700), vh(105)), { duration: 2200, delay: at }, streamer ? curl : ''), colour()), at);
          }
        });
      });
      return 4400;
    },

    // a crowd of balloons floats up; one after another they pop into confetti
    balloons(box) {
      const hues = [0, 200, 130, 300];
      for (let k = 0; k < 13; k++) {
        const w = vh(rand(10, 15)), x = vw(3 + k * 7.2) + rand(-15, 15), top = vh(rand(6, 48)), from = innerHeight + 20;
        const ms = rand(1700, 2700), delay = rand(0, 900), end = delay + ms;
        const balloon = put(box, 'cheer-balloon', x, 0, [{ translate: `0 ${from}px`, rotate: '-5deg' }, { rotate: '6deg', offset: .35 }, { rotate: '-5deg', offset: .7 },
          { translate: `${rand(-30, 30)}px ${top}px`, rotate: '3deg' }], { duration: ms, delay }, `<img src="${drawn('balloon')}" alt="">`);
        balloon.style.width = w + 'px';
        balloon.firstChild.style.filter = `hue-rotate(${hues[k % hues.length]}deg)`;
        balloon.firstChild.animate([{ scale: 1, opacity: 1 }, { scale: 1.35, opacity: 0 }], { duration: 110, delay: end, fill: 'both' });
        bits(box, x + w / 2, top + w * .6, 12, end, 50);
        if (k % 3 === 0) put(box, 'cheer-pop-word', x + w / 2, top + w * .6, [{ scale: 0, opacity: 1 }, { scale: 1.15, opacity: 1, offset: .3 }, { scale: 1, opacity: 1, offset: .75 }, { scale: 1, opacity: 0 }],
          { duration: 750, delay: end }, 'Pop!');
      }
      return 4900;
    },

    // the paper plane pulls a banner across the page
    plane(box) {
      const ms = 4600, y = vh(7);
      const tow = put(box, 'cheer-tow', 0, y, [], { duration: 1 },
        `<b class="cheer-banner">${pick(['Great work!', 'Well done!', 'You are super stars!', 'Hooray!'])}</b><i class="cheer-rope"></i><img src="${drawn('plane')}" alt="">`);
      const w = Math.max(tow.offsetWidth, vw(40));
      tow.animate([0, 1, 2, 3, 4, 5, 6].map(k => ({ translate: `${-w + (innerWidth + w) * k / 6}px ${vh(k % 2 ? -2.2 : 2.2)}px`, rotate: (k % 2 ? 1.5 : -1.5) + 'deg', easing: 'ease-in-out' })), { duration: ms, fill: 'both' });
      for (let k = 0; k < 60; k++) {
        const part = rand(.2, .92), delay = ms * part;
        hidden(paint(put(box, 'cheer-bit', -w + (innerWidth + w) * part + rand(0, w * .6), y + vh(9), [
          { translate: '0 0', rotate: '0deg', opacity: 1 }, { opacity: 1, offset: .8 },
          { translate: `${vw(rand(-5, 5))}px ${vh(rand(45, 80))}px`, rotate: rand(-600, 600) + 'deg', opacity: 0 }], { duration: 1700, delay }), colour()), delay);
      }
      return ms + 1400;
    },

    // soap bubbles bring a word, letter by letter, and pop one after another
    bubbles(box) {
      const letters = [...word()], app = document.getElementById('app').getBoundingClientRect();
      const size = Math.min(vh(15), app.width * .86 / letters.length);
      const left = app.left + app.width / 2 - letters.length * size * 1.05 / 2;
      letters.forEach((letter, k) => {
        const x = left + k * size * 1.05, y = vh(k % 2 ? 9 : 5), delay = k * 130, up = 1500, end = 2600 + k * 220;
        const bubble = paint(put(box, 'cheer-bubble letter', x, y, [{ translate: `${rand(-60, 60)}px ${innerHeight}px` }, { translate: `${rand(-30, 30)}px ${vh(40)}px`, offset: .5 }, { translate: '0 0' }],
          { duration: up, delay, easing: 'cubic-bezier(.3, .6, .4, 1)' }, `<span>${letter}</span>`), CONFETTI_COLOURS[k % 4 + 1]);   // not the yellow: too pale for a letter
        bubble.style.width = bubble.style.height = size + 'px';
        bubble.style.fontSize = size * .6 + 'px';
        bubble.animate([{ scale: '1 1' }, { scale: '1.06 .95' }, { scale: '.95 1.06' }, { scale: '1 1' }], { duration: 900, iterations: 5 });
        bubble.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 90, delay: end, fill: 'forwards' });
        bits(box, x + size / 2, y + size / 2, 14, end, 55);
      });
      for (let k = 0; k < 26; k++) {
        const d = vh(rand(3, 8)), ms = rand(1900, 3000);
        const small = paint(put(box, 'cheer-bubble', vw(rand(2, 96)), innerHeight + 10, [{ translate: '0 0', scale: 1, opacity: 1 }, { translate: `${rand(-50, 50)}px ${-vh(rand(30, 60))}px`, scale: 1, opacity: 1, offset: .93 },
          { translate: `${rand(-50, 50)}px ${-vh(rand(62, 70))}px`, scale: 1.5, opacity: 0 }], { duration: ms, delay: rand(0, 1700) }), colour());
        small.style.width = small.style.height = d + 'px';
      }
      return 2600 + letters.length * 220 + 1200;
    },

    // the animals run through, jumping for joy
    parade(box) {
      const who = [['dog-run', 17], ['cat-walk', 17], ['duckling', 9], ['duckling', 9], ['duckling', 9], ['frog', 11], ['snail', 10]];
      const ms = 4200;
      let back = 0;
      who.forEach(([name, h], k) => {
        const start = -vh(h * 1.4) - back, jumps = name === 'snail' ? 0 : 7, frames = [];
        back += vh(name === 'duckling' ? 9 : 19);
        const way = innerWidth + vh(125);
        for (let j = 0; j <= 14; j++) {
          const up = jumps && j % 2 ? -vh(name === 'frog' ? 13 : 6) : 0;
          frames.push({ translate: `${way * j / 14}px ${up}px`, rotate: (jumps ? (j % 2 ? -7 : 5) : 0) + 'deg', easing: j % 2 ? 'cubic-bezier(.5, 0, .8, .6)' : 'cubic-bezier(.2, .4, .5, 1)' });
        }
        const pet = put(box, 'cheer-pet', start, innerHeight - vh(h + 2), frames, { duration: ms, delay: k * 40 }, `<img src="${drawn(name)}" alt="">`);
        pet.style.height = vh(h) + 'px';
      });
      for (let k = 0; k < 12; k++) bits(box, vw(8 + k * 7.6), innerHeight - vh(6), 7, 500 + k * 230, 75);
      return ms + 500;
    },

    // a mirror ball comes down, spots of light go round, notes fly up and the hosts dance
    disco(box) {
      const ms = 4800, app = document.getElementById('app').getBoundingClientRect(), x = app.left + app.width / 2;
      put(box, 'cheer-dim', 0, 0, [{ opacity: 0 }, { opacity: 1, offset: .12 }, { opacity: 1, offset: .86 }, { opacity: 0 }], { duration: ms });
      for (let k = 0; k < 16; k++) {
        const light = paint(put(box, 'cheer-light', vw(rand(0, 92)), vh(rand(5, 85)), [0, 1, 2, 3].map(j => ({ translate: `${vw(rand(-18, 18))}px ${vh(rand(-18, 18))}px`, opacity: j === 0 || j === 3 ? 0 : rand(.35, .6) })),
          { duration: ms, easing: 'ease-in-out' }), colour());
        light.style.width = vh(rand(9, 18)) + 'px';
      }
      const tiles = [...Array(6)].map((_, r) => [...Array(6)].map((__, c) =>
        `<rect x="${c * 17}" y="${r * 17}" width="16" height="16" fill="${pick(['#dfe9ee', '#b9cfd9', '#f7fbfd', '#f6c457', '#e9a79a', '#9cc9c4'])}"/>`).join('')).join('');
      put(box, 'cheer-ball', x, 0, [{ translate: '-50% -110%' }, { translate: '-50% 0', offset: .14, easing: 'ease-in-out' }, { translate: '-50% 0', offset: .88 }, { translate: '-50% -110%' }], { duration: ms, easing: 'ease-out' },
        `<i></i><svg viewBox="-4 -4 108 108"><defs><clipPath id="cheer-ball"><circle cx="50" cy="50" r="50"/></clipPath></defs><g clip-path="url(#cheer-ball)"><rect width="100" height="100" fill="#7f97a3"/><g class="tiles">${tiles}</g></g><circle cx="50" cy="50" r="50" fill="none" stroke="#3a2a1e" stroke-width="5"/></svg>`);
      for (let k = 0; k < 18; k++) {
        paint(put(box, 'cheer-note', app.left + app.width * rand(.05, .92), vh(rand(55, 85)), [{ translate: '0 0', rotate: '-15deg', opacity: 0 }, { opacity: 1, offset: .15 }, { translate: `${rand(-30, 30)}px ${-vh(22)}px`, rotate: '15deg', offset: .5 },
          { opacity: 1, offset: .8 }, { translate: `${rand(-40, 40)}px ${-vh(45)}px`, rotate: '-15deg', opacity: 0 }], { duration: 1900, delay: 400 + k * 140 }, pick(['♪', '♫', '♬'])), colour());
      }
      hosts().forEach((el, k) => {
        const s = k % 2 ? -1 : 1;
        el.animate([{ translate: '0 0', rotate: '0deg' }, { translate: `${s * 1.5}vh -2.5vh`, rotate: s * 6 + 'deg' }, { translate: '0 0', rotate: '0deg' }, { translate: `${-s * 1.5}vh -2.5vh`, rotate: -s * 6 + 'deg' }, { translate: '0 0', rotate: '0deg' }],
          { duration: 900, iterations: 5, easing: 'ease-in-out' });
      });
      return ms;
    },

    // the lesson's own pictures come down as little cards on parachutes (only in apps that gave their pictures)
    parachutes(box) {
      const srcs = [...new Set(cheerPicturesOf())].sort(() => Math.random() - .5).slice(0, 9);
      if (srcs.length < 4) return 0;
      srcs.forEach((src, k) => {
        const c = CONFETTI_COLOURS[k % CONFETTI_COLOURS.length], sway = k % 2 ? 1 : -1;
        paint(put(box, 'cheer-chute', vw(3 + k * 95 / srcs.length), -vh(34), [
          { translate: '0 0', rotate: 9 * sway + 'deg' }, { translate: `${vh(4) * sway}px ${vh(45)}px`, rotate: -9 * sway + 'deg' },
          { translate: `0 ${vh(90)}px`, rotate: 7 * sway + 'deg' }, { translate: `${vh(3) * sway}px ${vh(140)}px`, rotate: -6 * sway + 'deg' }],
        { duration: rand(3600, 4400), delay: rand(0, 900), easing: 'ease-in-out' },
        `<svg viewBox="0 0 120 92"><path d="M8 48 60 90 112 48M42 46l18 44 18-44" fill="none" stroke="#3a2a1e" stroke-width="2.5"/><path d="M6 50C6-12 114-12 114 50q-13-9-26 0-14-9-28 0-14-9-28 0-13-9-26 0z" fill="currentColor" stroke="#3a2a1e" stroke-width="4" stroke-linejoin="round"/><path d="M32 50C34 18 48 6 60 4c12 2 26 14 28 46q-14-9-28 0-14-9-28 0z" fill="#fff" fill-opacity=".45"/></svg><img src="${src}" alt="">`), c);
      });
      return 5300;
    },

    // in December: the sleigh flies over and drops presents and snow
    sleigh(box) {
      if (typeof seasonHas === 'undefined' || !seasonHas.sleigh || !seasonHas.present) return 0;
      const ms = 4200, w = vh(40), y = vh(4);
      for (let k = 0; k < 50; k++) {
        const snow = put(box, 'cheer-snow', rand(0, innerWidth), -30, [{ translate: '0 0', opacity: 1 }, { translate: `${rand(-40, 40)}px ${vh(55)}px`, opacity: 1 }, { translate: `${rand(-40, 40)}px ${vh(108)}px`, opacity: 1 }], { duration: rand(2400, 3800), delay: rand(0, 1800) });
        snow.style.width = snow.style.height = vh(rand(1.2, 2.6)) + 'px';
      }
      const sleigh = put(box, 'cheer-pet', -w, y, [0, 1, 2, 3, 4].map(k => ({ translate: `${(innerWidth + w * 1.1) * k / 4}px ${vh(k % 2 ? -2 : 2)}px`, rotate: (k % 2 ? 2 : -3) + 'deg', easing: 'ease-in-out' })), { duration: ms }, `<img src="${seasonPic('sleigh')}" alt="">`);
      sleigh.style.width = w + 'px';
      for (let k = 0; k < 9; k++) {
        const part = .16 + k * .085, h = vh(rand(8, 12)), floor = innerHeight - y - vh(14) - h, spin = rand(-25, 25), delay = ms * part;
        const gift = hidden(put(box, 'cheer-pet', (innerWidth + w * 1.1) * part - w * .9, y + vh(12), [
          { translate: '0 0', rotate: '0deg', scale: .4, easing: 'cubic-bezier(.5, 0, .9, .6)' }, { translate: `0 ${floor}px`, rotate: spin + 'deg', scale: 1, offset: .4, easing: 'cubic-bezier(.2, .6, .4, 1)' },
          { translate: `0 ${floor - vh(9)}px`, rotate: '0deg', offset: .55, easing: 'cubic-bezier(.6, 0, .8, .4)' }, { translate: `0 ${floor}px`, rotate: '0deg', scale: 1, opacity: 1, offset: .7 }, { opacity: 1, offset: .88 },
          { translate: `0 ${floor}px`, scale: 1, opacity: 0 }], { duration: 2000, delay }, `<img src="${seasonPic('present')}" alt="">`), delay);
        gift.style.height = h + 'px';
        gift.firstChild.style.filter = `hue-rotate(${[0, 190, 280][k % 3]}deg)`;
      }
      return 5600;
    },
  };
})();

// shuffled, so every show comes once before any comes again, and never twice in a row
let showBag = [], showLast = '', showTurn = -1;
function bigShow(name = '') {
  const box = document.createElement('div');
  box.className = 'cheer-show';
  cheerLayer().querySelectorAll('.cheer-show').forEach(old => old.remove());
  cheerLayer().append(box);
  let ms = 0;
  while (!ms) {                         // a show that cannot play here (no pictures, not December) returns 0
    if (!name && !showBag.length) {
      showBag = Object.keys(CHEER_SHOWS).sort(() => Math.random() - 0.5);
      if (showBag[showBag.length - 1] === showLast) showBag.reverse();
    }
    const next = name || showBag.pop();
    ms = CHEER_SHOWS[next](box);
    if (!ms && name) return 0;
    if (ms) showLast = next;
  }
  const app = document.getElementById('app');
  if (showLast !== 'disco') app.querySelectorAll('.speaker, .actor, .hosts > img, .host').forEach((el, k) => playOnce(el, 'cheer-hop', k * 120));
  app.querySelectorAll('.splash h1').forEach(el => playOnce(el, 'cheer-pop'));
  const gone = setTimeout(() => end(true), ms);
  // the lesson goes on: the show fades away and leaves the new screen clear
  const goOn = e => { if (!e.repeat) end(false); };
  function end(now) {
    clearTimeout(gone);
    removeEventListener('pointerdown', goOn, true);
    removeEventListener('keydown', goOn, true);
    if (now) { box.remove(); return; }
    box.style.opacity = 0;
    setTimeout(() => box.remove(), 350);
  }
  addEventListener('pointerdown', goOn, true);
  addEventListener('keydown', goOn, true);
  return ms;
}

// C: the next show in turn, to see them all
document.addEventListener('keydown', e => {
  if (e.code !== 'KeyC' || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.target.closest?.('input, textarea, select, [contenteditable]') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const names = Object.keys(CHEER_SHOWS);
  for (let k = 0; k < names.length; k++) {
    showTurn = (showTurn + 1) % names.length;
    if (bigShow(names[showTurn])) return;
  }
});
// their pictures are there before the first show
addEventListener('load', () => ['balloon', 'plane', 'dog-run', 'cat-walk', 'duckling', 'frog', 'snail'].forEach(name => {
  new Image().src = cheerPic(name);
}));
