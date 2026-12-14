// Practice for the Unit 10 test (Family and Friends 2, weather). Same four task types, words and
// sentence patterns as the test, with the Unit 10 app's own pictures and new combinations.
(() => {
  const PICTURES = '../unit-10-talk/images/';
  const weather = word => ({ word, pictures: [`${PICTURES}weather/${word}.jpg`, `${PICTURES}weather/${word}-2.jpg`] });
  const pic = path => `${PICTURES}${path}.jpg`;

  // task 1: the six weather words of the puzzle
  const words = ['snowing', 'cold', 'hot', 'sunny', 'windy', 'raining'].map(weather);

  // task 2: the right verb is in the box; the wrong one comes from "mistakes",
  // minus any that would also be right ("make a kite", "have on your coat")
  const verbs = ['make', 'put', 'go', 'fly'];
  const mistakes = ['do', 'play', 'go', 'make', 'put', 'fly', 'have'];
  const phrases = [
    { verb: 'make', rest: 'a snowman', picture: pic('activities/snowman') },
    { verb: 'fly', rest: 'a kite', picture: pic('activities/kite'), alsoRight: ['make'] },
    { verb: 'put', rest: 'on your coat', alsoRight: ['have'], picture: pic('clothes/coat') },
    { verb: 'put', rest: 'on your hat', alsoRight: ['have'], picture: pic('clothes/woolly-hat') },
    { verb: 'put', rest: 'on your jumper', alsoRight: ['have'], picture: pic('clothes/jumper') },
    { verb: 'put', rest: 'on your sunglasses', alsoRight: ['have'], picture: pic('clothes/sunglasses') },
    { verb: 'put', rest: 'on your sun cream', alsoRight: ['have'], picture: pic('clothes/sun-cream') },
    { verb: 'go', rest: 'outside', picture: pic('activities/go-outside') },
    { verb: 'go', rest: 'home', picture: pic('activities/go-home') },
    { verb: 'go', rest: 'swimming', picture: pic('activities/swimming') },
    { verb: 'go', rest: 'ice skating', picture: pic('activities/ice-skating') },
  ];

  // task 3: what to say in which weather; only clear cases, so a child could not fairly pick the other
  const rules = [
    { yes: 'Open', no: 'Don’t open', rest: 'the door.', when: ['sunny', 'hot'], not: ['raining', 'snowing', 'cold', 'windy'] },
    { yes: 'Open', no: 'Don’t open', rest: 'the window.', when: ['sunny', 'hot'], not: ['raining', 'snowing', 'cold', 'windy'] },
    { yes: 'Put', no: 'Don’t put', rest: 'on your sun cream.', when: ['sunny', 'hot'], not: ['raining', 'snowing', 'cold'] },
    { yes: 'Put', no: 'Don’t put', rest: 'on your sunglasses.', when: ['sunny'], not: ['raining', 'snowing'] },
    { yes: 'Put', no: 'Don’t put', rest: 'on your jumper.', when: ['cold', 'snowing'], not: ['hot'] },
    { yes: 'Wear', no: 'Don’t wear', rest: 'your coat.', when: ['cold', 'snowing'], not: ['hot', 'sunny'] },
    { yes: 'Go', no: 'Don’t go', rest: 'outside.', when: ['sunny'], not: ['raining'] },
    { yes: 'Fly', no: 'Don’t fly', rest: 'your kite.', when: ['windy'], not: ['raining', 'snowing'] },
    { yes: 'Make', no: 'Don’t make', rest: 'a snowman.', when: ['snowing'], not: ['hot', 'sunny'] },
  ].map(rule => ({ ...rule, when: rule.when.map(weather), not: rule.not.map(weather) }));

  // task 4: halves to match. One of each group goes into a set of five, so every start fits only its own end.
  const halves = [
    { starts: ['Open', 'Close', 'Don’t open', 'Don’t close'], ends: ['the door.', 'the window.'] },
    { starts: ['Go', 'Don’t go', 'Let’s go'], ends: ['outside.', 'home.', 'swimming.'] },
    { starts: ['Fly', 'Don’t fly', 'Let’s fly'], ends: ['your kite.', 'a kite.'] },
    { starts: ['Make', 'Let’s make', 'Don’t make'], ends: ['a snowman.'] },
    { starts: ['Put on', 'Don’t put on', 'Take off'], ends: ['your hat.', 'your coat.', 'your jumper.', 'your sunglasses.'] },
    { starts: ['Let’s play', 'Don’t play'], ends: ['football.', 'a game.'] },
    { starts: ['Let’s read', 'Don’t read'], ends: ['a book.'] },
  ];

  TESTS.push({
    id: 'unit-10',
    title: 'Unit 10 Test',
    subtitle: 'What’s the weather like?',
    words, verbs, mistakes, phrases, rules, halves,
    coverPictures: ['raining', 'sunny', 'snowing', 'windy'].map(w => pic(`weather/${w}`)),
    // each task's picture on the cover
    tasks: [
      { type: 'letters', picture: pic('weather/cold'), title: 'Complete the words' },
      { type: 'fix', picture: pic('activities/kite'), title: 'Circle and correct', count: 8 },
      { type: 'tell', picture: pic('things/open-window'), title: 'Circle the correct words', count: 8 },
      { type: 'match', picture: pic('activities/snowman'), title: 'Match', count: 4 },
    ],
  });
})();
