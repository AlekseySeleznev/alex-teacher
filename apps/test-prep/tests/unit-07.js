// Practice for the Unit 7 test (Family and Friends 2, Let's buy presents!): presents and sweet things, likes / doesn't
// like, do / does. In our own kinds of tasks with the word bank's pictures.
(() => {
  const U07 = '../../bank/images/unit-07/', CAST = '../../bank/images/cast/', G1 = '../../bank/grade-1/images/food/';
  const deal = (list, count) => { const next = dealer(list); return Array.from({ length: count }, next); };

  const words = ['nuts', 'pastries', 'neighbour', 'chocolate', 'sweets', 'card', 'tie', 'cake', 'present', 'balloon'].map(word => ({ word, picture: `${U07}${word}.jpg` }));
  const LIKES = [
    ...['nuts', 'pastries', 'chocolate', 'sweets', 'cake'].map(w => [w, `${U07}${w}.jpg`]),
    ['balloons', `${U07}balloon.jpg`], ['bananas', `${G1}banana.png`], ['apples', `${G1}apple.png`],
  ];
  const PEOPLE = [['ben', 'Ben', 'he'], ['ruby', 'Ruby', 'she'], ['omar', 'Omar', 'he'], ['zoe', 'Zoe', 'she'], ['mum', 'Mum', 'she'], ['grandpa', 'Grandpa', 'he'], ['sam', 'Sam', 'he'], ['alice', 'Alice', 'she']];
  const Up = s => s[0].toUpperCase() + s.slice(1);

  const likes = task => {
    const people = dealer(PEOPLE);
    return shuffle(deal(LIKES, task.count).map(([what, picture], i) => {
      const [id, name, pro] = people(), yes = i % 2 === 0;
      return {
        pictures: [`${CAST}${id}.png`, { picture, mark: yes }],
        text: `${Math.random() < .5 ? name : Up(pro)} [${yes ? 'likes' : 'doesn’t like'}] ${what}.`, choices: ['likes', 'doesn’t like'],
      };
    }));
  };

  // no pictures: only one word makes a good sentence
  const RULES = [
    ['What [do] you like?', ['do', 'does', 'doesn’t']], ['What [does] he like?', ['do', 'does', 'don’t']], ['What [does] she like?', ['do', 'does', 'don’t']],
    ['What [do] they like?', ['do', 'does', 'doesn’t']], ['What does [he] like?', ['I', 'they', 'he']], ['What does [she] like?', ['you', 'she', 'they']],
    ['What do [you] like?', ['you', 'he', 'she']], ['He [likes] chocolate.', ['like', 'likes', 'don’t']], ['She [likes] pastries.', ['like', 'likes', 'don’t']],
    ['I [like] cake.', ['like', 'likes', 'does']], ['She [doesn’t] like nuts.', ['don’t', 'hasn’t', 'doesn’t']], ['He [doesn’t] like sweets.', ['don’t', 'isn’t', 'doesn’t']],
    ['I [don’t] like nuts.', ['don’t', 'doesn’t', 'haven’t']], ['My mum [likes] balloons.', ['like', 'likes', 'don’t']],
  ];
  const rules = task => deal(RULES, task.count).map(([text, choices]) => ({ text, choices }));

  TESTS.push({
    id: 'unit-7',
    title: 'Unit 7 Test',
    subtitle: 'Let’s buy presents!',
    words,
    coverPictures: ['present', 'balloon', 'sweets', 'cake'].map(w => `${U07}${w}.jpg`),
    tasks: [
      { type: 'letters', picture: `${U07}present.jpg`, title: 'Presents and sweets' },
      { type: 'choose', make: likes, picture: `${U07}chocolate.jpg`, title: 'Likes or doesn’t like?', count: 8 },
      { type: 'choose', make: rules, picture: `${U07}nuts.jpg`, title: 'Do or does?', count: 10 },
    ],
  });
})();
