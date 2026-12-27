// Practice for the Unit 6 test (Family and Friends 2, Let's play after school!): the verbs of the after-school
// activities, and "I go … / I don't go …" on a day of the week. In our own kinds of tasks with the word bank's pictures.
(() => {
  const U06 = '../../bank/images/unit-06/', DO = '../who-works-where/images/activities/', U10 = '../unit-10-talk/images/activities/';
  const deal = (list, count) => { const next = dealer(list); return Array.from({ length: count }, next); };

  // never: other verbs that would also make a good phrase, so they are not in the box
  const act = (word, rest, picture, never = []) => ({ word, rest, picture, never });
  const ACTS = [
    act('visit', 'my grandma', `${U06}visit-my-grandma.jpg`, ['help', 'watch', 'listen']),
    act('watch', 'TV', `${U10}watch-tv.jpg`, ['have']),
    act('read', 'a book', `${U10}read-book.jpg`, ['write', 'have']),
    act('play', 'with friends', `${U06}play-with-friends.jpg`, ['go', 'help', 'read', 'listen']),
    act('write', 'an email', `${U06}write-an-email.jpg`, ['read', 'have', 'do']),
    act('listen', 'to music', `${U06}listen-to-music.jpg`, ['go', 'play', 'read', 'write']),
    act('help', 'my mum', `${U06}help-my-mum.jpg`, ['visit', 'watch']),
    act('go', 'swimming', `${DO}swimming.jpg?v=2`),
    act('have', 'a music lesson', `${DO}music-lesson.jpg?v=2`, ['watch', 'visit', 'help', 'do']),
    act('do', 'my homework', `${DO}homework.jpg?v=2`, ['read', 'write', 'have', 'help']),
  ];
  const verb = task => deal(ACTS, task.count).map(a => ({
    pictures: [a.picture], text: `I [${a.word}] ${a.rest}.`,
    choices: shuffle([a.word, ...shuffle(ACTS.map(x => x.word).filter(w => w !== a.word && !a.never.includes(w))).slice(0, 3)]),
  }));

  const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const week = task => {
    const days = dealer(DAYS);
    return shuffle(deal(ACTS, task.count).map((a, i) => {
      const yes = i % 2 === 0, day = days();
      return {
        pictures: [{ big: day }, { picture: a.picture, mark: yes }],
        text: `On ${day} I [${yes ? a.word : `don’t ${a.word}`}] ${a.rest}.`, choices: [a.word, `don’t ${a.word}`],
      };
    }));
  };

  TESTS.push({
    id: 'unit-6',
    title: 'Unit 6 Test',
    subtitle: 'Let’s play after school!',
    words: ACTS,
    coverPictures: [0, 2, 7, 5].map(k => ACTS[k].picture),
    tasks: [
      { type: 'letters', picture: ACTS[0].picture, title: 'Write the verb' },
      { type: 'choose', make: verb, picture: ACTS[9].picture, title: 'Choose the verb', count: 10 },
      { type: 'choose', make: week, picture: ACTS[7].picture, title: 'I do, I don’t', count: 10 },
    ],
  });
})();
