// Practice for the Unit 1 test (Family and Friends 2, Our new things): classroom things, is / are,
// This / That / These / Those. In our own kinds of tasks with the word bank's cut-out pictures.
// Near and far as in the Unit 1 app: on the rug = here (this, these), across the room = there (that, those).
(() => {
  const CUT = '../../bank/images/unit-01/cut/', TOY = '../heal-the-planet/images/', NEW = '../../bank/images/cast-new/';
  const deal = (list, count) => { const next = dealer(list); return Array.from({ length: count }, next); };

  const word = (w, picture = `${CUT}${w.replace(' ', '-')}.png`) => ({ word: w, picture });
  const words = [
    word('computer'), word('drawers'), word('poster'), word('cupboard'), word('pencil'), word('peg', `${CUT}one-peg.png`),
    word('book', `${TOY}book.png`), word('table'), word('board'), word('pencil case'), word('ruler'), word('pen', '../../bank/images/sounds/pen.webp'),
  ];

  // ar: width / height of the picture, h: its height on the little stage (as in apps/unit-1-things/data.js)
  const THINGS = [
    { one: 'table', src: `${CUT}table.png`, ar: 1.42, h: 26 }, { one: 'computer', src: `${CUT}computer.png`, ar: 1.06, h: 32 },
    { one: 'pencil case', src: `${CUT}pencil-case.png`, ar: 1, h: 24 }, { one: 'bag', src: `${TOY}bag.png`, ar: .88, h: 23 },
    { one: 'book', src: `${TOY}book.png`, ar: .77, h: 19 }, { one: 'pencil', src: `${CUT}pencil.png`, ar: 1.04, h: 18 },
    { one: 'ruler', src: `${CUT}ruler.png`, ar: .96, h: 19 }, { one: 'chair', src: `${TOY}chair.png`, ar: .56, h: 34 },
  ];

  // is or are: one thing or some of them
  const isAre = task => deal(THINGS, task.count).map((t, i) => {
    const many = i % 2 === 1, first = many ? any(['These', 'Those']) : any(['This', 'That']);
    return {
      pictures: Array.from({ length: many ? 3 : 1 }, () => t.src),
      text: `${first} [${many ? 'are' : 'is'}] my ${t.one}${many ? 's' : ''}.`, choices: ['is', 'are'],
    };
  });

  // This, That, These, Those on the stage: Alice points down at the near things, Sam points across the room
  const FOUR = ['This', 'That', 'These', 'Those'];
  function place(t, many, x, y, w, size) {
    const n = many ? (t.ar * t.h > 24 ? 2 : 3) : 1;
    const h = Math.min(t.h * size * (n > 1 ? .86 : 1), w / (t.ar * (1 + (n - 1) * .86)));
    return severalThings({ src: t.src, ar: t.ar, x, y, h, n, z: 3, tight: .86 });
  }
  function scene(t, far, many) {
    if (!far) {
      const near = place(t, many, 76, 9, 58, 1), edge = Math.min(...near.map(i => i.x - i.h * t.ar / 2));
      return { room: 'class', rug: { x: 57, w: 106 }, items: [{ src: `${NEW}alice/here.png?v=2`, x: 29, y: 9, h: 61, z: 2 }, ...near.map(i => ({ ...i, x: i.x + 43 - edge }))] };
    }
    const things = place(t, many, 128, 36, 56, .74), left = Math.min(...things.map(i => i.x - i.h * t.ar / 2));
    return { room: 'class', rug: { x: 36, w: 64 }, items: [{ src: `${NEW}sam/pointing.png`, x: 36, y: 9, h: 66, z: 2 }, ...things], link: [63, 55, left - 3, things[0].y + things[0].h / 2] };
  }
  const four = task => {
    const things = dealer(THINGS);
    // each of the four words twice, never the same twice in a row
    let order;
    do order = shuffle(Array.from({ length: task.count }, (_, i) => i % 4)); while (order.some((v, i) => v === order[i - 1]));
    return order.map(k => {
      const t = things(), far = k % 2 === 1, many = k > 1;
      return { scene: scene(t, far, many), text: `[${FOUR[k]}] ${many ? 'are' : 'is'} my ${t.one}${many ? 's' : ''}.`, choices: FOUR };
    });
  };

  TESTS.push({
    id: 'unit-1',
    title: 'Unit 1 Test',
    subtitle: 'Our new things',
    words,
    coverPictures: ['computer', 'pencil-case', 'cupboard', 'poster'].map(n => `${CUT}${n}.png`),
    tasks: [
      { type: 'letters', picture: `${CUT}computer.png`, title: 'Classroom words' },
      { type: 'choose', make: isAre, picture: `${CUT}pencil.png`, title: 'Is or are?', count: 8 },
      { type: 'choose', make: four, picture: `${NEW}sam/pointing.png`, title: 'This, that, these, those', count: 8 },
    ],
  });
})();
