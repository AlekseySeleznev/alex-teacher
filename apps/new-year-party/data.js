// The New Year Party: the words, the three places and what goes where. The game itself is in game.js.
//
// PICS: every word with its picture.
//   src    the picture (cut out, see-through; prompts: docs/new-year-party-prompts.html,
//          cut out with _sources/new-year-party/cut.py)
//   h      how tall it stands in a place, in % of the place's height
//   name   the word with "the" in front of it, if it is not simply "the …" (Santa); many: true for "The sweets are …"
//
// PLACES: three pictures to finish. All numbers are % of the picture: x = the middle of the thing, y = the line it stands on.
//   names  what is in the place already: [word, x, y]. The class says these words first.
//   spots  the places a thing can go to: { x, y }; max: nothing taller than this fits there;
//          cut: that part of the thing is hidden below the line y (behind the sofa, in the basket)
//   steps  { put, where, not }: "Put the star on the tree." and three wrong places. where and not are names of spots.
//          at: { x, y, max, cut } when this thing needs a line of its own there. The order matters: the tree comes before the star.
// For another picture of a place only its image and these numbers change. Look at the wrong places too.

const NYP_BANK = '../../bank/images/';
const PICS = {
  tree:      { src: 'images/tree.webp', h: 62 },
  star:      { src: 'images/star.webp', h: 12 },
  present:   { src: NYP_BANK + 'season/new-year/present.png', h: 17 },
  card:      { src: 'images/card.webp', h: 14 },
  ball:      { src: '../heal-the-planet/images/ball.png', h: 14 },
  teddy:     { src: '../heal-the-planet/images/teddy.png', h: 23 },

  snowman:   { src: 'images/snowman.webp', h: 32 },
  hat:       { src: NYP_BANK + 'rhymes/hat.png', h: 10 },
  reindeer:  { src: NYP_BANK + 'season/new-year/reindeer.png', h: 28 },
  Santa:     { src: NYP_BANK + 'season/new-year/santa.webp', h: 28, name: 'Santa' },
  balloon:   { src: 'images/balloon.webp', h: 23 },
  sweets:    { src: NYP_BANK + 'rhymes/sweet.webp', h: 10, many: true },

  cake:      { src: 'images/cake.webp', h: 15 },
  candle:    { src: 'images/candle.webp', h: 13 },
  juice:     { src: 'images/juice.webp', h: 14 },
  clock:     { src: 'images/clock.webp', h: 18 },
  robot:     { src: NYP_BANK + 'cast-new/robot/robot.png', h: 32 },
  fireworks: { src: 'images/fireworks.webp', h: 36, many: true },
};

const PLACES = [
  { id: 'room', title: 'The living room', image: 'images/living-room.jpg',
    names: [['window', 84.5, 32], ['sofa', 33, 68], ['table', 85, 73], ['basket', 15.5, 88]],
    spots: {
      'next to the sofa':     { x: 65.5, y: 95 },
      'on the sofa':          { x: 31, y: 77, max: 34 },
      'behind the sofa':      { x: 38, y: 59.6, cut: .4, max: 26 },
      'in front of the sofa': { x: 40, y: 98.5, max: 20 },
      'on the table':         { x: 85, y: 69, max: 32 },
      'under the table':      { x: 85, y: 91.5, max: 13 },
      'in the basket':        { x: 15.5, y: 90, max: 40 },
      'on the tree':          { x: 65.5, y: 72, max: 14 },
      'under the tree':       { x: 69.5, y: 99 },
    },
    steps: [
      { put: 'tree',    where: 'next to the sofa', not: ['on the sofa', 'on the table', 'in the basket'] },
      { put: 'star',    where: 'on the tree', at: { x: 65.5, y: 38 }, not: ['under the tree', 'on the table', 'behind the sofa'] },
      { put: 'present', where: 'under the tree', not: ['on the tree', 'on the sofa', 'in the basket'] },
      { put: 'card',    where: 'on the table', not: ['under the table', 'on the sofa', 'behind the sofa'] },
      { put: 'ball',    where: 'in the basket', not: ['on the sofa', 'under the table', 'in front of the sofa'] },
      { put: 'teddy',   where: 'behind the sofa', not: ['on the sofa', 'in front of the sofa', 'under the table'] },
    ] },

  // the painted house of Sam and Alice's family
  { id: 'street', title: 'The street', image: NYP_BANK + 'cast-new/home/house.jpg',
    names: [['roof', 13, 31], ['window', 45.5, 25], ['door', 43.2, 71], ['table', 21, 81], ['bench', 54, 84], ['motorbike', 79, 78]],
    spots: {
      'on the roof':              { x: 24, y: 36.8 },
      'between the windows':      { x: 64.6, y: 37 },
      'in front of the door':     { x: 43.2, y: 95.5 },
      'on the bench':             { x: 57, y: 82, max: 20 },
      'on the table':             { x: 21, y: 79.5, max: 20 },
      'under the table':          { x: 21, y: 89.5, max: 9 },
      'next to the motorbike':    { x: 70, y: 91 },
      'on the motorbike':         { x: 78, y: 74.5, max: 22 },
      'on the snowman':           { x: 43.2, y: 67.6 },
    },
    steps: [
      { put: 'snowman',  where: 'in front of the door', not: ['on the roof', 'on the table', 'next to the motorbike'] },
      { put: 'hat',      where: 'on the snowman', not: ['on the bench', 'under the table', 'on the motorbike'] },
      { put: 'reindeer', where: 'next to the motorbike', not: ['on the roof', 'on the bench', 'on the table'] },
      { put: 'Santa',    where: 'on the roof', not: ['on the bench', 'on the motorbike', 'on the table'] },
      { put: 'balloon',  where: 'between the windows', not: ['on the bench', 'on the motorbike', 'on the table'] },
      { put: 'sweets',   where: 'on the table', not: ['under the table', 'on the bench', 'on the motorbike'] },
    ] },

  { id: 'roof', title: 'The roof', image: 'images/roof.jpg',
    names: [['sky', 50, 38], ['chair', 12.5, 72], ['table', 49, 83.5], ['wall', 95, 38], ['plant', 85, 66]],
    spots: {
      'on the table':      { x: 41, y: 81, max: 34 },
      'under the table':   { x: 49, y: 94, max: 10 },
      'behind the table':  { x: 65, y: 77.8, cut: .36 },
      'on the chair':      { x: 12.7, y: 79.5, max: 34 },
      'next to the plant': { x: 91.5, y: 96.5, max: 30 },
      'on the wall':       { x: 95.4, y: 46.5, max: 14.5 },
      'in the sky':        { x: 52, y: 56.5 },
      'on the cake':       { x: 41, y: 68.5 },
      'next to the cake':  { x: 50.5, y: 81 },
    },
    steps: [
      { put: 'cake',      where: 'on the table', not: ['under the table', 'on the chair', 'next to the plant'] },
      { put: 'candle',    where: 'on the cake', not: ['under the table', 'on the chair', 'next to the plant'] },
      { put: 'juice',     where: 'next to the cake', not: ['under the table', 'on the chair', 'next to the plant'] },
      { put: 'clock',     where: 'on the wall', not: ['on the chair', 'under the table', 'next to the plant'] },
      { put: 'robot',     where: 'behind the table', not: ['under the table', 'on the chair', 'next to the plant'] },
      { put: 'fireworks', where: 'in the sky', not: ['under the table', 'on the chair', 'next to the plant'] },
    ] },
];
