// Screens the children copy into their notebooks. Each one opens on its own, full screen:
// apps/copy-it/index.html?screen=<id>.
// A screen is one ready picture (image), a letter, or a notebook page: rows of { pics: [paths], lines: ['He’s *taking* photos.'] }.
// Each line is one whole sentence on one line of the page, eight lines at most; the picture stands beside its lines.
// There is an empty space between the rows, so that the page is not one long text; join: true: this row belongs to the one above it, no space.
// No headings, notes or signs (=, ✓, →): the children copy everything they see. *…* is painted red: the part of the rule to notice.
// To add one: a line here and a COPY(…) line in apps.js.
// A picture may be { src, size }: size (0–1) is how tall it is beside its neighbour, so that a goose is smaller than a donkey.
const UNIT = '../../bank/images/unit-', ACT = '../unit-10-talk/images/activities/', FACE = '../../bank/images/cast-new/';
// a picture may also be a little stage: { scene } (shared/scene.js), here one chair or three, near Sam or far from him
const chairs = (far, n) => ({ scene: { room: 'class', w: 130, rug: { x: far ? 32 : 52, w: far ? 58 : 98 }, link: far ? [59, 55, 84, 52] : null, items: [
  { src: FACE + (far ? 'sam/pointing.png' : 'sam/here.png'), x: far ? 32 : 26, y: 9, h: far ? 66 : 62, z: 2 },
  ...severalThings({ src: UNIT + '03/things/chair.webp', ar: .594, x: far ? 105 : n > 1 ? 72 : 52, y: far ? 37 : 9, h: far ? 27 : 36, n, z: 3, tight: .9 })] } });
const sized = (src, size) => ({ src, size });
// the empty edges of a picture are cut off on the screen: [left, top, right, bottom] of what is drawn, as parts of the picture.
// A picture that is not here is shown whole.
const TRIM = {
  'read-book.jpg': [.06, .03, .94, .97], 'bike.jpg': [.17, .04, .83, .96], 'alice/cold.png': [0, .055, 1, 1],
  'behind.webp': [.14, .12, .825, .91], 'between.webp': [0, .29, 1, .70], 'in-front-of.webp': [.125, .16, .875, .9], 'next-to.webp': [.02, .26, .97, .775],
  'play-tennis.jpg': [.035, .11, .96, .885], 'ride-a-horse.webp': [0, .03, .85, .99], 'skate.jpg': [.085, .04, .91, .96],
  'balloon.jpg': [.27, .04, .725, .965], 'brush-my-hair.jpg': [.07, .035, .93, .965], 'make-a-cake.webp': [.045, .02, .955, 1], 'take-photos.jpg': [.30, 0, .70, .975],
  'cow.webp': [.165, .02, .835, .98], 'donkey.webp': [.175, .02, .825, .98], 'goat.webp': [.05, .02, .95, .98], 'goose.webp': [.16, .02, .84, .98],
  'fast.webp': [.02, .2, .98, .795], 'slow.webp': [.02, .235, .98, .765], 'loud.webp': [.065, .02, .935, .98], 'quiet.webp': [.02, .135, .98, .865],
  'kind.webp': [0, .005, .955, 1], 'wet.webp': [.11, .02, .89, .98],
};
// screens that share one card in the menu: the arrows at the bottom go from one to the next
const TOGETHER = [['unit-3-can', 'unit-3-where'], ['unit-11-clock', 'letter-to-santa']];
const SCREENS = [
  { id: 'unit-1-this', title: 'Unit 1 · this, that, these, those', rows: [
    { pics: [chairs(false, 1)], lines: ['*This is* a chair.'] },
    { pics: [chairs(true, 1)], join: true, lines: ['*That is* a chair.'] },
    { pics: [chairs(false, 3)], lines: ['*These are* chairs.'] },
    { pics: [chairs(true, 3)], join: true, lines: ['*Those are* chairs.'] },
  ] },
  { id: 'unit-2-they', title: 'Unit 2 · They’re happy', rows: [
    { pics: [FACE + 'sam/cold.png', FACE + 'alice/cold.png'], lines: ['*They’re* cold.', 'They *aren’t* hot.'] },
    { pics: [FACE + 'sam/hungry.png', FACE + 'alice/hungry.png'], lines: ['*Are they* hungry?', 'Yes, they *are*.'] },
    { pics: [FACE + 'sam/sad.png', FACE + 'alice/sad.png'], lines: ['*Are they* happy?', 'No, they *aren’t*.'] },
    { pics: [FACE + 'sam/happy.png', FACE + 'alice/happy.png'], lines: ['*We’re* happy.', '*They’re* happy.'] },
  ] },
  { id: 'unit-3-can', title: 'Unit 3 · can / can’t', rows: [
    { pics: ['../who-works-where/images/activities/bike.jpg?v=2'], lines: ['I *can* ride a bike.'] },
    { pics: [UNIT + '03/ride-a-horse.webp'], no: true, join: true, lines: ['I *can’t* ride a horse.'] },
    { pics: [UNIT + '03/skate.jpg'], lines: ['*Can* she skate?', 'Yes, she *can*.'] },
    { pics: [UNIT + '03/play-tennis.jpg'], no: true, lines: ['*Can* you play tennis?', 'No, I *can’t*.'] },
  ] },
  { id: 'unit-3-where', title: 'Unit 3 · Where is it?', rows: [
    { pics: [UNIT + '03/behind.webp'], lines: ['*Where’s* the dog?', 'It’s *behind* the box.'] },
    { pics: [UNIT + '03/in-front-of.webp'], lines: ['It’s *in front of* the box.'] },
    { pics: [UNIT + '03/next-to.webp'], lines: ['It’s *next to* the box.'] },
    { pics: [UNIT + '03/between.webp'], lines: ['It’s *between* the boxes.'] },
  ] },
  { id: 'unit-11-clock', title: 'Unit 11 · The clock', image: '../../bank/images/unit-11/clock-to-copy.jpg',
    alt: 'A clock with all its numbers. The right half is past, the left half is to. At 12: o’clock. At 3: quarter past. At 6: half past. At 9: quarter to.' },
  // a letter: letter = its lines ([line, picture] for a line with a picture); {your name} = a line for the child's own word, with a hint on it,
  // {1} = an empty line for a thing from choose (an arrow goes there); *…* = choose one; blue italics = not to be copied; then a picture to draw
  // (draw is not written on the screen: the children copied it; the teacher says it)
  { id: 'letter-to-santa', title: 'A letter to Santa', letter: ['Dear Santa,', 'I am a good *boy / girl*.', ['I help my mum.', UNIT + '06/help-my-mum.jpg'],
      ['I do my homework.', '../who-works-where/images/activities/homework.jpg?v=2'], ['I visit my grandma.', UNIT + '06/visit-my-grandma.jpg'],
      'Can I have {1}, please?', 'Merry Christmas!', 'From {your name}'],
    choose: [[UNIT + '03/things/bike.webp', 'a bike'], [UNIT + '03/things/football.webp', 'a football'], ['../../bank/grade-1/images/things/doll.png', 'a doll'],
      [UNIT + '03/things/skateboard.webp', 'a skateboard'], ['../../bank/images/surprises/kite.png', 'a kite']],
    draw: 'Draw your present.', drawPic: '../../bank/images/season/new-year/santa.webp' },
  { id: 'unit-12-doing', title: 'Unit 12 · What are you doing?', rows: [
    { pics: [ACT + 'read-book.jpg'], lines: ['What *are you* doing?', '*I’m* read*ing*.'] },
    { pics: [UNIT + '12/take-photos.jpg'], lines: ['What*’s he* doing?', '*He’s* tak*ing* photos.'] },
    { pics: [UNIT + '12/brush-my-hair.jpg'], lines: ['What*’s she* doing?', '*She’s* brush*ing* her hair.'] },
    { pics: [UNIT + '12/make-a-cake.webp'], lines: ['What *are they* doing?', '*They’re* mak*ing* a cake.'] },
  ] },
  { id: 'unit-13-bigger', title: 'Unit 13 · bigger than', rows: [
    { pics: [UNIT + '13/cow.webp', sized(UNIT + '13/goat.webp', .62)], lines: ['The cow is big*ger than* the goat.'] },
    { pics: [sized(UNIT + '13/goose.webp', .5), UNIT + '13/donkey.webp'], lines: ['The goose is small*er than* the donkey.'] },
    { pics: [UNIT + '13/fast.webp', sized(UNIT + '13/slow.webp', .45)], lines: ['The horse is fast*er than* the tortoise.'] },
    { pics: [sized(UNIT + '13/loud.webp', .95), UNIT + '13/quiet.webp'], lines: ['The goose is loud*er than* the sheep.'] },
  ] },
  { id: 'unit-14-was', title: 'Unit 14 · was / were', rows: [
    { pics: [UNIT + '14/wet.webp'], lines: ['He *was* wet.', 'He *wasn’t* dry.'] },
    { pics: [FACE + 'sam/happy.png', FACE + 'alice/happy.png'], lines: ['They *were* happy.', 'They *weren’t* sad.'] },
    { pics: [UNIT + '14/kind.webp'], lines: ['*Was* she kind?', 'Yes, she *was*.'] },
    { pics: [FACE + 'sam/tired.png', FACE + 'alice/tired.png'], lines: ['*Were* they angry?', 'No, they *weren’t*. They *were* tired.'] },
  ] },
  { id: 'unit-15-there-were', title: 'Unit 15 · There were some', rows: [
    { pics: [UNIT + '07/balloon.jpg', UNIT + '07/balloon.jpg', UNIT + '07/balloon.jpg'], lines: ['There *were some* balloons.'] },
    { pics: [UNIT + '13/cow.webp'], no: true, join: true, lines: ['There *weren’t any* cows.'] },
    { pics: [UNIT + '15/children.png'], lines: ['How many children *were there*?', 'There *were* four.'] },
    { pics: [UNIT + '15/men.png'], lines: ['one man, three *men*'] },
    { pics: [UNIT + '15/women.png'], join: true, lines: ['one woman, three *women*'] },
    { pics: [UNIT + '15/children.png'], join: true, lines: ['one child, four *children*'] },
  ] },
];
