// Practice for the Unit 10 test (Family and Friends 2, weather): the test's words and sentence patterns,
// in our own kinds of tasks (not the test's layout) and with the Unit 10 app's pictures.
(() => {
  const PICTURES = '../unit-10-talk/images/';
  const weather = word => ({ word, pictures: [`${PICTURES}weather/${word}.jpg`, `${PICTURES}weather/${word}-2.jpg`] });
  const pic = path => `${PICTURES}${path}.jpg`;

  // task 1: the six weather words of the puzzle
  const words = ['snowing', 'cold', 'hot', 'sunny', 'windy', 'raining'].map(weather);

  // task 2: a picture, the phrase with a gap, and the four verbs of the unit
  const verbs = ['make', 'put', 'go', 'fly'];
  const phrases = [
    { verb: 'make', rest: 'a snowman', picture: pic('activities/snowman') },
    { verb: 'fly', rest: 'a kite', picture: pic('activities/kite') },
    { verb: 'put', rest: 'on your coat', picture: pic('clothes/coat') },
    { verb: 'put', rest: 'on your hat', picture: pic('clothes/woolly-hat') },
    { verb: 'put', rest: 'on your jumper', picture: pic('clothes/jumper') },
    { verb: 'put', rest: 'on your sunglasses', picture: pic('clothes/sunglasses') },
    { verb: 'put', rest: 'on your sun cream', picture: pic('clothes/sun-cream') },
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

  // task 4: a beginning, and three pictures to finish it. The two wrong pictures come from other groups,
  // minus the ones that would also make a sentence ("Let's play outside", "Fly home", "Open a book").
  const end = (text, path) => ({ text, picture: pic(path) });
  const halves = [
    { starts: ['Open', 'Close', 'Don’t open', 'Don’t close'], ends: [end('the door.', 'things/close-door'), end('the window.', 'things/open-window')], clash: ['a book.', 'your coat.'] },
    { starts: ['Let’s go', 'Don’t go'], ends: [end('outside.', 'activities/go-outside'), end('home.', 'activities/go-home'), end('swimming.', 'activities/swimming')] },
    { starts: ['Let’s fly', 'Don’t fly'], ends: [end('your kite.', 'activities/kite')], clash: ['home.'] },
    { starts: ['Let’s make', 'Don’t make'], ends: [end('a snowman.', 'activities/snowman')], clash: ['a game.'] },
    { starts: ['Put on', 'Don’t put on', 'Take off'],
      ends: [end('your hat.', 'clothes/woolly-hat'), end('your coat.', 'clothes/coat'), end('your jumper.', 'clothes/jumper'), end('your sunglasses.', 'clothes/sunglasses')] },
    { starts: ['Let’s play', 'Don’t play'], ends: [end('football.', 'activities/football'), end('a game.', 'activities/play-game')], clash: ['outside.', 'home.'] },
    { starts: ['Let’s read', 'Don’t read'], ends: [end('a book.', 'activities/read-book')] },
  ];

  TESTS.push({
    id: 'unit-10',
    title: 'Unit 10 Test',
    subtitle: 'What’s the weather like?',
    words, verbs, phrases, rules, halves,
    coverPictures: ['raining', 'sunny', 'snowing', 'windy'].map(w => pic(`weather/${w}`)),
    // each task's picture on the cover
    tasks: [
      { type: 'letters', picture: pic('weather/cold'), title: 'Weather words' },
      { type: 'verb', picture: pic('activities/kite'), title: 'Choose the verb', count: 8 },
      { type: 'when', picture: pic('things/open-window'), title: 'When do we say it?', count: 8 },
      { type: 'finish', picture: pic('activities/snowman'), title: 'Finish the sentence', count: 8 },
    ],
  });
})();
