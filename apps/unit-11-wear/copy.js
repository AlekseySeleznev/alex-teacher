// Look and write: while the pairs talk, the rest of the class works in their notebooks, from the sheet on the
// left of the pair screens. Three sheets, one person (or two) on each: he, she, they. The child copies the
// question and writes everything the person is wearing. At the bottom, mixed up, are the clothes with their colours
// and a / an ("a red shirt", "blue jeans"), so nobody mixes up the colours or writes "a shoes".
// The sheets are always the same, for every class, so there is no "New" button; "Answer" shows the answer.
// Uses CAST in data.js and ../../shared/copy-panel.js (the panel).
// Only things that are clear in the picture; for two people, only what both of them are wearing.

const COPY_KEY = c => 'unit11_copy_' + c.replace('/', '_');

// {a red shirt}: a gap; the "Answer" button writes the words in it. words: the rows at the bottom
// colours: the colour words are painted like the clothes in this picture, with an ink outline (.cp-colour)
const copySheet = (name, src, lines, words, colours) => ({
  head: 'Look and write', name, fixed: true, cards: [{ src }], lines: lines.map(text => ({ text })), words, colours,
});
const COPY_SHEETS = [
  copySheet('Grandpa', CAST + 'grandpa.png', ['What’s he wearing?', 'He’s wearing', '{a grey shirt},', '{brown trousers}', 'and {green boots}.'],
    [['green boots', 'a grey shirt'], ['brown trousers']], { grey: '#8a96a3', brown: '#9c7b4f', green: '#5f8a4a' }),
  copySheet('Lily', CAST + 'sister.png', ['What’s she wearing?', 'She’s wearing', '{a yellow T-shirt},', '{grey shorts}', 'and {white shoes}.'],
    [['grey shorts', 'white shoes'], ['a yellow T-shirt']], { yellow: '#d4a843', grey: '#62716a', white: '#fff' }),
  // his T-shirt is white, hers is blue, so no colour
  copySheet('Sam and Alice', 'images/people/sam-alice-trousers.webp', ['What are they wearing?', 'They’re wearing', '{red trousers},', '{white shoes}', 'and {T-shirts}.'],
    [['white shoes', 'T-shirts'], ['red trousers']], { red: '#e0543d', white: '#fff' }),
];
const makeCopySet = () => COPY_SHEETS;
// a set kept from earlier today, before the sheets were changed
const copyStillGood = set => JSON.stringify(set) === JSON.stringify(COPY_SHEETS);
