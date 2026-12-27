// Practice for the Unit 13 test (Family and Friends 2, Look at all the animals!): farm animals, opposites
// and "bigger than", in our own kinds of tasks with the word bank's pictures. Still to draw: big, small,
// tall, short (docs/picture-prompts.html, "Unit 13 · Big, small, tall, short").
(() => {
  const U13 = '../../bank/images/unit-13/', U02 = '../../bank/images/unit-02/', CAST = '../../bank/images/cast/';
  const deal = (list, count) => { const next = dealer(list); return Array.from({ length: count }, next); };

  // task 1: the farm animals
  const words = ['cow', 'goat', 'horse', 'sheep', 'donkey', 'goose'].map(word => ({ word, picture: `${U13}${word}.webp` }));

  // task 2: opposites. The picture, what it is not, and what it is
  const opposites = [
    { picture: `${U13}quiet.webp`, it: 'It', is: 'quiet', not: 'loud' },
    { picture: `${U13}loud.webp`, it: 'It', is: 'loud', not: 'quiet' },
    { picture: `${U13}fast.webp`, it: 'It', is: 'fast', not: 'slow' },
    { picture: `${U13}slow.webp`, it: 'It', is: 'slow', not: 'fast' },
    { picture: `${U02}hot.jpg`, it: 'He', is: 'hot', not: 'cold' },
    { picture: `${U02}cold.jpg`, it: 'She', is: 'cold', not: 'hot' },
    { picture: `${U02}happy.jpg`, it: 'She', is: 'happy', not: 'sad' },
    { picture: `${U02}sad.jpg`, it: 'He', is: 'sad', not: 'happy' },
  ];
  const ADJECTIVES = ['loud', 'quiet', 'fast', 'slow', 'hot', 'cold', 'happy', 'sad'];
  const opposite = task => deal(opposites, task.count).map(o => ({
    pictures: [o.picture],
    text: `${o.it} isn’t ${o.not}. ${o.it}’s [${o.is}].`,
    // the answer, the word in the sentence, and two more
    choices: shuffle([o.is, o.not, ...shuffle(ADJECTIVES.filter(a => a !== o.is && a !== o.not)).slice(0, 2)]),
  }));

  // task 3: two pictures and "The cow is ___ than the goat." Sizes: how big each one is drawn
  const animals = [
    { name: 'the horse', id: 'horse', size: 3 }, { name: 'the cow', id: 'cow', size: 3 },
    { name: 'the donkey', id: 'donkey', size: 2 }, { name: 'the goat', id: 'goat', size: 1 },
    { name: 'the sheep', id: 'sheep', size: 1 }, { name: 'the goose', id: 'goose', size: 0 },
  ];
  const people = [
    { name: 'Dad', id: 'dad', size: 1 }, { name: 'Grandpa', id: 'grandpa', size: 1 }, { name: 'Mum', id: 'mum', size: 1 },
    { name: 'Uncle Paul', id: 'uncle', size: 1 },
    { name: 'Ben', id: 'ben', size: 0 }, { name: 'Ruby', id: 'ruby', size: 0 }, { name: 'Omar', id: 'omar', size: 0 }, { name: 'Ella', id: 'cousin', size: 0 },
  ];
  const SCALE = { 3: 1, 2: .8, 1: .62, 0: .45 };
  const Name = n => n[0].toUpperCase() + n.slice(1);
  const pairsOf = list => list.flatMap(a => list.filter(b => a.size > b.size).map(b => [a, b]));
  const compare = task => {
    const sizes = dealer(pairsOf(animals)), heights = dealer(pairsOf(people));
    // speed: the galloping horse and the tortoise
    const speed = [
      { pictures: [`${U13}fast.webp`, `${U13}slow.webp`], text: 'The horse is [faster] than the tortoise.', choices: ['faster', 'slower'] },
      { pictures: [`${U13}slow.webp`, `${U13}fast.webp`], text: 'The tortoise is [slower] than the horse.', choices: ['faster', 'slower'] },
    ];
    return shuffle(Array.from({ length: task.count }, (_, i) => {
      if (i === 0) return any(speed);
      const tall = i % 3 === 0, [big, small] = tall ? heights() : sizes();
      const flip = Math.random() < .5;           // "The goat is smaller than the cow" half the time
      const [first, second] = flip ? [small, big] : [big, small];
      const card = (a, other) => ({
        picture: tall ? `${CAST}${a.id}.png` : `${U13}${a.id}.webp`,
        scale: tall ? (a.size < other.size ? .7 : 1) : SCALE[a.size] / SCALE[Math.max(a.size, other.size)],
      });
      const word = tall ? (flip ? 'shorter' : 'taller') : (flip ? 'smaller' : 'bigger');
      return {
        pictures: [card(first, second), card(second, first)],
        text: `${Name(first.name)} is [${word}] than ${second.name}.`,
        choices: tall ? ['taller', 'shorter'] : ['bigger', 'smaller'],
      };
    }));
  };

  TESTS.push({
    id: 'unit-13',
    title: 'Unit 13 Test',
    subtitle: 'Look at all the animals!',
    words,
    coverPictures: ['cow', 'donkey', 'sheep', 'goose'].map(id => `${U13}${id}.webp`),
    tasks: [
      { type: 'letters', picture: `${U13}goat.webp`, title: 'Farm animals' },
      { type: 'choose', make: opposite, picture: `${U13}loud.webp`, title: 'Opposites', count: 8 },
      { type: 'choose', make: compare, picture: `${U13}horse.webp`, title: 'Bigger or smaller?', count: 9 },
    ],
  });
})();
