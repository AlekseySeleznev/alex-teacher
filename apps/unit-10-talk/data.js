// Words and the three pair dialogues of Unit 10 (Family and Friends 2, Weather).
// our drawn icons (shared/icons/) and acting cues (images/cues/) in place of emoji
const CUES = {
  'Look outside!': 'look', 'Thumbs up!': 'thumbs-up', 'Hands on your head!': 'hands-on-head',
  'Hold your microphone!': 'microphone', 'Show the weather!': 'show-weather', 'Think…': 'think',
  'Shake your head!': 'shake-head', 'Nod your head!': 'nod', 'Wave goodbye!': 'wave', 'Open the door!': 'open-door',
  'Put it on!': 'put-on', 'Take it off!': 'take-off', 'Shiver!': 'shiver', 'Catch the snow!': 'catch-snow',
  'Look at the sun!': 'look-at-sun',
  'Walk home!': 'walk-home', 'Run home!': 'run-home', 'Catch the hat!': 'catch-hat',
  'Hands over your head!': 'rain', 'Hold your hat!': 'hold-hat', 'Fan yourself!': 'fan',
};
// a cue without a picture yet keeps its emoji
const cueHtml = ([emoji, text]) => (CUES[text] ? `<img class="cue" src="images/cues/${CUES[text]}.png" alt="">` : `<i>${emoji}</i>`);
//
// A dialogue is a list of steps, and one press of the wheel button shows the next step.
// In a line, who is 0 (the student who starts), 1 (the partner) or 'both' (together).
// ___ is a gap: the child fills it aloud, helped by the picture and its name.
// Uses draw, shuffle from index.html; the dialogues also use practice.js and copy.js when a pair starts.

const WEATHER = {
  raining: { emoji: '☔', act: 'Hands over your head!' },
  windy:   { emoji: '🌬️', act: 'Hold your hat!' },
  hot:     { emoji: '🥵', act: 'Fan yourself!' },
  cold:    { emoji: '🥶', act: 'Shiver!' },
  snowing: { emoji: '❄️', act: 'Catch the snow!' },
  sunny:   { emoji: '😎', act: 'Look at the sun!' },
};

const ACTIVITIES = {
  'kite': 'fly a kite', 'snowman': 'make a snowman', 'coats': 'wear coats', 'go-outside': 'go outside',
  'ice-skating': 'go ice skating', 'swimming': 'go swimming', 'go-home': 'go home', 'read-book': 'read a book',
};

const THINGS = { 'sun-hat': 'a sun hat', 'umbrella': 'an umbrella', 'my-hat': 'my hat' };

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// pictures on cards
const weatherCard = (id, extra = {}) => ({ group: 'weather', id, label: id, ...extra });
const activityCard = (id, extra = {}) => ({ group: 'activities', id, label: ACTIVITIES[id], ...extra });
const thingCard = (id, extra = {}) => ({ group: 'things', id, label: THINGS[id], ...extra });

const line = (who, text, tone = '') => ({ who, text, tone });

// ── THE DIALOGUES ──────────────────────────────────────────────
// Each dialogue keeps its idea and its steps, but deal() picks new weather, activities, clothes and some
// of the words every time, from the same rules as the exercises (CAN_RULES, WEAR_THINGS). Only pictures
// that have loaded are used. These run when a pair starts, so practice.js and copy.js are there by then.
// deal() is what chance decides for one talk; steps(deal) is what the screen shows, in order.

// one of the list, or of the fallback when nothing in the list has a picture
const anyOf = (list, fallback) => pickOne(list.length ? list : fallback);
const putOnFor = w => toPut(w).filter(n => n !== 'hat');

// ── 1. OH NO, THE WEATHER! ─────────────────────────────────────
// weather that would spoil the plan too much to be funny
const CLASH = { hot: ['cold', 'snowing'], cold: ['hot'], snowing: ['hot'] };

// what can happen after the surprise; each returns null when it does not fit
const REACTION_KINDS = {
  umbrella: () => ({ lines: [line(1, 'I haven’t got my umbrella!'), line(0, 'Let’s go home.')],
                     cards: [thingCard('umbrella'), activityCard('go-home')], act: ['🏃', 'Run home!'] }),
  hat:      () => ({ lines: [line(1, 'My hat!'), line(0, 'Catch it!')],
                     cards: [thingCard('my-hat')], act: ['🧢', 'Catch the hat!'] }),
  putOn(w) {
    const t = pickOne(putOnFor(w));
    return t && { lines: [line(1, `Put on your ${t}.`), line(0, 'OK.')],
                  cards: [wearCard(t, { mark: 'yes' })], act: ['🧥', 'Put it on!'] };
  },
  dontPut(w) {
    const t = pickOne(notToPut(w));
    return t && { lines: [line(1, `Don’t put on your ${t}. It’s ${w}.`), line(0, 'OK.')],
                  cards: [wearCard(t, { mark: 'no' })], act: ['🙅', 'Take it off!'] };
  },
  goHome(w) {
    const id = pickOne(canDo(w).filter(id => !outdoor(id)));
    return id && { lines: [line(1, 'Let’s go home.'), line(0, `OK. Let’s ${act(id)}.`)],
                   cards: [activityCard('go-home'), doing(id)], act: ['🏠', 'Walk home!'] };
  },
  letsGo(w, plan) {
    const id = pickOne(canDo(w).filter(id => outdoor(id) && id !== plan));
    return id && { lines: [line(1, `Let’s ${act(id)}!`), line(0, 'Great idea!')],
                   cards: [doing(id)], act: ['👍', 'Thumbs up!'] };
  },
};
const REACTIONS = {
  raining: ['umbrella', 'putOn', 'goHome'],
  windy:   ['hat', 'putOn', 'letsGo'],
  cold:    ['putOn', 'goHome', 'letsGo'],
  hot:     ['dontPut', 'putOn', 'letsGo'],
  snowing: ['letsGo', 'putOn'],
  sunny:   ['putOn', 'letsGo'],
};
function reactTo(w, plan) {
  for (const kind of shuffle(REACTIONS[w])) {
    const made = REACTION_KINDS[kind](w, plan);
    if (made) return made;
  }
  return REACTION_KINDS.hat();
}

// ── 2. TV WEATHER ──────────────────────────────────────────────
// "Can we ...?": clearly possible, and clearly not possible, in each weather (added to CAN_RULES)
const TV_YES = {
  raining: ['read-book'], windy: ['kite'], hot: ['swimming'], cold: ['ice-skating'],
  snowing: ['snowman', 'ice-skating'], sunny: ['go-outside'],
};
const TV_NO = {
  raining: ['kite', 'snowman', 'go-outside'], windy: ['snowman', 'swimming'], hot: ['snowman', 'ice-skating'],
  cold: ['swimming'], snowing: ['swimming', 'kite'], sunny: ['snowman', 'ice-skating'],
};
const both = (a, b) => [...new Set([...a, ...b])];

const TALKS = {
  surprise: {
    name: 'Oh no, the weather!',
    picture: { group: 'weather', id: 'raining' },
    deal() {
      const firsts = Object.keys(WEATHER).filter(w => canDo(w).some(outdoor));
      const first = draw('first-weather', firsts.length ? firsts : ['sunny', 'windy', 'snowing']);
      const plan = anyOf(canDo(first).filter(outdoor), ['go-outside']);
      const second = pickOne(Object.keys(WEATHER).filter(w => w !== first && !(CLASH[first] || []).includes(w)));
      return {
        first: sky(first), second: sky(second), plan,
        ask: pickOne(['What’s the weather like today?', 'What’s the weather like?', 'Look! What’s the weather like?']),
        agree: pickOne(['Great idea!', 'OK!', 'Yes, let’s go!']),
        react: reactTo(second, plan),
      };
    },
    steps: d => [
      { say: [line(0, d.ask), line(1, 'It’s ___.')],
        cards: [d.first], act: ['👀', 'Look outside!'] },
      { say: [line(0, 'Let’s ___!'), line(1, d.agree)],
        cards: [doing(d.plan)], act: ['👍', 'Thumbs up!'] },
      { say: [line('both', 'Oh no! Now it’s ___!')],
        cards: [d.second], act: ['🙆', 'Hands on your head!'], surprise: true },
      { say: d.react.lines, cards: d.react.cards, act: d.react.act },
    ],
  },

  tv: {
    name: 'TV Weather',
    picture: { group: 'weather', id: 'sunny' },
    deal() {
      const weather = draw('tv-weather', Object.keys(WEATHER));
      const ok = id => ready(doing(id));
      return {
        weather, sky: sky(weather),
        days: shuffle(DAYS).slice(0, 3).sort((a, b) => DAYS.indexOf(a) - DAYS.indexOf(b)),
        // asked first, so every pair says "No, you can't"
        no: anyOf(both(cannotDo(weather), TV_NO[weather].filter(ok)), TV_NO[weather]),
        yes: anyOf(both(canDo(weather), TV_YES[weather].filter(ok)), TV_YES[weather]),
        hello: pickOne(['Hello! This is the weather.', 'Good morning! This is the weather.', 'Hello, everyone! This is the weather.']),
        bye: pickOne([['Thank you!', 'Goodbye!'], ['Thanks!', 'Bye!'], ['Thank you!', 'Bye-bye!']]),
      };
    },
    steps(d) {
      const now = d.sky;
      const refuse = line(0, `No, you can’t. It’s ___.`, 'bad');
      return [
        { say: [line(0, d.hello), line(1, 'What’s the weather like on ___?')],
          cards: d.days.map(day => ({ day })), act: ['🎤', 'Hold your microphone!'] },
        { say: [line(0, 'It’s ___.')], cards: [now], tv: true, act: ['📺', 'Show the weather!'] },
        { say: [line(1, 'Can we ___?')], cards: [now, doing(d.no)], act: ['🤔', 'Think…'] },
        { say: [line(1, 'Can we ___?'), refuse], cards: [now, doing(d.no, { mark: 'no' })], act: ['🙅', 'Shake your head!'] },
        { say: [line(1, 'Can we ___?')], cards: [now, doing(d.yes)], act: ['🤔', 'Think…'] },
        { say: [line(1, 'Can we ___?'), line(0, 'Yes, you can.', 'good')],
          cards: [now, doing(d.yes, { mark: 'yes' })], act: ['🙂', 'Nod your head!'] },
        { say: [line(1, d.bye[0]), line(0, d.bye[1])], cards: [now], tv: true, act: ['👋', 'Wave goodbye!'] },
      ];
    },
  },

  wear: {
    name: 'Put on your coat!',
    picture: { group: 'activities', id: 'coats' },
    deal() {
      const fits = Object.keys(WEATHER).filter(w => putOnFor(w).length && notToPut(w).length);
      const weather = draw('wear-weather', fits.length ? fits : ['hot', 'sunny', 'cold', 'snowing']);
      const warm = weather === 'hot' || weather === 'sunny';
      return {
        weather, sky: sky(weather),
        wrong: anyOf(notToPut(weather), [warm ? 'coat' : 'sun hat']),
        right: anyOf(putOnFor(weather), [warm ? 'sun hat' : 'coat']),
        ask: pickOne([['Can I go outside, please?', 'What’s the weather like?'],
                      ['Mum, can I go outside?', 'What’s the weather like?'],
                      ['Can I go outside, please?', 'Look outside. What’s the weather like?']]),
        bye: pickOne([['OK. Bye-bye!', 'Bye!'], ['OK. Thanks, Mum!', 'Bye!'], ['OK. Goodbye!', 'Goodbye!']]),
      };
    },
    steps(d) {
      return [
        { say: [line(0, d.ask[0]), line(1, d.ask[1])],
          cards: [activityCard('go-outside')], act: ['🚪', 'Open the door!'] },
        { say: [line(0, 'It’s ___.')], cards: [d.sky], act: [WEATHER[d.weather].emoji, WEATHER[d.weather].act] },
        { say: [line(1, 'Don’t put on your ___.', 'bad')], cards: [wearCard(d.wrong, { mark: 'no' })], act: ['🙅', 'Shake your head!'] },
        { say: [line(1, 'Put on your ___.', 'good')], cards: [wearCard(d.right, { mark: 'yes' })], act: ['🧥', 'Put it on!'] },
        { say: [line(0, d.bye[0]), line(1, d.bye[1])], cards: [activityCard('go-outside')], act: ['👋', 'Wave goodbye!'] },
      ];
    },
  },
};

// ── PRACTICE (exercises on the board, practice.js) ─────────────
// A card whose picture is not there yet is left out of the game, so a new picture file joins by itself.
// Pictures made for the exercises (sheets in _sources/unit-10/, prompts in docs/picture-prompts.html):
//   images/clothes/  raincoat, shorts, sun-cream, t-shirt, jumper, sunglasses, woolly-hat
//   images/things/   open-window, close-door
//   images/activities/  football, bike, beach, picnic, watch-tv, play-game
//   images/weather/  raining-2 … sunny-2: a second picture for each weather, shown at random
const BANK = '../../bank/images/';

// activities that only the exercises use
const MORE_ACTIVITIES = {
  'football': 'play football', 'bike': 'ride a bike', 'beach': 'go to the beach',
  'picnic': 'have a picnic', 'watch-tv': 'watch TV', 'play-game': 'play a game',
};
const doing = (id, extra = {}) => ({ group: 'activities', id, label: ACTIVITIES[id] || MORE_ACTIVITIES[id], ...extra });
const thing = (group, id, label, extra = {}) => ({ group, id, label, ...extra });
const yes = { mark: 'yes' }, no = { mark: 'no' };

// Clothes: in which weather to put them on, and in which not.
const WEAR_THINGS = {
  'coat':       { card: thing('clothes', 'coat', 'coat'),             put: ['cold', 'snowing'], dont: ['hot', 'sunny'] },
  'sun hat':    { card: thingCard('sun-hat', { label: 'sun hat' }), put: ['hot', 'sunny'], dont: ['cold', 'snowing'] },
  'scarf':      { card: { src: BANK + 'unit-11/scarf.jpg', label: 'scarf' },  put: ['cold', 'snowing', 'windy'], dont: ['hot', 'sunny'] },
  'gloves':     { card: { src: BANK + 'unit-11/gloves.jpg', label: 'gloves' }, put: ['cold', 'snowing'], dont: ['hot', 'sunny'] },
  'boots':      { card: { src: BANK + 'unit-11/boots.jpg', label: 'boots' },  put: ['snowing', 'raining'], dont: ['hot', 'sunny'] },
  'raincoat':   { card: thing('clothes', 'raincoat', 'raincoat'),     put: ['raining'], dont: ['hot', 'sunny'] },
  'shorts':     { card: thing('clothes', 'shorts', 'shorts'),         put: ['hot', 'sunny'], dont: ['cold', 'snowing'] },
  'sun cream':  { card: thing('clothes', 'sun-cream', 'sun cream'),   put: ['hot', 'sunny'], dont: ['cold', 'snowing', 'raining'] },
  'T-shirt':    { card: thing('clothes', 't-shirt', 'T-shirt'),       put: ['hot', 'sunny'], dont: ['cold', 'snowing'] },
  'jumper':     { card: thing('clothes', 'jumper', 'jumper'),         put: ['cold', 'snowing', 'windy'], dont: ['hot'] },
  'sunglasses': { card: thing('clothes', 'sunglasses', 'sunglasses'), put: ['sunny', 'hot'], dont: ['raining', 'snowing'] },
  'woolly hat': { card: thing('clothes', 'woolly-hat', 'woolly hat'), put: ['cold', 'snowing', 'windy'], dont: ['hot', 'sunny'] },
};
// "It's windy. Put on your hat." (the book): the woolly hat picture, not 'my-hat', the cap blowing away,
// which belongs to "My hat! Catch it!" and would say the opposite
WEAR_THINGS.hat = { card: thing('clothes', 'woolly-hat', 'hat'), put: ['windy'], dont: [] };
const wearCard = (name, extra = {}) => ({ ...WEAR_THINGS[name].card, ...extra });

// Can we …? Yes in some weather, no in other weather.
const CAN_RULES = {
  'swimming':    { yes: ['hot', 'sunny'], no: ['cold', 'snowing', 'raining'] },
  'ice-skating': { yes: ['cold', 'snowing'], no: ['hot', 'sunny'] },
  'snowman':     { yes: ['snowing'], no: ['hot', 'sunny', 'raining'] },
  'kite':        { yes: ['windy'], no: ['raining', 'snowing'] },
  'go-outside':  { yes: ['sunny'], no: ['raining'] },
  'read-book':   { yes: ['raining', 'cold', 'snowing'], no: [] },
  'football':    { yes: ['sunny'], no: ['raining', 'snowing'] },
  'bike':        { yes: ['sunny'], no: ['raining', 'snowing'] },
  'beach':       { yes: ['hot', 'sunny'], no: ['cold', 'snowing', 'raining'] },
  'picnic':      { yes: ['sunny'], no: ['raining', 'windy', 'snowing'] },
  'watch-tv':    { yes: ['raining', 'cold'], no: [] },
  'play-game':   { yes: ['raining', 'snowing'], no: [] },
};

// Order the words. The words are split at spaces, so . ? , ! stand apart and become tiles too.
const ORDER_SENTENCES = [
  // weather
  { text: 'What’s the weather like ?', card: weatherCard('windy') },
  { text: 'What’s the weather like today ?', card: weatherCard('sunny') },
  { text: 'What’s the weather like on Monday ?', card: weatherCard('raining') },
  { text: 'It’s cold today .', card: weatherCard('cold') },
  { text: 'It’s raining again .', card: weatherCard('raining') },
  { text: 'It’s very hot today .', card: weatherCard('hot') },
  { text: 'It’s windy and cold .', card: weatherCard('windy') },
  { text: 'It’s sunny on Saturday .', card: weatherCard('sunny') },
  { text: 'Look ! It’s snowing .', card: weatherCard('snowing') },
  { text: 'Oh no ! It’s raining .', card: weatherCard('raining') },
  { text: 'Is it snowing ?', card: weatherCard('snowing') },
  // clothes
  { text: 'Put on your coat .', card: wearCard('coat', yes) },
  { text: 'Don’t put on your coat .', card: wearCard('coat', no) },
  { text: 'Put on your sun hat .', card: wearCard('sun hat', yes) },
  { text: 'Put on your scarf .', card: wearCard('scarf', yes) },
  { text: 'Put on your gloves .', card: wearCard('gloves', yes) },
  { text: 'Don’t put on your boots .', card: wearCard('boots', no) },
  { text: 'Put on your raincoat .', card: wearCard('raincoat', yes) },
  { text: 'Don’t put on your shorts .', card: wearCard('shorts', no) },
  { text: 'Put on your sun cream .', card: wearCard('sun cream', yes) },
  { text: 'Put on your sunglasses .', card: wearCard('sunglasses', yes) },
  { text: 'Don’t put on your jumper .', card: wearCard('jumper', no) },
  // let's, can we
  { text: 'Let’s make a snowman .', card: doing('snowman') },
  { text: 'Let’s fly a kite .', card: doing('kite') },
  { text: 'Let’s go swimming .', card: doing('swimming') },
  { text: 'Let’s go ice skating .', card: doing('ice-skating') },
  { text: 'Let’s read a book .', card: doing('read-book') },
  { text: 'Let’s play football .', card: doing('football') },
  { text: 'Let’s go to the beach .', card: doing('beach') },
  { text: 'Can we go swimming ?', card: doing('swimming') },
  { text: 'Can we make a snowman ?', card: doing('snowman') },
  { text: 'Can we go outside ?', card: doing('go-outside') },
  { text: 'Can we ride a bike ?', card: doing('bike') },
  { text: 'Can we have a picnic ?', card: doing('picnic') },
  { text: 'Yes , you can .', card: doing('kite', yes) },
  { text: 'No , you can’t .', card: doing('swimming', no) },
  // things
  { text: 'I haven’t got my umbrella .', card: thingCard('umbrella') },
  { text: 'I’ve got my umbrella .', card: thingCard('umbrella') },
  { text: 'Where’s my hat ?', card: thingCard('my-hat') },
  { text: 'Open the window .', card: thing('things', 'open-window', 'window') },
  { text: 'Don’t open the window .', card: thing('things', 'open-window', 'window', no) },
  { text: 'Close the door .', card: thing('things', 'close-door', 'door') },
  { text: 'Don’t close the door .', card: thing('things', 'close-door', 'door', no) },
];

// ── BOOK ROUNDS: always the same, in this order ────────────────
// Order the words and Put on / Don't put on follow the Unit 10 workbook page (exercises 1 and 2).
// The book has no exercise like the other two, so their book rounds use only the unit's own words.
const BOOK_ORDER = [
  { text: 'What’s the weather like ?', card: weatherCard('sunny') },
  { text: 'Put on your sun hats .', card: wearCard('sun hat', yes) },
  { text: 'Don’t put on your coat .', card: wearCard('coat', no) },
  { text: 'We haven’t got our umbrellas .', card: thingCard('umbrella') },
  { text: 'Don’t close the window .', card: thing('things', 'open-window', 'window') },
  { text: 'Open the door .', card: thing('things', 'close-door', 'door') },
];
const BOOK_WEAR = [
  { name: 'coat', w: 'cold', put: true },
  { name: 'hat', w: 'windy', put: true },
  { name: 'raincoat', w: 'raining', put: true },
  { name: 'sun cream', w: 'sunny', put: true },
  { name: 'shorts', w: 'snowing', put: false },
  { name: 'coat', w: 'hot', put: false },
];
const BOOK_WEATHER = ['raining', 'windy', 'hot', 'cold', 'snowing', 'sunny'];
const BOOK_CAN = [
  { id: 'kite', w: 'windy', yes: true },
  { id: 'go-outside', w: 'raining', yes: false },
  { id: 'snowman', w: 'snowing', yes: true },
  { id: 'ice-skating', w: 'hot', yes: false },
  { id: 'ice-skating', w: 'cold', yes: true },
  { id: 'kite', w: 'snowing', yes: false },
];
