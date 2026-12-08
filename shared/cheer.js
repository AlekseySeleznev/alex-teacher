// A cheer for a right answer: the student who answered (their speaker or badge) hops, the one who asked
// nods, a praise word is stamped by the pictures ("Great!", "Well done!" …), and now and then a little
// burst of confetti comes out of the right answer. cheer({ big: true }) at the end of an exercise or a
// dialogue: everybody hops and confetti rains over the page.
// Everything is short (about a second), never stops the lesson (Next works at once) and sits in its own
// layer above the app, so a redraw of the screen does not replay it. Off under prefers-reduced-motion.
// Call it right after the right answer's render(); styles in shared/picture-book.css.

const PRAISE = ['Great!', 'Well done!', 'Super!', 'Brilliant!', 'Good job!', 'Excellent!', 'Yes!', 'Fantastic!', 'Perfect!'];
const CONFETTI_COLOURS = ['#f6c457', '#23746f', '#c9452a', '#2f6fb5', '#2f7d32'];
const CONFETTI_CHANCE = 0.4;          // a small burst after an ordinary right answer
let lastPraise = '';

function cheer({ big = false, praiseBeside = '' } = {}) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // just after the render that drew the right answer (a timer, not a frame: it also runs in a hidden tab)
  setTimeout(() => {
    // who answered hops, who asked nods (Unit 10 speakers, Unit 9 student badges, the hosts on a finish page)
    const app = document.getElementById('app');
    const hop = big ? app.querySelectorAll('.speaker, .actor, .hosts > img, .host') : app.querySelectorAll('.speaker.right, .actor.listens');
    const nod = big ? [] : app.querySelectorAll('.speaker.left, .actor.asks');
    hop.forEach((el, k) => playOnce(el, 'cheer-hop', k * 120));
    nod.forEach(el => playOnce(el, 'cheer-nod', 150));
    if (big) {
      app.querySelectorAll('.splash h1').forEach(el => playOnce(el, 'cheer-pop'));
      confettiRain();
      return;
    }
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

// confetti falling over the whole page
function confettiRain() {
  for (let k = 0; k < 90; k++) {
    setTimeout(() => confettiPiece(rand(0, innerWidth), -20,
      { '--dx': rand(-8, 8) + 'vw', '--up': '0vh', '--down': rand(95, 110) + 'vh', '--spin': rand(-720, 720) + 'deg' }, rand(1800, 2600)), rand(0, 700));
  }
}
