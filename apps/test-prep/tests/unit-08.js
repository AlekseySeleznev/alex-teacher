// Practice for the Unit 8 test (Family and Friends 2, What's the time?): go / have, parts of the day, … o'clock,
// "I get up / Sam gets up". In our own kinds of tasks. The times in task 4 are the ones on the clocks in the pictures.
(() => {
  const U08 = '../../bank/images/unit-08/', HOME = '../unit-10-talk/images/activities/go-home.jpg';
  const deal = (list, count) => { const next = dealer(list); return Array.from({ length: count }, next); };

  const DAY = [['morning', 'in-the-morning'], ['afternoon', 'in-the-afternoon'], ['evening', 'in-the-evening'], ['night', 'at-night']].map(([word, file]) => ({ word, picture: `${U08}${file}.jpg` }));

  // who: whose picture it is
  const ACTS = [
    { verb: 'get', he: 'gets', rest: 'up', when: 'at seven o’clock', picture: `${U08}get-up.jpg`, who: ['Sam'] },
    { verb: 'have', he: 'has', rest: 'breakfast', when: 'in the morning', picture: `${U08}have-breakfast.jpg`, who: ['Sam', 'Alice'] },
    { verb: 'go', he: 'goes', rest: 'to school', when: 'at eight o’clock', picture: `${U08}go-to-school.jpg?v=2`, who: ['Sam'] },
    { verb: 'go', he: 'goes', rest: 'home', when: 'in the afternoon', picture: HOME, who: ['Sam', 'Alice'] },
    { verb: 'have', he: 'has', rest: 'dinner', when: 'at six o’clock', picture: `${U08}have-dinner.jpg`, who: ['Sam', 'Alice', 'Mum', 'Dad'] },
    { verb: 'go', he: 'goes', rest: 'to bed', when: 'at nine o’clock', picture: `${U08}go-to-bed.jpg`, who: ['Sam'] },
  ];
  // "get home" and "get breakfast" are good English too, so "get" is never offered beside go and have
  const goHave = () => shuffle(ACTS.filter(a => a.verb !== 'get')).map(a => ({ pictures: [a.picture], text: `[${a.verb}] ${a.rest}`, choices: ['go', 'have'] }));

  const HOURS = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  const times = task => shuffle(HOURS.map((_, i) => i + 1)).slice(0, task.count).map(h => ({
    clock: { h, m: 0 }, text: `It’s [${HOURS[h - 1]}] o’clock.`,
    choices: shuffle([HOURS[h - 1], ...shuffle(HOURS.filter((_, i) => i !== h - 1)).slice(0, 3)]),
  }));

  // I get up / Sam gets up: every activity with both
  const day = () => shuffle(ACTS.flatMap(a => [true, false].map(me => {
    const name = any(me ? a.who.filter(n => n === 'Sam' || n === 'Alice') : a.who), other = ACTS.find(x => x.verb === (a.verb === 'have' ? 'go' : 'have'));
    return {
      pictures: [a.picture], lead: me ? `${name} says:` : undefined,
      text: me ? `“I [${a.verb}] ${a.rest} ${a.when}.”` : `${name} [${a.he}] ${a.rest} ${a.when}.`,
      choices: shuffle([a.verb, a.he, other.verb, other.he]),
    };
  })));

  TESTS.push({
    id: 'unit-8',
    title: 'Unit 8 Test',
    subtitle: 'What’s the time?',
    words: DAY,
    coverPictures: [0, 1, 4, 5].map(k => ACTS[k].picture),
    tasks: [
      { type: 'choose', make: goHave, picture: ACTS[2].picture, title: 'Go or have?' },
      { type: 'letters', picture: DAY[0].picture, title: 'Morning to night' },
      { type: 'choose', make: times, picture: '../../bank/images/clocks/oclock.svg', title: 'What’s the time?', count: 8 },
      { type: 'choose', make: day, picture: ACTS[0].picture, title: 'I go, she goes', count: 12 },
    ],
  });
})();
