// Practice for the Unit 9 test (Family and Friends 2). Same four task types, words and
// sentence patterns as the test, with our own pictures and new combinations.
// To add another test: copy this file, then add a <script> line for it in ../index.html.
(() => {
  const PICTURES = '../who-works-where/images/';
  const place = (id, word, phrase) => ({ id, word, phrase, picture: `${PICTURES}places/${id}.jpg` });
  const person = (word, he) => ({ word, he, picture: `${PICTURES}family/${word}.jpg` });

  // "phrase" is what comes after "works"
  const places = [
    place('hospital', 'hospital', 'in a hospital'),
    place('school', 'school', 'in a school'),
    place('airport', 'airport', 'at the airport'),
    place('police-station', 'police station', 'in a police station'),
    place('fire-station', 'fire station', 'in a fire station'),
    place('shop', 'shop', 'in a shop'),
    place('station', 'station', 'in a station'),
    place('zoo', 'zoo', 'in a zoo'),
    place('supermarket', 'supermarket', 'in a supermarket'),
    place('bank', 'bank', 'in a bank'),
    place('garage', 'garage', 'in a garage'),
  ];

  const people = [
    person('dad', true), person('uncle', true), person('grandpa', true), person('brother', true),
    person('mum', false), person('aunt', false), person('grandma', false), person('sister', false),
  ];

  // never offered as two choices for one picture: a child could fairly pick either
  const alike = [['shop', 'supermarket'], ['station', 'police station', 'fire station']];

  TESTS.push({
    id: 'unit-9',
    title: 'Unit 9 Test',
    subtitle: 'Where does she work?',
    places, people, alike,
    tasks: [
      { type: 'letters', icon: '✏️', title: 'Complete the words' },
      { type: 'circle', icon: '⭕', title: 'Circle the correct words', count: 8 },
      { type: 'who', icon: '👀', title: 'Look and complete', count: 8 },
      { type: 'dialog', icon: '💬', title: 'Complete the sentences', count: 6,
        help: ['Where', 'works', 'Does', 'doesn’t', 'Yes'] },
    ],
  });
})();
