// Helpers for the "living picture book" look (shared/picture-book.css), used by the grade 2 lesson apps.
// Every screen has the same grammar: the way out at the top left, then where we are (with a bookmark for the step),
// the stage in the middle, one "go on" button at the bottom right with "Back" beside it, and the teacher's other buttons
// in a quiet bar at the top right.
// an app opened with ?grade=1 (Reveal!, Classroom language) takes the grade 1 pictures from bank/grade-1/images/icons/
const ICONS_GRADE_1 = new URLSearchParams(location.search).get('grade') === '1' ? { star: 'star', words: 'words', trophy: 'medal', medal: 'medal', pairs: 'pairs', practice: 'practice', dialogues: 'dialogues', listen: 'listen' } : {};
const icon = name => `<img class="icon" src="../../${ICONS_GRADE_1[name] ? `bank/grade-1/images/icons/${ICONS_GRADE_1[name]}.webp` : `shared/icons/${name}.png`}" alt="">`;
const teacherBar = buttons => (buttons ? `<nav class="teacher" aria-label="Teacher">${buttons}</nav>` : '');
// The two ways back, in the same places on every screen (docs/style-rules.md, section 2), in the look of the Menu button (.mb):
//   wayOut('Exercises', 'quit')  one level up, with the name of the place it leads to: the first thing in <header>, or in #app
//   wayHome()                    the same, to the app's first screen: <body data-home="Bingo!"> gives its name
//   stepBack()                   one step back, as the ← key: just before the "go on" button, only when there is a step to go back to
// The last word is the button's attribute: data-act, or data-q in shared/quiz.js.
const BACK_ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const wayOut = (place, act = 'up', key = 'act') => `<button class="mb way-out" data-${key}="${act}">${BACK_ARROW}${place}</button>`;
const wayHome = (act = 'home', key = 'act') => wayOut(document.body.dataset.home || 'Start', act, key);
const stepBack = (act = 'back', key = 'act') => `<button class="mb step-back" data-${key}="${act}">${BACK_ARROW}Back</button>`;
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

// The dialogue stage (.stage with .actor.s0 / .s1 and .row.s0 / .s1), in Unit 11 and Who Am I?:
// each student's circle stands opposite their own bubble, where its tail points; with nothing to say, at the top
// (offsets, not getBoundingClientRect: the page may be turning at this moment, shared/motion.js)
const topOf = el => (el ? el.offsetTop + topOf(el.offsetParent) : 0);
function placeActors() {
  const stage = document.querySelector('.stage');
  if (!stage) return;
  [0, 1].forEach(role => {
    const actor = stage.querySelector(`.actor.s${role}`), row = stage.querySelector(`.row.s${role}`);
    if (!actor) return;
    const who = actor.querySelector('.who');
    const middle = row ? topOf(row) - topOf(stage) + row.offsetHeight / 2 : 0;
    actor.style.paddingTop = row ? `${Math.max(0, middle - who.offsetHeight / 2)}px` : '';
  });
}
// after drawing the stage; and again whenever a bubble changes its size (the font has loaded, the window is resized)
const bubbleWatch = new ResizeObserver(placeActors);
function standActors() {
  placeActors();
  bubbleWatch.disconnect();
  document.querySelectorAll('.stage, .stage .row').forEach(el => bubbleWatch.observe(el));
}
