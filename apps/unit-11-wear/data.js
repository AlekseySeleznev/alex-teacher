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
// id: the picture, images/clothes/<id>.webp. word: what we say. many: true for "these are" words
// (gloves, jeans) and for pictures of two or more of a thing (two caps: "caps").
// A picture that is not there yet is left out of every game, so a new picture joins by itself once its
// file is in images/clothes/ (the prompts are in docs/picture-prompts.html, "Unit 11 · This is / These are").
// todo: not drawn yet, so the picture is not even looked for; take it away once the picture is in images/clothes/.
// Two pictures may have the same word (shoes and trainers are both "shoes"): see oneEach.
// one: the "one of them" picture of a "many" word, for the one-or-many questions (sock / socks).
const CLOTHES = {
  // drawn
  'skirt':      { word: 'skirt', girls: true },
  'scarf':      { word: 'scarf' },
  'shirt':      { word: 'shirt' },
  'dress':      { word: 'dress', girls: true },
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
  // sheet "Unit 11 · More clothes" and "One or a pair"
  'cap':        { word: 'cap' },
  'jacket':     { word: 'jacket' },
  'socks':      { word: 'socks', many: true, one: 'sock' },
  'shoes':      { word: 'shoes', many: true, one: 'shoe' },
  'trainers':   { word: 'shoes', many: true, one: 'trainer' },
  'sandals':    { word: 'sandals', many: true },
  'slippers':   { word: 'slippers', many: true },
  // sheet "Unit 11 · One or many": one of a pair, and two or three of a thing
  'sock':       { word: 'sock' },
  'shoe':       { word: 'shoe' },
  'trainer':    { word: 'shoe' },
  'glove':      { word: 'glove', manyOf: 'gloves' },
  'boot':       { word: 'boot', manyOf: 'boots' },
  't-shirts':   { word: 'T-shirts', many: true, one: 't-shirt' },
  'caps':       { word: 'caps', many: true, one: 'cap' },
  'scarves':    { word: 'scarves', many: true, one: 'scarf' },
  'dresses':    { word: 'dresses', many: true, one: 'dress', girls: true },
  'hoodies':    { word: 'hoodies', many: true, one: 'hoodie' },
  'skirts':     { word: 'skirts', many: true, one: 'skirt', girls: true },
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
const img = (group, id) => `images/${group}/${id}.${group === 'clothes' ? 'webp' : 'jpg'}`;   // the clothes have a see-through background

// ── PEOPLE: what the cast wear in their pictures (bank/images/cast/) ─────────────────
// Only clothes that are clearly in the picture and have a word here. Sam and Alice are not in the list:
// in December they wear their New Year clothes (shared/season.js), so their clothes change.
const CAST = '../../bank/images/cast/';
const PEOPLE = {
  dad:     { name: 'Dad',        he: true,  wears: ['t-shirt', 'boots'] },
  mum:     { name: 'Mum',        he: false, wears: ['shirt', 'trousers', 'trainers'] },
  grandma: { name: 'Grandma',    he: false, wears: ['shirt', 'skirt'] },
  grandpa: { name: 'Grandpa',    he: true,  wears: ['shirt', 'trousers', 'boots'] },
  brother: { name: 'Jake',       he: true,  wears: ['hoodie', 'trousers', 'trainers'] },
  sister:  { name: 'Lily',       he: false, wears: ['t-shirt', 'shorts', 'socks', 'trainers'] },   // new pictures 2026-12-20
  aunt:    { name: 'Aunt Rosa',  he: false, wears: ['jeans', 'trainers'] },
  uncle:   { name: 'Uncle Paul', he: true,  wears: ['t-shirt', 'jeans', 'boots'] },
  cousin:  { name: 'Ella',       he: false, wears: ['dress', 'sandals'] },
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
// two or three of a thing (caps, hoodies): nobody wears two caps, so never after "I'm wearing"
const isCopies = id => isMany(id) && Boolean(CLOTHES[id].one) && !ONE_OF_A_PAIR.includes(CLOTHES[id].one);
// pictures with the same word (shoes, trainers): only one of them at a time, a different one by chance,
// so "shoes" never comes twice in one question or dialogue; only the Words screen shows them all
const oneEach = ids => shuffle(ids).filter((id, k, list) => list.findIndex(o => wordOf(o) === wordOf(id)) === k);
const everydayAll = () => allClothes().filter(id => !ONE_OF_A_PAIR.includes(id));
const everyday = () => oneEach(everydayAll());
const ones = () => everyday().filter(id => !isMany(id));
const manys = () => everyday().filter(isMany);
const manysWorn = () => manys().filter(id => !isCopies(id));
// what a person is wearing that has a picture (the words they wear without a picture are left out)
const wearsReady = p => PEOPLE[p].wears.filter(id => CLOTHES[id] && clothesReady(id));
const peopleReady = () => Object.keys(PEOPLE).filter(p => ready(personCard(p)) && wearsReady(p).length);

// a boy never says "I'm wearing a skirt" or "Yes, it's my dress": girls' clothes only when a girl answers
const forBoy = (list, boy) => (boy ? list.filter(id => !CLOTHES[id].girls) : list);
const pickOne = list => list[Math.floor(Math.random() * list.length)];
// the list, or the fallback while fewer than n of its pictures have loaded
const atLeast = (n, list, fallback) => (list.length >= n ? list : fallback);

// ── THE DIALOGUES ──────────────────────────────────────────────
// deal() is what chance decides for one talk; steps(deal) is what the screen shows, in order.
// Student 0 asks and student 1 answers all through: each pair does its dialogue twice, the second time
// with the roles swapped and a new deal (index.html), so both of them ask.
const TALKS = {
  today: {
    name: 'What are you wearing?',
    picture: { group: 'clothes', id: 'hoodie' },
    // boy: the student who answers is a boy (or not known yet)
    deal(boy) {
      // one "a …" thing and one "…s" thing
      return {
        wears: [pickOne(forBoy(atLeast(1, ones(), ['skirt', 'scarf', 'shirt', 'dress']), boy)),
          pickOne(forBoy(atLeast(1, manysWorn(), ['gloves', 'jeans', 'boots', 'trousers']), boy))],
        hello: pickOne(['Hello! What are you wearing today?', 'Hi! What are you wearing?', 'Look at you! What are you wearing today?']),
        like: pickOne([0, 1]),
        thanks: pickOne(['Thank you!', 'Thanks!']),
      };
    },
    steps(d) {
      return [
        { say: [line(0, d.hello), line(1, 'I’m wearing a ___ and ___.')],
          cards: d.wears.map(id => clothesCard(id)), act: ['👕', 'Show your clothes!'] },
        { say: [line(0, 'I like your ___!'), line(1, d.thanks)],
          cards: [clothesCard(d.wears[d.like])], act: ['👍', 'Thumbs up!'] },
      ];
    },
  },

  look: {
    name: 'What’s he wearing?',
    picture: { src: CAST + 'grandpa.png' },
    deal() {
      const person = draw('look-first', atLeast(2, peopleReady(), ['dad', 'grandma', 'zoe']));
      const wears = wearsReady(person).length ? wearsReady(person) : PEOPLE[person].wears;
      return { person, wears: shuffle(wears).slice(0, 2), look: pickOne(['Look! Who’s that?', 'Who’s that?']) };
    },
    steps({ person: p, wears, look }) {
      const a = id => (isMany(id) ? '' : 'a ') + '___';
      return [
        { say: [line(0, look), line(1, 'That’s ___.')], cards: [personCard(p)], act: ['👀', 'Look!'] },
        { say: [line(0, `What’s ${heShe(p)} wearing?`), line(1, `${HeShe(p)}’s wearing ${wears.map(a).join(' and ')}.`)],
          cards: [personCard(p), ...wears.map(id => clothesCard(id))], act: ['🤔', 'Think…'] },
      ];
    },
  },

  lost: {
    name: 'Is this your scarf?',
    picture: { group: 'clothes', id: 'scarf' },
    deal(boy) {
      // two things: one "Is this …?", one "Are these …?"; one of the two is not theirs
      const ids = shuffle([pickOne(forBoy(atLeast(1, ones(), ['scarf', 'dress', 'hoodie', 'shirt']), boy)),
        pickOne(forBoy(atLeast(1, manys(), ['gloves', 'boots', 'jeans', 'trousers']), boy))]);
      const notMine = pickOne([0, 1]);
      return {
        things: ids.map((id, k) => ({ id, mine: k !== notMine })),
        // one thing on the screen at a time, so the child never has to choose which one to talk about
        found: pickOne(['Look! ', 'Oh! ', null]),     // null: Look what I’ve got!
      };
    },
    steps(d) {
      const found = id => (d.found ? d.found + (isMany(id) ? 'What are these?' : 'What’s this?') : 'Look what I’ve got!');
      const ask = id => (isMany(id) ? 'Are these your ___?' : 'Is this your ___?');
      const answer = x => (x.mine ? (isMany(x.id) ? 'Yes, they are. Thank you!' : 'Yes, it is. Thank you!')
        : (isMany(x.id) ? 'No, they aren’t.' : 'No, it isn’t.'));
      return [
        { say: [line(0, found(d.things[0].id))], cards: [clothesCard(d.things[0].id)], act: ['👀', 'Look!'] },
        ...d.things.map(x => ({ say: [line(0, ask(x.id)), line(1, answer(x), x.mine ? 'good' : 'bad')],
          cards: [clothesCard(x.id, { mark: x.mine ? 'yes' : 'no' })], act: x.mine ? ['🙂', 'Nod your head!'] : ['🙅', 'Shake your head!'] })),
      ];
    },
  },
};
