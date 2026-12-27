// Practice for the Unit 2 test (Family and Friends 2, They're happy now!): feelings, I'm / He's / She's / We're /
// They're, "Are you …? Yes, we are." In our own kinds of tasks with the feelings of Sam and Alice.
(() => {
  const U02 = '../../bank/images/unit-02/', NEW = '../../bank/images/cast-new/';
  const FEEL = ['scared', 'cold', 'brave', 'hungry', 'happy', 'sad', 'tired', 'hot', 'angry', 'thirsty'];
  const deal = (list, count) => { const next = dealer(list); return Array.from({ length: count }, next); };
  const face = (who, mood) => `${NEW}${who}/${mood}.png`;
  const both = mood => [face('sam', mood), face('alice', mood)];

  // who feels it? The one in the picture, or the one who speaks
  const WHO = [
    mood => { const [name, who] = any([['Sam', 'sam'], ['Alice', 'alice']]); return { pictures: [face(who, mood)], lead: `${name} says:`, text: `“[I’m] ${mood}.”` }; },
    mood => ({ pictures: [face('sam', mood)], lead: 'Look at Sam!', text: `[He’s] ${mood}.` }),
    mood => ({ pictures: [face('alice', mood)], lead: 'Look at Alice!', text: `[She’s] ${mood}.` }),
    mood => ({ pictures: both(mood), lead: 'Sam and Alice say:', text: `“[We’re] ${mood}.”` }),
    mood => ({ pictures: both(mood), lead: 'Look at Sam and Alice!', text: `[They’re] ${mood}.` }),
  ];
  const who = task => {
    const moods = dealer(FEEL);
    let order;
    do order = shuffle(Array.from({ length: task.count }, (_, i) => i % 5)); while (order.some((v, i) => v === order[i - 1]));
    return order.map(k => ({ ...WHO[k](moods()), choices: ['I’m', 'He’s', 'She’s', 'We’re', 'They’re'] }));
  };

  // a wrong feeling that no child could see in the picture
  const NEAR = { hot: ['tired', 'thirsty'], tired: ['hot', 'sad'], thirsty: ['hot', 'hungry'], hungry: ['thirsty', 'sad'], sad: ['tired', 'scared', 'hungry', 'angry'], scared: ['cold', 'sad'], cold: ['scared', 'sad'], happy: ['brave'], brave: ['happy'], angry: ['sad'] };
  const areThey = task => deal(FEEL, task.count).map((mood, i) => {
    const yes = i % 2 === 0, they = Math.random() < .5;
    const asked = yes ? mood : any(FEEL.filter(f => f !== mood && !NEAR[mood].includes(f)));
    return {
      pictures: both(mood),
      lead: they ? `Are they ${asked}?` : `“Are you ${asked}?”`,
      text: they ? `${yes ? 'Yes' : 'No'}, they [${yes ? 'are' : 'aren’t'}].` : `“${yes ? 'Yes' : 'No'}, we [${yes ? 'are' : 'aren’t'}].”`,
      choices: ['are', 'aren’t'],
    };
  });

  TESTS.push({
    id: 'unit-2',
    title: 'Unit 2 Test',
    subtitle: 'They’re happy now!',
    words: FEEL.map(word => ({ word, picture: `${U02}${word}.jpg` })),
    coverPictures: ['happy', 'cold', 'angry', 'hungry'].map(w => `${U02}${w}.jpg`),
    tasks: [
      { type: 'letters', picture: `${U02}scared.jpg`, title: 'How do they feel?' },
      { type: 'choose', make: who, picture: face('alice', 'happy'), title: 'I’m, he’s, we’re', count: 10 },
      { type: 'choose', make: areThey, picture: face('sam', 'tired'), title: 'Are they? Are you?', count: 8 },
    ],
  });
})();
