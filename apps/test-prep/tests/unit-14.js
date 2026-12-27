// Practice for the Unit 14 test (Family and Friends 2, Look at the photos!): kind, untidy, wet, naughty, tidy,
// floor, rubbish, photo, fridge, and was / were, wasn't / weren't, in our own kinds of tasks with the word
// bank's pictures.
(() => {
  const U14 = '../../bank/images/unit-14/', U02 = '../../bank/images/unit-02/', U12 = '../../bank/images/unit-12/',
    U15 = '../../bank/images/unit-15/', CAST = '../../bank/images/cast/', U11 = '../unit-11-wear/images/people/';
  const deal = (list, count) => { const next = dealer(list); return Array.from({ length: count }, next); };

  // task 1: the words
  const words = ['kind', 'naughty', 'wet', 'dry', 'tidy', 'untidy', 'floor', 'rubbish', 'photo', 'fridge']
    .map(word => ({ word, picture: `${U14}${word}.webp` }));

  // task 2: was or were? one person or thing, or more than one
  const was = [
    [`${U14}wet.webp`, 'Biscuit [was] wet.'], [`${U14}dry.webp`, 'Biscuit [was] dry.'], [`${U14}dirty.jpg`, 'Omar [was] dirty.'],
    [`${U14}naughty.webp`, 'Biscuit [was] naughty.'], [`${U14}kind.webp`, 'Alice [was] kind.'],
    [`${U14}tidy.webp`, 'The bedroom [was] tidy.'], [`${U14}untidy.webp`, 'The bedroom [was] untidy.'],
    [`${U14}floor.webp`, 'The floor [was] wet.'],
    [`${U02}cold.jpg`, 'The girl [was] cold.'], [`${U02}scared.jpg`, 'The girl [was] scared.'], [`${U02}angry.jpg`, 'The boy [was] angry.'],
  ];
  const were = [
    [`${U14}untidy.webp`, 'The clothes [were] on the floor.'], [`${U14}fridge.webp`, 'The eggs [were] in the fridge.'],
    [`${U15}children.png`, 'The children [were] happy.'], [`${U12}guests.jpg`, 'The guests [were] happy.'],
    [[`${CAST}dad.png`, `${CAST}uncle.png`], 'Dad and Uncle Paul [were] at the wedding.'],
    [[`${CAST}ben.png`, `${CAST}omar.png`], 'Ben and Omar [were] in the garden.'],
    [`${U11}ducks-boots.webp`, 'The ducks [were] happy.'], [`${U11}monkeys-gloves.webp`, 'The monkeys [were] naughty.'],
  ];
  const wasWere = task => {
    const one = dealer(was), more = dealer(were);
    return shuffle(Array.from({ length: task.count }, (_, i) => {
      const [pictures, text] = i % 2 ? more() : one();
      return { pictures: [].concat(pictures), lead: 'Yesterday…', text, choices: ['was', 'were'] };
    }));
  };

  // task 3: wasn't or weren't? The picture shows the opposite. Some sentences are said by someone (I, you, we)
  const not = [
    { pictures: [`${U14}wet.webp`], text: 'He [wasn’t] dry. He was wet.' },
    { pictures: [`${U14}dry.webp`], text: 'He [wasn’t] wet. He was dry.' },
    { pictures: [`${U14}tidy.webp`], text: 'It [wasn’t] untidy. It was tidy.' },
    { pictures: [`${U14}untidy.webp`], text: 'It [wasn’t] tidy. It was untidy.' },
    { pictures: [`${U02}happy.jpg`], text: 'She [wasn’t] sad. She was happy.' },
    { pictures: [`${U02}sad.jpg`], text: 'He [wasn’t] happy. He was sad.' },
    { pictures: [`${U02}hot.jpg`], text: 'He [wasn’t] cold. He was hot.' },
    { pictures: [`${U02}cold.jpg`], lead: 'Ella says:', text: '“I [wasn’t] hot. I was cold.”' },
    { pictures: [`${U15}children.png`], text: 'They [weren’t] sad. They were happy.' },
    { pictures: [`${U12}guests.jpg`], text: 'They [weren’t] sad. They were happy.' },
    { pictures: [`${CAST}ben.png`, `${CAST}omar.png`], lead: 'Ben says:', text: '“We [weren’t] scared.”' },
    { pictures: [`${CAST}mum.png`, `${CAST}brother.png`], lead: 'Mum says to Jake:', text: '“You [weren’t] naughty.”' },
    { pictures: [`${CAST}grandma.png`, `${CAST}grandpa.png`], lead: 'Grandma says:', text: '“We [weren’t] cold.”' },
  ];
  const wasnt = task => deal(not, task.count).map(n => ({ ...n, choices: ['wasn’t', 'weren’t'] }));

  TESTS.push({
    id: 'unit-14',
    title: 'Unit 14 Test',
    subtitle: 'Look at the photos!',
    words,
    coverPictures: ['photo', 'kind', 'untidy', 'naughty'].map(id => `${U14}${id}.webp`),
    tasks: [
      { type: 'letters', picture: `${U14}rubbish.webp`, title: 'Words' },
      { type: 'choose', make: wasWere, picture: `${U14}wet.webp`, title: 'Was or were?', count: 8 },
      { type: 'choose', make: wasnt, picture: `${U14}tidy.webp`, title: 'Wasn’t or weren’t?', count: 8 },
    ],
  });
})();
