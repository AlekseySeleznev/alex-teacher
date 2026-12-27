// Practice for the Unit 3 test (Family and Friends 2, I can ride a bike!): activities, places (in, on, under, next to,
// between, behind, in front of), can / can't. In our own kinds of tasks. Who can do what is the same as in the Unit 3 app
// (CAN in apps/unit-3-can/data.js).
(() => {
  const U03 = '../../bank/images/unit-03/', ALONE = `${U03}things/`, CAST = '../../bank/images/cast/', TOY = '../heal-the-planet/images/', DO = '../who-works-where/images/activities/';
  const deal = (list, count) => { const next = dealer(list); return Array.from({ length: count }, next); };

  // who: the child in the picture; alone: the thing without a child, for everybody else
  const ACTS = [
    { word: 'ride a bike', picture: `${DO}bike.jpg?v=2`, who: 'sam', alone: `${ALONE}bike.webp` },
    { word: 'ride a horse', picture: `${U03}ride-a-horse.webp`, who: 'alice', alone: '../../bank/images/unit-13/horse.webp' },
    { word: 'skate', picture: `${U03}skate.jpg`, who: 'ruby', alone: `${ALONE}skate.webp` },
    { word: 'skateboard', picture: `${U03}skateboard.jpg`, who: 'ben', alone: `${ALONE}skateboard.webp` },
    { word: 'play tennis', picture: `${U03}play-tennis.jpg`, who: 'omar', alone: `${ALONE}tennis.webp` },
    { word: 'play football', picture: `${DO}football.jpg?v=2`, who: 'ben', alone: `${ALONE}football.webp` },
  ];
  const CAN = { sam: [1, 0, 0, 1, 0, 1], alice: [1, 1, 0, 0, 1, 0], ruby: [0, 0, 1, 1, 0, 1], ben: [1, 0, 0, 1, 0, 1], omar: [0, 1, 1, 0, 1, 0] };
  const KIDS = { sam: ['Sam', 'he'], alice: ['Alice', 'she'], ruby: ['Ruby', 'she'], ben: ['Ben', 'he'], omar: ['Omar', 'he'] };
  const facts = Object.keys(KIDS).flatMap(id => ACTS.map((act, k) => ({ id, act, yes: Boolean(CAN[id][k]) })));
  // yes and no in turn
  const deck = count => {
    const yes = dealer(facts.filter(f => f.yes)), no = dealer(facts.filter(f => !f.yes));
    return shuffle(Array.from({ length: count }, (_, i) => (i % 2 ? no() : yes())));
  };
  const show = ({ id, act, yes }) => [`${CAST}${id}.png`, { picture: act.who === id ? act.picture : act.alone, mark: yes }];

  const canCant = task => deck(task.count).map(f => ({
    pictures: show(f), text: `${KIDS[f.id][0]} [${f.yes ? 'can' : 'can’t'}] ${f.act.word}.`, choices: ['can', 'can’t'],
  }));
  const answers = task => deck(task.count).map(f => ({
    pictures: show(f), lead: `Can ${KIDS[f.id][0]} ${f.act.word}?`, text: `[${f.yes ? 'Yes' : 'No'}, ${KIDS[f.id][1]} ${f.yes ? 'can' : 'can’t'}].`,
    choices: ['Yes, he can', 'No, he can’t', 'Yes, she can', 'No, she can’t'],
  }));

  // places on the little stage. Furniture stands on the floor (y 13); the toy goes to its place
  const toy = (name, ar, h) => ({ name, src: `${TOY}${name}.png`, ar, h });
  const TOYS = [toy('ball', 1, 19), toy('teddy', .88, 24), { name: 'cat', src: `${CAST}cat.png`, ar: .78, h: 26 }, { name: 'dog', src: `${CAST}dog.png?v=2`, ar: .81, h: 26 }];
  const F = { table: { ar: 1.11, h: 43 }, sofa: { ar: 1.56, h: 43 }, chair: { ar: .56, h: 52 }, box: { ar: .98, h: 35 }, 'toy box': { ar: 1.25, h: 33 } };
  const stand = (id, x) => ({ src: `${TOY}${id.replace(' ', '-')}.png`, x, y: 13, h: F[id].h, z: 3 });
  const at = (t, x, y, z, k = 1) => ({ src: t.src, x, y, h: t.h * k, z });
  const PLACES = [
    { say: 'on', what: 'the table', not: ['under', 'behind'], draw: t => [stand('table', 80), at(t, 80, 53, 4)] },
    { say: 'under', what: 'the table', not: ['on', 'behind'], draw: t => [stand('table', 80), at(t, 80, 14, 2)] },
    { say: 'on', what: 'the chair', not: ['under', 'in'], draw: t => [stand('chair', 80), at(t, 80, 36, 4)] },
    { say: 'next to', what: 'the sofa', not: ['on', 'under'], draw: t => [stand('sofa', 62), at(t, 62 + 34 + t.h * t.ar / 2 + 4, 12, 4)] },
    { say: 'next to', what: 'the toy box', not: ['in', 'behind'], draw: t => [stand('toy box', 92), at(t, 92 - 21 - t.h * t.ar / 2 - 4, 12, 4)] },
    { say: 'behind', what: 'the sofa', not: ['in front of', 'on'], draw: t => [stand('sofa', 74), at(t, 88, 56 - t.h * .42, 1)] },
    { say: 'in front of', what: 'the sofa', not: ['behind', 'on'], draw: t => [stand('sofa', 80), at(t, 80, 3, 6)] },
    { say: 'behind', what: 'the box', not: ['in front of', 'under'], draw: t => [stand('box', 80), at(t, 83, 48 - t.h * .42, 1, 1.1)] },
    { say: 'in front of', what: 'the box', not: ['behind', 'on'], draw: t => [stand('box', 80), at(t, 80, 3, 6)] },
    { say: 'between', what: 'the box and the chair', not: ['in front of', 'under'], draw: t => [stand('box', 36), stand('chair', 124), at(t, 82, 11, 4)] },
    { say: 'between', what: 'the table and the toy box', not: ['on', 'behind'], draw: t => [stand('table', 34), stand('toy box', 128), at(t, 84, 11, 4)] },
  ];
  // the open box has a back and a front half, the toy stands between them
  const IN = { say: 'in', what: 'the box', not: ['under', 'next to'], draw: t => [
    { src: `${TOY}box-open-back.png`, x: 80, y: 13, h: 40, z: 1 }, at(t, 80, 26, 2, 1.2), { src: `${TOY}box-open-front.png`, x: 80, y: 13, h: 40, z: 3 }] };
  const where = task => {
    const toys = dealer(TOYS);
    return shuffle([IN, ...shuffle(PLACES).slice(0, task.count - 1)]).map(p => {
      const t = toys();
      return { scene: { room: 'home', items: p.draw(t) }, text: `The ${t.name} is [${p.say}] ${p.what}.`, choices: shuffle([p.say, ...p.not]) };
    });
  };

  TESTS.push({
    id: 'unit-3',
    title: 'Unit 3 Test',
    subtitle: 'I can ride a bike!',
    words: ACTS,
    coverPictures: [ACTS[0], ACTS[3], ACTS[4], ACTS[1]].map(a => a.picture),
    tasks: [
      { type: 'letters', picture: ACTS[3].picture, title: 'What can you do?' },
      { type: 'choose', make: where, picture: `${U03}behind.webp`, title: 'Where is it?', count: 9 },
      { type: 'choose', make: canCant, picture: ACTS[4].picture, title: 'Can or can’t?', count: 8 },
      { type: 'choose', make: answers, picture: ACTS[2].picture, title: 'Yes, she can', count: 8 },
    ],
  });
})();
