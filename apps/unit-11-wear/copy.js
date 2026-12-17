// Look and write: while the pairs talk, the rest of the class works in their notebooks, from the sheet on the
// left of the pair screens. Three sheets, one person (or two) on each: he, she, they. The child copies the
// question and writes everything the person is wearing. At the bottom, mixed up, are the clothes with their colours
// ("blue jeans" together: colours apart from the clothes mixed the children up).
// The sheets are always the same, for every class, so there is no "New" button; "Answer" shows the answer.
// Uses CAST in data.js and ../../shared/copy-panel.js (the panel).
// Only things that are clear in the picture; for two people, only what both of them are wearing.

const COPY_KEY = c => 'unit11_copy_' + c.replace('/', '_');

// {red shirt}: a gap; the "Answer" button writes the words in it. words: the rows at the bottom
const copySheet = (name, src, lines, words) => ({
  head: 'Look and write', name, fixed: true, cards: [{ src }], lines: lines.map(text => ({ text })), words,
});
const COPY_SHEETS = [
  copySheet('Dad', CAST + 'dad.png', ['What’s he wearing?', 'He’s wearing', 'a {red shirt},', '{blue jeans}', 'and {brown boots}.'],
    [['brown boots', 'red shirt'], ['blue jeans']]),
  copySheet('Lily', CAST + 'sister.png', ['What’s she wearing?', 'She’s wearing', 'a {blue jacket},', 'a {yellow T-shirt},', 'a {green skirt}', 'and {white shoes}.'],
    [['green skirt', 'white shoes'], ['blue jacket', 'yellow T-shirt']]),
  // his T-shirt is white, hers is blue, so no colour
  copySheet('Sam and Alice', 'images/people/sam-alice-trousers.jpg', ['What are they wearing?', 'They’re wearing', '{red trousers},', '{white shoes}', 'and {T-shirts}.'],
    [['white shoes', 'T-shirts'], ['red trousers']]),
];
const makeCopySet = () => COPY_SHEETS;
// a set kept from earlier today, before the sheets were changed
const copyStillGood = set => JSON.stringify(set) === JSON.stringify(COPY_SHEETS);
