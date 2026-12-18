# Style rules for the grade 2 lesson apps

How Unit 9 (`apps/who-works-where/`) and Unit 10 (`apps/unit-10-talk/`) look and behave, so that every new unit
looks like one book. The look lives in `shared/theme.css` + `shared/picture-book.css`, the helpers in
`shared/picture-book.js`. App-specific rules stay in the app's own `<style>`.

The room: a projector at 1366×768 (check 1024×768 too), children of 7–8 at the back of the class,
the teacher at a computer with a mouse, keyboard or clicker. All on-screen text is in English (British).

## 1. The look: a living picture book

- **Paper and ink.** Cream paper with a faint grain; every box has an ink-brown outline (`--ink`, `--line-w`)
  with slightly uneven corners (`--hand`, `--hand-2`). No gradients, glass or glossy effects.
- **Our pictures only.** Style A: dip-pen ink line, gouache and watercolour (see `docs/picture-prompts.html`).
  No emoji as pictures, no stock icons, no yellow-style pictures next to style-A ones. Drawn icons are in
  `shared/icons/`; ticks and crosses are the SVG marks (`MARKS`).
- **Font.** Nunito, heavy weights (800–900) for anything a child reads.
- **Palette** (from the pictures):

  | Use | Colour |
  |---|---|
  | Text and outlines | ink `#3b2a1e` |
  | Student who starts / asks (left) | teal `#23746f` |
  | Partner who answers (right) | tomato `#c9452a` |
  | Main way on, gaps to fill | mustard `#f6c457` (edge `#b67d0c`) |
  | Right / yes | green `#2f7d32` |
  | Wrong / no | brick red `#c0412a` |
  | First picture's word | dark orange `#b5560f` |
  | Second picture's word | cobalt `#2f6fb5` |

  Blue and pink are only for boys and girls in the pair lists.
- **Contrast.** Text at least 4.5:1 against its background (large bold text at least 3:1). Check new colours
  before using them; light orange, yellow or grey text on white fails.

## 2. One grammar for every screen

- **Top left: where we are.** A chip with the screen's name (`where()`), and a mustard bookmark ribbon with
  the step (`bookmark(i, n)`) when the screen is one of a series.
- **Middle: the stage.** Pictures and what is said.
- **Bottom right: one way on.** A single Next / Start button. It is mustard only when it can be pressed.
- **Top right: the teacher's bar** (`teacherBar()`): Back, Pairs, Exercises, class choice. It is quiet
  (faded) until the mouse is over it; Esc shows it fully.
- Space, Enter, → and the mouse wheel button go on; ← and Backspace go back. One press = one step.

## 3. Buttons

- **Raised buttons:** white face, ink outline, coloured bottom edge; they lift on hover and sink when pressed.
- **Mustard means "the way on" and nothing else** (Next, Start, the copy arrows). Choices that are equal —
  Book / Extra, the chapters on the cover, answers — are white. Never several mustard buttons on one screen.
- **Answer buttons** carry a green tick for "yes" answers and a red cross for "no" answers.
- After the right answer: it turns green; the other choices fade, but stay readable.

## 4. The unit's cover (start screen)

Sam on the left and Alice on the right, full-length; in the middle "UNIT n", the unit's question as the
title, four small pictures of the unit, and the chapters as equal white cards: **Words**, then the
dialogue(s) or **Practice**, each with a drawn picture and a short label ("in pairs").

## 5. Dialogues: a stage

- The two students (by number) stand at the sides all through: the first on the left (teal),
  the partner on the right (tomato). Under the badge: "asks" / "answers" (or "starts", "invites").
  In Unit 11 each badge stands opposite its own bubble, where the tail points.
  **Nobody is dimmed**: both students have to speak.
- A line comes from the speaker's side, in a speech bubble with a tail and the speaker's colour.
- Pictures sit in the middle above the lines and take the room that is left; they are the biggest thing
  on the screen.
- The answers come from the answering student's side, side by side under their bubble.
- Gaps are a mustard brush stroke; once filled, the words are read plainly.
- **The copy panel** (left half on the pair screens) is a sheet of exercise-book paper (`.cp-sheet`):
  white page, red margin line, punched holes, a ruled line under each sentence, slightly tilted. Only the
  copy arrows are mustard there. Both units have it (`shared/copy-panel.js`); the unit's `copy.js` only
  makes its dialogues (in Unit 11: three fixed "Look and write" sheets, one person on each, gaps, a word box where the article and the colour stay with the thing ("a red shirt", "blue jeans"; the colour word is painted like the clothes), and an "Answer" button that fills the gaps). Beside it the stage is half as wide, so the unit shrinks badges and marks, never the pictures.
- On the called pair's screen the dialogue Start opens has an ink ring, not a mustard one. In Unit 11 the dialogues go
  round the pairs in order, and each pair does its dialogue twice: the second time with the roles swapped.

## 6. Exercises with characters (Practice)

- Speakers stand full-length at the sides: a child on the left asks, someone on the right answers.
  Each item says who may speak (`talk` in `practice.js`): a line that names Mum or Dad, or asks a parent's
  permission or gives an instruction, keeps that parent (asked by Sam or Alice); "Let's …" is two children;
  anything else (the weather) picks any child and any other cast member at random. Children are drawn
  smaller than grown-ups (`size` in `SPEAKERS`).
- Only pictures turned to the side come on stage at random. A picture that looks straight at us
  (`faces: 'front'`) cannot look at the other speaker, even when mirrored.
- **Speakers face each other.** Every speaker picture is listed in `SPEAKERS` with the way it faces; a
  picture that faces the wrong way for its side is mirrored. New speaker pictures are drawn facing right
  (prompts "Speakers 1/2").
- The key words take the colour of their picture: the first card's word dark orange, the second card's
  word cobalt; the card's border and label have the same colour.
- Each sentence starts a new line.
- Every exercise with a question and an answer is on the stage, Book and Extra alike.
- Three text sizes: the answer bubble (what the child says) biggest, the question a step smaller, the
  answer cards smaller still (never under 4.4vh). The answer cards are short word cards under the
  answer bubble, not full-width lines.
- A word that fills the gap and names a picture takes that picture's colour.

## 7. Text size and spacing

- Sizes in `vh`/`vw` so a screen fits the projector without scrolling; nothing may scroll on 1366×768 or
  1024×768.
- What children read: at least 4.4vh (about 34px on the projector). Teacher's labels may be smaller,
  but not under 2.2vh.
- One idea per screen; decoration only at the edges.

## 8. Motion

- Short and meaningful: new screens settle in, bubbles pop from the speaker's side, a stamp for the right
  answer, the main button nudges now and then.
- Everything switches off under `prefers-reduced-motion`.
- **An animation plays once, when something appears.** Pressing Next, tapping a card or a wrong answer must
  not replay animations of things that are already on screen: the copy panel only redraws when its sheet
  changes (`shared/copy-panel.js`), and `render()` calls `sameScreen(key)` with what makes a new screen
  (screen, step, solved …), so a redraw of the same screen does not pop the bubbles or stamp the marks again.
  A new part of the app that keeps something on screen between steps must follow this too.
- **A cheer for a right answer** (`shared/cheer.js`, called right after the render that shows it): the one
  who answered hops, the one who asked nods, a praise word is stamped (Great!, Well done!, Super! … never the
  same twice in a row) and now and then confetti bursts out of the right answer. At the end of an exercise or
  a dialogue `cheer({ big: true })`: Sam and Alice hop, the title pops and one of ten big shows plays (confetti,
  fireworks, party poppers, balloons, a plane with a banner, letters in bubbles, the animals' parade, a disco, the
  lesson's pictures on parachutes, a sleigh in December): shuffled, each once before any comes again, 3–6 seconds,
  gone as soon as the teacher goes on. C plays the next one in turn. An app gives its pictures with
  `cheerPictures(() => [srcs])`. A cheer never blocks Next and sits in its own layer, so a redraw does not
  replay it. The stamp goes on the pictures' top-left corner, or beside the answers (`praiseBeside`) where the pictures reach the badges.
- **Little surprises** (`shared/surprises.js`): now and then a robin, a butterfly, a paper plane, a balloon,
  the cat or the dog goes by, Sam or Alice leans in, or a snail sets off along the bottom. They live
  in a layer behind the app, so they never cover anything to read or press; they come only at calm moments
  (a right answer, a new pair: the app calls `surpriseMaybe()`), at most once every 2½ minutes, by chance,
  never the same kind twice in a row. S shows the next one in turn (any keyboard layout), Shift+S switches them on and off.
  Their pictures are transparent PNGs in our style (`bank/images/cast/`, `bank/images/surprises/`); an
  animal that flaps has two frames of the same size, lined up, that take turns.

## 9. Pictures and files

- Cast pictures (transparent PNG): `bank/images/cast/`. Word pictures (square white JPG):
  `bank/images/unit-NN/`. Pictures used by one app only stay in that app's `images/`.
- **Characters in a row of cards are all the same size.** A person or animal shown in a card is cut to its
  outline (transparent PNG, about 7 px of margin), so every one fills its card's height the same way. Never put
  a square word picture with wide white margins next to cut-out characters: the figure comes out much smaller.
  If a square bank picture is needed among characters, make a cut copy in the app's `images/characters/`
  (Who Am I?: teacher, doctor, farmer, 2026-12-14) and leave the bank's square one for word cards.
- Prompts for every picture sheet are in `docs/picture-prompts.html`; source sheets go to `_sources/`
  (never published).
- A picture redrawn under the same file name gets a version in its address (`?v=2`, then `?v=3` …),
  otherwise browsers keep showing their old copy (Unit 9: `REDRAWN` in index.html).
- `localStorage` keys are never renamed.
