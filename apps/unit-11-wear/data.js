// Words and the three pair dialogues of Unit 11 (Family and Friends 2, What are you wearing?).
//
// A dialogue is a list of steps, and one press of the wheel button shows the next step.
// In a line, who is 0 (the student who starts), 1 (the partner) or 'both' (together).
// ___ is a gap: the child fills it aloud, helped by the picture and its name.

// acting cues (images/cues/, the same drawings as Unit 10); a cue without a picture keeps its emoji
const CUES = {
  'Look!': 'look', 'Thumbs up!': 'thumbs-up', 'Nod your head!': 'nod', 'Shake your head!': 'shake-head',
  'Think…': 'think', 'Wave goodbye!': 'wave', 'Put it on!': 'put-on', 'Take it off!': 'take-off',
};
const cueHtml = ([emoji, text]) => (CUES[text] ? `<img class="cue" src="images/cues/${CUES[text]}.png" alt="">` : `<i>${emoji}</i>`);

// ── CLOTHES ────────────────────────────────────────────────────
// id: the picture, images/clothes/<id>.jpg. word: what we say. many: true for "these are" words
// (gloves, jeans) and for pictures of two or more of a thing (two caps: "caps").
// A picture that is not there yet is left out of every game, so a new picture joins by itself once its
// file is in images/clothes/ (the prompts are in docs/picture-prompts.html, "Unit 11 · This is / These are").
// todo: not drawn yet, so the picture is not even looked for; take it away once the picture is in images/clothes/.
// one: the "one of them" picture of a "many" word, for the one-or-many questions (sock / socks).
const CLOTHES = {
  // drawn
  'skirt':      { word: 'skirt' },
  'scarf':      { word: 'scarf' },
  'shirt':      { word: 'shirt' },
  'dress':      { word: 'dress' },
  'hoodie':     { word: 'hoodie' },
  'coat':       { word: 'coat' },
  'jumper':     { word: 'jumper' },
  'raincoat':   { word: 'raincoat' },
  't-shirt':    { word: 'T-shirt' },
  'woolly-hat': { word: 'woolly hat' },
  'sun-hat':    { word: 'sun hat' },
  'tie':        { word: 'tie' },
  'gloves':     { word: 'gloves', many: true },
  'jeans':      { word: 'jeans', many: true },
  'boots':      { word: 'boots', many: true },
  'trousers':   { word: 'trousers', many: true },
  'shorts':     { word: 'shorts', many: true },
  'sunglasses': { word: 'sunglasses', many: true },
  // to draw (sheet "Unit 11 · More clothes"): they join when the picture is there
  'cap':        { word: 'cap', todo: true },
  'jacket':     { word: 'jacket', todo: true },
  'socks':      { word: 'socks', many: true, one: 'sock', todo: true },
  'shoes':      { word: 'shoes', many: true, one: 'shoe', todo: true },
  'trainers':   { word: 'trainers', many: true, one: 'trainer', todo: true },
  'sandals':    { word: 'sandals', many: true, todo: true },
  'slippers':   { word: 'slippers', many: true, todo: true },
  'pyjamas':    { word: 'pyjamas', many: true, todo: true },
  'mittens':    { word: 'mittens', many: true, todo: true },
  // sheet "Unit 11 · One or many": one of a pair, and two or three of a thing
  'sock':       { word: 'sock', todo: true },
  'shoe':       { word: 'shoe', todo: true },
  'trainer':    { word: 'trainer', todo: true },
  'glove':      { word: 'glove', manyOf: 'gloves', todo: true },
  'boot':       { word: 'boot', manyOf: 'boots', todo: true },
  't-shirts':   { word: 'T-shirts', many: true, one: 't-shirt', todo: true },
  'caps':       { word: 'caps', many: true, one: 'cap', todo: true },
  'scarves':    { word: 'scarves', many: true, one: 'scarf', todo: true },
  'dresses':    { word: 'dresses', many: true, one: 'dress', todo: true },
  'hoodies':    { word: 'hoodies', many: true, one: 'hoodie', todo: true },
  'skirts':     { word: 'skirts', many: true, one: 'skirt', todo: true },
};
// the pairs of "one" and "many" pictures (sock / socks, glove / gloves)
Object.entries(CLOTHES).forEach(([id, c]) => { if (c.manyOf) CLOTHES[c.manyOf].one = id; });

const wordOf = id => CLOTHES[id].word;
const isMany = id => Boolean(CLOTHES[id].many);
// "a scarf", "gloves"
const withA = id => (isMany(id) ? '' : 'a ') + wordOf(id);
// "This is" / "These are", "it" / "they"
const thisIs = id => (isMany(id) ? 'These are' : 'This is');
const clothesCard = (id, extra = {}) => ({ group: 'clothes', id, label: wordOf(id), ...extra });
const img = (group, id) => `images/${group}/${id}.jpg`;

// ── PEOPLE: what the cast wear in their pictures (bank/images/cast/) ─────────────────
// Only clothes that are clearly in the picture and have a word here. Sam and Alice are not in the list:
// in December they wear their New Year clothes (shared/season.js), so their clothes change.
const CAST = '../../bank/images/cast/';
const PEOPLE = {
  dad:     { name: 'Dad',        he: true,  wears: ['shirt', 'jeans', 'boots'] },
  mum:     { name: 'Mum',        he: false, wears: ['skirt'] },
  grandma: { name: 'Grandma',    he: false, wears: ['dress'] },
  grandpa: { name: 'Grandpa',    he: true,  wears: ['shirt', 'trousers', 'cap'] },
  brother: { name: 'Jake',       he: true,  wears: ['hoodie', 'trousers', 'trainers'] },
  sister:  { name: 'Lily',       he: false, wears: ['jacket', 't-shirt', 'skirt'] },
  aunt:    { name: 'Aunt Rosa',  he: false, wears: ['dress'] },
  uncle:   { name: 'Uncle Paul', he: true,  wears: ['t-shirt', 'boots'] },
  cousin:  { name: 'Ella',       he: false, wears: ['raincoat', 'boots'] },
  ben:     { name: 'Ben',        he: true,  wears: ['hoodie', 'jeans', 'trainers'] },
  ruby:    { name: 'Ruby',       he: false, wears: ['t-shirt', 'skirt', 'shoes'] },
  zoe:     { name: 'Zoe',        he: false, wears: ['jumper', 'trousers'] },
  omar:    { name: 'Omar',       he: true,  wears: ['t-shirt', 'shorts', 'cap', 'trainers'] },
};
const personCard = (id, extra = {}) => ({ src: CAST + id + '.png', label: PEOPLE[id].name, person: true, ...extra });
const heShe = id => (PEOPLE[id].he ? 'he' : 'she');
const HeShe = id => (PEOPLE[id].he ? 'He' : 'She');

const line = (who, text, tone = '') => ({ who, text, tone });

// ── PICTURES ───────────────────────────────────────────────────
// Only cards whose picture has loaded are used; index.html calls this once at the start.
const srcOf = c => c.src || img(c.group, c.id);
const loaded = new Set();
function loadPictures() {
  const srcs = [...Object.keys(CLOTHES).filter(id => !CLOTHES[id].todo).map(id => srcOf(clothesCard(id))), ...Object.keys(PEOPLE).map(id => srcOf(personCard(id)))];
  srcs.forEach(src => {
    const picture = new Image();
    picture.onload = () => loaded.add(src);
    picture.src = src;
  });
}
const ready = c => loaded.has(srcOf(c));
const clothesReady = id => ready(clothesCard(id));
const allClothes = () => Object.keys(CLOTHES).filter(clothesReady);
// "one of a pair" pictures (one sock) only come in the one-or-many questions: "This is a sock" is odd elsewhere
const ONE_OF_A_PAIR = ['sock', 'shoe', 'trainer', 'glove', 'boot'];
const everyday = () => allClothes().filter(id => !ONE_OF_A_PAIR.includes(id));
const ones = () => everyday().filter(id => !isMany(id));
const manys = () => everyday().filter(isMany);
// what a person is wearing that has a picture (the words they wear without a picture are left out)
const wearsReady = p => PEOPLE[p].wears.filter(id => CLOTHES[id] && clothesReady(id));
const peopleReady = () => Object.keys(PEOPLE).filter(p => ready(personCard(p)) && wearsReady(p).length);

const pickOne = list => list[Math.floor(Math.random() * list.length)];
// the list, or the fallback while fewer than n of its pictures have loaded
const atLeast = (n, list, fallback) => (list.length >= n ? list : fallback);
// "a skirt and boots": one or two things, in the order given
const andList = ids => ids.map(withA).join(' and ');

// ── THE DIALOGUES ──────────────────────────────────────────────
// deal() is what chance decides for one talk; steps(deal) is what the screen shows, in order.
const TALKS = {
  today: {
    name: 'What are you wearing?',
    picture: { group: 'clothes', id: 'hoodie' },
    deal() {
      // each child gets one "a …" thing and one "…s" thing, all four different
      const one = shuffle(atLeast(2, ones(), ['skirt', 'scarf', 'shirt', 'dress']));
      const many = shuffle(atLeast(2, manys(), ['gloves', 'jeans', 'boots', 'trousers']));
      return {
        // what the partner (1) wears, and what the one who starts (0) wears
        wears1: [one[0], many[0]], wears0: [one[1], many[1]],
        hello: pickOne(['Hello! What are you wearing today?', 'Hi! What are you wearing?', 'Look at me! What are you wearing today?']),
        like: pickOne([0, 1]),
        thanks: pickOne(['Thank you!', 'Thanks!', 'Thank you! I like your ___ too!']),
      };
    },
    steps(d) {
      const cards = ids => ids.map(id => clothesCard(id));
      const liked = d.wears1[d.like], back = d.wears0[d.like];
      return [
        { say: [line(0, d.hello), line(1, 'I’m wearing a ___ and ___.')],
          cards: cards(d.wears1), act: ['👕', 'Show your clothes!'] },
        { say: [line(1, 'What are you wearing?'), line(0, 'I’m wearing a ___ and ___.')],
          cards: cards(d.wears0), act: ['👕', 'Show your clothes!'] },
        { say: [line(0, 'I like your ___!'), line(1, d.thanks)],
          cards: d.thanks.includes('___') ? [clothesCard(liked), clothesCard(back)] : [clothesCard(liked)], act: ['👍', 'Thumbs up!'] },
      ];
    },
  },

  look: {
    name: 'What’s he wearing?',
    picture: { src: CAST + 'grandpa.png' },
    deal() {
      const people = atLeast(2, peopleReady(), ['dad', 'grandma', 'zoe']);
      const first = draw('look-first', people);
      const second = pickOne(people.filter(p => p !== first && PEOPLE[p].he !== PEOPLE[first].he)) || pickOne(people.filter(p => p !== first)) || first;
      const two = p => shuffle(wearsReady(p).length ? wearsReady(p) : PEOPLE[p].wears).slice(0, 2);
      return { first, second, firstWears: two(first), secondWears: two(second),
        look: pickOne(['Look! That’s ___.', 'Look! This is ___.', 'Who’s that? It’s ___.']) };
    },
    steps(d) {
      const turn = (p, wears, asker) => [
        { say: [line(asker, d.look)], cards: [personCard(p)], act: ['👀', 'Look!'] },
        { say: [line(1 - asker, `What’s ${heShe(p)} wearing?`), line(asker, `${HeShe(p)}’s wearing ${isMany(wears[0]) ? '' : 'a '}___${wears.length > 1 ? ` and ${isMany(wears[1]) ? '' : 'a '}___` : ''}.`)],
          cards: [personCard(p), ...wears.map(id => clothesCard(id))], act: ['🤔', 'Think…'] },
      ];
      return [
        ...turn(d.first, d.firstWears, 0),
        ...turn(d.second, d.secondWears, 1),
        { say: [line('both', 'Bye-bye!')], cards: [personCard(d.first), personCard(d.second)], act: ['👋', 'Wave goodbye!'] },
      ];
    },
  },

  lost: {
    name: 'Is this your scarf?',
    picture: { group: 'clothes', id: 'scarf' },
    deal() {
      // two things each: one "Is this …?", one "Are these …?"; one of the two is not theirs
      const one = shuffle(atLeast(2, ones(), ['scarf', 'dress', 'hoodie', 'shirt']));
      const many = shuffle(atLeast(2, manys(), ['gloves', 'boots', 'jeans', 'trousers']));
      const notMine = pickOne([0, 1]), notYours = pickOne([0, 1]);
      return {
        first: [{ id: one[0], mine: notMine !== 0 }, { id: many[0], mine: notMine !== 1 }],
        second: [{ id: many[1], mine: notYours !== 0 }, { id: one[1], mine: notYours !== 1 }],
        found: pickOne(['Look! What’s this?', 'Oh! What’s this?', 'Look what I’ve got!']),
      };
    },
    steps(d) {
      const ask = id => (isMany(id) ? 'Are these your ___?' : 'Is this your ___?');
      const answer = x => (x.mine ? (isMany(x.id) ? 'Yes, they are. Thank you!' : 'Yes, it is. Thank you!')
        : (isMany(x.id) ? 'No, they aren’t.' : 'No, it isn’t.'));
      const one = (x, asker) => ({ say: [line(asker, ask(x.id)), line(1 - asker, answer(x), x.mine ? 'good' : 'bad')],
        cards: [clothesCard(x.id, { mark: x.mine ? 'yes' : 'no' })], act: x.mine ? ['🙂', 'Nod your head!'] : ['🙅', 'Shake your head!'] });
      return [
        { say: [line(0, d.found)], cards: d.first.map(x => clothesCard(x.id)), act: ['👀', 'Look!'] },
        ...d.first.map(x => one(x, 0)),
        { say: [line(1, d.found)], cards: d.second.map(x => clothesCard(x.id)), act: ['👀', 'Look!'] },
        ...d.second.map(x => one(x, 1)),
      ];
    },
  },
};
