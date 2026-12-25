# Grade 1 units: what each round is for

Starter, Units 1–9 and 13–15, built 2026-12-23 from an analysis of Grammar Friends 1 (its pages are named for every unit), the Class Book and
the Workbook of Family and Friends 1. Units 11 and 12 have their own notes: `grade-1-unit-11.md`, `grade-1-unit-12.md`. Unit 10 and Review 3
were moved to the same code on 2026-12-25 (their page numbers, 50–53 and 48–49, are worked out from the units beside them: check them in the book). All sentences, names and pictures are our own; nothing is copied from the book.

## The same way in every unit

- **Explanations without Thai.** A sentence is a train. One change in the picture is one change in the train: a new wagon drops in, `?` is a wagon
  that is still missing. No grammar words.
- **One colour, one meaning:** green like, yes, Let’s · red no, not, don’t, isn’t, can’t · purple a, is, ’s, am · teal -s, are, ’re · orange describing words ·
  blue do, can, have, he · pink she, her · magenta question words · gold my, ’s (whose it is) · cyan your · brown in, on, under, upstairs.
- **Everybody answers before one child does:** fingers 1–4, a thumb, a nod, then 3-2-1. A wrong click only shakes and fades.
- **From easy to hard:** see and say → Learn → choose → listen → build the train → mend the train (the usual mistakes) → write or ask a friend.
- A and B (and C) are the grammar points in the order of the book. *Learn* fits before the page in the book; *Listen*, *choose* and *Build* after the first
  task; *Mend*, *Write* and the games at the end or in the next lesson. The last card of *Learn* can stay on the screen while the class writes.

How a round runs: **steps** = every Space opens the next bit · **listen** = hear, show, look · **class** = 3, 2, 1, show! · **student** = the app picks a child.

## How it is made

`shared/grade-1-unit.js` + `.css` = the engine; `shared/grade-1-kinds.js` = the kinds of cards and the short way to write a sentence (explained at its top);
`rounds.js` in the app folder = the content. Words: `bank/grade-1/unit-NN.js`. A new unit needs only its bank file, an `index.html` like
Unit 13’s and a `rounds.js`. The pictures ending in `.webp` in `bank/grade-1/images/` were drawn by a script of our own as good first pictures; a
painted picture may take the same name (prompts: `grade-1-picture-prompts.html`).

A script walked through every card of every unit at 1366×768, 1024×768 and 1920×1080 (nothing outside the screen, no answer twice, no picture missing),
and some rounds were played by hand. **Not yet tried in class**, and the voice was not heard on the classroom speakers.

## Starter “Hello!”, pp. 4–7

**Hard here:** What, Who and How all start a question and are easy to mix; *How are you?* and *How old are you?* look alike.

**The idea:** One picture for one question word: a name badge with ? = What, a shadow = Who, a face = How, a birthday cake = How old. The word *old* drops into *How are you?* and the face becomes a cake.

| Round | How | What the children do |
|---|---|---|
| A1 Hello! | steps | Wave and say it together |
| A2 Learn | steps | What: a name · Who: a person · How: a face |
| A3 What, Who, How? | class | Look at the picture · which word is first? |
| A4 Find the answer | class | Read the question, find the answer |
| A5 Listen! | listen | Listen, then show 1, 2, 3 or 4 fingers |
| A6 Who’s this? | class | Look at the shadow and say who it is |
| A7 Build the train | student | Click the words in order |
| A8 Mend the train | student | Which wagon is right? |
| A9 Two friends talk | steps | Read it in pairs · then walk and talk to three friends |
| B1 Numbers | steps | Count the candles together |
| B2 Learn | steps | How: a face · How old: a birthday cake |
| B3 How old? | class | Count the candles, show the fingers |
| B4 Listen! | listen | Listen, then show 1, 2, 3 or 4 fingers |
| B5 How or How old? | class | A face or a cake? · read the answer too |
| B6 Build the train | student | Click the words in order |
| B7 Mend the train | student | Which wagon is right? |
| B8 Write it | class | Write the answer on your board, then look |
| B9 Ask a friend | steps | Ask a friend, then answer |

## Unit 1 “What’s this?”, pp. 8–11

**Hard here:** *It’s a* is one block to say but three words to write; *an* before a, e, i, o, u.

**The idea:** The thing is hidden, then seen: the question becomes the answer. For a / an the first letter is marked yellow, and the *n* drops in when the two vowels would bump.

| Round | How | What the children do |
|---|---|---|
| A1 School things | steps | Say it together |
| A2 Learn | steps | Point and ask: What’s this? |
| A3 Listen! | listen | Listen, then everybody shows 1, 2, 3 or 4 fingers |
| A4 Look closely | steps | What’s this? · every press shows more |
| A5 Shadows | student | What’s this? · the class asks, one student answers |
| A6 Build the train | student | Click the words in order |
| A7 Mend the train | student | Which wagon is right? |
| A8 Write it | class | Write it on your board, then look |
| B1 Learn | steps | Yellow letter? A little n comes in: an |
| B2 Two boxes | class | a or an? · say it, then click the box |
| B3 a or an? | class | Look at the first letter |
| B4 Look closely | steps | What’s this? · every press shows more |
| B5 Build the train | student | Click the words in order |
| B6 Mend the train | student | Which wagon is right? |
| B7 Write it | class | Write it on your board, then look |

## Unit 2 “Playtime!”, pp. 12–15

**Hard here:** my ↔ your change with the speaker; *Is this …?* turns the sentence round.

**The idea:** Hand on the heart = my, open hand = your; the same toy, two speakers. In the question *Is* moves to the front.

| Round | How | What the children do |
|---|---|---|
| A1 Toys | steps | Say it together |
| A2 Learn | steps | my: hand on your heart · your: open hand to a friend |
| A3 Listen! | listen | Who speaks? · everybody shows 1, 2, 3 or 4 fingers |
| A4 my or your? | class | Look: who speaks 💬 and whose toy is it? |
| A5 Build the train | student | Click the words in order |
| A6 Mend the train | student | Which wagon is right? |
| A7 Show it | student | Take your own thing 👈 or your friend’s 👉 and say it |
| B1 Learn | steps | A question: Is jumps to the front |
| B2 Is it a …? | class | Everybody shows a thumb and says the answer |
| B3 Is this your …? | class | Read the name · answer for the friend |
| B4 Build the question | student | Click the words in order |
| B5 Mend the train | student | Which wagon is right? |
| B6 Under the cloth | student | Ask “Is it a …?” · click that toy |
| B7 Lost and found | student | Take a thing from a desk and ask: Is this your …? |

## Unit 3 “This is my nose!”, pp. 16–19

**Hard here:** -s for two; is ↔ are; this ↔ these.

**The idea:** A light shows one arm, then the other: *arm* → *arms*. Then the small wagon changes with the number: one = is, two = are; this = one, these = two.

| Round | How | What the children do |
|---|---|---|
| A1 My body | steps | Touch it and say it |
| A2 Learn | steps | One: one finger · many: all fingers + sss |
| A3 Listen! | listen | Do you hear the s? · show 1, 2, 3 or 4 fingers |
| A4 Touch it! | listen | Listen and touch · one or two? |
| A5 One or many? | class | Say the word, then click the box |
| A6 Monster | class | Count, then say it: with s or without? |
| A7 Draw it | steps | Read and draw · then look at the monster |
| B1 Learn | steps | One: is · many: are |
| B2 is or are? | class | One finger: is · all fingers: are |
| B3 What colour? | student | Look and say the whole sentence |
| B4 Which monster? | class | Read both sentences · show 1, 2, 3 or 4 fingers |
| B5 Build the train | student | Click the words in order |
| B6 Mend the train | student | Which wagon is right? |
| C1 Learn | steps | One: This is · many: These are |
| C2 Two boxes | class | Say the sentence, then click the box |
| C3 This or These? | class | One finger: This is · all fingers: These are |
| C4 Build the train | student | Click the words in order |
| C5 Mend the train | student | Which wagon is right? |
| C6 Point and say | student | Point to it on your own body and say it |

## Unit 4 “He’s a hero!”, pp. 22–25

**Hard here:** Thai uses one word for he and she; *a* before a job.

**The idea:** A man or boy = blue He, a woman or girl = pink She, a thing = It. The same job is shown with both, so the job never gives the answer away.

| Round | How | What the children do |
|---|---|---|
| A1 Jobs | steps | Say it together |
| A2 Learn | steps | A man or a boy: he · a woman or a girl: she |
| A3 He, She or It? | class | He’s: left hand · She’s: right hand · It’s: a fist |
| A4 Listen! | listen | Listen, then everybody shows 1, 2, 3 or 4 fingers |
| A5 Look closely | steps | He’s a …? She’s a …? · every press shows more |
| A6 Build the train | student | Click the words in order |
| A7 Mend the train | student | Which wagon is right? |
| A8 Write it | class | Write it on your board, then look |
| B1 Learn | steps | A question: Is jumps to the front |
| B2 Yes or no? | class | Everybody shows a thumb and says the answer |
| B3 Shadows | student | Look at the shadow and answer |
| B4 Build the train | student | Click the words in order |
| B5 Mend the train | student | Which wagon is right? |
| B6 Behind the door | student | Ask “Is he a …?” · click that picture |
| B7 Mime it! | steps | One child plays a job, the class asks |

## Unit 5 “Where’s the ball?”, pp. 26–29

**Hard here:** *Where’s* is Where + is; in, on, under.

**The idea:** The ball moves, and only the brown word changes. All toys are in one park at the end, so the children really have to look.

| Round | How | What the children do |
|---|---|---|
| A1 At the park | steps | Say it together |
| A2 Learn | steps | Hand over your eyes: Where’s …? |
| A3 It’s, He’s or She’s? | class | A thing: It’s · Leo: He’s · Mia: She’s |
| A4 Listen! | listen | Listen, then everybody shows 1, 2, 3 or 4 fingers |
| A5 Build the train | student | Click the words in order |
| A6 Mend the train | student | Which wagon is right? |
| B1 Learn | steps | Show it with two hands: in, on, under |
| B2 Do it! | listen | Listen and do it with your own things |
| B3 in, on or under? | class | Show it with two hands and say it |
| B4 Which picture? | class | Read, then show 1, 2, 3 or 4 fingers |
| B5 In the park | student | Find it and say: It’s … the … |
| B6 Build the train | student | Click the words in order |
| B7 Hide and seek | student | Ask “Is it … the …?” · click that place |
| B8 Write it | class | Write it on your board, then look |

## Unit 6 “Leo’s teddy!”, pp. 30–33

**Hard here:** I’m ↔ You’re change with the speaker; the answer to *Are you …?* is *I am*; the small ’s that says whose it is (Thai puts the owner last).

**The idea:** 👈 = I’m, 👉 = You’re; two people look at each other, then the other one speaks. *Are you …?* is a game with closed eyes. For ’s a name tag hangs on the thing.

| Round | How | What the children do |
|---|---|---|
| A1 My family | steps | Say it together |
| A2 Learn | steps | I’m: hand on your heart · You’re: open hand |
| A3 Who is it? | listen | Who says it? · show 1, 2, 3 or 4 fingers |
| A4 I’m or You’re? | class | Look at the hand 👈 👉 and say it |
| A5 are or aren’t? | class | Look who it is · You’re or You aren’t? |
| A6 Build the train | student | Click the words in order |
| A7 Mend the train | student | Which wagon is right? |
| B1 Learn | steps | A question: Are jumps to the front |
| B2 Yes or no? | class | Answer for the person in the picture |
| B3 Build the train | student | Click the words in order |
| B4 Mend the train | student | Which wagon is right? |
| B5 Who are you? | student | Ask “Are you my …?” · click that picture |
| B6 Play it! | steps | Eyes closed: touch a friend and ask “Are you …?” |
| C1 Learn | steps | The little ’s says whose it is |
| C2 Listen! | listen | Listen, then show 1, 2, 3 or 4 fingers |
| C3 Whose string? | class | Follow the string with your eyes |
| C4 Leo or Leo’s? | class | A person: Leo · a thing: Leo’s … |
| C5 Build the train | student | Click the words in order |
| C6 Mend the train | student | Which wagon is right? |
| C7 Write it | class | Write it on your board, then look |
| C8 In our class | student | Take a friend’s thing and say whose it is |

## Unit 7 “Are these his trousers?”, pp. 36–39

**Hard here:** trousers and shorts are always *they*; short answers in one or many; his ↔ her go with the owner, not the thing.

**The idea:** One hat = it, two socks = they, trousers = they too. Leo’s things are his (blue), Mia’s things are her (pink). A washing line gives a reason to ask.

| Round | How | What the children do |
|---|---|---|
| A1 Clothes | steps | Say it together · trousers: no a! |
| A2 Learn | steps | One: It’s · two, or trousers: They’re |
| A3 It’s or They’re? | class | Say the sentence, then click the box |
| A4 Are they …? | class | Everybody shows a thumb and says the answer |
| A5 Which answer? | class | Is it …? it · Are they …? they |
| A6 Washing line | student | Look at Leo and Mia: whose clothes are they? |
| A7 Build the train | student | Click the words in order |
| A8 Mend the train | student | Which wagon is right? |
| B1 Learn | steps | he → his · she → her |
| B2 his or her? | class | his: left hand · her: right hand |
| B3 Listen! | listen | Listen, then show 1, 2, 3 or 4 fingers |
| B4 Two things | student | Think twice: It’s or They’re? his or her? |
| B5 Build the train | student | Click the words in order |
| B6 Mend the train | student | Which wagon is right? |
| B7 Write it | class | Write it on your board, then look |
| B8 In our class | student | Point to a friend’s thing and say it |

## Unit 8 “Where’s Grandma?”, pp. 40–43

**Hard here:** Where’s / Where are and He’s / She’s / They’re have to fit the people.

**The idea:** One person = Where’s, two = Where are. A house cut open like a doll’s house shows everybody; upstairs and downstairs are its two floors, and the class stands up or sits down.

| Round | How | What the children do |
|---|---|---|
| A1 My home | steps | Say it together |
| A2 Learn | steps | One: Where’s · two: Where are |
| A3 Where’s or Where are? | class | One finger: Where’s · two fingers: Where are |
| A4 He’s, She’s, They’re | class | Who is in the picture? One or two? |
| A5 Listen! | listen | Listen, then show 1, 2, 3 or 4 fingers |
| A6 In the house | student | Find them and say the whole sentence |
| A7 Build the train | student | Click the words in order |
| A8 Mend the train | student | Which wagon is right? |
| B1 Learn | steps | A question: Is or Are jumps to the front |
| B2 Is he, Is she, Are they? | class | A man, a woman, or two people? |
| B3 Yes or no? | class | Everybody shows a thumb and says the answer |
| B4 Build the train | student | Click the words in order |
| B5 Mend the train | student | Which wagon is right? |
| B6 Hide and seek | student | Ask “Is he in the …?” · click that room |
| C1 Learn | steps | Hand up: upstairs · hand down: downstairs |
| C2 Stand up, sit down | listen | upstairs: stand up · downstairs: sit down |
| C3 Up or down? | class | Show it: hand up or hand down |
| C4 Remember? | student | Look well, then the people hide |
| C5 Write it | class | Write two sentences, then look |

## Unit 9 “Lunchtime!”, pp. 44–47

**Hard here:** *I’ve got* is two small words that children do not hear; *haven’t*; the answer is *I have*, not *I have got*.

**The idea:** Open lunch boxes: what is in the box = I’ve got, what is not = I haven’t got. *Have* jumps to the front for the question.

| Round | How | What the children do |
|---|---|---|
| A1 My lunch | steps | Say it together |
| A2 Learn | steps | I’ve got: hold it · I haven’t got: empty hands |
| A3 Leo or Mia? | class | Who says it? · one finger or two fingers |
| A4 Listen! | listen | Three sentences · which lunch box is it? |
| A5 I’ve got, I haven’t got | class | Hold it, or show empty hands, and say it |
| A6 Build the train | student | Click the words in order |
| A7 Mend the train | student | Which wagon is right? |
| A8 Write it | class | Write two sentences, then look |
| B1 Learn | steps | A question: Have jumps to the front |
| B2 Yes or no? | class | Look into the box and answer for the child |
| B3 Build the train | student | Click the words in order |
| B4 Mend the train | student | Which wagon is right? |
| B5 Leo and Mia talk | steps | Boys read Leo, girls read Mia |
| B6 Secret lunch box | student | Ask “Have you got …?” · click that food |
| B7 About me | student | Say it about you, then click ✓ or ✗ |
| B8 Ask a friend | student | One asks, one answers, then asks the next |

## Unit 13 “Tidy up!”, pp. 64–67

**Hard here:** Thai uses one word for *there is* and *have*; There’s ↔ There are; the short answer.

**The idea:** Leo points into an empty room and things come one by one: one = There’s, two or more = There are. *Is* jumps to the front when the box is closed and we do not know.

| Round | How | What the children do |
|---|---|---|
| A1 My bedroom | steps | Say it together |
| A2 How many? | class | Count quietly · then everybody says it |
| A3 Learn | steps | One finger: There’s · all fingers: There are |
| A4 Listen! | listen | Listen, then everybody shows 1, 2, 3 or 4 fingers |
| A5 There’s or There are? | class | One finger or all fingers? · click the box |
| A6 Look at the room | student | Find it, count it, say the sentence |
| A7 Build the train | student | Click the words in order |
| A8 Mend the train | student | Which wagon is right? |
| B1 Learn | steps | We don’t know: Is jumps to the front |
| B2 Yes or no? | class | Everybody shows a thumb and says the answer |
| B3 Build the question | student | Click the words in order |
| B4 in, on, under | class | Show it with your hands, then say it |
| B5 Mend the train | student | Which wagon is right? |
| B6 What’s in the box? | student | Ask “Is there a …?” · click that toy |
| B7 Remember the room | class | Look for ten seconds · then it is hidden |

## Unit 14 “I can run!”, pp. 68–71

**Hard here:** No *to* and no -s after can; can and can’t sound nearly the same.

**The idea:** ✓ = can, ✗ = can’t, and the *not* folds into *can’t*. For the ear: nod or shake the head.

| Round | How | What the children do |
|---|---|---|
| A1 Actions | steps | Say it and do it together |
| A2 Learn | steps | can: nod · can’t: shake your head |
| A3 Listen! | listen | can or can’t? · everybody shows 1, 2, 3 or 4 fingers |
| A4 Is it true? | class | Everybody shows a thumb, then says it right |
| A5 Which robot? | student | Read two sentences · find the robot |
| A6 Build the train | student | Click the words in order |
| A7 Mend the train | student | Which wagon is right? |
| A8 About me | student | Say it about you · click ✓ or ✗ · R: next student |
| B1 Learn | steps | A question: Can jumps to the front |
| B2 he, she or it? | class | Look: a boy, a girl or an animal? |
| B3 Yes or no? | class | Everybody shows a thumb and says the answer |
| B4 Build the question | student | Click the words in order |
| B5 Mend the train | student | Which wagon is right? |
| B6 Secret robot | student | Click an action to ask · then click who goes away |
| B7 Ask a friend | student | Space: who asks · Space: who answers · click ✓ or ✗ |

## Unit 15 “Let’s play ball!”, pp. 72–75

**Hard here:** *Let’s* means you and me together; a sentence without *you*; Don’t in front.

**The idea:** One child plays alone, then two play: Let’s. Road-sign rings show the orders: green = do it, red with a line = Don’t.

| Round | How | What the children do |
|---|---|---|
| A1 At the beach | steps | Say it together |
| A2 Learn | steps | Two of us: Let’s … · take a friend’s hand |
| A3 Listen! | listen | Listen, then everybody shows 1, 2, 3 or 4 fingers |
| A4 Which word? | class | play, make, find …? · say the whole sentence |
| A5 Build the train | student | Click the words in order |
| A6 Mend the train | student | Which wagon is right? |
| A7 I’ve got an idea! | student | Look at the thing · what can we do? |
| A8 Good idea! | student | One says the idea · the class answers |
| B1 Do it! | listen | Listen and do it · then look |
| B2 Learn | steps | Red sign: Don’t … · cross your arms |
| B3 Do it or freeze! | listen | Jump! = do it · Don’t jump! = stand still |
| B4 Which sign? | class | Everybody shows 1, 2, 3 or 4 fingers |
| B5 What do you say? | student | Look at the picture · choose the words |
| B6 Build the train | student | Click the words in order |
| B7 Mend the train | student | Which wagon is right? |
| B8 Write it | class | Write the sign on your board, then look |
