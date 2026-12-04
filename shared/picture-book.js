// Helpers for the "living picture book" look (shared/picture-book.css), used by the grade 2 lesson apps.
// Every screen has the same grammar: where we are at the top left (with a bookmark for the step), the stage in
// the middle, one "go on" button at the bottom right, and the teacher's buttons in a quiet bar at the top right.
const icon = name => `<img class="icon" src="../../shared/icons/${name}.png" alt="">`;
const teacherBar = buttons => (buttons ? `<nav class="teacher" aria-label="Teacher">${buttons}</nav>` : '');
const bookmark = (i, n) => `<div class="bookmark" aria-label="${i} of ${n}"><b>${i}</b><small>of ${n}</small></div>`;
const where = (title, extra = '') => `<div class="where"><h2 class="talk-chip">${title}</h2>${extra}</div>`;
// Esc shows the teacher's buttons clearly (and hides them again)
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.body.classList.toggle('teacher-on'); });

// One screen is often drawn again without changing: a tapped card, a wrong answer, a gap filled in.
// Those redraws must not replay the screen's entrance (bubbles popping, cards settling, stamps landing).
// render() calls sameScreen(key) with what makes a NEW screen (screen, step, solved ...); while the key
// stays the same, body.same-screen switches the entrance animations off (shared/picture-book.css).
let lastScreenKey = null;
function sameScreen(key) {
  const k = JSON.stringify(key);
  document.body.classList.toggle('same-screen', k === lastScreenKey);
  lastScreenKey = k;
}

