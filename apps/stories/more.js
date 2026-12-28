// More to do with the stories of data.js. Load after stage.js.
//
//   stand    Last one standing: six words of the story, [the word as it is said, its picture (left out: the same name)].
//            A child chooses a word and stands up; when the word is said for the first time, the child sits down.
//   whoosh   Whoosh!: for each of the six pictures the parts the children play, people AND things. "3 books" = three children are books.
//            Together about as many as one class, so everybody comes to the board once or twice.
//   change   Change one thing: old [name, picture], and two or three new ones:
//              name, pic   what the class chooses
//              words       { old words: new words } in the lines of the story, all at once
//              swap        { thing on the stage: [new thing, how much bigger or smaller, how many] }
//              frames      { 5: { drop: […], add: […], bg } }  picture 5 is put together in another way
//              who         { old speaker: new speaker }
//            Unit 10 has none: there the weather is the story.
// After a change run _sources/voice/record-stories-more.py: George says the new lines too.

Object.assign(CAST, {
  grandpa: { name: 'Grandpa', src: C + 'family/grandpa.png', head: [145, 36, 0] },
  miss:    { name: 'The teacher', src: 'apps/who-am-i/images/characters/teacher.png', head: [150, 8, 1] },
  frog:    { name: 'Little Frog', src: B + 'surprises/frog.png', head: [118, 60, 30] },
  rabbit:  { name: 'Little Rabbit', src: B + 'pets/rabbit.png', head: [150, 100, 10] },
  hamster: { name: 'Little Hamster', src: B + 'pets/hamster.png', head: [118, 50, 20] },
});
Object.assign(PICS, { frog: B + 'surprises/frog.png', rabbit: B + 'pets/rabbit.png', hamster: B + 'pets/hamster.png', kite: B + 'surprises/kite.png', tennis: B + 'unit-03/things/tennis.webp',
  basketball: 'apps/heal-the-planet/images/ball.png', goal: B + 'unit-05/sports-field.webp', teacher: 'apps/who-am-i/images/characters/teacher.png' });

const at = (...items) => items;      // only to make the lists below easier to read
const MORE = {
  1: {
    stand: [['drawers'], ['books', 'book'], ['pencils', 'pencil'], ['cupboard'], ['Robot', 'robot/robot'], ['pictures', 'picture']],
    whoosh: ['Sam, Alice, the table, the pencil case, the board', 'Sam, Alice, 2 the drawers, the table', 'Sam, Alice, 3 books, 2 pencils', 'Sam, Alice, 2 the cupboard, 3 pencils', 'Sam, Alice, Robot, 2 the cupboard, the pencil case', 'Sam, Alice, Robot, 2 pictures'],
    change: { old: ['pencil case', 'pencil case'], to: [
      { name: 'ball', pic: 'football', words: { 'pencil case': 'ball' }, swap: { 'pencil case': ['football', 1] } },
      { name: 'kite', pic: 'kite', words: { 'pencil case': 'kite' }, swap: { 'pencil case': ['kite', 1.7] } },
      { name: 'apple', pic: 'apple', words: { 'pencil case': 'apple' }, swap: { 'pencil case': ['apple', .95] } },
    ] },
  },
  2: {
    stand: [['hungry', 'sam/hungry'], ['scared'], ['monster', 'shadow'], ['brave'], ['cold'], ['happy', 'sam/happy']],
    whoosh: ['Sam, Alice, 2 the sofa, the window', 'Sam, Alice, 2 the door', 'Sam, Alice, 3 the monster, the window', 'Sam, Alice, 2 the door', 'Sam, Alice, Biscuit, Pepper, 2 the door', 'Sam, Alice, Biscuit, Pepper, the table'],
    change: { old: ['Biscuit and Pepper', 'dog'], to: [
      { name: 'Grandma and Grandpa', pic: 'family/grandma', words: { 'Biscuit and Pepper': 'Grandma and Grandpa' },
        frames: { 5: { drop: ['dog-wet', 'cat'], add: at(['family/grandma', 104, 5, 72], ['family/grandpa', 125, 4, 76]) }, 6: { drop: ['dog-dry', 'cat'], add: at(['family/grandma', 64, 2, 78], ['family/grandpa', 92, 2, 82]) } } },
      { name: 'Mum and Dad', pic: 'family/mum', words: { 'Biscuit and Pepper': 'Mum and Dad' },
        frames: { 5: { drop: ['dog-wet', 'cat'], add: at(['family/mum', 104, 5, 74], ['family/dad', 125, 4, 79]) }, 6: { drop: ['dog-dry', 'cat'], add: at(['family/mum', 64, 2, 80], ['family/dad', 92, 2, 85]) } } },
      { name: 'a duck and a frog', pic: 'duck', words: { 'Biscuit and Pepper': 'a duck and a frog' },
        frames: { 5: { drop: ['dog-wet', 'cat'], add: at(['duck', 105, 6, 34], ['frog', 126, 5, 24]) }, 6: { drop: ['dog-dry', 'cat'], add: at(['duck', 66, 2, 32], ['frog', 94, 2, 22]) } } },
    ] },
  },
  3: {
    stand: [['bike'], ['crash', 'bang'], ['skate', 'skates'], ['tennis'], ['tree'], ['ball', 'football']],
    whoosh: ['Robot, Sam, Alice, 2 the bike', 'Robot, Sam, Alice, 2 the bike', 'Robot, Sam, Alice, 2 the skates', 'Robot, Sam, Alice, 3 the tree', 'Sam, Alice, 3 the tree, the ball', 'Robot, Sam, Alice, 3 the tree, the ball'],
    change: { old: ['ball', 'football'], to: [
      { name: 'kite', pic: 'kite', words: { ball: 'kite' }, swap: { football: ['kite', 1.8] } },
      { name: 'hat', pic: 'sun hat', words: { ball: 'hat' }, swap: { football: ['sun hat', 1.1] } },
      { name: 'balloon', pic: 'balloon', words: { ball: 'balloon' }, swap: { football: ['balloon', 1.6] } },
    ] },
  },
  4: {
    stand: [['pizza'], ['thirty', 'tag30'], ['salad'], ['hundred', 'tag100'], ['hungry', 'sam/hungry'], ['milkshakes', 'milkshake']],
    whoosh: ['Sam, Alice, 3 sandwiches', 'Alice, Dad, 3 sandwiches', 'Sam, Alice, Mum, 3 sandwiches', 'Sam, Alice, Mum, Dad, 2 sandwiches', 'Alice, the horse, the cow, the goat, 2 sandwiches', 'Grandma, Sam, the horse, the cow, 2 milkshakes'],
    change: { old: ['cheese sandwiches', 'sandwiches'], to: [
      { name: 'cakes', pic: 'cake', words: { 'cheese sandwiches': 'cakes', sandwiches: 'cakes' }, swap: { sandwiches: ['cake', .85, 3], sandwich: ['cake', 1.1] } },
      { name: 'apples', pic: 'apple', words: { 'cheese sandwiches': 'apples', sandwiches: 'apples' }, swap: { sandwiches: ['apple', .62, 5], sandwich: ['apple', 1] } },
    ] },
  },
  5: {
    stand: [['PE', B + 'unit-05/pe.jpg'], ['arm'], ['art', 'art room'], ['music'], ['computer room'], ['family', 'heart']],
    whoosh: ['Robot, Sam, Alice, 2 the school', 'Robot, Sam, Alice, 2 the arm', 'Robot, Sam, Alice, 3 pictures', 'Robot, Sam, Alice, the board', 'Robot, Sam, Alice, 2 the door', 'Robot, Sam, Alice, 3 computers'],
    change: { old: ['music', 'music'], to: [
      { name: 'maths', pic: B + 'unit-05/maths.jpg', words: { music: 'maths', 'Beep! Beep! BEEP!': 'Two and two is five!' }, frames: { 4: { drop: ['notes'], add: at([B + 'unit-05/maths.jpg', 78, 62, 23]) } } },
      { name: 'English', pic: B + 'unit-05/english.jpg', words: { music: 'English', 'Beep! Beep! BEEP!': 'Hello! Goodbye! Hello!' }, frames: { 4: { drop: ['notes'], add: at([B + 'unit-05/english.jpg', 78, 62, 23]) } } },
    ] },
  },
  6: {
    stand: [['music lesson'], ['homework'], ['Dad', 'family/dad'], ['café', 'milkshake'], ['books', 'book'], ['goal']],
    whoosh: ['Sam, Alice, the football', 'Sam, Lily, the football, the book, the table', 'Sam, Dad, the football, 3 the car', 'Sam, Grandma, the football, 2 the table, the TV', 'Sam, Grandma, the football', 'Sam, Alice, Lily, Dad, Grandma, the football, 2 the goal'],
    change: { old: ['football', 'football'], to: [
      { name: 'tennis', pic: 'tennis', words: { football: 'tennis', 'Goal!': 'Hooray!' }, swap: { football: ['tennis', 1.5] }, frames: { 6: { bg: 'playground' } } },
      { name: 'basketball', pic: 'basketball', words: { football: 'basketball', 'Goal!': 'Hooray!' }, swap: { football: ['basketball', 1.1] }, frames: { 6: { bg: 'gym' } } },
    ] },
  },
  7: {
    stand: [['sweets'], ['balloons', 'balloon'], ['cake'], ['Biscuit', 'dog'], ['bed'], ['box']],
    whoosh: ['Pepper, Sam, Alice, 2 the shop', 'Pepper, Sam, Alice, 3 sweets', 'Pepper, Sam, Alice, 3 balloons', 'Pepper, Biscuit, Sam, Alice, the cake', 'Pepper, Sam, Alice, the box, 2 the bed', 'Pepper, Sam, Alice, 2 the box, 2 the bed'],
    change: { old: ['bed', 'bed'], to: [
      { name: 'ball', pic: 'football', words: { bed: 'ball' }, swap: { bed: ['football', .55] } },
      { name: 'hat', pic: 'sun hat', words: { bed: 'hat' }, swap: { bed: ['sun hat', .6] } },
      { name: 'book', pic: 'book', words: { bed: 'book' }, swap: { bed: ['book', .7] } },
    ] },
  },
  8: {
    stand: [['breakfast', 'bowl'], ['Dad', 'family/dad'], ['school'], ['nine', 'clock9'], ['teacher'], ['ten', 'clock10']],
    whoosh: ['Sam, 3 the bed, the clock', 'Sam, Mum, 2 the table, the milk', 'Sam, Dad, 3 the car', 'Sam, 3 the school, the clock', 'Sam, Alice, Biscuit, 2 the school', 'Sam, Alice, Mum, 2 the table, the clock'],
    change: { old: ['eight o’clock', 'clock8'], to: [
      { name: 'six o’clock', pic: 'clock6', words: { eight: 'six', nine: 'seven', ten: 'eight' }, swap: { clock8: ['clock6'], clock9: ['clock7'], clock10: ['clock8'] } },
      { name: 'seven o’clock', pic: 'clock7', words: { eight: 'seven', nine: 'eight', ten: 'nine' }, swap: { clock8: ['clock7'], clock9: ['clock8'], clock10: ['clock9'] } },
      { name: 'nine o’clock', pic: 'clock9', words: { eight: 'nine', nine: 'ten', ten: 'eleven' }, swap: { clock8: ['clock9'], clock9: ['clock10'], clock10: ['clock11'] } },
    ] },
  },
  9: {
    stand: [['doctor'], ['hospital'], ['animal', 'cat'], ['fire station'], ['Dad', 'family/dad'], ['garage']],
    whoosh: ['Robot, the arm, Sam, Alice', 'the doctor, Robot, Sam, 3 the hospital', 'Mum, Robot, Sam, Alice, Pepper', 'the firefighter, Robot, Sam, 2 the fire', 'Robot, Sam, Alice, 3 the garage', 'Dad, Robot, the arm, Sam, Alice'],
    change: { old: ['the firefighter', 'firefighter'], to: [
      { name: 'Grandpa', pic: 'family/grandpa', words: { 'in a fire station': 'on a farm', 'Is Robot hot?': 'Is Robot a cow?' }, who: { firefighter: 'grandpa' }, frames: { 4: { bg: 'farm', drop: ['fire station', 'firefighter'], add: at(['barn', 116, 12, 78], ['family/grandpa', 104, 3, 82]) } } },
      { name: 'Grandma', pic: 'family/grandma', words: { 'fire station': 'café', 'Is Robot hot?': 'Is Robot a cake?' }, who: { firefighter: 'grandma' }, frames: { 4: { bg: 'cafe', drop: ['fire station', 'firefighter'], add: at(['family/grandma', 108, 2, 80], ['cake', 134, 3, 24]) } } },
      { name: 'the teacher', pic: 'teacher', words: { 'fire station': 'school', 'Is Robot hot?': 'Is Robot a boy?' }, who: { firefighter: 'miss' }, frames: { 4: { bg: 'class', drop: ['fire station', 'firefighter'], add: at(['board', 72, 50, 40], ['teacher', 112, 3, 78]) } } },
    ] },
  },
  10: {
    stand: [['sunny', PLACES.sunny.src], ['raincoat'], ['windy', PLACES.windy.src], ['woolly hat'], ['hot', PLACES.hot.src], ['swimming', 'apps/who-works-where/images/activities/swimming.jpg']],
    whoosh: ['Sam, Alice, the sun, 2 trees', 'Sam, Alice, 4 the rain', 'Sam, Alice, 2 the wind, 2 trees', 'Sam, Alice, 4 the snow', 'Sam, Alice, the sun, 2 trees', 'Sam, Alice, 3 the water'],
  },
  11: {
    stand: [['scarf'], ['man', 'mr-long'], ['cake'], ['shoe'], ['Alice', 'alice/alice'], ['Grandma', 'family/grandma']],
    whoosh: ['Dad, Biscuit, the clock, 2 the door', '2 Mr Long, Pepper, 2 the house', '2 Mr Long, Grandma, the cake, the table', '2 Mr Long, Grandma, 2 the table', '2 Mr Long, Grandma, the red shoe, the yellow shoe', 'Sam, Alice, Grandma, 2 cakes, the table'],
    change: { old: ['cake', 'cake'], to: [
      { name: 'milkshake', pic: 'milkshake', words: { cakes: 'milkshakes', cake: 'milkshake' }, swap: { cake: ['milkshake', 1.15] } },
      { name: 'pizza', pic: 'pizza', words: { cakes: 'pizzas', cake: 'pizza' }, swap: { cake: ['pizza', .9] } },
      { name: 'sandwich', pic: 'sandwich', words: { cakes: 'sandwiches', cake: 'sandwich' }, swap: { cake: ['sandwich', .85] } },
    ] },
  },
  12: {
    stand: [['wedding', B + 'unit-12/wedding.jpg'], ['dress', 'choose a dress'], ['car', 'wash the car'], ['hair', 'lily-brush'], ['photos', 'family/paul'], ['Biscuit', 'dog']],
    whoosh: ['Mum, Alice, 2 the cake, the table', 'Alice, Sam, 3 dresses, the table', 'Dad, Alice, 3 the car, the water', 'Lily, Sam, the chair, the window', 'Uncle Paul, Sam, Alice, 2 trees', 'Biscuit, Pepper, 2 the cake, Mum, Alice'],
    change: { old: ['Biscuit and Pepper', 'dog'], to: [
      { name: 'the cow and the horse', pic: 'cow', words: { 'Biscuit and Pepper': 'the cow and the horse' }, frames: { 6: { drop: ['dog', 'cat'], add: at(['cow', 30, 3, 74], ['horse', 122, 3, 78, 'flip']) } } },
      { name: 'Grandma and Grandpa', pic: 'family/grandma', words: { 'Biscuit and Pepper': 'Grandma and Grandpa' }, frames: { 6: { drop: ['dog', 'cat'], add: at(['family/grandma', 34, 3, 82], ['family/grandpa', 118, 3, 86]) } } },
      { name: 'Robot and Little Duck', pic: 'robot/robot', words: { 'Biscuit and Pepper': 'Robot and Little Duck' }, frames: { 6: { drop: ['dog', 'cat'], add: at(['robot/robot', 34, 3, 60], ['duck', 116, 3, 34, 'flip']) } } },
    ] },
  },
  13: {
    stand: [['bigger', 'cow'], ['faster', 'horse-fast'], ['louder', 'goose-loud'], ['apples', 'apple'], ['window'], ['good', 'sam/thumbs-up']],
    whoosh: ['the cow, Little Duck, 2 trees', 'the horse, Little Duck, 3 trees', 'the goose, Little Duck, 2 trees', 'the cow, the horse, the goose, 2 the door, 2 apples', 'Little Duck, the cow, 2 the window', 'Little Duck, the cow, the horse, 2 the door, 3 apples'],
    change: { old: ['Little Duck', 'duck'], to: [
      { name: 'Little Frog', pic: 'frog', words: { 'Little Duck': 'Little Frog' }, who: { duck: 'frog' }, swap: { duck: ['frog', .85] } },
      { name: 'Little Rabbit', pic: 'rabbit', words: { 'Little Duck': 'Little Rabbit' }, who: { duck: 'rabbit' }, swap: { duck: ['rabbit', 1.1] } },
      { name: 'Little Hamster', pic: 'hamster', words: { 'Little Duck': 'Little Hamster' }, who: { duck: 'hamster' }, swap: { duck: ['hamster', .8] } },
    ] },
  },
  14: {
    stand: [['photos', 'photo'], ['wet', 'dog-wet'], ['untidy'], ['cake'], ['Dad', 'family/dad'], ['six', 'tag6']],
    whoosh: ['Grandma, Sam, Alice, 2 photos', 'the boy, Sam, Alice, 3 the rain', 'the boy, Sam, Alice, 2 the bed', 'the boy, Sam, Alice, the cake, 2 the table', 'Dad, Grandma, Sam, Alice, 2 the door', 'Dad, Grandma, Sam, Alice, 2 photos'],
    change: { old: ['cake', 'cake'], to: [
      { name: 'pizza', pic: 'pizza', words: { cake: 'pizza' }, swap: { cake: ['pizza', .9] } },
      { name: 'milkshake', pic: 'milkshake', words: { cake: 'milkshake' }, swap: { cake: ['milkshake', 1.2] } },
      { name: 'salad', pic: 'salad', words: { cake: 'salad' }, swap: { cake: ['salad', .9] } },
    ] },
  },
  15: {
    stand: [['balloons', 'balloon'], ['women'], ['cat'], ['dog'], ['third'], ['surprise', 'present']],
    whoosh: ['Robot, 3 balloons, 2 cakes', 'Robot, the table, the cake, 2 balloons', 'Robot, Pepper, Biscuit, 2 the door', 'Robot, 2 the door', 'Robot, 2 men, 2 women, 3 children', 'Robot, Sam, Alice, 2 balloons'],
    change: { old: ['men, women and children', 'children'], to: [
      { name: 'goats, donkeys and rabbits', pic: 'rabbit', words: { women: 'donkeys', men: 'goats', children: 'rabbits' }, frames: { 5: { drop: ['women', 'men', 'children'], add: at(['donkey', 36, 26, 54], ['donkey', 60, 28, 50], ['goat', 96, 26, 44], ['goat', 120, 28, 40, 'flip'], ['rabbit', 50, 12, 24], ['rabbit', 106, 12, 24, 'flip']) } } },
      { name: 'cows, horses and ducks', pic: 'duck', words: { women: 'horses', men: 'cows', children: 'ducks' }, frames: { 5: { drop: ['women', 'men', 'children'], add: at(['horse', 34, 26, 56], ['horse', 60, 28, 52], ['cow', 98, 26, 52], ['cow', 124, 28, 48, 'flip'], ['duck', 50, 12, 24], ['duck', 106, 12, 24, 'flip']) } } },
    ] },
  },
};

// the parts of picture k: [{ name, count }]
const rolesOf = (unit, k) => MORE[unit].whoosh[k].split(', ').map(r => { const m = r.match(/^(\d) (.+)$/); return m ? { name: m[2], count: Number(m[1]) } : { name: r, count: 1 }; });

// ── A STORY WITH ONE NEW THING ─────────────────────────────────
// the lines of picture k: [who, text, is it new?]; the new words are in [square brackets]
function newText(unit, v, text) {
  const { words } = MORE[unit].change.to[v];
  const old = Object.keys(words).sort((a, b) => b.length - a.length).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return text.replace(/[[\]]/g, '').replace(new RegExp(`(^|[^A-Za-z])(${old.join('|')})(?![A-Za-z])`, 'g'), (m, before, w) => `${before}[${words[w]}]`);
}
function newLines(unit, v, k) {
  const { who = {} } = MORE[unit].change.to[v];
  return STORIES[unit].frames[k].lines.map(([speaker, text]) => { const now = newText(unit, v, text); return [who[speaker] || speaker, now, now.includes('[')]; });
}
// the same for its stage. A pile (how many > 1) lies in rows round the old place
function newStage(unit, v, k) {
  const { swap = {}, frames = {} } = MORE[unit].change.to[v], change = frames[k + 1] || {}, stage = STORIES[unit].frames[k].stage;
  const items = stage.items.filter(it => !change.drop?.includes(it[0])).flatMap(it => {
    const s = swap[it[0]];
    if (!s) return [it];
    const [name, size = 1, many = 1] = s, h = it[3] * size;
    if (many === 1) return [[name, it[1], it[2], h, ...it.slice(4)]];
    const front = Math.ceil(many / 2), wide = h * .62;
    return Array.from({ length: many }, (_, n) => { const back = n < many - front, row = back ? many - front : front, place = back ? n : n - (many - front); return [name, it[1] + (place - (row - 1) / 2) * wide, it[2] + (back ? h * .42 : 0), h]; });
  });
  // new things stand where the old ones were: before Sam, Alice and everything else that stands in front
  const first = change.drop ? stage.items.findIndex(it => change.drop.includes(it[0])) : 0;
  items.splice(Math.max(0, first), 0, ...(change.add || []));
  return { ...stage, bg: change.bg || stage.bg, items };
}
const changesOf = unit => MORE[unit].change?.to || [];
// what George has to say in the new stories
const moreTexts = () => [...new Set(Object.keys(MORE).flatMap(u => changesOf(u).flatMap((_, v) => [0, 1, 2, 3, 4, 5].flatMap(k => newLines(u, v, k).filter(l => l[2]).map(l => l[1].replace(/[[\]]/g, ''))))))];
