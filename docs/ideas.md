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
All year, by unit: each unit gets its own scenes as a speaking practice; the words and frames are that unit's plus
what the class has already had (it grows through the book). Frames follow the book's grammar order, e.g. "He's …-ing"
only from Unit 12, "He's wearing" from 11, "was / were" from 14. Not too easy, not too hard: the teacher takes the help away.
Version 1 built 2026-12-15 (in the menu under Speaking): Look (one big picture, chunks such as "a red scarf", 3–4 sentence
starts; Space takes the help away step by step), Blitz and Memory, scenes in `apps/describe-it/data.js` by set
(`?unit=11`); the 4 New Year scenes work (December only); prompts for Unit 11 (8) and Everyday (6) are in
`docs/picture-prompts.html`. Still to do: draw the other 7 scenes (all 6 of Unit 10 and Unit 11 scenes 1–7 are in; left: Unit 11 scene 8 and the 6 Everyday ones); Pairs mode; Story mode (idea 6); points to Eco-City.
Warm-up mode added 2026-12-15 (Alex's idea): before the big picture, 8 cards with one simple picture (a piece of the scene)
and one sentence with two answers: There is / There are …, I can see …, I'm wearing …, Put on your …, It's ….
The cards make themselves from the scene's words.
Questions mode added 2026-12-15 (Alex's idea), 7–8 questions per drawn scene; new scenes need their own (`questions` in data.js).
The plan it follows: a question about the picture, the class or a pair answers
with a whole sentence, then the children ask. "Where is the monkey? – The monkey is on the roof." Question kinds, following the book:
What can you see? · How many … are there? · Is there a …? / Are there any …? · Where is / are …? (on, in, under, next to, behind,
in front of) · Has he / she got …? · What's the weather like? · What's the time? · What's he / she wearing? (from Unit 11) ·
Does he / she …? / Do they …? (habits: Does Sam like ice cream?) · When …? (with times and daily routines) ·
What's he / she doing? (only from Unit 12). Help in steps: question + answer start, question only, question word only
(the children make the question). Questions are written per scene in data.js, checked against the drawing.
As many scenes as possible so they don't get boring; also an "Everyday" set (useful situations: shop, doctor, canteen,
skytrain …) that any unit can use. Class starts Unit 11 on 2026-12-15.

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

### 8. Find the mistake

Alex's idea, 2026-12-15; not built. A sentence (with its picture) has a mistake; the children find it, say what is wrong and
say the sentence correctly. For the words and grammar of every unit, from easy to hard:

1. **Spelling:** one letter in a word is wrong, missing or in the wrong place (*scraf*, *trouses*).
2. **The wrong word for the picture:** "This is a skirt." under a dress.
3. **Word order:** "She's wearing a skirt blue." · "What you are wearing?"
4. **One or many, the article:** "a boots" · "This is gloves." · "She's wearing scarf." · "an blue hat"
5. **A missing or wrong grammar word:** "What he wearing?" · "He wearing a hat." · "What are she wearing?" · "I'm wear jeans."
6. **Question and answer do not match:** "What's she wearing? – He's wearing a dress." · a question word or a question mark is missing.
7. **Mixed:** two mistakes, or no mistake at all (the children must be sure: "It's correct!").

- On the board: tap the word that is wrong → it is crossed out and the right one is written in. Space does the same step by step
  (where the mistake is, then the correct sentence). At the end always the correct sentence, said together, so that the mistake is not
  what they remember.
- Only words and grammar the class already knows; one level per round, the teacher chooses it.
- The mistakes can be made by rules from the unit's own sentences (take out "a", swap is / are, swap two letters), checked against
  a list of what is allowed, so every unit gets it. In groups: a card for each team, who finds the mistake first.
- Place: a task kind in the units' Practice and in Unit Tests, or an app of its own with a unit to choose.

## Next

- Pictures from Gemini when the limits are back: Unit 2 Feelings 2, Unit 3 outdoor activities and
  behind/in front of/next to/between, Unit 4 food, Days of the week (7), Speakers 1–4 (all the cast
  turned to the side, so every speaker can come on stage in Unit 10 Practice).
- Star Talk: one shared question pool per lesson that runs out; split Conversation and Grammar modes.
- Unit 11 "What's the time?" in the picture-book look of Units 9 and 10.
- Publishing: the GitHub token needs the `workflow` scope to push to `main`.

## Done

- 2026-12-18 · What's the time?: Learn (first card). One clock tells the story, Space goes on: the long hand eats the hour
  like a pizza (quarter, half, the last quarter blinks), the right half is "past" and the left "to", the short hand creeps
  from 3 to 4. Then two checks: Past or to? (the class points) and Paint the clock (paint how much of the hour has gone).
- 2026-12-17 · Who Am I?: the dialogue goes in pairs as in Unit 11 (class, absent, queue), two lines and big pictures on each
  screen, Space goes on; four questions, the guess, then roles swap with a new character (`apps/who-am-i/pairs.js`).
- 2026-12-17 · Ten big shows for the end of a dialogue or an exercise (`shared/cheer.js`), shuffled, in every app that cheers;
  C shows the next one. Units 10 and 11 send their own pictures down on parachutes.
- 2026-12-15 · Unit 11 Practice: two long drills (`apps/unit-11-wear/drills.js`). Look closer: a lens, This is a / These are + the word.
  Ask and answer: What are / What's … wearing? + I'm / He's / She's / It's / They're. Levels Book, Extra, Say it (no words).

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
