# Classroom apps

Browser apps for English lessons (grade 2, Family and Friends 2). No build step, no installation.

**For lessons, open `menu.html`.**

## What is where

| Path | What it is |
|---|---|
| `index.html` | Public teacher portfolio (the website home page) |
| `menu.html` | Lesson menu of grade 2 (with `?grade=1` it goes on to the grade 1 menu) |
| `menu-grade-1.html`, `apps-grade-1.js` | Lesson menu of grade 1 and its list of units and activities |
| `apps.js` | The list of apps and menu sections |
| `apps/` | One folder per app |
| `bank/` | Word bank: words, pictures and questions by unit, plus topic sets |
| `shared/` | Files used by more than one app |
| `archive/` | Old apps and drafts, not in the menu |
| `docs/` | Notes |
| `prompts/` | Reference pictures to attach in the picture AI (Sam and Alice, cast sheets). Not in git |
| `_sources/` | Original pictures. Not in git and not on the website, so back it up separately |

`shared/roster.js` holds the student list. Git ignores it, so back it up separately too.

Grade 1 and the class tools (Pair Maker, Random Number, Word Bank, Reveal!, Classroom language) are newer than the grade 2
apps on this branch, so they load their own copies of four shared files: `shared/grade-1-menu-button.js`, `grade-1-student-picker.js`,
`grade-1-ui-sounds.js` and `grade-1-picture-book.css`. On the working branch these are the plain `menu-button.js`, `student-picker.js`,
`ui-sounds.js` and `picture-book.css`, and one `menu.html` serves both grades. When grade 2 is published too, the copies and the
two grade 1 files above go away. The classes (names, sizes, who is absent) are in `shared/classes.js`, the look of the tools in `shared/tools.css`.

## Rules

1. One app, one folder in `apps/`.
2. The main file of an app is `index.html`.
3. New folder and file names: English, lowercase, words joined with `-`.
4. Pictures, sounds and fonts go in `images/`, `audio/` and `fonts/` inside the app.
5. When words or questions are separated from an app's code, they go in `data.js`.
6. `shared/` is only for files that at least two apps need.
7. A new app is a new folder plus one entry in `apps.js`. No app files in the root folder.
8. Every app page ends with the Menu button:
   `<script src="../../shared/menu-button.js"></script>`
9. Text inside the apps is in British English, as in Family and Friends (colour, maths, mum, favourite).
   Speech uses a British voice (`shared/british-voice.js`).

## Design

Grade 2 lesson apps share one look: `shared/theme.css` (Nunito font from `shared/fonts/`, cream paper, yellow accent,
round cards and pressable buttons). Unit 9, Unit 10 and the menu use it; link it before the app's own `<style>`:
`<link rel="stylesheet" href="../../shared/theme.css">`. Colours are CSS variables; the old colour themes
(`theme.js`) were removed on 2026-12-03 and kept in `archive/colour-themes/`. The games (Bingo and others) keep their own style for now.
Unit 9 and Unit 10 add the "picture book" look on top: `shared/picture-book.css` (ink outlines, paper, the screen
grammar and the unit cover) and `shared/picture-book.js` (`icon`, `where`, `bookmark`, `teacherBar`, Esc for the teacher's bar), and
`shared/copy-panel.js`: the exercise-book sheet on the left of the pair screens; each unit's `copy.js` only holds its dialogues (Unit 11: its "Look and write" sheets).
`shared/surprises.js`: little surprises behind the lesson (23 kinds: robins, a butterfly, a bee, a paper plane, balloons, a kite, a leaf, a cloud, the pets, a frog, ducklings, Sam's friends, snow, soap bubbles, a snail; pictures in `bank/images/surprises/`, `bank/images/cast/`, `bank/images/pets/`); S shows the next one in turn, Shift+S switches them on and off. Styles in `shared/surprises.css` (the script loads them). Grade 1 apps load it with `data-cast="grade-1" data-key="KeyF"`: Leo, Mia and the grade 1 friends, and F instead of S (S is "listen" there).
`shared/cheer.js`: a cheer for a right answer (the one who answered hops, a praise stamp, sometimes confetti); `cheer({ big: true })` on a finish page plays one of ten big shows (fireworks, balloons, a disco …; C shows the next one; look in `shared/cheer.css`).
`shared/quiz.js`: the team quiz (a Quiz chapter on the Unit 9 and Unit 10 covers): 10 questions with numbered answers for fingers, 1–4 to choose, Space to show and go on, a click on a team for its point; each unit's `quiz.js` makes the questions.
`shared/lesson-kit.js`: the small helpers every unit app uses (`app`, `shuffle`, `draw`, `pluck`, the ✓/✗ marks, `label`, `splash`, the Next and Back buttons, the pause after a press).
`shared/pair-pool.js`: the pair pool of the units (choose the class, mark absent students, make pairs, call the next pair); each unit's `pool.js` gives its storage key and its "your turn" screen.
`shared/word-review.js`: the Words chapter (a grid of pictures, then one big word at a time); each unit's `words.js` gives its tabs and words.
`shared/season.js`: from 1 December to 14 January Sam and Alice wear New Year clothes everywhere, a garland hangs over the cover and a sleigh, a reindeer and a present join the surprises (pictures in `bank/images/season/new-year/`; `?season=new-year` to try it in another month, `?season=none` to switch it off). Styles in `shared/season.css` (the script loads them). Grade 1 apps load it too: the sleigh, the reindeer and the present join their surprises, and the garland hangs over their "Well done!" screen (`class="season-garland-here"`). Leo and Mia wear New Year clothes on the Reveal! cover and in the surprises; inside a lesson about clothes they keep the everyday ones (`<main data-season-keep>`).
The rules for that look are in [docs/style-rules.md](docs/style-rules.md).

## Word bank

`bank/units/unit-NN.js` holds one unit (title, grammar and phonics as in the book, words, questions), `bank/topics.js` holds lists that are not tied to a unit.
View it in the menu: Word Bank. A new unit file also needs a `<script>` line in `apps/word-bank/index.html`, `apps/spell-it/index.html` and `apps/quiz/index.html`.

The first version was copied from the lists inside the apps. **Most apps do not read the bank yet**
(only Word Bank, Spell It! and Word Quiz do), so a change in the bank does not change the other games.

The bank uses only our own pictures, all in the hand-made style A (the old yellow pictures were deleted on 2026-12-14). Our characters
(Sam and Alice's family, friends and pets) are transparent PNGs in `bank/images/cast/` and `bank/images/pets/`. The Dictation pictures (with cartoon characters that
belong to others) stay in Dictation and are not linked from the bank. New pictures go in `bank/images/`;
some older ones are stored in app folders and the bank points to them. Prompts for new pictures:
`docs/picture-prompts.html`.

## Grade 1

Grade 1 (Family and Friends 1 / Grammar Friends 1) has its own menu: `menu.html?grade=1`
(the Grade 1 button on the menu). In `apps.js` its apps have `grade: 1`. Its words are in `bank/grade-1/`
(files call `addUnit({ grade: 1, … })`), shown by `apps/word-bank/index.html?grade=1`.
Grade 1 apps read their words from the bank and end with
`<script src="../../shared/menu-button.js" data-grade="1"></script>`.
They can also use `shared/ui-sounds.js` (soft sounds, 🔔 button with `id="sound-toggle"`) and
`shared/student-picker.js` (the 🎲 circle: boy (1–15), girl (16–33), boy, girl…, no repeats; the list is shared by
all grade 1 apps while the browser tab is open). Grade 2 `apps/unit-10-talk` uses it in Practice: `data-hidden`,
`studentPicker.show()` and `studentPicker.setClass({ name, boys, total, absent })` take the class size and today's
absent students from the pairs settings (`pairs_cfg_…`, `pairs_absent_…`). `apps/spell-it` keeps the circle hidden,
calls `studentPicker.pick()` itself and shows the student on its stage (events `studentpicker:picked` and `studentpicker:closed`).

`apps/grade-1-unit-11/` (I like monkeys!) is the example for a Grade 1 unit with an explanation: `rounds.js` holds the content,
`shared/grade-1-unit.js` (+ `grade-1-unit.css`) is the engine of all these units, and the "Learn" rounds explain the grammar without Thai
(the sentence is a train, one colour has one meaning). What each round is for and how it goes with the book: `docs/grade-1-unit-11.md`.
The Starter (`grade-1-unit-0`) and Units 1–9 and 12–15 are made the same way. Their kinds of cards and the short way to write a sentence are in
`shared/grade-1-kinds.js` (read its top before writing a `rounds.js`); notes for each unit: `docs/grade-1-units.md`, `docs/grade-1-unit-12.md`.

Grade 1 pictures use their own colourful picture-book style (not the yellow one); prompts are in
`docs/grade-1-picture-prompts.html`, pictures go in `bank/grade-1/images/`. Until a picture exists the app shows the emoji.
Its `.webp` pictures were drawn by a script; a painted picture may take the same name.

## Test practice

`apps/test-prep/` practises the task types of a unit test, one file per test in `tests/`.
It uses our own pictures and new combinations. Do not copy publisher test pages into the project:
the website is public.

## Publishing

A push to `main` publishes the website to GitHub Pages: `index.html`, `menu.html`, `apps.js`, `apps/`,
`bank/`, every `.js` and `.css` file in `shared/`, `shared/icons/` and `shared/fonts/` (see `.github/workflows/static.yml`). A new top-level file that the
apps need must be added there. If the GitHub repository is public, every committed file can still be
read on GitHub.

## Preview

`.claude/launch.json` has one server, `classroom`, which serves this folder on port 5550.
