// Practice for the Unit 4 test (Family and Friends 2, Have you got a milkshake?): food, the numbers 20–90,
// "Have you got …? Has she got …?" and the short answers. In our own kinds of tasks with the word bank's pictures.
(() => {
  const U04 = '../../bank/images/unit-04/', NUM = '../../bank/images/numbers/', CAST = '../../bank/images/cast/', G1 = '../../bank/grade-1/images/food/';
  const deal = (list, count) => { const next = dealer(list); return Array.from({ length: count }, next); };

  const FOOD = [
    { word: 'pizza', a: 'a pizza', picture: `${U04}pizza.jpg` }, { word: 'fries', a: 'fries', picture: `${U04}fries.jpg` },
    { word: 'salad', a: 'salad', picture: `${U04}salad.jpg` }, { word: 'chicken', a: 'chicken', picture: `${U04}chicken.jpg` },
    { word: 'milkshake', a: 'a milkshake', picture: `${U04}milkshake.jpg` }, { word: 'sandwich', a: 'a sandwich', picture: `${U04}cheese-sandwich.jpg` },
    { word: 'banana', a: 'a banana', picture: `${G1}banana.png` },
  ];
  const TENS = { 20: 'twenty', 30: 'thirty', 40: 'forty', 50: 'fifty', 60: 'sixty', 70: 'seventy', 80: 'eighty', 90: 'ninety' };
  const tens = () => shuffle(Object.keys(TENS)).map(n => ({
    pictures: [`${NUM}${n}.svg`], text: `[${TENS[n]}]`, choices: shuffle([TENS[n], ...shuffle(Object.values(TENS).filter(w => w !== TENS[n])).slice(0, 3)]),
  }));

  const KIDS = [['ruby', 'Ruby', 'she'], ['ben', 'Ben', 'he'], ['zoe', 'Zoe', 'she'], ['omar', 'Omar', 'he'], ['sam', 'Sam', 'he'], ['alice', 'Alice', 'she']];
  const kidPicture = id => `${CAST}${id}.png`;

  // the question: Have you got …? / Has he got …? / the word "got"
  const ask = task => {
    const kids = dealer(KIDS), food = dealer(FOOD);
    return shuffle(Array.from({ length: task.count }, (_, i) => {
      const [id, name, pro] = kids(), f = food(), pictures = [kidPicture(id), f.picture];
      if (i % 3 === 0) return { pictures, lead: `Ask ${name}:`, text: `“[Have] you got ${f.a}?”`, choices: ['Has', 'Have', 'Is', 'Are'] };
      if (i % 3 === 1) return { pictures, lead: `Ask about ${name}:`, text: `“[Has] ${pro} got ${f.a}?”`, choices: ['Has', 'Have', 'Is', 'Are'] };
      return any([
        { pictures, lead: `Ask ${name}:`, text: `“Have you [got] ${f.a}?”`, choices: ['got', 'has', 'is'] },
        { pictures, lead: `Ask about ${name}:`, text: `“Has ${name} [got] ${f.a}?”`, choices: ['got', 'have', 'is'] },
      ]);
    }));
  };

  // the short answer; ✓ or ✗ on the food
  const ANSWERS = ['have', 'haven’t', 'has', 'hasn’t'];
  const answer = task => {
    const kids = dealer(KIDS), food = dealer(FOOD);
    return shuffle(Array.from({ length: task.count }, (_, i) => {
      const [id, name, pro] = kids(), f = food(), yes = i % 2 === 0, you = i % 4 < 2;
      return {
        pictures: [kidPicture(id), { picture: f.picture, mark: yes }],
        lead: you ? `“${name}, have you got ${f.a}?”` : `Has ${name} got ${f.a}?`,
        text: you ? `“${yes ? 'Yes' : 'No'}, I [${yes ? 'have' : 'haven’t'}].”` : `${yes ? 'Yes' : 'No'}, ${pro} [${yes ? 'has' : 'hasn’t'}].`,
        choices: ANSWERS,
      };
    }));
  };

  TESTS.push({
    id: 'unit-4',
    title: 'Unit 4 Test',
    subtitle: 'Have you got a milkshake?',
    words: FOOD,
    coverPictures: ['milkshake', 'pizza', 'salad', 'fries'].map(w => `${U04}${w}.jpg`),
    tasks: [
      { type: 'letters', picture: `${U04}pizza.jpg`, title: 'Food words' },
      { type: 'choose', make: tens, picture: `${NUM}70.svg`, title: 'Big numbers' },
      { type: 'choose', make: ask, picture: `${U04}milkshake.jpg`, title: 'Have you got …?', count: 9 },
      { type: 'choose', make: answer, picture: `${U04}fries.jpg`, title: 'Yes, I have', count: 8 },
    ],
  });
})();
