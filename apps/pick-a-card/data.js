// Pick a Card! What is on the board: Unit 12. Four columns, four rows (10, 20, 30, 40 points), sixteen kinds of cards.
// The words, sentences and pictures come from the unit's own files (bank/units/unit-12.js, ../unit-12-doing/data.js),
// so a change there changes the cards too. Nothing here changes the unit. Why these sixteen: docs/quiz-board.md.
//
// Every place on the board has a pool: [{ id, pic, make }]. id: what the class has already had (saved, so three games
// have three different boards); pic: the main picture, which comes only once on a board; make() returns the card:
//   kind   'pics' (three pictures), 'words' (answers to choose from), 'next' (which word is next?), 'fix' (find the mistake):
//          the class shows fingers · 'say', 'write': no answers to choose from, the teacher decides
//   ask    the line on the card (___ is the gap) · pics: the pictures beside it · options, answer: the index of the right one
//   heard  only heard, written once it is solved · proof: the sentence of a longer text that has the answer
//   after  what everybody says together at the end · example: true when other answers are right too
//   letters (first: with the first letter), start (the beginning of the answer), words and right (find the mistake)
const PICK_A_CARD = (() => {
  // ── WORDS ──
  const doings = Object.keys(DOINGS), allWords = [...WEDDING, ...doings];
  // the bride is in the wedding picture too, so these two never stand beside each other
  const TOO_CLOSE = { bride: 'wedding', wedding: 'bride' };
  const twoOthers = w => shuffle((DOINGS[w] ? doings : WEDDING).filter(x => x !== w && x !== TOO_CLOSE[w])).slice(0, 2);
  const itIs = w => (DOINGS[w] ? w : w === 'guests' ? 'They’re the guests.' : `It’s the ${w}.`);
  const word = (list, make) => list.map(w => ({ id: w, pic: wordPic(w), make: () => make(w) }));
  // the word and two others, as three pictures or as three words
  const three = (w, show) => { const { choices, answer } = among(w, twoOthers(w)); return { options: choices.map(show), answer, after: itIs(w) }; };

  const findPicture = word(allWords, w => ({ kind: 'pics', ask: DOINGS[w] ? `Find the picture: <b>${w}</b>` : `Find the <b>${w}</b>!`, ...three(w, wordPic) }));
  const chooseWord = word(allWords, w => ({ kind: 'words', pics: [wordPic(w)],
    ask: DOINGS[w] ? 'Choose the words!' : w === 'guests' ? 'They’re the ___.' : 'It’s the ___.', ...three(w, x => x) }));
  const sayWord = word(allWords, w => ({ kind: 'say', pics: [wordPic(w)], ask: DOINGS[w] ? 'What are the words?' : 'What’s the word?', letters: w, first: true, after: w }));
  const writeWord = word(WEDDING, w => ({ kind: 'write', pics: [wordPic(w)], ask: 'Write the word!', letters: w, after: w }));
  const hearWord = word(allWords, w => ({ kind: 'pics', heard: DOINGS[w] ? w : whereIs(w), ask: 'Listen!', ...three(w, wordPic) }));

  // ── SENTENCES ──
  const idOf = a => `${a.who[0]} ${a.ing}`;
  const action = (list, make, tag = '') => list.map(a => ({ id: idOf(a) + tag, pic: a.src, make: () => make(a) }));
  const one = ACTIONS.filter(a => !isThey(a));
  const count = text => text.split(' ').length;
  const whatDoing = a => `What${isThey(a) ? ' are they' : isHe(a) ? '’s he' : '’s she'} doing?`;
  const whatNameDoing = a => `What${isThey(a) ? ' are' : '’s'} ${whoNames(a)} doing?`;
  const isDoing = a => `${whoNames(a)} is ${ingOf(a)}.`;

  // 10: "What's Dad doing? ___ washing the car."
  const fillGap = [
    ...action(ACTIONS, a => ({ kind: 'words', pics: [a.src], ask: `${whatNameDoing(a)}<br>___ ${ingOf(a)}.`,
      options: SUBJECTS, answer: SUBJECTS.indexOf(Being(a)), after: actionSentence(a) })),
    ...doings.map(d => ({ id: 'I ' + d, pic: wordPic(d), make: () => ({ kind: 'words', pics: [wordPic(d)], ask: `What are you doing?<br>___ ${ing(d)}.`,
      options: SUBJECTS, answer: 0, after: `I’m ${ing(d)}.` }) })),
  ];

  // 20: which word is next? The first word (or two) is there, three or four words are left
  function nextWord(text, pic, open = 1) {
    const parts = text.split(' ');
    const { choices, answer } = among(parts[open], parts.slice(open + 1));
    return { kind: 'next', pics: [pic], ask: 'Which word is next?', start: parts.slice(0, open).join(' '), options: choices, answer, after: text };
  }
  const wordOrder = [
    ...action(ACTIONS.filter(a => count(actionSentence(a)) === 4), a => nextWord(actionSentence(a), a.src)),
    ...action(one.filter(a => count(isDoing(a)) > 3), a => nextWord(isDoing(a), a.src), ' is'),
    ...action(ACTIONS.filter(isThey), a => nextWord('What are they doing?', a.src), ' ?'),
    ...['wash the car', 'take photos'].map(d => ({ id: 'you ' + d, pic: wordPic(d), make: () => nextWord('What are you doing?', wordPic(d)) })),
  ];

  // 30: find the mistake, four words at most, because 5 is "It's correct!"
  const FIX_OK = 4;
  const fix = (a, kind) => {
    const item = doingFix(a, kind), k = item.answer < 0 ? FIX_OK : item.answer;
    return { kind: 'fix', pics: [a.src], ask: 'Find the mistake!', words: item.words, answer: k, right: item.good[k], after: item.say };
  };
  const fits = kind => a => { const n = doingFix(a, kind).words.length; return n > 2 && n < 5; };
  const findMistake = [
    ...action(ACTIONS.filter(fits('ing')), a => fix(a, 'ing'), ' ing'),
    ...action(one.filter(fits('be')), a => fix(a, 'be'), ' be'),
    ...action(one.filter(fits('who')), a => fix(a, 'who'), ' who'),
    ...action(['sister', 'brother', 'omar'].map(p => ACTIONS.find(a => a.who[0] === p)).concat(ACTIONS.filter(a => a.ing === 'having a picnic' || a.ing === 'reading a book')), a => fix(a, 'ok'), ' ok'),
  ];

  // 40: the answer is there, what was the question?
  const makeQuestion = [
    ...action(ACTIONS, a => ({ kind: 'say', pics: [a.src], ask: actionSentence(a), start: 'What’s the question?', after: whatDoing(a) })),
    ...doings.map(d => ({ id: 'I ' + d, pic: wordPic(d), make: () => ({ kind: 'say', pics: [wordPic(d)], ask: `I’m ${ing(d)}.`, start: 'What’s the question?', after: 'What are you doing?' }) })),
  ];

  // ── LISTENING ──
  const hearSentence = action(ACTIONS, a => {
    const item = hearAction(a);
    return { kind: 'pics', heard: item.say, ask: 'Listen!', options: item.choices.map(srcOf), answer: item.answer, after: item.say };
  });
  // "Is Ben skateboarding?": yes or no, he or she
  function hearYesNo(a) {
    const asked = Math.random() < .5 ? a : pickOne(ACTIONS.filter(x => x.verb !== a.verb && !x.ing.includes('dress')));
    const [me, not] = isHe(a) ? ['he', 'she'] : ['she', 'he'], yes = p => `Yes, ${p} is.`, no = p => `No, ${p} isn’t.`;
    const { choices, answer } = asked === a ? among(yes(me), [no(me), yes(not)]) : among(no(me), [yes(me), no(not)]);
    return { kind: 'words', heard: `Is ${whoNames(a)} ${ingOf(asked, a)}?`, pics: [a.src], ask: 'Listen to the question!', options: choices, answer,
      after: choices[answer] + (asked === a ? '' : ` ${actionSentence(a)}`) };
  }
  const hearTheQuestion = [
    ...action(ACTIONS, a => { const item = hearQuestion(a);
      return { kind: 'words', heard: item.say, pics: [a.src], ask: item.ask, options: item.choices, answer: item.answer, after: item.choices[item.answer] }; }),
    ...action(one, hearYesNo, ' ?'),
  ];
  // four sentences of a reading text, only heard; the picture must not give the answer away
  const TEXT_PICTURES = { [EMAIL.title]: wordPic('invitation'), [PARTY.title]: wordPic('band') };
  const hearText = [...readBook(), ...readMore()].filter(item => item.choices.length > 2).map(({ text, question, choices, answer, proof }) => ({
    id: question, pic: null, make: () => {
      const from = Math.max(0, Math.min(proof - 2, text.lines.length - 4)), mixed = among(choices[answer], choices.filter((_, k) => k !== answer));
      return { kind: 'words', title: text.title, heard: text.lines.slice(from, from + 4).join(' '), pics: [TEXT_PICTURES[text.title]], ask: question,
        options: mixed.choices, answer: mixed.answer, proof: text.lines[proof], after: choices[answer] };
    } }));

  // ── SPEAKING ──
  const answerPicture = action(ACTIONS, a => ({ kind: 'say', pics: [a.src], ask: whatDoing(a), start: `${Being(a)} …`, after: actionSentence(a) }));
  const PAIR = KIT_ROOT + 'shared/icons/pairs.png', THINKING = bankSrc('bank/images/cast-new/sam/thinking.png');
  const aboutUs = [
    ...[['What’s your friend doing?', 'He’s … / She’s …', 'She’s listening.', PAIR], ['What are your friends doing?', 'They’re …', 'They’re thinking.', PAIR],
      ['What are you doing?', 'I’m …', 'I’m learning English.', THINKING]]
      .map(([ask, start, after, pic]) => ({ id: ask, pic: null, make: () => ({ kind: 'say', pics: [pic], ask, start, after, example: true }) })),
    ...action(['brush', 'take', 'fly', 'swim', 'write', 'sleep', 'read'].map(v => ACTIONS.find(a => a.verb === v)), a => ({ kind: 'say', pics: [a.src],
      ask: 'Act it out!<br>What are you doing?', start: 'I’m …', after: `I’m ${a.ing.replace('{my}', 'my')}.` })),
  ];
  const askFriend = action(ACTIONS, a => ({ kind: 'say', pics: [a.src], ask: `Ask a friend about ${whoNames(a)}!`, start: 'What … ?', after: `${whatNameDoing(a)}<br>${actionSentence(a)}` }));
  const twoSentences = [
    ...[['band', 'I can see a band.<br>They’re playing music.'], ['bride', 'I can see a bride.<br>She’s wearing a white dress.'],
      ['guests', 'I can see four guests.<br>They’re clapping.'], ['wedding', 'I can see a wedding.<br>The bride is wearing a white dress.']].map(([w, after]) => [w, wordPic(w), after]),
    ...ACTIONS.filter(isThey).map(a => [idOf(a), a.src, `I can see ${whoNames(a)}.<br>${actionSentence(a)}`]),
  ].map(([id, pic, after]) => ({ id, pic, make: () => ({ kind: 'say', pics: [pic], ask: 'Say two sentences!', start: 'I can see …', after, example: true }) }));

  return {
    unit: UNIT.number,
    cover: ['make a cake', 'wash the car', 'cake', 'choose a dress'].map(wordPic),      // cut-out pictures, no white squares
    pictures: () => [...UNIT.pictures(), PAIR, THINKING],
    // the pools go from 10 points to 40
    columns: [
      { name: 'Words',     icon: 'words',     pools: [findPicture, chooseWord, sayWord, writeWord] },
      { name: 'Grammar',   icon: 'practice',  pools: [fillGap, wordOrder, findMistake, makeQuestion] },
      { name: 'Listening', icon: 'listen',    pools: [hearWord, hearSentence, hearTheQuestion, hearText] },
      { name: 'Speaking',  icon: 'dialogues', pools: [answerPicture, aboutUs, askFriend, twoSentences] },
    ],
  };
})();
