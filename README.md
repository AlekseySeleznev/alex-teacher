# Classroom apps

Browser apps for English lessons (grade 2, Family and Friends 2). No build step, no installation.

**For lessons, open `menu.html`.**

## What is where

| Path | What it is |
|---|---|
| `index.html` | Public teacher portfolio (the website home page) |
| `menu.html` | Lesson menu |
| `menu-grade-1.html` | The old address of the Grade 1 menu: it opens `menu.html?grade=1` |
| `apps.js` | What the menu shows: the units of both books (`UNITS`) and the activities (`APPS`) |
| `apps/` | One folder per app |
| `bank/` | Word bank: words, pictures and questions by unit, plus topic sets |
| `shared/` | Files used by more than one app |
| `archive/` | Old apps and drafts, not in the menu |
| `docs/` | Notes |
| `prompts/` | Reference pictures to attach in the picture AI: `midjourney/` for Midjourney (`add-…` goes in Add, `style-…` in Styles), the rest for the old prompts. Not in git |
| `_sources/` | Original pictures. Not in git and not on the website, so back it up separately |

`shared/roster.js` holds the student list. Git ignores it, so back it up separately too.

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
   ("‹ Menu", always at the top left: in the place `data-menu-here`, first in the header, if the app has one, else in the corner, which the first screen leaves free). On the inner screens (`body.in-game`) the way out one level up stands in exactly the same place, and "‹ Back" stands directly left of the yellow button: `wayHome()`, `wayOut()` and `stepBack()` in `shared/picture-book.js`, `<body data-home="Name of the first screen">`; the rule is in `docs/style-rules.md`, section 2. An app that sets `window.HELP = { about, rows }` before it gets a "? Help" button with its keys.
9. Text inside the apps is in British English, as in Family and Friends (colour, maths, mum, favourite).
   Speech uses a British voice (`shared/british-voice.js`). Rhymes, Sounds and Stories play recordings instead (see The recorded voice).

## Design

The teacher's tools (Pair Maker, Random Number, Word Bank) have the menu's look: `shared/theme.css` + `shared/tools.css`.
`shared/classes.js`: the teacher's classes for every tool (names, how many children, boys, who is absent today, which class is here) and the window "Who is here today?". `?grade=1` or `data-grade="1"` = the Grade 1 classes, which can be renamed; the API is at the top of the file. A child marked absent in one app is absent in all of them.

Grade 2 lesson apps share one look: `shared/theme.css` (Nunito font from `shared/fonts/`, cream paper, yellow accent,
round cards and pressable buttons). Unit 9, Unit 10 and the menu use it; link it before the app's own `<style>`:
`<link rel="stylesheet" href="../../shared/theme.css">`. Colours are CSS variables; the old colour themes
(`theme.js`) were removed on 2026-12-03 and kept in `archive/colour-themes/`. The games (Bingo and others) keep their own style for now.
Unit 9 and Unit 10 add the "picture book" look on top: `shared/picture-book.css` (ink outlines, paper, the screen
grammar and the unit cover) and `shared/picture-book.js` (`icon`, `where`, `bookmark`, `teacherBar`, Esc for the teacher's bar), and
`shared/copy-panel.js`: the exercise-book sheet on the left of the pair screens; each unit's `copy.js` only holds its dialogues (Unit 11: its "Look and write" sheets).
`shared/surprises.js`: little surprises behind the lesson (23 kinds: robins, a butterfly, a bee, a paper plane, balloons, a kite, a leaf, a cloud, the pets, a frog, ducklings, Sam's friends, snow, soap bubbles, a snail; pictures in `bank/images/surprises/`, `bank/images/cast/`, `bank/images/pets/`); S shows the next one in turn, Shift+S switches them on and off. Each has its own soft sound (`ALWAYS` in `shared/ui-sounds.js`, by the name of the surprise), which waits until nobody speaks. Styles in `shared/surprises.css` (the script loads them). Grade 1 apps load it with `data-cast="grade-1" data-key="KeyF"`: Leo, Mia and the grade 1 friends, and F instead of S (S is "listen" there). Grade 1 shows only its own pictures (`bank/grade-1/images/surprises/`, `season/`, `icons/`), never a Grade 2 one.
`shared/cheer.js`: a cheer for a right answer (the one who answered hops, a praise stamp, sometimes confetti); `cheer({ big: true })` on a finish page plays one of ten big shows (fireworks, balloons, a disco …; C shows the next one; look in `shared/cheer.css`).
`shared/ui-sounds.js`: the sounds of all apps. There are three sets (wood, strings and paper, bells and bubbles): one set plays all day in every app, the next day another one. The calendar date decides (`ORDER` in the file) and nothing is saved; `?sounds=wood`, `string` or `bell` at the end of an app's address tries one set out. Each set has one sound for each moment: `uiSound.right()`, `again()`, `next()`, `step()`, `open()`, `listen()`, `star()`, `student()`, `end()` … (the list is at the top of the file; made by the browser, no sound files). A new app loads it before its own script and calls these names, never its own notes; `cheer()` already plays the right answer, the star and the end, and a press on a button taps by itself. `uiSound.quiet(true)` is for an app's own sound button. Hear them all, and see which set each day has, in `docs/sound-choice.html`. A new or changed sound goes into all three sets; only the little surprises sound the same every day.
`shared/quiz.js`: the team quiz (a Quiz chapter on the Unit 9 and Unit 10 covers): 10 questions with numbered answers for fingers, 1–4 to choose, Space to show and go on, a click on a team for its point; each unit's `quiz.js` makes the questions.
`shared/lesson-kit.js`: the small helpers every unit app uses (`app`, `shuffle`, `draw`, the ✓/✗ marks, `label`, `splash`, the Next button, the pause after a press).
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
(Sam and Alice's family, friends and pets) are transparent PNGs in `bank/images/cast/` and `bank/images/pets/`. Picture Dictation shows our own pictures (`OUR_PICTURES` in `apps/dictation/js/data.js`); its old pictures with cartoon
characters that belong to others stay in `apps/dictation/images/` on the teacher's computer only (git ignores them, so
they are not on the website). New pictures go in `bank/images/` as `.webp` with a see-through background
(cut with `_sources/cast-new/tools/papercut.py`; full scenes and rooms stay whole);
some older ones are stored in app folders and the bank points to them. Prompts for new pictures:
`docs/picture-prompts.html`.

## The menu

`menu.html` has three steps: choose the book, choose the unit, press Start (the unit's own app) or choose one activity. The activities stand in columns
by what the children do: Speak, Write, Play. **Each column has two big cards and at most two small ones under them.** The order in `APPS` decides:
the first two activities of a column on that unit are the big ones, so put what is used most first. A fifth activity is not shown on the unit, only on "Games and tools".
"Games and tools" shows the activities for any lesson, the teacher's tools and, folded, the older apps. The menu remembers the book and the unit.
It fits a 1366×768 and a 1024×768 screen without scrolling. "Words" and "Print a sheet" on the left open the unit's words and its printed sheet;
a unit without its own app (Grade 2, Units 4–8) has "Words" on the yellow button.
On the green cover nothing moves from unit to unit: the title always keeps room for two lines (`twoLines`), the small links one row, and the picture takes the rest.
The cover has one big picture that says the title (`pics` in `UNITS`; two people may stand side by side), and the unit's tab shows the same one. Every unit has its own picture, so the tabs are easy to tell apart.
There are four text sizes, each with one job (`--t-title`, `--t-name`, `--t-part`, `--t-small` at the top of the file); nothing on a unit is smaller than `--t-small` (at least 2.2% of the screen height).

- A card in `APPS` has a name, one short line about what the children do (`does`, 22 letters at most), who works (`who`) and a picture (`pic`).
  On a unit the line and who works come up inside a big card under the mouse. No tooltips on the cards: they cover the next card. On "Games and tools" the line is always on the card.
  An activity never has the same name as a unit (the clock app is "Clock games", because Unit 8 is "What's the time?").
- `units: [3, 11]` puts it on those units. A `#` in `open` becomes the number of the unit, so the activity opens with the right words (`?unit=N`).
- `older: true` folds it away. `menu.html?grade=2&unit=12` opens one unit, `menu.html?all` all activities.
- An activity opened with `?unit=N` must not change the words the teacher saved in it.
- Grade 1: the class buttons at the top right choose the class for all tools (more than four classes or long names become one button). The page shows what that class has played (the units save it in `grade1_played`,
  forgotten after two months), "Last time" on its last pages and a yellow dot on its last unit. The last number of a topic in `UNITS[1]` is its number of rounds:
  change it when a `rounds.js` gets more or fewer rounds.

## Grade 1

Grade 1 (Family and Friends 1 / Grammar Friends 1) is the Grade 1 button of the menu, or `menu.html?grade=1`.
A unit there shows its grammar with the pages of the book (`topics` in `UNITS[1]`); `?part=A` opens a unit at that part. In `apps.js` its apps have `grade: 1`. Its words are in `bank/grade-1/`
(files call `addUnit({ grade: 1, … })`), shown by `apps/word-bank/index.html?grade=1`.
Grade 1 apps read their words from the bank and end with
`<script src="../../shared/menu-button.js" data-grade="1"></script>`.
The units bring their own frame instead (‹ Menu, Listen, New pictures, Help, the dice and the class; the sounds are switched off in Help) and use
`shared/student-picker.js` (the dice: boy, girl, boy, girl…, no repeats, nobody who is absent; `data-classes` = with the class of `shared/classes.js`). Grade 2 `apps/unit-10-talk` uses it in Practice: `data-hidden`,
`studentPicker.show()` and `studentPicker.setClass({ name, boys, total, absent })` take the class size and today's
absent students from the pairs settings (`pairs_cfg_…`, `pairs_absent_…`). `apps/spell-it` keeps the circle hidden,
calls `studentPicker.pick()` itself and shows the student on its stage (events `studentpicker:picked` and `studentpicker:closed`).

`apps/grade-1-unit-11/` (I like monkeys!) is the example for a Grade 1 unit with an explanation: `rounds.js` holds the content,
`shared/grade-1-unit.js` (+ `grade-1-unit.css`) is the engine of all these units, and the "Learn" rounds explain the grammar without Thai
(the sentence is a train, one colour has one meaning). What each round is for and how it goes with the book: `docs/grade-1-unit-11.md`.
The Starter (`grade-1-unit-0`), Units 1–10 and 12–15 and Review 3 are made the same way. Their kinds of cards and the short way to write a sentence are in
`shared/grade-1-kinds.js` (read its top before writing a `rounds.js`); notes for each unit: `docs/grade-1-units.md`, `docs/grade-1-unit-12.md`.

Grade 1 pictures use their own colourful picture-book style (not the yellow one); prompts are in
`docs/grade-1-picture-prompts.html`, pictures go in `bank/grade-1/images/`. Until a picture exists the app shows the emoji. The 14 scenes of Classroom language (`class/`, app opened with `?grade=1`) are drawn to one scale: Leo and Mia reach up to the teacher's chest.
Its `.webp` pictures were drawn by a script; a painted picture may take the same name. The signs (`signs/`: a pointing hand, an ear, a question mark, thumbs …)
stand in the code as emoji (`SIGNS` in `shared/grade-1-unit.js`) and are shown as painted pictures; they are made from the painted body words by `_sources/grade-1/make-signs.py`.

## A new unit from the kit (Unit 12 on)

Units 9–11 were built by hand (`apps/who-works-where`, `apps/unit-10-talk`, `apps/unit-11-wear`). From Unit 12 a unit
app is made from the unit kit: `shared/unit-kit.js` (cover, Words, the pair pool, the dialogue stage, Quiz, the copy
panel, keys), `shared/unit-practice.js` (Practice: Book and Extra rounds, the student picker, the little stage with
two speakers, Order the words) and `shared/unit-kit.css` (their layout). Drawn acting cues are in `shared/cues/`.
`apps/unit-12-doing/` is the example. To make the next unit (say Unit 13):

1. Check `bank/units/unit-13.js` (words, grammar) and that its pictures are in `bank/images/unit-13/`.
2. Copy `apps/unit-12-doing/` to `apps/unit-13-…/`. In `index.html` change the bank line to `unit-13.js` and the title.
3. Rewrite `data.js`. It gives:
   - `UNIT`: number, title (the unit's question), `key` (`'unit13'`: the start of every saved key, never change it
     once used), `quizTitle`, four `cover` pictures, `pictures()` (all pictures to fetch first) and `words` (the Words
     tabs; leave it out to get one tab for each group of the bank).
   - `TALKS`: the pair dialogues. `deal(boy)` decides what chance picks, `steps(deal)` returns the screens:
     `{ say: [line(0, 'question'), line(1, 'answer with ___')], cards: [card], act: [emoji, 'Look!'] }`.
     Each pair does its dialogue twice, the second time with the roles swapped.
   - `EXERCISES`: Practice, each with `book()` (always the same items) and `make()` (new items each time), made with
     `chooseItem({ cards, lines, choices, answer, … })` and `orderItem('Words in order .', card)`.
     `shared/unit-tasks.js` (+ `unit-tasks.css`) adds more kinds: `listenItem` (only heard), `memoryItem` (the picture goes away),
     `fixItem` (find the mistake), `readItem`, `writeItem`, `rememberWords(unit, olderUnits)` and the sound tasks (`hearItem`,
     `sameItem`, `oddItem`). `tab` puts an exercise on a Practice tab, six at most on one.
     `shared/unit-fingers.js` (after `unit-tasks.js`) numbers the answers and counts "3, 2, 1, Show!" before a student is picked;
     it works by itself for every item with `choices`. The ✋ Fingers button turns it off (`practice_fingers`, all units).
     `shared/scene.js` (load it first; it brings its own styles) puts cut-out pictures on a little stage, for when the place or the
     speaker decides the words; a card may be `{ scene: {…} }` in place of a picture. `shared/unit-scenes.js` (+ `unit-scenes.css`, after
     `unit-fingers.js`) has the tasks for it: `sceneItem`, `spotItem` (numbered places), `secretItem` (one looks, the class asks),
     `surveyItem` and `chartItem` (the class counts itself), `gridItem` (a table of ✓ and ✗), `doItem` (everybody moves). Examples: Units 1–3.
   - `QUIZ_KINDS`: functions that each return one quiz question (`shared/quiz.js` explains the shape).
   - `COPY_DIALOGUES`: functions that return `{ cards, lines: [A('…'), B('…')] }` for the copy panel.
   A card is `{ src, label }` (`castCard('dad', 'Dad')` for the cast; `bankSrc(path)` for a bank picture).
4. In `apps.js` write the folder in the unit's line of `UNITS` (`app: 'unit-N-name'`) and add its `TALK(…)` line (the Dialogues card).
   Open the app at 1366×768 and go through every chapter.

Whatever is only one unit's (Unit 11's magnifying glass, Unit 10's weather) stays in that unit's own files.
A cue without a drawing (`CUES` in `shared/unit-kit.js`) shows its emoji until a picture is put in `shared/cues/`.

Units 12–15 and Units 1–3 are all made this way; what each one practises and why: [docs/units-12-15.md](docs/units-12-15.md),
[docs/units-1-3.md](docs/units-1-3.md).
All scripts of a page share one space for names, so a function in `data.js` must not have the name of one in `shared/`.

## Copy it

`apps/copy-it/` shows one screen for the notebook, full screen and with nothing else on it. A new screen is a line in `apps/copy-it/data.js` and a `COPY(…)` line in `apps.js`
(the unit, the screen's id, the words on its card). There are three kinds:
- a notebook page (`rows`): whole sentences, one on a line, eight lines at most, each with its picture (or little stage) beside it, in blocks with an empty space between them (`join: true` keeps a row with the one above); the text and the pictures grow to fill the page by themselves (`sized(…)` and `TRIM` are explained in `data.js`);
- a ready picture (`image`, 1920×1080, in `bank/images/unit-NN/`), such as the clock;
- a letter to write (`letter`, `choose`, `draw`): see `letter-to-santa`.

The children copy everything they see, so there are no headings, notes or signs (=, ✓, →) on a screen. Two screens of one unit share a card: list them in `TOGETHER` (`data.js`).

## Sounds

`apps/sounds/` is a five-minute warm-up for the ears, for all 15 units: Listen and say, Same or different?, Which sound? and
Build the word. The words are heard first and written only after the answer. Its words are in `apps/sounds/data.js` (the book's
phonics words first); `?unit=4` opens a unit. The voice (George, see The recorded voice) says whole words only: a single sound
(sh, gr) is the teacher's to say. The class counts with `shared/unit-fingers.js`.

## Stories

`apps/stories/`: one story of our own for every unit, six pictures each, only with words and grammar the class already knows. `data.js` holds the
stories (its top says how to write one), `stage.js` and `stage.css` put the pictures together from the ones we have; other pages use them too.
A drawn picture goes to `images/unit-NN/1.webp … 6.webp` and its number to `drawn` in `data.js`; the prompts: `docs/story-picture-prompts.html`.
How a story goes in class, and why: [docs/unit-stories.md](docs/unit-stories.md).
After a change of a line, record it: `_sources/voice/record-stories.py`. Without a recording the computer's own voice says it.
Three parts have their own data in `more.js`: Last one standing (six words of the story), Whoosh! (who and what the children are in each picture)
and Change one thing (the same story with one new thing; its lines are recorded by `_sources/voice/record-stories-more.py`).

## Quick Games

`apps/five-minute-games/`: seven short speaking games with the sentences of the unit; `?unit=4` opens a unit. On every unit: Parrot, are you sure?,
Oh no, it isn't!, Don't wake the tiger! and The mind reader; on some units The magic screen, What's that noise? and Do one, say another.
`data.js` holds the sentences and pictures (its top explains them), `games.js` the frame, each game has its own file. The pictures come from Stories.
The noises are made by the computer in `noises.js`; a real recording goes to `sounds/<name>.m4a` and its name to `RECORDED`. The drawn tiger is in `art.js`;
a painted picture goes to `images/` and its name to `PAINTED`. What to draw and record: `docs/five-minute-games-prompts.html`.
After a change of a sentence: `_sources/voice/record-five-minute-games.py`. `check.js` tests the data; its first lines say how to start it.

## Printed sheets

`apps/worksheets/`: a two-page sheet for every unit (A4, about 50 minutes, an example in every task), for a lesson with another teacher or for homework.
`?unit=3` opens a unit, `&answers` shows the answers and the minutes. `data.js` holds the tasks (its top explains them); task 5 is the unit's story.
Ready PDFs are in `pdf/`, the sheet and the answers apart. They are made by `_sources/worksheets/make-pdfs.py`: run it after every change of a sheet, a story or a picture.
The black-and-white colouring pictures go to `images/` and their names to `LINE` in `data.js`; until then the colour picture stands there. The prompts: `docs/worksheet-picture-prompts.html`.

## Rhymes

`apps/rhymes/` is a warm-up with words that rhyme: 14 sets from easy to hard, four families in a set (-at, -op, -en, -ig …), 280 words. The
children practise the sound, so a word may be new for them. Every word must be fit for the class: read the rules at the top of `data.js` before
adding one. The big button (and Space on the cover) is a 5-minute warm-up: two of the four rhymes on cards, three questions, two silly rhymes; the
next one takes the other two rhymes. Or choose one game: Rhyme cards (the paper cards on the screen: the class reads the word first, then the
picture opens; only the first sound changes; four words a round, M = more words), Do they rhyme?, Odd one out, First sound, Rhyme pairs and Silly rhymes.
Two words that do not rhyme begin alike (hat, hop) or nearly alike (pig, bat), so that the children listen to the end of the word.
One colour = one rhyme. The words, the sentences and the list of pictures are in `apps/rhymes/data.js`; `?set=4` opens a set. Its own
pictures are in `bank/images/rhymes/`; a word without a picture shows an emoji or a simple drawing. What is still to draw, with prompts:
`docs/rhyme-picture-prompts.html`.

## The recorded voice

Rhymes and Sounds speak with George: 628 recordings in `bank/audio/` (`cat.m4a`, `the-cat-is-on-the.m4a`, `the-cat-is-on-the-mat.m4a`), made with Kokoro,
a free computer voice (licence Apache 2.0, so it may be on the website). The apps play them with `shared/recorded-voice.js`. A new word in a `data.js` has no
recording yet and is said by the computer's own voice until `_sources/voice/record.py` has run (how to: at the top of that file).
`shared/voice-switch.js` gives Rhymes (key V) and Stories (key M) the "Voice on / Voice off" button; Mystery Box has its own.
`docs/voice-check.html` plays them all, to mark the ones that sound wrong.

## Test practice

`apps/test-prep/` practises the words and grammar of a unit test, for the lesson before it or the day itself: Starter and Units 1–15, one file per test in `tests/`.
Starter has no unit in the menu: open any unit's Test practice and choose Starter at the top.
It uses our own pictures and new combinations. Do not copy publisher test pages into the project:
the website is public.

## Pick a Card!

`apps/pick-a-card/` is the review game for the lesson before a test, a first version with Unit 12 only: a board with Words, Grammar, Listening and
Speaking for 10, 20, 30 and 40 points. A child chooses a card, the whole class thinks and answers, the child says the answer and gets the points;
11 cards a game, so in three games all 33 children have chosen once. `data.js` makes the cards from the unit's own files (`bank/units/unit-12.js`,
`apps/unit-12-doing/data.js`), `game.js` is the game. The points of each child (numbers, no names) are saved in the browser, for each class
(`pickacard_2_1` …); the class sizes and today's absent children are Pair Maker's. "Try it" on the cover plays without saving.
Why it is like this, and what comes next: [docs/quiz-board.md](docs/quiz-board.md).

## The New Year Party

`apps/new-year-party/` is a game for the last lessons of December: three places (the living room, the street, the roof), six words each.
The class says the words, makes each word from its mixed letters, then reads "Put the star on the tree." and puts the thing there; after a right answer the next task comes by itself.
Words, places and all positions are in `data.js`. The painted pictures come from [docs/new-year-party-prompts.html](docs/new-year-party-prompts.html);
`cut.py` (things) and `make-scenes.py` (places, fireworks) in `_sources/new-year-party/` make the files in its `images/`. Nothing is saved in the browser.
George says everything; after a change of words or places record what is missing: `_sources/voice/record-new-year-party.py`.

## Publishing

A push to `main` publishes the website to GitHub Pages: `index.html`, `menu.html`, `apps.js`, `apps/`,
`bank/`, every `.js` and `.css` file in `shared/`, `shared/icons/`, `shared/cues/` and `shared/fonts/` (see `.github/workflows/static.yml`). A new top-level file that the
apps need must be added there. If the GitHub repository is public, every committed file can still be
read on GitHub.

## Checking before a publish

`docs/check-apps.html` opens every app of `apps.js` (and a few inner pages) one by one in a hidden 1366×768 screen and
lists script errors, typing mistakes in scripts and files that did not load. It needs a local server:
`python3 -m http.server 5550` in the project folder, then http://localhost:5550/docs/check-apps.html (add `?run` to start at once).

## Preview

`.claude/launch.json` has one server, `classroom`, which serves this folder on port 5550.
