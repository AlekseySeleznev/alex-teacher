// Everything shown on menu.html. To add an app: put it in apps/<name>/index.html
// and add one entry here. To move an app to another section, change "section".

const SECTIONS = [
  { id: 'every',    icon: '⭐', title: 'Every Lesson',    color: '#f2a93b' },
  { id: 'words',    icon: '📚', title: 'Words & Grammar', color: '#3c8ee0' },
  { id: 'speaking', icon: '🗣️', title: 'Speaking',        color: '#2fa774' },
  { id: 'games',    icon: '🎲', title: 'Games',           color: '#8b6ad9' },
  { id: 'tests',    icon: '📝', title: 'Test Prep',       color: '#d9577a' },
];

// Grade 1 menu (menu.html?grade=1)
const SECTIONS_GRADE_1 = [
  { id: 'g1-grammar', icon: '✏️', title: 'Grammar', color: '#e4572e' },
  { id: 'g1-words',   icon: '📚', title: 'Words',   color: '#17a398' },
];

// "tag" is the unit or topic shown under the app name.
// "grade: 1" puts an app on the grade 1 menu; "query" is added to the link.
// "more: true" keeps an app off the main menu, in the folded "More apps" at the bottom (apps not used in lessons now).
const APPS = [
  { section: 'every', folder: 'eco-city', icon: '🌍', name: 'Eco-City Builder', tag: 'Units 1–6', more: true },
  { section: 'every', folder: 'pairs',    icon: '🤝', name: 'Pair Maker',       tag: 'Boy–girl pairs' },

  { section: 'words', folder: 'dictation',          icon: '✍️', name: 'Dictation',          tag: 'Choose a unit' },
  { section: 'words', folder: 'word-bank',          icon: '📖', name: 'Word Bank',          tag: 'Words by unit' },
  { section: 'words', folder: 'whats-the-time',     icon: '🕒', name: 'What’s the time?',   tag: 'Unit 11' },
  { section: 'words', folder: 'heal-the-planet',    icon: '🌱', name: 'Heal the Planet',    tag: 'Unit 3 · Prepositions' },
  { section: 'words', folder: 'grammar-mini-games', icon: '🧩', name: 'Grammar Mini-Games', tag: 'A / An · Questions', more: true },

  { section: 'speaking', folder: 'dialog-trainer',  icon: '💬', name: 'Dialog Trainer',      tag: 'F&F 2 dialogs' },
  { section: 'speaking', folder: 'who-works-where', icon: '👩‍🚒', name: 'Unit 9 Where does she work?', tag: 'Pair dialogues' },
  { section: 'speaking', folder: 'unit-10-talk',    icon: '🌦️', name: 'Unit 10 What’s the weather like?', tag: 'Dialogues · Practice' },
  { section: 'speaking', folder: 'unit-11-wear',    icon: '👕', name: 'Unit 11 What are you wearing?', tag: 'This is / These are · Dialogues' },
  { section: 'speaking', folder: 'describe-it',     icon: '🖼️', name: 'Describe it!',        tag: 'Warm-up · Scenes · Questions · Games' },
  { section: 'speaking', folder: 'routine-slots',   icon: '🎰', name: 'Daily Routine Slots', tag: 'Daily routines', more: true },
  { section: 'speaking', folder: 'mystery-grid',    icon: '🔎', name: 'Mystery Grid',        tag: 'Daily routines', more: true },
  { section: 'speaking', folder: 'who-am-i',        icon: '🕵️', name: 'Who Am I?',           tag: 'Daily routines' },
  { section: 'speaking', folder: 'class-log',       icon: '📓', name: 'Class Log',           tag: 'Daily routines', more: true },

  { section: 'games', folder: 'quiz',            icon: '🏆', name: 'Word Quiz',       tag: 'Class or teams · any unit' },
  { section: 'games', folder: 'spell-it',        icon: '✏️', name: 'Spell It!',       tag: 'Picture → board · any unit' },
  { section: 'games', folder: 'reveal',          icon: '🧩', name: 'Reveal!',         tag: 'Hidden picture · any unit' },
  { section: 'games', folder: 'bingo',           icon: '🎉', name: 'Bingo!',          tag: 'Write · listen · any unit' },
  { section: 'games', folder: 'routine-builder', icon: '⏰', name: 'Routine Builder', tag: 'Daily routines', more: true },
  { section: 'games', folder: 'pirate-game',     icon: '🏴‍☠️', name: 'Pirate Game',     tag: 'Review', more: true },

  { section: 'tests', folder: 'test-prep', icon: '📝', name: 'Unit Tests', tag: 'Units 9–10' },

  { grade: 1, section: 'g1-grammar', folder: 'grade-1-review-3', icon: '🥪', name: 'Review 3', tag: 'his / her · I’ve got' },
  { grade: 1, section: 'g1-grammar', folder: 'grade-1-unit-10', icon: '👧', name: 'Unit 10 A new friend!', tag: 'He’s got · She’s got · It’s got' },
  { grade: 1, section: 'g1-grammar', folder: 'grade-1-unit-11', icon: '🐘', name: 'Unit 11 I like monkeys!', tag: 'I like · I don’t like · It’s / They’re big' },
  { grade: 1, section: 'g1-words',   folder: 'word-bank', query: '?grade=1', icon: '📖', name: 'Word Bank', tag: 'Grade 1 words' },
  { grade: 1, section: 'g1-words',   folder: 'reveal',    query: '?grade=1', icon: '🧩', name: 'Reveal!',   tag: 'Hidden picture · Grade 1 words' },
];
