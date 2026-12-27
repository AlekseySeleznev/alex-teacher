// The small helpers every unit lesson app needs (Unit 9, Unit 10, Unit 11 …). Load it right after
// shared/picture-book.js and before the unit's own files. The unit keeps its own state, screens and keys;
// shared/pair-pool.js (pairs) and shared/word-review.js (Words) build on these helpers.

const app = document.getElementById('app');

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// a shuffled bag: everything comes up once before anything repeats
const bags = {};
function draw(key, items) {
  if (!bags[key] || !bags[key].length) bags[key] = shuffle(items);
  return bags[key].pop();
}

// a tick and a cross, drawn in ink (styles in picture-book.css)
const mark = path => `<svg class="mark" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
const MARKS = { yes: mark('M5 12.5l4.5 4.5L19 7.5'), no: mark('M6.5 6.5l11 11M17.5 6.5l-11 11') };

// a student is a number from the class list, or '?' for "choose a partner"
const label = s => (typeof s === 'number' ? '#' + s : s);

// html in the middle, the way on at the bottom right (buttons), the teacher's buttons in the quiet bar,
// the way out at the top left (wayOut or wayHome of picture-book.js)
function splash(html, buttons, teacher = '', out = '') {
  app.innerHTML = `${out}${teacherBar(teacher)}<div class="splash">${html}</div>
    <footer><span class="footer-left"></span><div class="splash-buttons">${buttons}</div></footer>`;
}
const nextButton = (text, ready = true) => `<button class="next ${ready ? 'ready' : ''}" data-act="next">${text}</button>`;
const backButton = stepBack();     // one step back, before the "go on" button

// a double click or a bouncing clicker must not jump over a screen
const PAUSE_MS = 350;
let lastInput = -PAUSE_MS;
function tooSoon() {
  const now = performance.now();
  if (now - lastInput < PAUSE_MS) return true;
  lastInput = now;
  return false;
}

// two taps, so one accidental touch does not throw work away
let armedTimer = null;
function confirmed(el, question) {
  if (el.classList.contains('armed')) { clearTimeout(armedTimer); return true; }
  const text = el.innerHTML;
  el.classList.add('armed');
  el.textContent = question;
  armedTimer = setTimeout(() => { el.classList.remove('armed'); el.innerHTML = text; }, 3000);
  return false;
}
