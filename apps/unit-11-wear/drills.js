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
  { src: 'unit-01/computer', word: 'computer', at: ['42,50', '42,28'] },
  { src: 'unit-01/cupboard', word: 'cupboard', at: ['50,38', '50,66'] },
  { src: 'unit-01/drawers', word: 'drawers', many: true, at: ['40,52', '42,68'] },
  { src: 'unit-01/pencil-case', word: 'pencil case', at: ['34,60', '50,36'] },
  { src: 'unit-01/table', word: 'table', at: ['28,52', '70,36'] },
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
const otherThings = () => OTHER_THINGS.map(t => ({ ...t, key: t.word, src: `${FROM_UNITS}${t.src}.jpg` })).filter(t => loaded.has(t.src));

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
// cast: cut-out pictures from bank/images/cast/. scene + crop [x, y, w]: a square piece of a Describe it! picture.
// Sam and Alice only come in scene pictures: their cast pictures change clothes in December.
const DRESSED = [
  { cast: ['dad'], who: 'he', worn: ['red shirt', 'blue jeans', 'brown boots'] },
  { cast: ['mum'], who: 'she', worn: ['green skirt'], also: ['t-shirt', 'shoes', 'jumper'] },
  { cast: ['grandma'], who: 'she', worn: ['pink dress'], also: ['shoes', 'jumper'] },
  { cast: ['grandpa'], who: 'he', worn: ['blue cap', 'grey trousers'], also: ['shirt', 'shoes'] },
  { cast: ['brother'], who: 'he', worn: ['orange hoodie', 'grey trousers', 'white trainers'] },
  { cast: ['sister'], who: 'she', worn: ['blue jacket', 'green skirt'], also: ['t-shirt', 'trainers'] },
  { cast: ['aunt'], who: 'she', worn: ['red dress'], also: ['sandals'] },
  { cast: ['uncle'], who: 'he', worn: ['brown boots'], also: ['t-shirt', 'trousers'] },
  { cast: ['cousin'], who: 'she', worn: ['pink raincoat', 'red boots'], also: ['trousers'] },
  { cast: ['ben'], who: 'he', worn: ['green hoodie', 'blue jeans'], also: ['trainers'] },
  { cast: ['ruby'], who: 'she', worn: ['orange t-shirt', 'blue skirt', 'red shoes'], also: ['socks'] },
  { cast: ['zoe'], who: 'she', worn: ['green trousers'], also: ['jumper', 'trainers'] },
  { cast: ['omar'], who: 'he', worn: ['yellow t-shirt', 'blue shorts', 'red cap', 'blue trainers'] },
  // two people in the same thing
  { cast: ['dad', 'ben'], who: 'they', worn: ['blue jeans'], also: ['shirt', 'hoodie', 'boots'] },
  { cast: ['brother', 'grandpa'], who: 'they', worn: ['grey trousers'], also: ['hoodie', 'shirt', 'cap', 'shoes'] },
  { cast: ['dad', 'uncle'], who: 'they', worn: ['brown boots'], also: ['shirt', 'jeans'] },
  { cast: ['mum', 'sister'], who: 'they', worn: ['green skirts'], also: ['t-shirt', 'shoes', 'jacket'] },
  // pieces of the Describe it! scenes
  { scene: 'mountain', crop: [84.5, 66, 27], name: 'Sam', who: 'he', worn: ['yellow jumper'], also: ['woolly-hat', 'scarf', 'jeans'] },
  { scene: 'rainy-bus-stop', crop: [38, 62, 20], name: 'Sam', who: 'he', worn: ['yellow raincoat', 'green boots'], also: ['shorts'] },
  { scene: 'dressing-up', crop: [21, 62, 33], name: 'Sam', who: 'he', worn: ['big white shirt', 'brown trousers'], also: ['boots'] },
  { scene: 'cool-morning', crop: [25, 58, 37], name: 'Sam', who: 'he', worn: ['orange jacket', 'red gloves'], also: ['scarf', 'woolly-hat', 'jeans', 'coat'] },
  { scene: 'cool-morning', crop: [76, 58, 33], name: 'Alice', who: 'she', worn: ['blue coat'] },
  { scene: 'rainy-bus-stop', crop: [51, 62, 22], name: 'Alice', who: 'she', worn: ['pink raincoat', 'green boots'] },
  { scene: 'dressing-up', crop: [47.5, 64, 33], name: 'Alice', who: 'she', worn: ['pink dress', 'big sun-hat'], also: ['sunglasses'] },
  { scene: 'rainy-bus-stop', crop: [14, 56, 25], name: 'the man', who: 'he', worn: ['white shirt', 'grey trousers'], also: ['tie'] },
  { scene: 'cool-morning', crop: [44.5, 50, 24], name: 'the man', who: 'he', worn: ['brown shorts', 'black sunglasses'], also: ['t-shirt'] },
  { scene: 'mountain', crop: [57, 55, 27], name: 'Grandpa', who: 'he', worn: ['green coat', 'brown trousers'], also: ['shirt', 'boots'] },
  { scene: 'rainy-bus-stop', crop: [44, 62, 28], name: 'Sam and Alice', who: 'they', worn: ['green boots'], also: ['raincoat', 'shorts'] },
  { scene: 'pet-show', crop: [13.5, 60, 21], name: 'the cat', who: 'it', worn: ['orange hoodie'] },
  { scene: 'pet-show', crop: [34, 58, 25], name: 'the dog', who: 'it', worn: ['green skirt', 'yellow boots'] },
  { scene: 'pet-show', crop: [56, 57, 31], name: 'the goat', who: 'it', worn: ['blue jeans', 'black sunglasses'] },
  { scene: 'night-market', crop: [38.5, 70, 24], name: 'the elephant', who: 'it', worn: ['pink hoodie'] },
  { scene: 'mountain', crop: [71, 80, 25], name: 'the penguin', who: 'it', worn: ['red scarf'] },
  { scene: 'washing-day', crop: [63, 18.5, 24], name: 'the monkey', who: 'it', worn: ['orange t-shirt'], also: ['trousers'] },
  { scene: 'rainy-bus-stop', crop: [26.5, 61, 16], name: 'the frog', who: 'it', worn: ['red raincoat'], also: ['coat'] },
  { scene: 'cool-morning', crop: [60.8, 72, 18], name: 'the dog', who: 'it', worn: ['red scarf', 'red boots'] },
  // sheets "Unit 11 · Funny clothes 1 and 2" (docs/picture-prompts.html): images/people/<file>.jpg;
  // todo: true on a line whose picture is not there yet
  { file: 'sam-tie', name: 'Sam', who: 'he', worn: ['green tie', 'yellow shorts', 'white shirt'], also: ['trainers'] },
  { file: 'alice-jumper', name: 'Alice', who: 'she', worn: ['purple jumper', 'orange skirt', 'brown boots'] },
  { file: 'dad-shorts', name: 'Dad', who: 'he', worn: ['pink t-shirt', 'green shorts'], also: ['slippers'] },
  { file: 'mum-raincoat', name: 'Mum', who: 'she', worn: ['green raincoat', 'yellow boots'] },
  { file: 'grandma-hoodie', name: 'Grandma', who: 'she', worn: ['black hoodie', 'red trousers'], also: ['trainers', 'cap'] },
  { file: 'grandpa-scarf', name: 'Grandpa', who: 'he', worn: ['pink scarf', 'blue trousers'], also: ['shirt', 'slippers'] },
  { file: 'tiger-dress', name: 'the tiger', who: 'it', worn: ['pink dress', 'white gloves'] },
  { file: 'crocodile-jeans', name: 'the crocodile', who: 'it', worn: ['blue jeans', 'yellow tie'] },
  { file: 'sam-alice-trousers', name: 'Sam and Alice', who: 'they', worn: ['red trousers'], also: ['t-shirt', 'trainers'] },
  { file: 'grandparents-raincoats', name: 'Grandma and Grandpa', who: 'they', worn: ['yellow raincoats'], also: ['boots'] },
  { file: 'monkeys-gloves', name: 'the monkeys', who: 'they', worn: ['green gloves'] },
  { file: 'ducks-boots', name: 'the ducks', who: 'they', worn: ['red boots'] },
];
const dressedSrcs = d => (d.cast ? d.cast.map(c => `${CAST}${c}.png`) : [d.scene ? `${FROM_SCENES}${d.scene}.jpg` : `images/people/${d.file}.jpg`]);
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
const BOOK_ASK = [['ruby', 'blue skirt', true], ['omar', 'yellow t-shirt'], ['zoe', 'green trousers'], ['dad', 'red shirt', true], ['grandma', 'pink dress'],
  ['ben', 'green hoodie'], ['sister', 'blue jacket', true], ['brother', 'orange hoodie'], ['cousin', 'red boots'], ['grandpa', 'grey trousers', true]];
function bookAsk() {
  return BOOK_ASK.map(([who, what, self]) => [dressedReady().find(d => d.cast && d.cast.length === 1 && d.cast[0] === who), what, self])
    .filter(([d]) => d).map(([d, what, self]) => askItemFor(d, { self: Boolean(self), worn: [what] }));
}

// ── ON THE SCREEN ──────────────────────────────────────────────
// the pictures only the drills use (loadPictures in data.js has the clothes and the cast)
[...new Set([...OTHER_THINGS.map(t => `${FROM_UNITS}${t.src}.jpg`), ...DRESSED.filter(d => !d.todo).flatMap(dressedSrcs)])].forEach(src => {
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
