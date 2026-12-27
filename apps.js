// Everything shown on menu.html: the units of both books (UNITS) and the activities (APPS).
//
// To add a game or a tool: put it in apps/<name>/index.html and add one entry to APPS.
// To add a unit app: put it in apps/<name>/index.html and write its folder in UNITS (app: '…').

// The columns of the menu
const GROUPS = [
  { id: 'speak', title: 'Speak',            color: '#cf5a2a' },
  { id: 'write', title: 'Write and check',  color: '#2f6fb0' },
  { id: 'play',  title: 'Play',             color: '#7a55c2' },
  { id: 'tools', title: 'For the teacher',  color: '#23746f' },
];

// Who works in an activity: the small line at the bottom of its card
const WHO = {
  one:   'One student',
  pairs: 'In pairs',
  class: 'Whole class',
  teams: 'Class or teams',
  each:  'Everyone writes',
};

const B = 'bank/images/', G1 = 'bank/grade-1/images/', ICONS = 'shared/icons/';
const ACT = 'apps/who-works-where/images/activities/', SKY = 'apps/unit-10-talk/images/weather/';
const from = (start, end, names) => names.map(n => start + n + end);
const upTo = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

// title: as in the book, so a teacher with the book in hand finds the unit.
// says: the grammar of the unit. pics: four pictures of its words; the first one is on the unit's tab.
// app: the folder of the unit's own app; inside: its chapters. A unit without an app starts with its words (Word Bank).
// Grade 1: topics are the grammar points with their pages in Grammar Friends 1; part opens that part of the app (?part=A).
const CHAPTERS = 'Words · Practice · Dialogues · Quiz';
const UNITS = {
  2: [
    { n: 1,  title: 'Our new things', says: 'This is … · These are …', app: 'unit-1-things', inside: CHAPTERS, pics: from(B + 'unit-01/', '.webp', ['computer', 'table', 'peg', 'pencil-case']) },
    { n: 2,  title: 'They’re happy now!', says: 'Are they …? · They’re …', app: 'unit-2-feelings', inside: CHAPTERS, pics: from(B + 'unit-02/', '.jpg', ['happy', 'sad', 'hungry', 'cold']) },
    { n: 3,  title: 'I can ride a bike!', says: 'Can he …? · She can …', app: 'unit-3-can', inside: CHAPTERS, pics: [ACT + 'bike.jpg', B + 'unit-03/skateboard.jpg', B + 'unit-03/play-tennis.jpg', B + 'unit-03/ride-a-horse.webp'] },
    { n: 4,  title: 'Have you got a milkshake?', says: 'Have you got …? · I have …', pics: from(B + 'unit-04/', '.jpg', ['milkshake', 'pizza', 'salad', 'fries']) },
    { n: 5,  title: 'We’ve got English!', says: 'What have we got …? · We’ve got …', pics: from(B + 'unit-05/', '.jpg', ['art', 'maths', 'english', 'music']) },
    { n: 6,  title: 'Let’s play after school!', says: 'I visit … · I don’t …', pics: [B + 'unit-06/visit-my-grandma.jpg', ACT + 'homework.jpg', ACT + 'swimming.jpg', B + 'unit-06/help-my-mum.jpg'] },
    { n: 7,  title: 'Let’s buy presents!', says: 'What does he like? · He likes …', pics: from(B + 'unit-07/', '.jpg', ['present', 'balloon', 'sweets', 'cake']) },
    { n: 8,  title: 'What’s the time?', says: 'It’s … o’clock.', pics: from(B + 'unit-08/', '.jpg', ['get-up', 'have-breakfast', 'have-dinner', 'go-to-bed']) },
    { n: 9,  title: 'Where does she work?', says: 'He works in a …', app: 'who-works-where', inside: 'Words · Dialogues · Quiz', pics: from(B + 'unit-09/', '.jpg', ['fire-station', 'hospital', 'school', 'airport']) },
    { n: 10, title: 'It’s hot today!', says: 'What’s the weather like? · It’s …', app: 'unit-10-talk', inside: CHAPTERS, pics: from(SKY, '.jpg', ['sunny', 'raining', 'windy', 'snowing']) },
    { n: 11, title: 'What are you wearing?', says: 'I’m wearing … · He’s wearing …', app: 'unit-11-wear', inside: CHAPTERS, pics: from(B + 'unit-11/', '.webp', ['scarf', 'jeans', 'boots', 'shirt']) },
    { n: 12, title: 'You’re sleeping!', says: 'What are you doing? · I’m …ing', app: 'unit-12-doing', inside: CHAPTERS, pics: [B + 'unit-12/cake.webp', B + 'unit-12/bride.jpg', B + 'unit-12/band.jpg', B + 'unit-12/invitation.webp'] },
    { n: 13, title: 'Look at all the animals!', says: 'This cow is bigger than that cow.', app: 'unit-13-animals', inside: CHAPTERS, pics: from(B + 'unit-13/', '.webp', ['cow', 'goat', 'horse', 'sheep']) },
    { n: 14, title: 'Look at the photos!', says: 'I was … · You were …', app: 'unit-14-photos', inside: CHAPTERS, pics: from(B + 'unit-14/', '.webp', ['photo', 'kind', 'naughty', 'fridge']) },
    { n: 15, title: 'Well done!', says: 'There were some … · There weren’t any …', app: 'unit-15-well-done', inside: CHAPTERS, pics: [B + 'unit-15/first.webp', B + 'unit-15/race.jpg', B + 'unit-15/finish-line.webp', B + 'unit-15/second.webp'] },
  ],
  1: [
    { n: 0,  label: 'Starter', title: 'Hello!', app: 'grade-1-unit-0', pics: [G1 + 'things/cake.webp', G1 + 'friends/girl-long-straight-blond.png', G1 + 'things/teddy.webp', G1 + 'friends/boy-short-curly-brown.png'],
      topics: [['What? Who? How?', '4–5', 'A', 9], ['How old are you?', '6–7', 'B', 9]] },
    { n: 1,  title: 'What’s this?', app: 'grade-1-unit-1', pics: from(G1 + 'things/', '', ['pencil.webp', 'book.png', 'bag.png', 'umbrella.webp']),
      topics: [['What’s this?', '8–9', 'A', 8], ['a pen · an apple', '10–11', 'B', 7]] },
    { n: 2,  title: 'Playtime!', app: 'grade-1-unit-2', pics: from(G1 + 'things/', '', ['teddy.webp', 'car.webp', 'doll.png', 'train.webp']),
      topics: [['my ball · your ball', '12–13', 'A', 7], ['Is this your …?', '14–15', 'B', 7]] },
    { n: 3,  title: 'This is my nose!', app: 'grade-1-unit-3', pics: [G1 + 'people/mia.png', G1 + 'people/leo.png'],
      topics: [['one arm · two arms', '16', 'A', 7], ['The noses are …', '17', 'B', 6], ['This is … · These are …', '18–19', 'C', 6]] },
    { n: 4,  title: 'He’s a hero!', app: 'grade-1-unit-4', pics: from(G1 + 'jobs/', '.webp', ['fireman', 'doctor-she', 'pilot-he', 'policewoman']),
      topics: [['He’s a … · She’s a …', '22–23', 'A', 8], ['Is he a …? · Is she a …?', '24–25', 'B', 7]] },
    { n: 5,  title: 'Where’s the ball?', app: 'grade-1-unit-5', pics: [G1 + 'park/slide.webp', G1 + 'park/swing.webp', G1 + 'park/tree.webp', G1 + 'things/ball.png'],
      topics: [['Where’s the ball?', '26', 'A', 6], ['in · on · under', '27–29', 'B', 8]] },
    { n: 6,  title: 'Leo’s teddy!', app: 'grade-1-unit-6', pics: from(G1 + 'family/', '.webp', ['grandma', 'dad', 'mum', 'grandpa']),
      topics: [['I’m … · You’re …', '30–31', 'A', 7], ['Are you …?', '32', 'B', 6], ['Leo’s teddy', '33', 'C', 8]] },
    { n: 7,  title: 'Are these his trousers?', app: 'grade-1-unit-7', pics: from(G1 + 'clothes/', '.png', ['leo-trousers', 'mia-dress', 'leo-hat', 'mia-shoes']),
      topics: [['Are they …?', '36–37', 'A', 8], ['his hat · her hat', '38–39', 'B', 8]] },
    { n: 8,  title: 'Where’s Grandma?', app: 'grade-1-unit-8', pics: from(G1 + 'rooms/', '.webp', ['living-room', 'kitchen', 'bedroom', 'garden']),
      topics: [['Where’s …? · Where are …?', '40', 'A', 8], ['Is she in the …?', '41–42', 'B', 6], ['upstairs · downstairs', '43', 'C', 5]] },
    { n: 9,  title: 'Lunchtime!', app: 'grade-1-unit-9', pics: [G1 + 'things/lunch-box.webp', G1 + 'food/sandwich.png', G1 + 'food/apple.png', G1 + 'food/drink.png'],
      topics: [['I’ve got … · I haven’t got …', '44–45', 'A', 8], ['Have you got …?', '46–47', 'B', 8]] },
    { n: 10, title: 'A new friend!', app: 'grade-1-unit-10', pics: from(G1 + 'friends/', '.png', ['girl-short-straight-brown', 'boy-short-curly-blond', 'girl-long-curly-brown', 'boy-short-straight-blond']),
      topics: [['He’s got … · She’s got …', '50–51', 'A', 8], ['It’s got four sides.', '52–53', 'B', 8]] },
    { n: 11, title: 'I like monkeys!', app: 'grade-1-unit-11', pics: from(G1 + 'animals/', '.webp', ['elephant', 'monkey', 'giraffe', 'tiger']),
      topics: [['I like … · I don’t like …', '54–55', 'A', 8], ['It’s big. · They’re big.', '56–57', 'B', 7]] },
    { n: 12, title: 'Dinnertime!', app: 'grade-1-unit-12', pics: from(G1 + 'food/', '.webp', ['fish', 'carrot', 'milk', 'rice']),
      topics: [['Do you like …?', '58–59', 'A', 8], ['What do you like?', '60–61', 'B', 7]] },
    { n: 13, title: 'Tidy up!', app: 'grade-1-unit-13', pics: from(G1 + 'things/', '.webp', ['bed', 'rug', 'cupboard', 'toy-box']),
      topics: [['There’s a … · There are …', '64–65', 'A', 8], ['Is there a …?', '66–67', 'B', 7]] },
    { n: 14, title: 'I can run!', app: 'grade-1-unit-14', pics: from(G1 + 'actions/', '.webp', ['leo-run', 'mia-sing', 'leo-jump', 'mia-draw']),
      topics: [['I can … · I can’t …', '68–69', 'A', 8], ['Can it …?', '70–71', 'B', 7]] },
    { n: 15, title: 'Let’s play ball!', app: 'grade-1-unit-15', pics: from(G1 + 'beach/', '.webp', ['sandcastle', 'crab', 'boat', 'shell']),
      topics: [['Let’s play!', '72–73', 'A', 8], ['Run! · Don’t run!', '74–75', 'B', 8]] },
  ],
};

// group:  the column (GROUPS). older: true puts it at the bottom of "Games and tools" (not used in lessons now).
// folder: apps/<folder>/index.html; page: another page of that folder; query: added to the link on "Games and tools".
// name, does: the name and what the children do, in words any teacher understands. who: see WHO.
// pic:    a picture of ours (icon: an emoji for docs/check-apps.html and for a card without a picture).
// units:  the units where the card stands; leave it out for something that belongs to no unit ("Games and tools" only).
// open:   what is added to the link when it is opened from a unit; # becomes the number of the unit.
// only:   true = it belongs to its unit and is not on "Games and tools".
// grade:  1 = grade 1 only, 'both' = both books, left out = grade 2.
// pic1:   the picture of a 'both' activity in the grade 1 book (grade 1 never shows a grade 2 picture); query1: its link there.
const COPY = (unit, screen, icon, does) => ({ group: 'write', folder: 'copy-it', query: `?screen=${screen}`, open: `?screen=${screen}`, units: [unit], only: true, icon, name: 'Copy it', does, who: 'each', pic: ICONS + 'practice.png' });
const TALK = (unit, folder, open, icon) => ({ group: 'speak', folder, open, units: [unit], only: true, icon, name: 'Dialogues', does: 'Two students act out a dialogue', who: 'pairs', pic: ICONS + 'dialogues.png' });
const APPS = [
  // the units' own apps: "Start" on the menu comes from UNITS; here are their dialogues
  TALK(1, 'unit-1-things', '?open=next', '🖍️'),
  TALK(2, 'unit-2-feelings', '?open=next', '😊'),
  TALK(3, 'unit-3-can', '?open=next', '🚲'),
  TALK(9, 'who-works-where', '', '👩‍🚒'),
  TALK(10, 'unit-10-talk', '?open=next', '🌦️'),
  TALK(11, 'unit-11-wear', '?open=next', '👕'),
  TALK(12, 'unit-12-doing', '?open=next', '🎂'),
  TALK(13, 'unit-13-animals', '?open=next', '🐄'),
  TALK(14, 'unit-14-photos', '?open=next', '📷'),
  TALK(15, 'unit-15-well-done', '?open=next', '🏅'),

  { group: 'speak', folder: 'stories', icon: '📚', name: 'Story', does: 'Six pictures: listen, order, act it out', who: 'class', pic: B + 'cast-new/robot/robot.png', units: upTo(1, 15), open: '?unit=#' },
  { group: 'speak', folder: 'describe-it', icon: '🖼️', name: 'Describe it!', does: 'Talk about a big picture', who: 'class', pic: B + 'unit-01/cut/picture.png', units: [10, 11, 12, 13, 14, 15], open: '?unit=#' },
  { group: 'speak', folder: 'who-am-i', icon: '🕵️', name: 'Who Am I?', does: 'Ask about the day, guess the person', who: 'class', pic: B + 'cast-new/sam/thinking.png', units: [6, 8] },
  { group: 'speak', folder: 'sounds', icon: '👂', name: 'Sounds', does: 'Listen and say the sounds of the unit', who: 'class', pic: ICONS + 'listen.png', units: upTo(1, 15), open: '?unit=#' },
  { group: 'speak', folder: 'rhymes', icon: '🎶', name: 'Rhymes', does: 'Five-minute warm-up: cat, hat, bat', who: 'class', pic: G1 + 'animals/cat.png' },
  { group: 'speak', folder: 'dialog-trainer', icon: '💬', name: 'Dialog Trainer', does: 'Short dialogues on many topics', who: 'pairs', pic: ICONS + 'dialogues.png' },

  { group: 'write', folder: 'dictation', icon: '✍️', name: 'Dictation', does: 'Look at the picture, write the word', who: 'each', pic: B + 'unit-01/things/pencil.webp', units: [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15], page: 'dictation.html', open: '?unit=#' },
  // one screen to copy into the notebook, nothing else on it (the screens are in apps/copy-it/data.js)
  COPY(1, 'unit-1-this', '👉', 'this, that, these, those'),
  COPY(2, 'unit-2-they', '😊', 'they’re, they aren’t'),
  COPY(3, 'unit-3-can', '🚲', '2 screens: can · behind, next to'),
  COPY(11, 'unit-11-clock', '🕒', '2 screens: the clock · a letter to Santa'),
  COPY(12, 'unit-12-doing', '🎂', 'I’m …ing, he’s …ing'),
  COPY(13, 'unit-13-bigger', '🐄', 'bigger, smaller, faster'),
  COPY(14, 'unit-14-was', '📷', 'was, wasn’t, were, weren’t'),
  COPY(15, 'unit-15-there-were', '🏅', 'some, any, men, women'),
  { group: 'write', folder: 'test-prep', icon: '📝', name: 'Test practice', does: 'Tasks like the ones in the unit test', who: 'class', pic: ICONS + 'medal.png', units: upTo(1, 15), open: '?unit=#' },
  { group: 'write', folder: 'spell-it', icon: '✏️', name: 'Spell It!', does: 'Write the word on the board', who: 'one', pic: B + 'unit-01/board.webp', units: upTo(1, 15), open: '?unit=#' },
  { group: 'write', folder: 'new-year-party', icon: '🎆', name: 'The New Year Party', does: 'Spell the words, then make the picture', who: 'class', pic: B + 'season/new-year/present.png' },

  { group: 'play', folder: 'quiz', icon: '🏆', name: 'Word Quiz', does: 'Ten questions about the words', who: 'teams', pic: ICONS + 'trophy.png', units: upTo(1, 15), open: '?unit=#' },
  { group: 'play', folder: 'pick-a-card', icon: '🃏', name: 'Pick a Card!', does: 'Choose a card, answer, get points', who: 'class', pic: ICONS + 'star.png', units: [12] },
  { group: 'play', folder: 'mystery-box', icon: '📦', name: 'Mystery Box', does: 'Ask, then guess', who: 'class', pic: 'apps/mystery-box/images/box.svg', units: [13], open: '?unit=#', only: true },
  { group: 'play', folder: 'reveal', icon: '🧩', name: 'Reveal!', does: 'Guess the hidden picture', who: 'teams', pic: B + 'unit-07/present.jpg', units: upTo(1, 15), open: '?unit=#' },
  { group: 'play', folder: 'bingo', icon: '🎉', name: 'Bingo!', does: 'Write words, listen, cross them out', who: 'each', pic: ICONS + 'party.png', units: upTo(1, 15), open: '?unit=#' },
  { group: 'play', folder: 'heal-the-planet', icon: '🌱', name: 'Heal the Planet', does: 'Where is it? behind, between …', who: 'class', pic: 'apps/heal-the-planet/images/planet-healthy.png', units: [3] },
  { group: 'play', folder: 'whats-the-time', icon: '🕒', name: 'What’s the time?', does: 'Learn the clock and play', who: 'class', pic: B + 'clocks/quarter-past.svg', units: [8, 11] },

  { group: 'tools', folder: 'word-bank', icon: '📖', name: 'Word Bank', does: 'All the words with pictures', pic: ICONS + 'words.png' },
  { group: 'tools', folder: 'pairs', icon: '🤝', name: 'Pair Maker', does: 'Make boy and girl pairs', pic: ICONS + 'pairs.png', pic1: G1 + 'icons/pairs.webp', query1: '?grade=1', grade: 'both' },
  { group: 'tools', folder: 'random-number', icon: '🎲', name: 'Random Number', does: 'Choose a child from your class', pic: ICONS + 'star.png', pic1: G1 + 'icons/star.webp', query1: '?grade=1', grade: 'both' },
  // on a unit's page it is the button "Print a sheet" on the left (menu.html)
  { group: 'tools', folder: 'worksheets', icon: '🖨️', name: 'Printed sheets', does: 'Two pages for every unit, with answers', pic: ICONS + 'practice.png' },
  { group: 'tools', folder: 'classroom-language', icon: '🙋', name: 'Classroom language', does: 'Phrases for class, and a poster', pic: B + 'cast-new/sam/pointing.png', pic1: G1 + 'class/my-turn.webp', query1: '?grade=1', grade: 'both' },

  { group: 'play',  folder: 'eco-city', icon: '🌍', name: 'Eco-City Builder', does: 'Units 1–6', older: true },
  { group: 'write', folder: 'grammar-mini-games', icon: '🧩', name: 'Grammar Mini-Games', does: 'a / an, questions', older: true },
  { group: 'speak', folder: 'routine-slots', icon: '🎰', name: 'Daily Routine Slots', does: 'Daily routines', older: true },
  { group: 'speak', folder: 'mystery-grid', icon: '🔎', name: 'Mystery Grid', does: 'Daily routines', older: true },
  { group: 'speak', folder: 'class-log', icon: '📓', name: 'Class Log', does: 'Daily routines', older: true },
  { group: 'play',  folder: 'routine-builder', icon: '⏰', name: 'Routine Builder', does: 'Daily routines', older: true },
  { group: 'play',  folder: 'pirate-game', icon: '🏴‍☠️', name: 'Pirate Game', does: 'Review', older: true },

  // grade 1: the units' own apps come from UNITS (their topics)
  { grade: 1, group: 'write', folder: 'grade-1-review-3', icon: '🥪', name: 'Review 3', does: 'Units 7, 8 and 9 again', who: 'class', pic: G1 + 'icons/medal.webp', units: [7, 8, 9] },
  { grade: 1, group: 'play', folder: 'reveal', query: '?grade=1', icon: '🧩', name: 'Reveal!', does: 'Guess the hidden picture', who: 'teams', pic: G1 + 'icons/present.webp', units: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], open: '?grade=1&unit=#' },
  { grade: 1, group: 'tools', folder: 'word-bank', query: '?grade=1', icon: '📖', name: 'Word Bank', does: 'All the words with pictures', pic: G1 + 'icons/words.webp' },
];
// docs/check-apps.html opens the unit apps too
for (const grade of [1, 2]) for (const u of UNITS[grade]) if (u.app && !APPS.some(a => a.folder === u.app)) APPS.push({ grade, folder: u.app, icon: '📗', name: `Unit ${u.n} ${u.title}`, does: '', only: true });
