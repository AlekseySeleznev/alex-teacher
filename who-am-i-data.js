// Characters for Who Am I? — used by who-am-i.html and who-am-i-print.html.
// Each character has one clue per time of day. Edit freely; both pages update.
const TIMES = [
  { id: 'morning',   ic: '🌅', label: 'In the morning',   phrase: 'in the morning' },
  { id: 'afternoon', ic: '☀️', label: 'In the afternoon', phrase: 'in the afternoon' },
  { id: 'evening',   ic: '🌆', label: 'In the evening',   phrase: 'in the evening' },
  { id: 'night',     ic: '🌙', label: 'At night',         phrase: 'at night' },
];
const CHARACTERS = [
  { name: 'Schoolboy', emoji: '👦', clues: {
      morning:   ['🏫', 'go to school'],
      afternoon: ['🏠', 'go home'],
      evening:   ['🍽️', 'have dinner'],
      night:     ['🛏️', 'go to bed'] } },
  { name: 'Vampire', emoji: '🧛', clues: {
      morning:   ['🛏️', 'go to bed'],
      afternoon: ['😴', 'sleep'],
      evening:   ['🥣', 'have breakfast'],
      night:     ['🦇', 'fly'] } },
  { name: 'Astronaut', emoji: '👩‍🚀', clues: {
      morning:   ['🥣', 'have breakfast'],
      afternoon: ['🚀', 'go to the Moon'],
      evening:   ['🍽️', 'have dinner'],
      night:     ['⭐', 'look at the stars'] } },
  { name: 'Night Guard', emoji: '💂', clues: {
      morning:   ['🏠', 'go home'],
      afternoon: ['🛏️', 'go to bed'],
      evening:   ['🥣', 'have breakfast'],
      night:     ['🔦', 'go to work'] } },
  { name: 'Cat', emoji: '🐱', clues: {
      morning:   ['🐟', 'have breakfast'],
      afternoon: ['😴', 'sleep'],
      evening:   ['🧶', 'play'],
      night:     ['🐭', 'catch mice'] } },
  { name: 'Owl', emoji: '🦉', clues: {
      morning:   ['🛏️', 'go to bed'],
      afternoon: ['😴', 'sleep'],
      evening:   ['⏰', 'get up'],
      night:     ['🐭', 'catch mice'] } },
  { name: 'Ghost', emoji: '👻', clues: {
      morning:   ['🛏️', 'go to bed'],
      afternoon: ['😴', 'sleep'],
      evening:   ['⏰', 'get up'],
      night:     ['😱', 'say “BOO!”'] } },
  { name: 'Baker', emoji: '👨‍🍳', clues: {
      morning:   ['🍞', 'make bread'],
      afternoon: ['🏠', 'go home'],
      evening:   ['🛏️', 'go to bed'],
      night:     ['⏰', 'get up'] } },
  { name: 'Teacher', emoji: '👩‍🏫', clues: {
      morning:   ['🏫', 'go to school'],
      afternoon: ['📚', 'teach English'],
      evening:   ['📝', 'check notebooks'],
      night:     ['🛏️', 'go to bed'] } },
  { name: 'Doctor', emoji: '👩‍⚕️', clues: {
      morning:   ['🏥', 'go to the hospital'],
      afternoon: ['🤒', 'help sick people'],
      evening:   ['🏠', 'go home'],
      night:     ['🛏️', 'go to bed'] } },
  { name: 'Farmer', emoji: '🧑‍🌾', clues: {
      morning:   ['🐔', 'feed the chickens'],
      afternoon: ['🌽', 'pick corn'],
      evening:   ['🐄', 'milk the cow'],
      night:     ['🛏️', 'go to bed'] } },
  { name: 'Dog', emoji: '🐶', clues: {
      morning:   ['🦮', 'go for a walk'],
      afternoon: ['🦴', 'eat a bone'],
      evening:   ['⚽', 'play with a ball'],
      night:     ['🏠', 'watch the house'] } },
  { name: 'Superhero', emoji: '🦸', clues: {
      morning:   ['🥣', 'have breakfast'],
      afternoon: ['💨', 'fly over the city'],
      evening:   ['🤝', 'help people'],
      night:     ['🦹', 'catch bad guys'] } },
  { name: 'Baby', emoji: '👶', clues: {
      morning:   ['🍼', 'drink milk'],
      afternoon: ['😴', 'sleep'],
      evening:   ['🛁', 'have a bath'],
      night:     ['😭', 'cry'] } },
  { name: 'Rooster', emoji: '🐓', clues: {
      morning:   ['📢', 'wake everyone up'],
      afternoon: ['🌾', 'eat seeds'],
      evening:   ['🛏️', 'go to bed'],
      night:     ['😴', 'sleep'] } },
  { name: 'Fisherman', emoji: '🎣', clues: {
      morning:   ['⛵', 'go to the sea'],
      afternoon: ['🐟', 'catch fish'],
      evening:   ['🍳', 'cook fish'],
      night:     ['🛏️', 'go to bed'] } },
];
