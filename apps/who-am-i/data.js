// Characters for Who Am I? — used by index.html and print.html.
// Each character has one clue per time of day. Edit freely; both pages update.
//
// Pictures: our own style-A pictures, never emoji. A picture is either a path into the bank (it exists already)
// or a bare name: a new picture for this app only, in images/characters/NAME.png (transparent, full-length)
// or images/actions/NAME.jpg (square, white). Prompts: "Who Am I?" sheets in docs/picture-prompts.html.
// A new picture is used only once its name is in DRAWN (add it after cutting the file), so until then the app
// shows the words alone and asks the server for nothing that is not there.
const DRAWN = [
  // 'characters/astronaut', 'actions/sleep', …
];

const BANK = '../../bank/images/';
const TIMES = [
  { id: 'morning',   pic: BANK + 'unit-08/in-the-morning.jpg',   label: 'In the morning',   phrase: 'in the morning' },
  { id: 'afternoon', pic: BANK + 'unit-08/in-the-afternoon.jpg', label: 'In the afternoon', phrase: 'in the afternoon' },
  { id: 'evening',   pic: BANK + 'unit-08/in-the-evening.jpg',   label: 'In the evening',   phrase: 'in the evening' },
  { id: 'night',     pic: BANK + 'unit-08/at-night.jpg',         label: 'At night',         phrase: 'at night' },
];

// what each clue shows: a bank picture, or the name of a new one (images/actions/NAME.jpg)
const ACTIONS = {
  'go to school':       BANK + 'unit-08/go-to-school.jpg',
  'have breakfast':     BANK + 'unit-08/have-breakfast.jpg',
  'have dinner':        BANK + 'unit-08/have-dinner.jpg',
  'go to bed':          BANK + 'unit-08/go-to-bed.jpg',
  'get up':             BANK + 'unit-08/get-up.jpg',
  'go home':            '../unit-10-talk/images/activities/go-home.jpg',
  'go to the hospital': BANK + 'unit-09/hospital.jpg',
  'play with a ball':   '../unit-10-talk/images/activities/football.jpg',
  'sleep':              'sleep',
  'fly':                'fly',
  'go to the Moon':     'go-to-the-moon',
  'look at the stars':  'look-at-the-stars',
  'go to work':         'go-to-work',
  'play':               'play',
  'catch mice':         'catch-mice',
  'say “BOO!”':         'say-boo',
  'make bread':         'make-bread',
  'teach English':      'teach-english',
  'check notebooks':    'check-notebooks',
  'help sick people':   'help-sick-people',
  'feed the chickens':  'feed-the-chickens',
  'pick corn':          'pick-corn',
  'milk the cow':       'milk-the-cow',
  'go for a walk':      'go-for-a-walk',
  'eat a bone':         'eat-a-bone',
  'watch the house':    'watch-the-house',
  'fly over the city':  'fly-over-the-city',
  'help people':        'help-people',
  'catch bad guys':     'catch-bad-guys',
  'drink milk':         'drink-milk',
  'have a bath':        'have-a-bath',
  'cry':                'cry',
  'wake everyone up':   'wake-everyone-up',
  'eat seeds':          'eat-seeds',
  'go to the sea':      'go-to-the-sea',
  'catch fish':         'catch-fish',
  'cook fish':          'cook-fish',
};

const CHARACTERS = [
  { name: 'Schoolboy', pic: BANK + 'cast/sam.png', clues: {
      morning: 'go to school', afternoon: 'go home', evening: 'have dinner', night: 'go to bed' } },
  { name: 'Vampire', pic: 'vampire', clues: {
      morning: 'go to bed', afternoon: 'sleep', evening: 'have breakfast', night: 'fly' } },
  { name: 'Astronaut', pic: 'astronaut', clues: {
      morning: 'have breakfast', afternoon: 'go to the Moon', evening: 'have dinner', night: 'look at the stars' } },
  { name: 'Night Guard', pic: 'night-guard', clues: {
      morning: 'go home', afternoon: 'go to bed', evening: 'have breakfast', night: 'go to work' } },
  { name: 'Cat', pic: BANK + 'cast/cat.png', clues: {
      morning: 'have breakfast', afternoon: 'sleep', evening: 'play', night: 'catch mice' } },
  { name: 'Owl', pic: 'owl', clues: {
      morning: 'go to bed', afternoon: 'sleep', evening: 'get up', night: 'catch mice' } },
  { name: 'Ghost', pic: 'ghost', clues: {
      morning: 'go to bed', afternoon: 'sleep', evening: 'get up', night: 'say “BOO!”' } },
  { name: 'Baker', pic: 'baker', clues: {
      morning: 'make bread', afternoon: 'go home', evening: 'go to bed', night: 'get up' } },
  { name: 'Teacher', pic: BANK + 'unit-09/teacher.jpg', clues: {
      morning: 'go to school', afternoon: 'teach English', evening: 'check notebooks', night: 'go to bed' } },
  { name: 'Doctor', pic: BANK + 'unit-09/doctor.jpg', clues: {
      morning: 'go to the hospital', afternoon: 'help sick people', evening: 'go home', night: 'go to bed' } },
  { name: 'Farmer', pic: BANK + 'unit-09/farmer.jpg', clues: {
      morning: 'feed the chickens', afternoon: 'pick corn', evening: 'milk the cow', night: 'go to bed' } },
  { name: 'Dog', pic: BANK + 'cast/dog.png', clues: {
      morning: 'go for a walk', afternoon: 'eat a bone', evening: 'play with a ball', night: 'watch the house' } },
  { name: 'Superhero', pic: 'superhero', clues: {
      morning: 'have breakfast', afternoon: 'fly over the city', evening: 'help people', night: 'catch bad guys' } },
  { name: 'Baby', pic: 'baby', clues: {
      morning: 'drink milk', afternoon: 'sleep', evening: 'have a bath', night: 'cry' } },
  { name: 'Rooster', pic: 'rooster', clues: {
      morning: 'wake everyone up', afternoon: 'eat seeds', evening: 'go to bed', night: 'sleep' } },
  { name: 'Fisherman', pic: 'fisherman', clues: {
      morning: 'go to the sea', afternoon: 'catch fish', evening: 'cook fish', night: 'go to bed' } },
];

// the address of a picture, or '' while a new one is not drawn yet
function picSrc(kind, p) {
  if (!p) return '';
  if (p.includes('/')) return p;
  if (!DRAWN.includes(`${kind}/${p}`)) return '';
  return `images/${kind}/${p}.${kind === 'characters' ? 'png' : 'jpg'}`;
}
const characterPic = ch => picSrc('characters', ch.pic);
const actionPic = verb => picSrc('actions', ACTIONS[verb]);
// a picture that fails to load (a file deleted or renamed) is hidden; its words stay
function picTag(src, cls = '') {
  return src ? `<img class="${cls}" src="${src}" alt="" onerror="this.remove()">` : '';
}
