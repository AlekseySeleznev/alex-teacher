// Practice for the Unit 12 test (Family and Friends 2, You're sleeping!): wedding words and the present
// continuous (I'm / We're / He's / She's / They're + -ing, full and short forms), in our own kinds of tasks
// with the word bank's Unit 12 pictures. Still to draw: eating, dancing, watching a video, ice cream
// (docs/picture-prompts.html, "Unit 12 · Eating, dancing, a video, ice cream").
(() => {
  const PICTURES = '../../bank/images/unit-12/';
  const CUT_OUT = ['make-a-cake', 'wash-the-car', 'choose-a-dress', 'cake', 'invitation'];   // redrawn 2026-12-22, with a see-through background
  const pic = id => `${PICTURES}${id}.${CUT_OUT.includes(id) ? 'webp' : 'jpg'}`;
  const word = id => ({ word: id, picture: pic(id) });
  const deal = (list, count) => { const next = dealer(list); return Array.from({ length: count }, next); };

  // task 1: the wedding words
  const words = ['wedding', 'guests', 'cake', 'bride', 'band', 'invitation'].map(word);

  // what the people in the pictures are doing. who: the one in the picture; we: when one of them talks
  const doing = [
    { id: 'make-a-cake', who: 'They’re', ing: 'making', rest: 'a cake', talks: 'Mum', we: true },
    { id: 'wash-the-car', who: 'They’re', ing: 'washing', rest: 'the car', talks: 'Dad', we: true },
    { id: 'brush-my-hair', who: 'She’s', ing: 'brushing', rest: 'her hair', mine: 'my hair', talks: 'Lily' },
    { id: 'take-photos', who: 'He’s', ing: 'taking', rest: 'photos', talks: 'Jake' },
    { id: 'choose-a-dress', who: 'She’s', ing: 'choosing', rest: 'a dress', talks: 'Alice' },
    { id: 'band', who: 'They’re', ing: 'playing', rest: 'music', talks: 'The band', we: true },
  ];

  // task 2: the -ing word
  const verbs = task => shuffle(deal(doing, task.count)).map(d => ({
    pictures: [pic(d.id)], text: `${d.who} [${d.ing}] ${d.rest}.`, choices: doing.map(x => x.ing),
  }));

  // task 3: who? Look at them (He's / She's / They're), or one of them talks (I'm / We're)
  const WHO = ['I’m', 'We’re', 'He’s', 'She’s', 'They’re'];
  const who = task => deal(doing, task.count).map((d, i) => {
    const talks = i % 2 === 0;
    const be = talks ? (d.we ? 'We’re' : 'I’m') : d.who;
    const text = `[${be}] ${d.ing} ${talks ? d.mine || d.rest : d.rest}.`;
    return { pictures: [pic(d.id)], lead: talks ? `${d.talks} says:` : 'Look!', text: talks ? `“${text}”` : text, choices: WHO };
  });

  // task 4: the long form, then the short one
  const FULL = { 'I’m': 'I am', 'You’re': 'You are', 'He’s': 'He is', 'She’s': 'She is', 'We’re': 'We are', 'They’re': 'They are' };
  const sentences = [
    ['She’s', 'talking'], ['He’s', 'eating'], ['They’re', 'dancing'], ['We’re', 'watching a video'],
    ['I’m', 'eating ice cream'], ['You’re', 'sleeping'], ['She’s', 'taking photos'], ['He’s', 'making a cake'],
    ['They’re', 'washing the car'], ['I’m', 'brushing my hair'], ['We’re', 'dancing'], ['You’re', 'talking'],
  ];
  const short = task => deal(sentences, task.count).map(([be, rest]) => ({
    lead: `${FULL[be]} ${rest}.`, text: `[${be}] ${rest}.`, choices: Object.keys(FULL),
  }));

  TESTS.push({
    id: 'unit-12',
    title: 'Unit 12 Test',
    subtitle: 'You’re sleeping!',
    words,
    coverPictures: ['wedding', 'cake', 'band', 'take-photos'].map(pic),
    tasks: [
      { type: 'letters', picture: pic('bride'), title: 'Wedding words' },
      { type: 'choose', make: verbs, picture: pic('wash-the-car'), title: 'What are they doing?', count: 8 },
      { type: 'choose', make: who, picture: pic('make-a-cake'), title: 'I’m, we’re, she’s or they’re?', count: 8 },
      { type: 'choose', make: short, picture: pic('invitation'), title: 'Make it short', count: 8 },
    ],
  });
})();
