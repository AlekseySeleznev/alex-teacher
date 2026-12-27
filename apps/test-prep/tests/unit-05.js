// Practice for the Unit 5 test (Family and Friends 2, We've got English!): school subjects, rooms, our / their,
// "What have we got on Monday?" In our own kinds of tasks with the word bank's pictures.
(() => {
  const U05 = '../../bank/images/unit-05/', U01 = '../../bank/images/unit-01/', CAST = '../../bank/images/cast/', TOY = '../heal-the-planet/images/';
  const deal = (list, count) => { const next = dealer(list); return Array.from({ length: count }, next); };

  const SUBJECTS = [['music', 'music.jpg'], ['English', 'english.jpg'], ['science', 'science.jpg'], ['art', 'art.jpg'], ['maths', 'maths.jpg?v=2'], ['PE', 'pe.jpg']]
    .map(([word, file]) => ({ word, picture: U05 + file }));
  const ROOMS = ['playground', 'art room', 'computer room', 'sports field', 'gym'].map(word => ({ word, picture: `${U05}${word.replace(' ', '-')}.webp` }));

  // our or their: the children speak, or we look at them
  const THINGS = [
    ['books', [`${TOY}book.png`, `${TOY}book.png`]], ['pencil cases', [`${U01}cut/pencil-case.png`, `${U01}cut/pencil-case.png`]],
    ['toys', [`${TOY}teddy.png`, `${TOY}ball.png`]], ['sandwiches', ['../../bank/images/unit-04/cheese-sandwich.jpg', '../../bank/images/unit-04/cheese-sandwich.jpg']],
    ['bags', [`${TOY}bag.png`, `${TOY}bag.png`]],
  ];
  const PAIRS = [['sam', 'alice', 'Sam and Alice'], ['ben', 'ruby', 'Ben and Ruby'], ['omar', 'zoe', 'Omar and Zoe']];
  const ourTheir = task => {
    const pairs = dealer(PAIRS);
    return shuffle(deal(THINGS, task.count).map(([name, things], i) => {
      const [a, b, names] = pairs(), our = i % 2 === 0;
      return {
        pictures: [`${CAST}${a}.png`, `${CAST}${b}.png`, ...things],
        lead: our ? `${names} say:` : `Look at ${names}!`,
        text: our ? `“These are [our] ${name}.”` : `These are [their] ${name}.`, choices: ['our', 'their'],
      };
    }));
  };

  // a day and a lesson: the words of the questions and answers about the timetable
  const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const FRAMES = [
    (d, s) => ({ lead: `We’ve got ${s} on ${d}.`, text: `[What] have we got on ${d}?`, choices: ['What', 'When', 'Where'] }),
    (d, s) => ({ lead: `We’ve got ${s} on ${d}.`, text: `[When] have we got ${s}?`, choices: ['What', 'When', 'Who'] }),
    (d, s) => ({ lead: `What have we got on ${d}?`, text: `We’ve [got] ${s}.`, choices: ['got', 'on', 'have'] }),
    (d, s) => ({ lead: `When have we got ${s}?`, text: `We’ve got ${s} [on] ${d}.`, choices: ['on', 'in', 'at'] }),
    (d, s) => ({ text: `What [have] we got on ${d}?`, choices: ['have', 'has', 'are'] }),
    (d, s) => ({ lead: `Today is ${d}.`, text: `We [haven’t] got ${s} today.`, choices: ['haven’t', 'have', 'hasn’t'], no: true }),
  ];
  const timetable = task => {
    const days = dealer(DAYS), subjects = dealer(SUBJECTS), frames = dealer(FRAMES);
    return Array.from({ length: task.count }, () => {
      const day = days(), subject = subjects(), { no, ...item } = frames()(day, subject.word);
      return { ...item, pictures: [{ big: day }, no ? { picture: subject.picture, mark: false } : subject.picture] };
    });
  };

  TESTS.push({
    id: 'unit-5',
    title: 'Unit 5 Test',
    subtitle: 'We’ve got English!',
    words: SUBJECTS,
    coverPictures: [0, 1, 3, 4].map(k => SUBJECTS[k].picture),
    tasks: [
      { type: 'letters', picture: SUBJECTS[3].picture, title: 'Lessons' },
      { type: 'letters', make: () => shuffle(ROOMS), picture: ROOMS[0].picture, title: 'Places at school' },
      { type: 'choose', make: ourTheir, picture: `${TOY}teddy.png`, title: 'Our or their?', count: 8 },
      { type: 'choose', make: timetable, picture: SUBJECTS[1].picture, title: 'What have we got?', count: 9 },
    ],
  });
})();
