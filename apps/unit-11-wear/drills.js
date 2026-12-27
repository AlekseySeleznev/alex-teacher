// The two drills of Practice: many short items with two gaps each, the first gap first.
//  · Look closer: a round lens shows a small piece of a thing. "This is a" / "These are", then the word; the lens opens
//    and the whole picture is there.
//  · Ask and answer: What are / What's … wearing?, then I'm / He's / She's / They're wearing …
// Three levels: Book (always the same), Extra (new every time), Say it (no words at all: the children say the
// sentence, and Space shows it). The exercises themselves are in the EXERCISES list in practice.js.
// An item: lines with ___ gaps, gaps [{ choices, answer }] in the order of the ___; a gap without choices is said aloud.

const ROUND_DRILL = 12;
const FROM_UNITS = '../../bank/images/', FROM_SCENES = '../describe-it/images/unit-11/';
const LEVELS_DRILL = ['book', 'extra', 'say'];

const gapOf = (right, choices) => ({ choices, answer: choices ? choices.indexOf(right) : 0, fill: right });
function drillItem(extra, lines, gaps, keys) {
  let k = 0;
  return { kind: 'drill', lines, gaps, keys, say: lines.join(' ').replace(/___/g, () => gaps[k++].fill), ...extra };
}

// ── LOOK CLOSER ────────────────────────────────────────────────
// where the lens looks: 'x,y' (the middle of the piece) or 'x,y,w' in percent of the picture; w is how much of it is seen.
// A clothes picture without a line here is seen in the middle, so new pictures join by themselves.
const LENS = {
  boots: ['74,82', '22,18'], coat: ['50,50', '66,78'], dress: ['50,76', '25,20'], gloves: ['26,30', '62,76'],
  hoodie: ['49,32', '49,74'], jeans: ['30,18', '34,88'], jumper: ['49,48', '52,16'], raincoat: ['50,18', '62,58'],
  scarf: ['26,84', '56,40'], shirt: ['49,50', '49,20'], shorts: ['50,36', '25,80'], skirt: ['49,68', '30,24'],
  'sun-hat': ['66,50', '44,42'], sunglasses: ['29,46', '70,46'], 't-shirt': ['50,50', '20,34'], tie: ['62,32', '24,72'],
  trousers: ['34,18', '34,86'], 'woolly-hat': ['48,18', '50,78'],
  cap: ['28,74', '64,30'], jacket: ['50,56', '36,34'], sandals: ['28,54', '68,66'], slippers: ['32,50', '72,78'],
  socks: ['30,36', '62,44'], shoes: ['24,42', '58,62'], trainers: ['62,52', '30,42'],
  // two or three of a thing: the lens must show more than one
  't-shirts': ['50,48,50'], caps: ['52,50,52'], scarves: ['50,34,56'], hoodies: ['50,54,50'], skirts: ['50,52,52'], dresses: ['50,40,52'],
};
const LENS_WIDE = 34;
// words of the earlier units, so This is / These are is not only about clothes
const OTHER_THINGS = [
  { src: 'unit-01/computer', word: 'computer', at: ['60,48', '50,73'] },
  { src: 'unit-01/cupboard', word: 'cupboard', at: ['54,42', '52,70'] },
  { src: 'unit-01/drawers', word: 'drawers', many: true, at: ['36,47', '40,65'] },
  { src: 'unit-01/pencil-case', word: 'pencil case', at: ['50,30', '26,50'] },
  { src: 'unit-01/table', word: 'table', at: ['50,34', '38,58'] },
  { src: 'unit-04/fries', word: 'fries', many: true, at: ['40,22', '70,82'] },
  { src: 'unit-04/milkshake', word: 'milkshake', at: ['50,20', '50,52'] },
  { src: 'unit-04/pizza', word: 'pizza', at: ['36,50', '60,62'] },
  { src: 'unit-07/balloon', word: 'balloon', at: ['48,56'] },
  { src: 'unit-07/cake', word: 'cake', at: ['50,20', '40,56'] },
  { src: 'unit-07/nuts', word: 'nuts', many: true, at: ['50,36', '74,74'] },
  { src: 'unit-07/pastries', word: 'pastries', many: true, at: ['32,44', '62,62'] },
  { src: 'unit-07/present', word: 'present', at: ['50,22', '40,70'] },
  { src: 'unit-07/sweets', word: 'sweets', many: true, at: ['34,46', '66,56'] },
];
// pieces that look the same through a lens: never offered together
const LENS_ALIKE = [['jeans', 'trousers', 'shorts'], ['coat', 'shirt', 'raincoat', 'jacket', 'hoodie'],
  ['jumper', 'scarf', 'woolly hat'], ['gloves', 'socks', 'scarves'], ['dresses', 'skirts'], ['hoodies', 'caps', 'T-shirts'], ['dress', 'skirt', 'scarf', 'tie', 'shirt']];
const lensAlike = (a, b) => a.word === b.word || LENS_ALIKE.some(g => g.includes(a.word) && g.includes(b.word))
  || Boolean(a.id && b.id && alike(a.id, b.id));

const clothesThing = id => ({ id, key: id, src: img('clothes', id), word: wordOf(id), many: isMany(id), at: LENS[id] || ['50,50'] });
const otherSrc = t => `${FROM_UNITS}${t.src}.${t.src.startsWith('unit-01/') ? 'webp' : 'jpg'}`;   // the Unit 1 things are cut out
const otherThings = () => OTHER_THINGS.map(t => ({ ...t, key: t.word, src: otherSrc(t) })).filter(t => loaded.has(t.src));

function lensItem(thing, { level = 'extra', at = pickOne(thing.at), from = [] } = {}) {
  const start = thing.many ? 'These are' : 'This is a';
  const pic = { lens: { src: thing.src, at } };
  if (level === 'say') return drillItem(pic, ['___'], [gapOf(`${start} ${thing.word}.`)], [thing.key]);
  // the other words are of the same number, so the first answer does not give the second one away
  const others = [];
  for (const t of shuffle(from)) {
    if (others.length < 2 && Boolean(t.many) === Boolean(thing.many) && ![thing, ...others].some(o => lensAlike(o, t))) others.push(t);
  }
  return drillItem(pic, ['___ ___.'], [gapOf(start, ['This is a', 'These are']),
    gapOf(thing.word, shuffle([thing.word, ...others.map(t => t.word)]))], [thing.key]);
}
function makeLens(level = 'extra') {
  const clothes = everyday().map(clothesThing), others = otherThings(), all = [...clothes, ...others];
  if (clothes.length < 8) return [];
  const some = (list, many, n) => shuffle(list.filter(t => Boolean(t.many) === many)).slice(0, n);
  // two clothes words for one word of an earlier unit; as many "these" as "this"
  return shuffle([...some(clothes, false, 4), ...some(clothes, true, 4), ...some(others, false, 2), ...some(others, true, 2)])
    .slice(0, ROUND_DRILL).map(t => lensItem(t, { level, from: all }));
}
const BOOK_LENS = ['gloves', 'shirt', 'jeans', 'scarf', 'woolly-hat', 'boots', 'dress', 'trousers', 'hoodie', 'skirt'];
function bookLens() {
  const all = everyday().map(clothesThing);
  return BOOK_LENS.filter(clothesReady).map(id => lensItem(clothesThing(id), { at: LENS[id][0], from: all }));
}

// ── ASK AND ANSWER ─────────────────────────────────────────────
// worn: 'colour id' for each thing (id: a line of CLOTHES). who: he, she, it or they.
// cast: cut-out pictures from bank/images/cast/. scene + crop [x, y, w]: a square piece of a Describe it! picture (animals since 2026-12-24).
const DRESSED = [
  // the family in the new look (2026-12-20); 'also': what they wear that must not come up as a wrong answer
  { cast: ['dad'], who: 'he', worn: ['white t-shirt', 'black boots'], also: ['trousers', 'jeans', 'shirt'] },
  { cast: ['mum'], who: 'she', worn: ['blue shirt', 'white trainers'], also: ['trousers', 'jeans', 'shoes', 't-shirt'] },
  { cast: ['grandma'], who: 'she', worn: ['white shirt', 'black skirt'], also: ['dress', 'sandals', 'slippers', 'shoes', 't-shirt'] },
  { cast: ['grandpa'], who: 'he', worn: ['grey shirt', 'brown trousers', 'green boots'], also: ['jeans'] },
  { cast: ['sam'], name: 'Sam', who: 'he', worn: ['yellow t-shirt', 'blue shorts', 'red trainers'], also: ['socks', 'shoes'] },
  { cast: ['alice'], name: 'Alice', who: 'she', worn: ['white t-shirt', 'yellow trainers'], also: ['socks', 'shoes', 'dress', 'skirt', 'shorts'] },
  { cast: ['brother'], who: 'he', worn: ['orange hoodie', 'grey trousers', 'white trainers'] },
  { cast: ['sister'], who: 'she', worn: ['yellow t-shirt', 'grey shorts', 'white trainers'], also: ['socks', 'shoes'] },
  { cast: ['aunt'], who: 'she', worn: ['blue jeans', 'grey trainers'], also: ['t-shirt', 'trousers', 'shoes'] },
  { cast: ['uncle'], who: 'he', worn: ['white t-shirt', 'blue jeans', 'brown boots'], also: ['trousers', 'shoes'] },
  { cast: ['cousin'], who: 'she', worn: ['grey dress', 'pink sandals'], also: ['shoes'] },
  { cast: ['ben'], who: 'he', worn: ['green hoodie', 'blue jeans'], also: ['trainers'] },
  { cast: ['ruby'], who: 'she', worn: ['orange t-shirt', 'blue skirt', 'red shoes'], also: ['socks'] },
  { cast: ['zoe'], who: 'she', worn: ['green trousers'], also: ['jumper', 'trainers'] },
  { cast: ['omar'], who: 'he', worn: ['yellow t-shirt', 'blue shorts', 'red cap', 'blue trainers'] },
  // two people in the same thing
  { cast: ['sam', 'omar'], name: 'Sam and Omar', who: 'they', worn: ['blue shorts'], also: ['t-shirt', 'trainers', 'cap'] },
  { cast: ['sam', 'alice'], name: 'Sam and Alice', who: 'they', worn: ['white socks'], also: ['t-shirt', 'trainers', 'shorts'] },
  // pieces of the Describe it! scenes
  { scene: 'cool-morning', crop: [43.3, 76.5, 20], name: 'the monkey', who: 'it', worn: ['blue shirt', 'red gloves'], also: ['coat'] },
  { scene: 'cool-morning', crop: [69.5, 81, 20], name: 'the dog', who: 'it', worn: ['red boots'] },
  { scene: 'cool-morning', crop: [85.5, 72, 28], name: 'the goat', who: 'it', worn: ['yellow shorts', 'black sunglasses'] },
  { scene: 'mountain', crop: [27, 63, 52], name: 'the bear', who: 'it', worn: ['green trousers', 'black boots'], also: ['jeans'] },
  { scene: 'mountain', crop: [50.7, 58, 42], name: 'the buffalo', who: 'it', worn: ['blue coat'], also: ['trousers', 'gloves', 'jumper', 'shirt', 'jacket'] },
  { scene: 'mountain', crop: [72.5, 68, 37], name: 'the penguin', who: 'it', worn: ['red scarf'], also: ['woolly-hat'] },
  { scene: 'mountain', crop: [87, 78.5, 21], name: 'the duck', who: 'it', worn: ['red woolly-hat'] },
  { scene: 'night-market', crop: [25, 58, 48], name: 'the elephant', who: 'it', worn: ['pink skirt'], also: ['dress'] },
  { scene: 'night-market', crop: [47, 77, 23], name: 'the monkey', who: 'it', worn: ['white shirt'] },
  { scene: 'night-market', crop: [83.5, 65, 32], name: 'the crocodile', who: 'it', worn: ['yellow scarf'] },
  { scene: 'dressing-up', crop: [30, 49, 60], name: 'the lion', who: 'it', worn: ['red dress', 'big sun-hat'], also: ['skirt', 'coat'] },
  { scene: 'dressing-up', crop: [45, 72, 30], name: 'the monkey', who: 'it', worn: ['big white shirt', 'black trousers'], also: ['jeans'] },
  { scene: 'dressing-up', crop: [82, 61, 36], name: 'the goat', who: 'it', worn: ['yellow scarf'] },
  { scene: 'pet-show', crop: [23, 50, 45], name: 'the goat', who: 'it', worn: ['blue jeans', 'black sunglasses'], also: ['trousers'] },
  { scene: 'pet-show', crop: [41, 62, 36], name: 'the dog', who: 'it', worn: ['green skirt', 'yellow boots'] },
  { scene: 'pet-show', crop: [63, 71, 22], name: 'the cat', who: 'it', worn: ['white shirt'], also: ['t-shirt'] },
  { scene: 'rainy-bus-stop', crop: [20, 60, 40], name: 'the giraffe', who: 'it', worn: ['white shirt', 'grey trousers'], also: ['jeans'] },
  { scene: 'rainy-bus-stop', crop: [38, 67, 36], name: 'the tiger', who: 'it', worn: ['yellow raincoat', 'green boots'], also: ['coat'] },
  { scene: 'rainy-bus-stop', crop: [63.5, 67, 28], name: 'the crocodile', who: 'it', worn: ['pink raincoat'], also: ['coat'] },
  // sheets "Unit 11 · Funny clothes 1 and 2" (docs/picture-prompts.html): images/people/<file>.webp;
  // todo: true on a line whose picture is not there yet
  { file: 'sam-tie', name: 'Sam', who: 'he', worn: ['green tie', 'yellow shorts', 'white shirt'], also: ['trainers'] },
  { file: 'alice-jumper', name: 'Alice', who: 'she', worn: ['purple jumper', 'orange skirt', 'brown boots'] },
  { file: 'dad-shorts', name: 'Dad', who: 'he', worn: ['pink t-shirt', 'green shorts'], also: ['slippers'] },
  { file: 'mum-raincoat', name: 'Mum', who: 'she', worn: ['green raincoat', 'yellow boots'], also: ['trousers'] },
  { file: 'grandma-hoodie', name: 'Grandma', who: 'she', worn: ['black hoodie', 'red trousers'], also: ['trainers', 'cap'] },
  { file: 'grandpa-scarf', name: 'Grandpa', who: 'he', worn: ['pink scarf', 'blue trousers'], also: ['shirt', 'slippers'] },
  { file: 'tiger-dress', name: 'the tiger', who: 'it', worn: ['red dress', 'white gloves'] },
  { file: 'crocodile-jeans', name: 'the crocodile', who: 'it', worn: ['blue jeans', 'orange tie'], also: ['shirt', 'trousers'] },
  { file: 'sam-alice-trousers', name: 'Sam and Alice', who: 'they', worn: ['red trousers'], also: ['t-shirt', 'trainers'] },
  { file: 'grandparents-raincoats', name: 'Grandma and Grandpa', who: 'they', worn: ['yellow raincoats'], also: ['boots', 'trousers'] },
  { file: 'monkeys-gloves', name: 'the monkeys', who: 'they', worn: ['green gloves'] },
  { file: 'ducks-boots', name: 'the ducks', who: 'they', worn: ['orange boots'] },
];
const dressedSrcs = d => (d.cast ? d.cast.map(c => `${CAST}${c}.png`) : [d.scene ? `${FROM_SCENES}${d.scene}.jpg?v=2` : `images/people/${d.file}.webp`]);
const dressedReady = () => DRESSED.filter(d => !d.todo && dressedSrcs(d).every(s => loaded.has(s)));
const dressedName = d => d.name || d.cast.map(c => PEOPLE[c].name).join(' and ');

// 'big white shirt' → the id (shirt) and the words with their article: "a big white shirt", "grey trousers"
const PLURALS = { skirts: 'skirt', raincoats: 'raincoat' };      // two people, two skirts
function wornThing(text) {
  const words = text.split(' '), last = words.pop(), id = PLURALS[last] || last;
  const many = Boolean(PLURALS[last]) || isMany(id);
  const full = [...words, PLURALS[last] ? last : wordOf(id)].join(' ');
  return { id, many, colour: words[words.length - 1], phrase: (many ? '' : /^[aeiou]/.test(full) ? 'an ' : 'a ') + full };
}

const WEAR_COLOURS = ['red', 'blue', 'green', 'yellow', 'pink', 'white', 'black', 'brown', 'orange', 'purple'];
const COLOURS_CLOSE = [['red', 'orange', 'pink'], ['orange', 'yellow', 'brown'], ['black', 'brown', 'grey'], ['white', 'yellow'], ['purple', 'pink', 'blue'], ['blue', 'green'], ['blue', 'grey', 'black']];
const closeColours = (a, b) => a === b || COLOURS_CLOSE.some(g => g.includes(a) && g.includes(b));
// two wrong answers: the same thing in another colour, and another thing (not worn) in the same colour
function wrongClothes(d, thing) {
  const on = [...d.worn.map(t => wornThing(t).id), ...(d.also || [])];
  const name = thing.many && !isMany(thing.id) ? thing.id + 's' : thing.id;
  const colour = pickOne(WEAR_COLOURS.filter(c => !closeColours(c, thing.colour)));
  const otherId = pickOne(Object.keys(CLOTHES).filter(id => !ONE_OF_A_PAIR.includes(id) && !isCopies(id))
    .filter(id => isMany(id) === thing.many && !on.some(o => alike(o, id))));
  return [wornThing(`${colour} ${name}`).phrase, wornThing(`${thing.colour} ${otherId}`).phrase];
}

const BE = { I: 'I’m', he: 'He’s', she: 'She’s', it: 'It’s', they: 'They’re' };
const ASKS = { I: 'you', he: 'he', she: 'she', they: 'they' };
// way: 'be' (What are / What's, then I'm / He's …), 'who' (he / she / you, then the clothes), 'ing' (is / are, then wearing)
// self: the person in the picture answers about themselves (I'm …); in the others two children talk about the picture
function askItemFor(d, { level = 'extra', way = 'be', self = false, worn } = {}) {
  const who = self ? 'I' : d.who;
  // Say it: everything they wear (two things), as the class will name all of it
  const things = (worn || (level === 'say' && d.worn.slice(0, 2)) || shuffle(d.worn).slice(0, way === 'be' && d.worn.length > 1 && Math.random() < .4 ? 2 : 1)).map(wornThing);
  const clothes = things.map(t => t.phrase).join(' and ');
  const about = who === 'it' ? dressedName(d) : ASKS[who];
  const are = who === 'I' || who === 'they';
  const [asker, other] = shuffle(KIDS.filter(id => !(d.cast || []).includes(id)));
  const extra = { dressed: d, asker, answerer: self ? d.cast[0] : other };
  const keys = [(d.cast || [d.scene || d.file, d.name]).join('-')];
  const ask = are ? 'What are' : 'What’s';
  if (level === 'say') return drillItem(extra, ['___', '___'], [gapOf(`${ask} ${about} wearing?`), gapOf(`${BE[who]} wearing ${clothes}.`)], keys);
  if (who === 'it' && way === 'who') way = 'ing';
  if (way === 'who') {
    const asks = who === 'I' ? ['you', 'he', 'she'] : who === 'they' ? ['he', 'she', 'they'] : ['he', 'she'];
    return drillItem(extra, [`${ask} ___ wearing?`, `${BE[who]} wearing ___.`],
      [gapOf(about, asks), gapOf(clothes, shuffle([clothes, ...wrongClothes(d, things[0])]))], keys);
  }
  if (way === 'ing') {
    return drillItem(extra, [`What ___ ${about} wearing?`, `${BE[who]} ___ ${clothes}.`],
      [gapOf(are ? 'are' : 'is', ['are', 'is']), gapOf('wearing', shuffle(['wear', 'wearing']))], keys);
  }
  const answers = who === 'they' ? ['He’s', 'She’s', 'They’re'] : who === 'it' ? ['I’m', 'It’s', 'They’re'] : ['I’m', 'He’s', 'She’s'];
  return drillItem(extra, [`___ ${about} wearing?`, `___ wearing ${clothes}.`],
    [gapOf(ask, ['What are', 'What’s']), gapOf(BE[who], answers)], keys);
}

function makeAsk(level = 'extra') {
  const all = dressedReady(), used = new Set();
  // nobody comes twice in a round
  const take = (test, n) => {
    const out = [];
    for (const d of shuffle(all.filter(test))) {
      const names = dressedName(d).split(' and ');
      if (out.length === n || names.some(x => x !== 'the man' && used.has(x))) continue;
      names.forEach(x => used.add(x));
      out.push(d);
    }
    return out;
  };
  const they = take(d => d.who === 'they', 2), self = take(d => d.cast && d.cast.length === 1, 3);
  const rest = [...they, ...take(d => d.who === 'he', 2), ...take(d => d.who === 'she', 2), ...take(d => d.who === 'it', 3)];
  const ways = shuffle(['be', 'be', 'be', 'be', 'be', 'be', 'who', 'who', 'who', 'ing', 'ing', 'ing']);
  return shuffle([...self.map(d => [d, true]), ...rest.map(d => [d, false])])
    .map(([d, me], k) => askItemFor(d, { level, way: ways[k], self: me }));
}
// [who (cast), what, the person speaks for themselves?]
const BOOK_ASK = [['ruby', 'blue skirt', true], ['omar', 'yellow t-shirt'], ['zoe', 'green trousers'], ['dad', 'white t-shirt', true], ['grandma', 'black skirt'],
  ['ben', 'green hoodie'], ['sister', 'grey shorts', true], ['brother', 'orange hoodie'], ['cousin', 'pink sandals'], ['grandpa', 'brown trousers', true]];
function bookAsk() {
  return BOOK_ASK.map(([who, what, self]) => [dressedReady().find(d => d.cast && d.cast.length === 1 && d.cast[0] === who), what, self])
    .filter(([d]) => d).map(([d, what, self]) => askItemFor(d, { self: Boolean(self), worn: [what] }));
}

// ── ON THE SCREEN ──────────────────────────────────────────────
// the pictures only the drills use (loadPictures in data.js has the clothes and the cast)
[...new Set([...OTHER_THINGS.map(otherSrc), ...DRESSED.filter(d => !d.todo).flatMap(dressedSrcs)])].forEach(src => {
  const picture = new Image();
  picture.onload = () => loaded.add(src);
  picture.src = src;
});

// the piece of a square picture in the round lens; when the item is solved the lens opens to the whole picture
function lensHtml({ src, at }) {
  const [x, y, w = LENS_WIDE] = at.split(',').map(Number), zoom = 100 / w;
  const near = `translate(${50 - x * zoom}%, ${50 - y * zoom}%) scale(${zoom})`;
  return `<div class="lens ${state.solved ? 'open' : ''}" style="--near: ${near}"><div class="lens-glass"><img src="${src}" alt=""></div><i></i></div>`;
}
// a square piece of a 4:3 scene, kept inside the picture
function cropHtml(src, [x, y, w]) {
  const wide = 10000 / w, high = wide * .75, keep = (v, size) => Math.min(0, Math.max(100 - size, v));
  return `<div class="dressed-crop"><img src="${src}" alt="" style="width: ${wide}%; left: ${keep(50 - x / 100 * wide, wide)}%; top: ${keep(50 - y / 100 * high, high)}%"></div>`;
}
function dressedHtml(d) {
  const name = dressedName(d), pics = dressedSrcs(d);
  const inside = d.cast ? pics.map(src => `<img class="person-big" src="${src}" alt="">`).join('') : d.crop ? cropHtml(pics[0], d.crop)
    : `<div class="dressed-crop whole"><img src="${pics[0]}" alt=""></div>`;
  return `<div class="dressed ${d.cast ? 'cast' : ''}"><div class="dressed-pics">${inside}</div>
    <div class="person-name">${name[0].toUpperCase() + name.slice(1)}</div></div>`;
}

// written in letter by letter; a long answer goes to the next line only between words
function inkWords(text) {
  let n = 0;
  return text.split(' ').map(w => {
    const html = `<span class="ink-word">${inkHtml(w, { start: n * 55 })}</span>`;
    n += w.length;
    return html;
  }).join(' ');
}

function drillHtml(item) {
  let g = 0;
  const now = item.gaps[state.gap];
  const text = line => line.replace(/___/g, () => {
    const k = g++, gap = item.gaps[k];
    if (state.solved || k < state.gap) return `<b class="filled">${k === (state.solved ? item.gaps.length : state.gap) - 1 ? inkWords(gap.fill) : gap.fill}</b>`;
    return `<span class="gap ${k === state.gap ? 'now' : ''} ${gap.choices ? '' : 'whole'}">&nbsp;</span>`;
  });
  const head = who => `<div class="drill-head"><img src="${CAST}${who}.png" alt=""></div>`;
  const rows = item.dressed
    ? `<div class="row s0">${head(item.asker)}<div class="say">${text(item.lines[0])}</div></div>
       <div class="row s1"><div class="say">${text(item.lines[1])}</div>${head(item.answerer)}</div>`
    : item.lines.map(l => `<div class="say">${text(l)}</div>`).join('');
  const buttons = state.solved || !now.choices ? '' : now.choices.map((c, k) => `<button class="choice ${state.tried.includes(k) ? 'wrong' : ''}
    ${state.shake === k ? 'shake' : ''}" data-act="choose" data-k="${k}">${c}</button>`).join('');
  return `${item.dressed ? dressedHtml(item.dressed) : lensHtml(item.lens)}
    <div class="drill-side">${rows}<div class="choices">${buttons}</div></div>`;
}
