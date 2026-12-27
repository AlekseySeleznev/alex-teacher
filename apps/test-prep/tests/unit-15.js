// Practice for the Unit 15 test (Family and Friends 2, Well done!): There was / There were, man – men,
// woman – women, child – children, first to fourth, some / any, How many … were there? In our own kinds of
// tasks with the word bank's pictures. Still to draw: duck / ducks, teddy / teddies, a family
// (docs/picture-prompts.html, "Unit 15 · Ducks, teddies, a family").
(() => {
  const U15 = '../../bank/images/unit-15/', U13 = '../../bank/images/unit-13/', CAST = '../../bank/images/cast/';
  const deal = (list, count) => { const next = dealer(list); return Array.from({ length: count }, next); };
  const NUMBERS = ['one', 'two', 'three', 'four'];
  // the same animal picture two, three or four times
  const copies = (picture, n, extra = {}) => Array.from({ length: n }, () => ({ picture, ...extra }));

  // one and more than one. people: the bank's group pictures; animals: the picture n times
  const things = [
    { one: 'man', many: 'men', single: `${CAST}dad.png`, group: `${U15}men.png`, n: 3 },
    { one: 'woman', many: 'women', single: `${CAST}mum.png`, group: `${U15}women.png`, n: 3 },
    { one: 'child', many: 'children', single: `${CAST}cousin.png`, group: `${U15}children.png`, n: 4 },
    ...['cow', 'goat', 'horse', 'donkey'].map(id => ({ one: id, many: `${id}s`, single: `${U13}${id}.webp` })),
  ];
  const picturesOf = (t, n) => (t.group ? [n > 1 ? t.group : t.single] : copies(t.single, n));
  const countOf = t => t.n || 2 + Math.floor(Math.random() * 3);

  // task 1: one man, three men
  const plural = task => deal(things, task.count).map((t, i) => {
    const n = i % 2 ? countOf(t) : 1;
    return {
      pictures: picturesOf(t, n),
      text: n > 1 ? `There were ${NUMBERS[n - 1]} [${t.many}].` : `There was one [${t.one}].`,
      choices: [t.one, t.many],
    };
  });

  // task 2: first to fourth. In the race picture Ruby is first, Omar second, Zoe third, Ben fourth
  const ORDER = ['first', 'second', 'third', 'fourth'];
  const runners = [['Ruby', 'ruby'], ['Omar', 'omar'], ['Zoe', 'zoe'], ['Ben', 'ben']];
  const kids = [...runners, ['Lily', 'sister'], ['Jake', 'brother'], ['Ella', 'cousin']];
  const places = task => Array.from({ length: task.count }, (_, i) => {
    if (i % 3 === 2) {     // the race
      const k = Math.floor(Math.random() * 4);
      return { pictures: [`${U15}race.jpg`], lead: 'Look at the race!', text: `${runners[k][0]} was [${ORDER[k]}].`, choices: ORDER };
    }
    const [name, id] = any(kids), k = Math.floor(Math.random() * 4);
    return { pictures: [`${CAST}${id}.png`, `${U15}${ORDER[k]}.webp`], text: `${name} was [${ORDER[k]}].`, choices: ORDER };
  });

  // task 3: some or any. A crossed-out picture: there weren't any
  const someAny = task => deal(things, task.count).map((t, i) => {
    const yes = i % 2 === 0;
    const pictures = yes ? picturesOf(t, countOf(t)) : [{ picture: t.group || t.single, none: true }];
    return {
      pictures,
      text: yes ? `There were [some] ${t.many}.` : `There weren’t [any] ${t.many}.`,
      choices: ['some', 'any'],
    };
  });

  // task 4: How many … were there?
  const howMany = task => deal(things, task.count).map(t => {
    const n = t.group ? any([1, t.n]) : 1 + Math.floor(Math.random() * 4);
    return {
      pictures: picturesOf(t, n),
      lead: `How many ${t.many} were there?`,
      text: n > 1 ? `There were [${NUMBERS[n - 1]}] ${t.many}.` : `There was [one] ${t.one}.`,
      choices: NUMBERS,
    };
  });

  TESTS.push({
    id: 'unit-15',
    title: 'Unit 15 Test',
    subtitle: 'Well done!',
    coverPictures: [`${U15}first.webp`, `${U15}children.png`, `${U15}race.jpg`, `${U15}fourth.webp`],
    tasks: [
      { type: 'choose', make: plural, picture: `${U15}men.png`, title: 'One or more?', count: 8 },
      { type: 'choose', make: places, picture: `${U15}second.webp`, title: 'First, second, third', count: 8 },
      { type: 'choose', make: someAny, picture: `${U13}goat.webp`, title: 'Some or any?', count: 8 },
      { type: 'choose', make: howMany, picture: `${U13}horse.webp`, title: 'How many were there?', count: 8 },
    ],
  });
})();
