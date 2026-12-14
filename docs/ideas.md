# Ideas and what to do next

A list to pick from. When an idea is built, move it to "Done" with the date, or delete it.

## Ideas

### 1. Quiz mode

Built 2026-12-06 in Units 9 and 10 (see Done). Still to do: the winners' points to Eco-City; a Listen button that reads the question aloud.

### 2. Little surprises on screen

Now and then something small and funny happens at the edge of the screen, to give the children a
smile without stopping the lesson.

Ideas for what happens:
- a bird flies across the top; a butterfly or a bee loops by a picture;
- the class cat walks along the bottom, stops, yawns and walks on; the dog chases its tail;
- a snail crawls very slowly along the bottom over several screens;
- Sam or Alice peeks in from the edge and waves, then hides;
- the weather of Unit 10 leaks out: a cloud drifts by, a few snowflakes, a leaf blown by the wind;
- a paper plane glides across; a balloon floats up and pops into confetti;
- a sticker or a stamp ("Great!") on the corner of the exercise-book sheet after a good answer.

Rules so it helps and does not distract:
- **Rare and random:** at most once every few minutes, never twice in a row the same.
- **Only at the edges** and never over text, pictures to answer or buttons; short (2–4 seconds).
- **At calm moments:** after a right answer or between pairs, not while a child is answering.
- **Our style:** drawn in style A (the cast's cat and dog, a bird, a butterfly …), not emoji.
- **The teacher decides:** S shows the next surprise in turn, Shift+S switches them on and off (remembered);
  off under `prefers-reduced-motion`.
- **One shared file** (`shared/surprises.js`) so every unit gets them by adding one line.

Built 2026-12-04 in Units 9 and 10, 23 kinds since 2026-12-08 (see Done). Still to do:
- clickable: tapping the cat makes it meow and run off (needs the layer above the app for a moment);
- a secret "spot the snail" game: who saw it first gets a point.

### 3. Group work

The class works in groups of 4–6 (tables or rows), each group with its own task, then shows it.

- The screen gives each group a card: a picture, a dialogue to act out, words to put in order, or a
  little scene ("At the zoo: who works here?"); groups get different cards, drawn at random.
- A shared timer on the screen (2–3 minutes) with a calm end sound; then the groups show in turn.
- Roles inside a group so everyone speaks: asker, answerer, reader, helper (the app picks who, as the
  pair maker does, from the class list).
- The other groups listen and give a thumbs up; points for the group go to Eco-City.
- Group lists made like the pairs: by class, mixed boys and girls, kept for the day.

### 4. Duels (solo and in pairs)

A quick game for two at the front of the class: who answers first and right.

- **Solo duel:** two students stand at the board; a picture or a question comes up, the first to say
  the right answer (or tap their side) wins the round. Best of 3 or 5.
- **Pair duel:** two pairs; each pair says a mini-dialogue about the picture (question and answer),
  the faster correct pair wins the round.
- The app calls the duellists by number (the student picker), keeps the score on the two sides of the
  screen in teal and tomato, and cheers the winner (`shared/cheer.js`); the class judges with a thumbs up.
- Content from the unit: word pictures, "What's the weather like?", "Where does he work?" …
- Fair and kind: winners and losers both get a point for taking part; no one duels twice before
  everybody has had a turn.

### 5. Describe a picture

Being planned in its own chat ("Describe a picture app", `apps/describe-it/`). A scene picture with key words
and sentence frames that can be taken away; modes: Blitz (a random student says one sentence, no repeats),
Memory (groups recall the hidden picture), Pairs (one says, the other points).
Scenes (agreed 2026-12-14): Sam and Alice in style A, a little absurdity (Thai *sanuk*: Santa drives a tuk-tuk,
a sand snowman in sunglasses) and Thai life; 8–12 things to say in each (two or more actions, things to count,
place, weather). Alex generates the pictures. A story mode could reuse the scenes (see idea 6).

### 6. Put the dialogue or story in order

Ready sentences (or speech bubbles) and one or more pictures; the class puts them in the right order.

- **Dialogue:** the lines of a short talk between Sam and Alice (or the cast) come up mixed; the children
  say which comes first, next, last, then read it in pairs.
- **Story:** 3–5 pictures of a little story, each with its sentence; mix the pictures, the sentences or both,
  and put them in order (first, then, after that, in the end).
- The teacher clicks or uses the arrows to move a line; a wrong place shakes, a right one locks in place;
  Space shows the whole answer. Content from the unit's dialogues and words.
- Could be a mode of Describe a picture (the same scenes, a story told across them) or a task kind in the
  units' Practice and in Unit Tests.

### 7. Classroom language

A picture of a classroom moment comes up; the children say the phrase for it. Separate from Describe a picture.

- Phrases (British English, as in Family and Friends): Can you help me, please? · May I go to the toilet, please? ·
  I'm not finished. · I've finished! · Can I have a pencil, please? · I don't understand. · Can you say it again,
  please? · How do you say … in English? · Sorry I'm late. · May I come in? · Can I drink some water, please? ·
  It's my turn. · Here you are. · Thank you.
- Help that can be taken away: the full phrase → the first words with gaps → picture only.
- Modes: the whole class says it; a random student (the student picker); a quick round of 5–10 pictures.
- Pictures: Sam, Alice and the cast in style A in the classroom (raising a hand, a broken pencil, a hand
  on the door, a finished worksheet); prompts to write.
- Could also live as a poster screen: all phrases with pictures, left on the projector during work time.

## Next

- Pictures from Gemini when the limits are back: Unit 2 Feelings 2, Unit 3 outdoor activities and
  behind/in front of/next to/between, Unit 4 food, Days of the week (7), Speakers 1–4 (all the cast
  turned to the side, so every speaker can come on stage in Unit 10 Practice).
- Star Talk: one shared question pool per lesson that runs out; split Conversation and Grammar modes.
- Unit 11 "What's the time?" in the picture-book look of Units 9 and 10.
- Publishing: the GitHub token needs the `workflow` scope to push to `main`.

## Done

- 2026-12-08 · Weather on the screen in Unit 10 (`shared/weather-fx.js`): while a question, an exercise or a dialogue
  step is about one weather, rain falls, snow drifts, leaves blow, the sun shines or glows hot, frost sits in the corners.
- 2026-12-08 · Word Quiz in the menu (Games, `apps/quiz/`): the same quiz for any units and word groups of the bank,
  chosen as in Spell It!; picture → 4 words or word → 4 pictures, wrong answers from the same group first.
- 2026-12-08 · New Year in December (`shared/season.js` in Units 9, 10 and Spell it!): Sam and Alice in holiday
  clothes everywhere, a garland over the cover, a sleigh, a reindeer and a present among the surprises, snow more
  often. Pictures cut from _sources/season/new-year-1.jpg and -2.jpg.
- 2026-12-06 · Quiz mode in Units 9 and 10 (`shared/quiz.js` + each unit's `quiz.js`): a Quiz chapter on the cover;
  the whole class together (a point for each right first try, by itself) or 2–4 colour teams; 10 mixed questions (picture → words, word → pictures,
  a gap, Yes/No) with answers numbered for fingers; the teacher clicks the class's answer (or 1–4), Space shows
  it, a click on a team gives its point; scores with a trophy at the end. Still open: points to Eco-City,
  a review quiz across units.
- 2026-12-04 · Cheers for a right answer in Units 9 and 10 (`shared/cheer.js`): hop and nod, praise stamp,
  confetti now and then; a big cheer with Sam and Alice on the Well done / Great talking! pages.

- 2026-12-08 · Sheet "Surprises 2" drawn and cut (`bank/images/surprises/`, source `_sources/bank/surprises-2.jpg`):
  a bumblebee buzzes by in loops (two frames), a leaf tumbles in the wind, a sleepy cloud drifts along the top,
  a frog hops in four big jumps, a kite rises from a corner, three ducklings waddle past, the dog chases the cat.
- 2026-12-08 · Seven more surprises from pictures we had: the rabbit hops past, the hamster or the rabbit
  peeks up, one of Sam's friends rises from the bottom and sways hello, three robins, a bunch of balloons
  in three colours, the paper plane loops the loop, snowflakes drift down, soap bubbles wobble up.
- 2026-12-04 · Little surprises, first version: `shared/surprises.js` in Units 9 and 10 with the cast's
  pictures (the cat or dog hops across the bottom or peeks up, Sam or Alice leans in from a free side).
- 2026-12-04 · Surprises sheet drawn and cut (`bank/images/surprises/`, source `_sources/bank/surprises-1.jpg`):
  a robin and a butterfly flap across (two frames), a paper plane glides, a balloon floats up, the cat
  strolls along the bottom, and a snail crawls along the very bottom for a minute and a half.
