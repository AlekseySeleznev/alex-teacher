# Grade 1, Unit 12 "Dinnertime!": what is practised, and why this way

From an analysis of Grammar Friends 1 (pp. 58–61, "Family meal"), the Class Book and the Workbook (pp. 86–91, 86–90). App: `apps/grade-1-unit-12/`
(`rounds.js` = content, `kinds.js` = the cards only this unit has, `style.css`). Words: `bank/grade-1/unit-12.js`, more food in `unit-09.js`.
The engine is `shared/grade-1-unit.js` + `.css`, the same for Unit 11. All sentences and pictures are our own.

## What the book teaches, and what is hard in it

| Part | New | The book's tasks | Where a six-year-old gets lost |
|---|---|---|---|
| A, pp. 58–59 | Do you like fish? Yes, I do. / No, I don't. | 1 word order · 2 write questions · 3 match question and answer · 4 write answers | *Do* at the front; I ↔ you; *Yes, I like* |
| B, pp. 60–61 | What do you like? I like yogurt. | 5 word order, four kinds of sentence · 6 a table and dialogues | two questions that look alike but need different answers |

Also new, and the book does not explain it: carrots and tomatoes take -s; rice, milk, bread, meat, juice, fish and yogurt do not.

## The explanation without Thai

The sentence train and the colours of Unit 11 go on. New colours: **blue = do**, **magenta = What**.

- **I → you:** Leo says *I like fish*, then points at Mia: *? you like fish*. The blue wagon **Do** drops in at the front.
- **The same blue comes back** in the answer: *Do …? – Yes, I do.* The red *don't* is known from Unit 11.
- **What:** Mia says no to carrots and no to fish. Then a lid is on the dish: the food at the end is not known, so *What* comes to the front.
- **s or no s:** the carrots get the numbers 1, 2, 3; on the rice the 1 2 3 is crossed out. Five fingers = s, a fist = no s.
  Fish, yogurt and ice cream are left out of that round: they can be counted, so the rule would not help.

## The rounds

| Round | What the children do | Goes with |
|---|---|---|
| A1 Food | say the words; a carrot → carrots | the new words |
| A2 s or no s? | two cards that show it, then fingers or a fist | the -s in every task |
| A3 Learn | the explanation; the last card stays during writing | p. 58 box |
| A4 Listen! | hear a question and its answer, show 1–4 fingers | before task 3 |
| A5 Yes or no? | look at the face, give the short answer | tasks 3, 4 |
| A6 Build the question | put the words in order; sometimes the answer too | tasks 1, 2 |
| A7 Mend the train | Do (not Are, Have) · do (not like, have) · don't (not haven't) · -s | the usual mistakes |
| A8 Ask a friend | one asks, one answers and then asks the next; the numbers stay beside the faces | real talk |
| B1 Learn | from *Do you like …?* to *What do you like?* | p. 60 box |
| B2 Find the answer | thumb (Yes / No) or plate (a food) | before task 5 |
| B3 Find the question | read the answer, choose the question | task 5 |
| B4 Build the train | all four kinds of sentence | task 5 |
| B5 Look and talk | table and dialogue, line by line | task 6 |
| B6 Secret friend | ask *Do you like …?* to find one of six children | a reason to ask |
| B7 My plate | two foods I like, one I don't like | about me |

## What the sources say (and do not say)

Only search summaries were read, not the whole papers.

- Thai answers a yes/no question by saying the verb again (course notes of Northern Illinois University:
  <https://seasite.niu.edu/thai/FLTH/1styearthai.htm>). So *Yes, I like* is a likely mistake; no study that tested it was found.
- A 2019 conference paper on Thai students' writing is reported to say that they often make questions without an auxiliary such as *do*:
  <https://papers.iafor.org/wp-content/uploads/papers/acll2019/ACLL2019_50572.pdf>
- Nothing was found about first-graders. The order of the rounds is our own design, to be judged in class.

## Two lessons with the book

| Lesson 1, pp. 58–59 | | Lesson 2, pp. 60–61 | |
|---|---|---|---|
| A1 Food, A2 s or no s? | 8 min | A5 Yes or no? again, half of it | 3 min |
| A3 Learn, its last card stays on the screen | 6 min | B1 Learn, its last card stays | 6 min |
| **Book, tasks 1–2** | 10 min | B2 Find the answer, B3 Find the question | 7 min |
| A4 Listen!, A5 Yes or no? | 7 min | **Book, tasks 5–6** | 12 min |
| **Book, tasks 3–4** | 8 min | B5 Look and talk or B6 Secret friend | 8 min |
| A8 Ask a friend | 6 min | B7 My plate | 6 min |

A6, A7 and B4 are for the next lesson's start, or for a class that needs more. The minutes are a guess: they have not been tried in class.

## State on 2026-12-23

Finished and in the menu. A script walked through every card at 1366×768, 1024×768 and 1920×1080: no crash, nothing overlaps or leaves the screen,
no picture is missing, no two answers are the same. Every round was looked at by eye at 1366×768, most of them at 1024×768 too. Not yet tried in class.
All food has its own picture now, drawn by a script; a painted picture may take the same name (prompts: `grade-1-picture-prompts.html`).
