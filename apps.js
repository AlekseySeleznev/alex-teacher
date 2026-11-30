// Everything shown on menu.html. To add an app: put it in apps/<name>/index.html
// and add one entry here. To move an app to another section, change "section".

const SECTIONS = [
  { id: 'every',    icon: '⭐', title: 'Every Lesson',    color: '#f2a93b' },
  { id: 'words',    icon: '📚', title: 'Words & Grammar', color: '#3c8ee0' },
  { id: 'speaking', icon: '🗣️', title: 'Speaking',        color: '#2fa774' },
  { id: 'games',    icon: '🎲', title: 'Games',           color: '#8b6ad9' },
];

// "tag" is the unit or topic shown under the app name
const APPS = [
  { section: 'every', folder: 'eco-city', icon: '🌍', name: 'Eco-City Builder', tag: 'Units 1–6' },
  { section: 'every', folder: 'pairs',    icon: '🤝', name: 'Pair Maker',       tag: 'Boy–girl pairs' },

  { section: 'words', folder: 'dictation',          icon: '✍️', name: 'Dictation',          tag: 'Choose a unit' },
  { section: 'words', folder: 'heal-the-planet',    icon: '🌱', name: 'Heal the Planet',    tag: 'Prepositions' },
  { section: 'words', folder: 'grammar-mini-games', icon: '🧩', name: 'Grammar Mini-Games', tag: 'A / An · Questions' },

  { section: 'speaking', folder: 'dialog-trainer',  icon: '💬', name: 'Dialog Trainer',      tag: 'F&F 2 dialogs' },
  { section: 'speaking', folder: 'who-works-where', icon: '👩‍🚒', name: 'Who Works Where?',    tag: 'Unit 9' },
  { section: 'speaking', folder: 'routine-slots',   icon: '🎰', name: 'Daily Routine Slots', tag: 'Daily routines' },
  { section: 'speaking', folder: 'mystery-grid',    icon: '🔎', name: 'Mystery Grid',        tag: 'Daily routines' },
  { section: 'speaking', folder: 'who-am-i',        icon: '🕵️', name: 'Who Am I?',           tag: 'Daily routines' },
  { section: 'speaking', folder: 'class-log',       icon: '📓', name: 'Class Log',           tag: 'Daily routines' },

  { section: 'games', folder: 'bingo',           icon: '🎉', name: 'English Bingo',   tag: 'Word sets' },
  { section: 'games', folder: 'routine-builder', icon: '⏰', name: 'Routine Builder', tag: 'Daily routines' },
  { section: 'games', folder: 'pirate-game',     icon: '🏴‍☠️', name: 'Pirate Game',     tag: 'Review' },
];
