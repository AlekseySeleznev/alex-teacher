// Practice for the Starter test (Family and Friends 2): toys, the numbers 11–20, hair, "This is … / He's got …".
// In our own kinds of tasks. The toys and the children's faces are borrowed from the Grade 1 pictures until
// they are drawn in the Grade 2 look (docs/picture-prompts.html, "Test practice · …").
(() => {
  const G1 = '../../bank/grade-1/images/', CAST = '../../bank/images/cast/';
  const deal = (list, count) => { const next = dealer(list); return Array.from({ length: count }, next); };

  const toys = [['train', 'webp'], ['teddy', 'webp'], ['kite', 'webp'], ['bike', 'png'], ['ball', 'png'], ['car', 'webp'], ['doll', 'png']]
    .map(([word, end]) => ({ word, picture: `${G1}things/${word}.${end}` }));

  const NUMBERS = { 11: 'eleven', 12: 'twelve', 13: 'thirteen', 14: 'fourteen', 15: 'fifteen', 16: 'sixteen', 17: 'seventeen', 18: 'eighteen', 19: 'nineteen', 20: 'twenty' };
  const numbers = () => shuffle(Object.entries(NUMBERS)).slice(0, 8).map(([big, word]) => ({ word, big }));

  // hair: [picture, he?, what is true, what is not]
  const face = name => `${G1}friends/${name}.png`;
  const HAIR = [
    [face('boy-brown-eyes'), true, 'black', 'blue'], [face('girl-brown-eyes'), false, 'black', 'pink'],
    [face('boy-short-curly-brown'), true, 'curly', 'straight'], [face('boy-short-curly-brown'), true, 'short', 'long'],
    [face('boy-short-straight-blond'), true, 'straight', 'curly'], [face('boy-short-straight-blond'), true, 'short', 'long'],
    [face('girl-long-curly-brown'), false, 'curly', 'straight'], [face('girl-long-curly-brown'), false, 'brown', 'grey'],
    [face('girl-long-straight-blond'), false, 'long', 'short'], [face('girl-long-straight-brown'), false, 'straight', 'curly'],
    [face('girl-short-curly-blond'), false, 'curly', 'straight'], [face('girl-short-straight-brown'), false, 'short', 'long'],
    [`${CAST}grandma.png`, false, 'grey', 'pink', 'My grandma’s'], [`${CAST}grandpa.png`, true, 'grey', 'blue', 'My grandpa’s'],
  ];
  const hair = task => deal(HAIR, task.count).map(([picture, he, is, not, who]) => ({
    pictures: [picture], text: `${who || (he ? 'He’s' : 'She’s')} got [${is}] hair.`, choices: shuffle([is, not]),
  }));

  // the small words of "This is Tessa. She's got long hair."
  const p = id => `${CAST}${id}.png`;
  const toy = word => toys.find(t => t.word === word).picture;
  const MEET = [
    [[p('ruby')], 'This [is] Ruby.', ['is', 'got', 'are']],
    [[p('ben')], 'His [name] is Ben.', ['name', 'got', 'hair']],
    [[p('omar')], '[His] name is Omar.', ['His', 'Her']],
    [[p('zoe')], '[Her] name is Zoe.', ['His', 'Her']],
    [[p('sam'), p('alice')], 'This is Sam. He’s got a [sister].', ['sister', 'brother']],
    [[p('alice'), p('sam')], 'This is Alice. She’s got a [brother].', ['sister', 'brother']],
    [[p('ruby')], 'She’s [got] black hair.', ['got', 'name', 'is']],
    [[p('ben'), toy('car'), toy('ball'), toy('train')], 'He’s got [lots] of toys.', ['lots', 'long', 'name']],
    [[p('zoe'), toy('teddy'), toy('doll'), toy('kite')], 'She’s got lots [of] toys.', ['of', 'is', 'got']],
    [[p('omar'), { big: '8' }], '[He’s] eight.', ['He’s', 'She’s', 'His']],
    [[p('ruby'), { big: '9' }], '[She’s] nine.', ['He’s', 'She’s', 'Her']],
  ];
  const meet = task => deal(MEET, task.count).map(([pictures, text, choices]) => ({ pictures, text, choices: shuffle(choices) }));

  TESTS.push({
    id: 'unit-0',
    title: 'Starter Test',
    subtitle: 'Hello again!',
    words: toys,
    coverPictures: ['train', 'kite', 'teddy', 'bike'].map(toy),
    tasks: [
      { type: 'letters', picture: toy('train'), title: 'Toys' },
      { type: 'letters', make: numbers, picture: '../../bank/images/numbers/20.svg', title: 'Numbers' },
      { type: 'choose', make: hair, picture: face('girl-long-curly-brown'), title: 'What hair?', count: 9 },
      { type: 'choose', make: meet, picture: p('ruby'), title: 'Meet my friends', count: 9 },
    ],
  });
})();
