// Rhymes: the words. Edit freely, then reload the page.
//
// families: four in a set. c-at = the first sound, then the part that rhymes. Three to seven words in each family; the first one is the
//           key word (it stands on the cover). A round of Rhyme cards deals the key word and three more, the next round deals others.
//           The four families of a set end very differently (never -an beside -en, or -og beside -ig … -ug),
//           because last sounds are hard to hear for Thai children: every "no" must be a clear no.
//           But the games take words that BEGIN alike for a "no" (hat, hop), so that the children have to listen to the end:
//           a set needs first sounds that come back in its other families.
//           A word may be new for the children: here they practise the sound, not the meaning.
// safe:     every word is fit for a class of 7-year-olds, and so is every first sound + ending the games can put together
//           ("First sound" only offers letters of the word's own family). Families left out because a bad word is one letter away:
//           -uck -ick -it -ut -ass -ag -um -am -ank -unk -ill -ape -orn -iss.
//           No crown on a person or a clown (this is Thailand), nothing dangerous to copy (feet in the street). Never add: raccoon, yet, hear, down, gun, cane.
// one voice, one sound: no words that are read in two ways (bow, tear, close, live). A word may be in one set only.
// silly:    "Silly rhymes". who + the sentence, the rhyming word, two words that do NOT rhyme (but fit the sentence).
//           Any two families of a set need two sentences between them (the 5-minute warm-up takes two families).
//           put = how the two pictures stand together: on, in, has, wears, does, under, at (styles in index.html).
//           nudge = [right, up]: moves the second picture a little, so that the hat sits on the head. Check it when a picture changes.
//
// Sets 1–6: short sounds. Sets 7–12: long sounds. Sets 13–14: the same sound with different letters (bear, chair).
// They rhyme in British English: four, door, draw.

const SHORT = 'Short sounds', LONG = 'Long sounds', LETTERS = 'Different letters';
const RHYME_SETS = {
  1: { name: SHORT,
    families: ['c-at h-at b-at m-at r-at ch-at', 'm-op h-op sh-op st-op dr-op p-op', 'h-en p-en t-en m-en d-en', 'p-ig w-ig d-ig b-ig f-ig tw-ig j-ig'],
    silly: [
      { who: 'cat',  put: 'on',    say: 'The cat is on the',   answer: 'mat',  wrong: 'pen shop', nudge: [0, 7] },
      { who: 'bat',  put: 'wears', say: 'The bat has got a',   answer: 'hat',  wrong: 'wig mop', nudge: [-3, -6] },
      { who: 'pig',  put: 'wears', say: 'The pig has got a',   answer: 'wig',  wrong: 'hat pen', nudge: [-7, -12] },
      { who: 'hen',  put: 'has',   say: 'The hen has got a',   answer: 'pen',  wrong: 'mop hat' },
      { who: 'hop',  put: 'at',    say: 'Hop, hop, hop to the', answer: 'shop', wrong: 'mat pig' },
    ] },

  2: { name: SHORT,
    families: ['m-an v-an f-an p-an c-an', 'd-og fr-og l-og j-og f-og', 'b-ell sh-ell sm-ell w-ell sp-ell y-ell', 'k-ing r-ing s-ing sw-ing w-ing str-ing spr-ing'],
    silly: [
      { who: 'dog',   put: 'on',   say: 'The dog is on the',   answer: 'log',  wrong: 'van swing', nudge: [0, 4] },
      { who: 'frog',  put: 'does', say: 'The frog can',        answer: 'jog',  wrong: 'sing smell' },
      { who: 'king',  put: 'has',  say: 'The king has got a',  answer: 'ring', wrong: 'fan bell' },
      { who: 'man',   put: 'in',   say: 'The man is in the',   answer: 'van',  wrong: 'shell log' },
      { who: 'shell', put: 'on',   say: 'The shell is on the', answer: 'bell', wrong: 'pan log', nudge: [0, 3] },
    ] },

  3: { name: SHORT,
    families: ['c-ap m-ap t-ap cl-ap n-ap sn-ap wr-ap', 'b-ug j-ug m-ug h-ug r-ug pl-ug', 'cl-ock s-ock r-ock l-ock bl-ock kn-ock', 'p-ink dr-ink s-ink th-ink w-ink st-ink'],
    silly: [
      { who: 'bug',   put: 'in', say: 'The bug is in the',   answer: 'mug',  wrong: 'sock cap' },
      { who: 'sock',  put: 'on', say: 'The sock is on the',  answer: 'rock', wrong: 'map jug', nudge: [0, 4] },
      { who: 'cap',   put: 'on', say: 'The cap is on the',   answer: 'tap',  wrong: 'rock mug', nudge: [0, 3] },
      { who: 'drink', put: 'in', say: 'The drink is in the', answer: 'sink', wrong: 'jug cap' },
      { who: 'lock',  put: 'on', say: 'The lock is on the',  answer: 'clock', wrong: 'map sink', nudge: [0, 2] },
    ] },

  4: { name: SHORT,
    families: ['n-et v-et j-et p-et w-et', 's-un r-un b-un f-un', 'sh-ip l-ip z-ip s-ip cl-ip fl-ip tr-ip', 'p-ack bl-ack sn-ack qu-ack tr-ack'],
    silly: [
      { who: 'pet',   put: 'on',    say: 'The pet is in the',   answer: 'jet',  wrong: 'ship bun' },
      { who: 'vet',   put: 'has',   say: 'The vet has got a',   answer: 'net',  wrong: 'clip bun' },
      { who: 'bun',   put: 'under', say: 'The bun is in the',   answer: 'sun',  wrong: 'net pack' },
      { who: 'clip',  put: 'on',    say: 'The clip is on the',  answer: 'ship', wrong: 'jet pack', nudge: [0, 5] },
      { who: 'snack', put: 'in',    say: 'The snack is in the', answer: 'pack', wrong: 'ship net' },
    ] },

  5: { name: SHORT,
    families: ['h-ot p-ot d-ot kn-ot rob-ot', 'b-in p-in f-in ch-in sp-in tw-in w-in', 'spl-ash cr-ash fl-ash d-ash c-ash', 'j-ump p-ump b-ump st-ump'],
    silly: [
      { who: 'robot', put: 'has',   say: 'The robot has got a', answer: 'pot',   wrong: 'pin pump' },
      { who: 'pin',   put: 'in',    say: 'The pin is in the',   answer: 'bin',   wrong: 'pot stump' },
      { who: 'bin',   put: 'wears', say: 'The bin has got a',   answer: 'fin',   wrong: 'dot pump' },
      { who: 'dot',   put: 'on',    say: 'The dot is on the',   answer: 'robot', wrong: 'bin stump', nudge: [0, 2] },
      { who: 'cash',  put: 'does',  say: 'The cash can',        answer: 'dash',  wrong: 'jump spin' },
      { who: 'pump',  put: 'on',    say: 'The pump is on the',  answer: 'stump', wrong: 'pot bin', nudge: [0, 3] },
    ] },

  6: { name: SHORT,
    families: ['b-ed r-ed sh-ed sl-ed', 'h-and s-and b-and st-and l-and', 'f-ish d-ish w-ish', 't-ub c-ub scr-ub gr-ub'],
    silly: [
      { who: 'bed',  put: 'under', say: 'The bed is in the',  answer: 'shed', wrong: 'tub dish' },
      { who: 'hand', put: 'in',    say: 'My hand is in the',  answer: 'sand', wrong: 'shed tub' },
      { who: 'fish', put: 'on',    say: 'The fish is on the', answer: 'dish', wrong: 'sled hand', nudge: [0, 6] },
      { who: 'cub',  put: 'in',    say: 'The cub is in the',  answer: 'tub',  wrong: 'shed sand' },
      { who: 'sled', put: 'on',    say: 'The sled is on the', answer: 'bed',  wrong: 'sand dish', nudge: [0, 4] },
    ] },

  7: { name: LONG,
    families: ['c-ake sn-ake l-ake sh-ake b-ake r-ake', 'b-ee tr-ee thr-ee kn-ee s-ee', 'g-oat b-oat c-oat m-oat fl-oat', 'b-all w-all c-all t-all f-all sm-all m-all'],
    silly: [
      { who: 'snake', put: 'on',  say: 'The snake is on the', answer: 'cake', wrong: 'boat wall' },
      { who: 'goat',  put: 'in',  say: 'The goat is in the',  answer: 'boat', wrong: 'tree lake' },
      { who: 'bee',   put: 'on',  say: 'The bee is on my',    answer: 'knee', wrong: 'ball cake' },
      { who: 'ball',  put: 'on',  say: 'The ball is on the',  answer: 'wall', wrong: 'boat tree' },
      { who: 'goat',  put: 'has', say: 'The goat has got a',  answer: 'coat', wrong: 'ball cake' },
    ] },

  8: { name: LONG,
    families: ['tr-ain r-ain br-ain ch-ain gr-ain', 'c-ar st-ar j-ar f-ar guit-ar', 'm-ice r-ice d-ice sl-ice sp-ice pr-ice', 'm-oon sp-oon ball-oon n-oon cart-oon'],
    silly: [
      { who: 'mice',  put: 'in',    say: 'The mice are in the',  answer: 'rice',    wrong: 'car train' },
      { who: 'star',  put: 'in',    say: 'The star is in the',   answer: 'car',     wrong: 'train rice' },
      { who: 'train', put: 'under', say: 'The train is in the',  answer: 'rain',    wrong: 'jar rice' },
      { who: 'moon',  put: 'has',   say: 'The moon has got a',   answer: 'balloon', wrong: 'chain car' },
      { who: 'moon',  put: 'on',    say: 'The moon is on the',   answer: 'spoon',   wrong: 'train jar', nudge: [0, 4] },
    ] },

  9: { name: LONG,
    families: ['pl-ay d-ay tr-ay p-ay h-ay cl-ay', 'sh-eep sl-eep j-eep b-eep sw-eep', 'sl-ide r-ide h-ide br-ide', 'n-ose r-ose h-ose'],
    silly: [
      { who: 'sheep', put: 'in',   say: 'The sheep is in the', answer: 'jeep',  wrong: 'hay hose' },
      { who: 'bride', put: 'on',   say: 'The bride is on the', answer: 'slide', wrong: 'tray jeep' },
      { who: 'rose',  put: 'on',   say: 'The rose is on my',   answer: 'nose',  wrong: 'tray jeep', nudge: [0, 3] },
      { who: 'tray',  put: 'on',   say: 'The tray is on the',  answer: 'hay',   wrong: 'jeep slide', nudge: [0, 5] },
      { who: 'sheep', put: 'does', say: 'The sheep can',       answer: 'sleep', wrong: 'play hide' },
    ] },

  10: { name: LONG,
    families: ['sn-ow bl-ow thr-ow gr-ow sl-ow', 'n-ine l-ine sh-ine v-ine p-ine', 'pl-ate g-ate sk-ate l-ate', 'p-ool c-ool sch-ool t-ool'],
    silly: [
      { who: 'skate',  put: 'on',   say: 'The skate is on the', answer: 'plate', wrong: 'tool line', nudge: [0, 3] },
      { who: 'tool',   put: 'in',   say: 'The tool is in the',  answer: 'pool',  wrong: 'snow vine' },
      { who: 'plate',  put: 'on',   say: 'The plate is on the', answer: 'gate',  wrong: 'school line', nudge: [0, 3] },
      { who: 'vine',   put: 'on',   say: 'The vine is on the',  answer: 'pine',  wrong: 'gate school', nudge: [0, 3] },
      { who: 'snow',   put: 'does', say: 'The snow is very',    answer: 'slow',  wrong: 'cool late' },
      { who: 'school', put: 'does', say: 'The school is very',  answer: 'cool',  wrong: 'slow late' },
    ] },

  11: { name: LONG,
    families: ['fl-y sk-y cr-y dr-y sp-y', 'f-eet str-eet sw-eet tw-eet', 'ph-one b-one c-one st-one', 'f-ace r-ace sp-ace pl-ace'],
    silly: [
      { who: 'bone', put: 'on',    say: 'The bone is on the',  answer: 'phone',  wrong: 'street face' },
      { who: 'spy',  put: 'under', say: 'The spy is in the',   answer: 'sky',    wrong: 'street race' },
      { who: 'sweet', put: 'on',   say: 'The sweet is on my',  answer: 'feet',   wrong: 'face phone' },
      { who: 'cone', put: 'on',    say: 'The cone is on the',  answer: 'stone',  wrong: 'face street', nudge: [0, 3] },
      { who: 'face', put: 'does',  say: 'The face can',        answer: 'race',   wrong: 'fly tweet' },
      { who: 'spy',  put: 'does',  say: 'The spy can',         answer: 'cry',    wrong: 'race tweet' },
    ] },

  12: { name: LONG,
    families: ['b-ook c-ook l-ook h-ook', 'b-oy t-oy j-oy cowb-oy', 'f-ive d-ive dr-ive h-ive', 'br-own cr-own cl-own t-own'],
    silly: [
      { who: 'clown', put: 'under', say: 'The clown is in the',  answer: 'town',  wrong: 'book hive' },
      { who: 'cook',  put: 'has',   say: 'The cook has got a',  answer: 'book',  wrong: 'toy crown' },
      { who: 'boy',   put: 'has',   say: 'The boy has got a',   answer: 'toy',   wrong: 'hook crown' },
      { who: 'hive',  put: 'does',  say: 'The hive can',        answer: 'drive', wrong: 'look cook' },
      { who: 'book',  put: 'under', say: 'The book is on the',  answer: 'hook',  wrong: 'crown toy' },
    ] },

  13: { name: LETTERS,
    families: ['b-ear ch-air h-air p-ear squ-are', 'k-ite l-ight wh-ite n-ight wr-ite', 'sh-oe t-wo bl-ue z-oo m-oo b-oo', 'f-our d-oor fl-oor dr-aw p-aw'],
    silly: [
      { who: 'bear', put: 'on',   say: 'The bear is on the',  answer: 'chair', wrong: 'shoe door', nudge: [0, 7] },
      { who: 'bear', put: 'has',  say: 'The bear has got a',  answer: 'pear',  wrong: 'kite shoe' },
      { who: 'kite', put: 'on',   say: 'The kite is on the',  answer: 'light', wrong: 'chair floor', nudge: [5, 5] },
      { who: 'shoe', put: 'at',   say: 'The shoe is at the',  answer: 'zoo',   wrong: 'door light' },
      { who: 'draw', put: 'does', say: 'I can draw a',        answer: 'door',  wrong: 'kite pear' },
    ] },

  14: { name: LETTERS,
    families: ['f-ox b-ox s-ocks cl-ocks', 'p-ie t-ie b-uy h-igh', 'd-eer y-ear ch-eer', 'm-oney h-oney b-unny f-unny s-unny'],
    silly: [
      { who: 'fox',    put: 'in',    say: 'The fox is in the',         answer: 'box',   wrong: 'pie honey' },
      { who: 'pie',    put: 'has',   say: 'The pie has got a',         answer: 'tie',   wrong: 'box bunny' },
      { who: 'bunny',  put: 'has',   say: 'The bunny has got the',     answer: 'honey', wrong: 'box tie' },
      { who: 'clocks', put: 'on',    say: 'The clocks are on the',     answer: 'socks', wrong: 'pie honey' },
      { who: 'deer',   put: 'does',  say: 'The deer can',              answer: 'cheer', wrong: 'buy tie' },
    ] },
};

// "First sound" never offers letters that would make one of these (h + pear = hear: it sounds like a very rude Thai word)
const RHYME_NEVER = ['hear'];

// words to do, not only to say: the card shows "Do it!" (nothing that makes 33 children bump into each other)
const RHYME_ACTIONS = 'hop stop dig jog jig sing swing smell yell clap nap snap knock hug think drink wink shake call draw run sip spin jump stand scrub bake see sleep sweep beep play hide ride blow grow fly cry spy look cook drive write moo cheer'.split(' ');

// The pictures. A path = our own picture. For the time being: an emoji, num: (a number) or blot: (a colour).
// Only emoji that older computers know too (Emoji 12 or older).
// A new picture: put it in bank/images/rhymes/ (.webp with a see-through background) and write its path here.
// What is still to draw, with prompts: docs/rhyme-picture-prompts.html
const R = 'bank/images/rhymes/', B = 'bank/images/', C = 'bank/images/cast/', N = 'bank/images/cast-new/', S = 'bank/images/sounds/';
const P = 'apps/heal-the-planet/images/', F = 'bank/images/surprises/', G = 'bank/grade-1/images/';
const RHYME_PICS = {
  // set 1
  cat: C + 'cat.png', hat: R + 'hat.png', bat: '🦇', mat: R + 'mat.svg', rat: '🐀', chat: '💬',
  mop: S + 'mop.webp', hop: '🐇', shop: R + 'shop.png', stop: '🛑', drop: '💧', pop: '🎈💥',
  hen: '🐔', pen: S + 'pen.webp', ten: 'num:10', men: B + 'unit-15/men.png', den: R + 'den.svg',
  pig: '🐖', wig: R + 'wig.svg', dig: '⛏️', big: '🐘', fig: S + 'fig.webp', twig: R + 'twig.svg', jig: '💃',
  // set 2
  man: C + 'dad.png', van: S + 'van.webp', fan: R + 'fan.svg', pan: '🍳', can: '🥫',
  dog: C + 'dog.png', frog: F + 'frog.png', log: R + 'log.svg', jog: N + 'sam/running.png', fog: '🌫️',
  bell: '🔔', shell: '🐚', smell: '🌸👃', well: R + 'well.svg', spell: '🔤', yell: '📣',
  king: '🦁👑', ring: '💍', sing: '🎤', swing: R + 'swing.svg', wing: R + 'wing.svg', string: '🧵', spring: R + 'spring.svg',
  // set 3
  cap: R + 'cap.png', map: '🗺️', tap: '🚰', clap: '👏', nap: '😴', snap: '📸', wrap: '🌯',
  bug: '🐞', jug: S + 'jug.webp', mug: '☕', hug: '🤗', rug: S + 'rug.webp', plug: '🔌',
  clock: '⏰', sock: R + 'sock.png', rock: R + 'rock.svg', lock: '🔒', block: R + 'block.svg', knock: '✊🚪',
  pink: 'blot:#f39ac0', drink: G + 'food/drink.png', sink: R + 'sink.svg', think: N + 'alice/thinking.png', wink: '😉', stink: '🦨',
  // set 4
  net: '🥅', vet: '👩‍⚕️🐶', jet: '✈️', pet: B + 'pets/hamster.png', wet: B + 'unit-14/wet.webp',
  sun: '☀️', run: N + 'alice/running.png', bun: R + 'bun.svg', fun: '🎢',
  ship: S + 'ship.webp', lip: '👄', zip: R + 'zip.svg', sip: '🧃', clip: '📎', flip: '🤸', trip: '🧳',
  pack: '🎒', black: 'blot:#2f2b28', snack: '🍪', quack: '🦆', track: '🛤️',
  // set 5
  hot: N + 'sam/hot.png', pot: '🍲', dot: R + 'dot.svg', knot: R + 'knot.svg', robot: N + 'robot/robot.png',
  bin: S + 'bin.webp', pin: '📌', fin: R + 'fin.svg', chin: R + 'chin.svg', spin: '🌀', twin: '👧👧', win: '🏆',
  splash: '💦', crash: '💥', flash: '⚡', dash: '🏃💨', cash: '💵',
  jump: N + 'sam/jumping.png', pump: '⛽', bump: '🤜🤛', stump: R + 'stump.svg',
  // set 6
  bed: S + 'bed.webp', red: 'blot:#d8382b', shed: R + 'shed.svg', sled: '🛷',
  hand: '✋', sand: '🏖️', band: R + 'band.webp', stand: '🧍', land: '🏝️',
  fish: G + 'animals/fish.png', dish: '🍛', wish: '🌠',
  tub: '🛁', cub: '🐯', scrub: '🧽', grub: '🐛',

  // set 7
  cake: R + 'cake.png', snake: G + 'animals/snake.png', lake: '🏞️', shake: '🤝', bake: B + 'unit-12/make-a-cake.webp', rake: R + 'rake.svg',
  bee: F + 'bee-1.png', tree: P + 'grow/tree.png', three: 'num:3', knee: '🦵', see: '👀',
  goat: R + 'goat.png', boat: R + 'boat.svg', coat: R + 'coat.png', moat: '🏰', float: R + 'float.svg',
  ball: P + 'ball.png', wall: R + 'wall.svg', call: '📞', tall: '🦒', fall: '🍂', small: '🐜', mall: '🏬',
  // set 8
  train: '🚂', rain: R + 'rain.png', brain: '🧠', chain: '⛓️', grain: '🌾',
  car: '🚗', star: R + 'star.png', jar: R + 'jar.svg', far: '🔭', guitar: '🎸',
  mice: '🐁🐁', rice: '🍚', dice: '🎲', slice: '🍕', spice: '🌶️', price: '🏷️',
  moon: '🌙', spoon: '🥄', balloon: F + 'balloon.png', noon: '🕛', cartoon: '📺',
  // set 9
  play: R + 'play.webp', day: '🌅', tray: R + 'tray.svg', pay: '💳', hay: R + 'hay.svg', clay: '🏺',
  sheep: B + 'unit-13/sheep.webp', sleep: R + 'sleep.webp', jeep: '🚙', beep: '🚗🔊', sweep: '🧹',
  slide: R + 'slide.svg', ride: B + 'unit-03/ride-a-horse.webp', hide: '🙈', bride: R + 'bride.webp',
  nose: '👃', rose: '🌹', hose: R + 'hose.svg',
  // set 10
  snow: '❄️', blow: '🌬️', throw: '🤾', grow: '🌱', slow: B + 'unit-13/slow.webp',
  nine: 'num:9', line: R + 'line.svg', shine: '✨', vine: '🍇', pine: '🌲',
  plate: '🍽️', gate: R + 'gate.svg', skate: B + 'unit-03/things/skate.webp', late: '🏃⏰',
  pool: B + 'unit-03/things/swim.webp', cool: '😎', school: N + 'word-cards/school.webp', tool: '🔧',
  // set 11
  fly: F + 'plane.png', sky: '🌤️', cry: '😭', dry: B + 'unit-14/dry.webp', spy: '🕵️',
  feet: '👣', street: '🛣️', sweet: R + 'sweet.webp', tweet: '🐦',
  phone: '📱', bone: '🦴', cone: '🍦', stone: R + 'stone.svg',
  face: '🙂', race: R + 'race.webp', space: '🚀', place: '📍',
  // set 12
  book: P + 'book.png', cook: R + 'cook.webp', look: N + 'robot/robot-looking.png', hook: R + 'hook.svg',
  boy: C + 'sam.png', toy: P + 'teddy.png', joy: '😄', cowboy: '🤠',
  five: 'num:5', dive: '🤿', drive: '🏎️', hive: R + 'hive.svg',
  brown: 'blot:#8a5a34', crown: '👑', clown: '🤡', town: '🏘️',

  // set 13
  bear: '🐻', chair: P + 'chair.png', hair: '💇', pear: G + 'food/pear.png', square: G + 'shapes/square.png',
  kite: F + 'kite.png', light: '💡', white: 'blot:#ffffff', night: R + 'night.png', write: '✍️',
  shoe: R + 'shoe.png', two: 'num:2', blue: 'blot:#4f97d6', zoo: R + 'zoo.png', moo: B + 'unit-13/cow.webp', boo: '👻',
  four: 'num:4', door: B + 'unit-01/cut/door.png', floor: R + 'floor.png', draw: R + 'draw.png', paw: '🐾',
  // set 14
  fox: '🦊', box: P + 'box.png', socks: G + 'clothes/leo-socks.png', clocks: '⏰🕰️',
  pie: '🥧', tie: R + 'tie.webp', buy: R + 'buy.webp', high: '⛰️',
  deer: '🦌', year: '📅', cheer: '🙌',
  money: '💰', honey: '🍯', bunny: G + 'animals/rabbit.png', funny: '😂', sunny: N + 'weather/sunny.jpg',
};
