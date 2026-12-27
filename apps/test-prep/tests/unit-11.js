// Practice for the Unit 11 test (Family and Friends 2, What are you wearing?): the test's words
// (clothes, quarter / half past and to, I'm / He's / She's / They're wearing) in our own kinds of tasks,
// with the Unit 11 app's pictures.
(() => {
  const CLOTHES = '../unit-11-wear/images/clothes/', PEOPLE = '../unit-11-wear/images/people/', CAST = '../../bank/images/cast/';
  const thing = (id, word = id === 't-shirt' ? 'T-shirt' : id.replace('-', ' ')) => ({ id, word, picture: `${CLOTHES}${id}.webp` });

  // task 1: clothes words, letter by letter
  const words = [
    thing('dress'), thing('skirt'), thing('t-shirt'), thing('shirt'), thing('scarf'), thing('gloves'),
    thing('shorts'), thing('trousers'), thing('jeans'), thing('boots'), thing('coat'), thing('cap'),
    thing('woolly-hat'), thing('sun-hat'), thing('hoodie'), thing('socks'),
  ];

  // task 2: three of a kind and one that is not. "never": would fit the group too, so it is never the odd one
  const kinds = [
    { says: 'Three are hats.', ids: ['sun-hat', 'woolly-hat', 'cap'] },
    { says: 'Three are for your feet.', ids: ['boots', 'shoes', 'sandals', 'slippers', 'socks'] },
    { says: 'Three are for your legs.', ids: ['trousers', 'jeans', 'shorts'], never: ['skirt', 'dress', 'socks', 'boots'] },
  ];
  const others = ['gloves', 'scarf', 'shirt', 't-shirt', 'dress', 'skirt', 'hoodie', 'jumper', 'coat', 'raincoat', 'tie', 'sunglasses'];
  const odd = task => {
    const groups = dealer(kinds);
    return Array.from({ length: task.count }, () => {
      const kind = groups();
      const pool = [...others, ...kinds.filter(k => k !== kind).flatMap(k => k.ids)].filter(id => !(kind.never || []).includes(id));
      const answer = thing(any(pool));
      return { hint: `${kind.says} One is not.`, answer, options: shuffle([answer, ...shuffle(kind.ids).slice(0, 3).map(id => thing(id))]) };
    });
  };

  // task 3: a clock and "It's ___ two." with quarter past / half past / quarter to
  const HOURS = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  const KINDS = [{ m: 15, say: 'quarter past' }, { m: 30, say: 'half past' }, { m: 45, say: 'quarter to' }];
  const times = task => {
    const hours = shuffle(HOURS.map((_, i) => i + 1));
    return shuffle(Array.from({ length: task.count }, (_, i) => {
      const kind = KINDS[i % KINDS.length], h = hours[i % 12];
      const named = kind.m === 45 ? h % 12 + 1 : h;     // quarter to: the next hour
      return { clock: { h, m: kind.m }, text: `It’s [${kind.say}] ${HOURS[named - 1]}.`, choices: KINDS.map(k => k.say) };
    }));
  };

  // task 4: who is wearing it? I'm / He's / She's / They're. "names" for the cast pictures as in the Unit 11 app
  const drawn = (file, name, who, worn) => ({ pictures: [`${PEOPLE}${file}.webp`], name, who, worn });
  const cast = (ids, name, who, worn) => ({ pictures: ids.map(id => `${CAST}${id}.png`), name, who, worn });
  const dressed = [
    drawn('sam-tie', 'Sam', 'he', ['a green tie', 'yellow shorts', 'a white shirt']),
    drawn('dad-shorts', 'Dad', 'he', ['a pink T-shirt', 'green shorts']),
    drawn('grandpa-scarf', 'Grandpa', 'he', ['a pink scarf', 'blue trousers']),
    cast(['omar'], 'Omar', 'he', ['a yellow T-shirt', 'blue shorts', 'a red cap']),
    cast(['brother'], 'Jake', 'he', ['an orange hoodie', 'grey trousers']),
    drawn('alice-jumper', 'Alice', 'she', ['a purple jumper', 'an orange skirt', 'brown boots']),
    drawn('mum-raincoat', 'Mum', 'she', ['a green raincoat', 'yellow boots']),
    drawn('grandma-hoodie', 'Grandma', 'she', ['a black hoodie', 'red trousers']),
    cast(['ruby'], 'Ruby', 'she', ['an orange T-shirt', 'a blue skirt', 'red shoes']),
    cast(['cousin'], 'Ella', 'she', ['a grey dress', 'pink sandals']),
    drawn('sam-alice-trousers', 'Sam and Alice', 'they', ['red trousers']),
    drawn('grandparents-raincoats', 'Grandma and Grandpa', 'they', ['yellow raincoats']),
    drawn('monkeys-gloves', 'the monkeys', 'they', ['green gloves']),
    drawn('ducks-boots', 'the ducks', 'they', ['orange boots']),
    cast(['sam', 'omar'], 'Sam and Omar', 'they', ['blue shorts']),
    cast(['sam', 'alice'], 'Sam and Alice', 'they', ['white socks']),
  ];
  // the one who talks about their own clothes: "I'm wearing …"
  const speakers = [
    cast(['dad'], 'Dad', 'I', ['a white T-shirt', 'black boots']),
    cast(['grandpa'], 'Grandpa', 'I', ['a grey shirt', 'brown trousers', 'green boots']),
    cast(['ben'], 'Ben', 'I', ['a green hoodie', 'blue jeans']),
    cast(['sister'], 'Lily', 'I', ['a yellow T-shirt', 'grey shorts']),
    cast(['aunt'], 'Aunt Rosa', 'I', ['blue jeans']),
    cast(['zoe'], 'Zoe', 'I', ['green trousers']),
    cast(['omar'], 'Omar', 'I', ['a yellow T-shirt', 'blue shorts']),
    cast(['grandma'], 'Grandma', 'I', ['a white shirt', 'a black skirt']),
  ];
  const BE = { I: 'I’m', he: 'He’s', she: 'She’s', they: 'They’re' };
  const wear = task => {
    const from = { I: dealer(speakers), he: dealer(dressed.filter(d => d.who === 'he')),
      she: dealer(dressed.filter(d => d.who === 'she')), they: dealer(dressed.filter(d => d.who === 'they')) };
    const whos = Object.keys(BE);
    // each of I / he / she / they as often as the others, never the same twice in a row
    let order;
    do order = shuffle(Array.from({ length: task.count }, (_, i) => whos[i % whos.length]));
    while (order.some((w, i) => w === order[i - 1]));
    return order.map(who => {
      const d = from[who]();
      const lead = who === 'I' ? `${d.name} says:` : `Look at ${d.name}!`;
      const text = `[${BE[who]}] wearing ${any(d.worn)}.`;
      return { pictures: d.pictures, lead: lead[0].toUpperCase() + lead.slice(1), text: who === 'I' ? `“${text}”` : text, choices: Object.values(BE) };
    });
  };

  TESTS.push({
    id: 'unit-11',
    title: 'Unit 11 Test',
    subtitle: 'What are you wearing?',
    words,
    coverPictures: ['scarf', 'boots', 'dress', 'cap'].map(id => `${CLOTHES}${id}.webp`),
    // each task's picture on the cover
    tasks: [
      { type: 'letters', picture: `${CLOTHES}scarf.webp`, title: 'Clothes words' },
      { type: 'odd', make: odd, picture: `${CLOTHES}cap.webp`, title: 'Which one is different?', count: 8 },
      { type: 'choose', make: times, picture: '../../bank/images/clocks/quarter-to.svg', title: 'What’s the time?', count: 9 },
      { type: 'choose', make: wear, picture: `${PEOPLE}ducks-boots.webp`, title: 'Who is wearing it?', count: 8 },
    ],
  });
})();
