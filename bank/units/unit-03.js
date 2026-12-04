// Unit 3. Edit freely. Picture paths start at the project folder.
addUnit({
  number: 3,
  title: "I can ride a bike!",
  grammar: ["She can / can't …", "Can he …?", "behind / in front of / next to / between"],
  phonics: { sound: "Review of CVC words", words: ["a: cat, van", "e: peg, bed", "i: bin, fig", "o: mop, dog", "u: bus, jug"] },
  groups: [
    { name: "Outdoor activities", from: "Dictation", words: [
      { en: "ride a bike", image: "apps/who-works-where/images/activities/bike.jpg?v=2" },
      { en: "ride a horse" },
      { en: "skate" },
      { en: "skateboard" },
      { en: "play tennis" },
      { en: "play football", image: "apps/who-works-where/images/activities/football.jpg?v=2" },
      { en: "behind" },
      { en: "in front of" },
      { en: "next to" },
      { en: "between" },
    ] },
  ],
  // speaking questions with model answers
  questions: [
    { level: "easy", q: "Can you ride a bike?", a: ["Yes, I can.", "No, I can't."] },
    { level: "easy", q: "Can you skate?", a: ["Yes, I can.", "No, I can't."] },
    { level: "easy", q: "Can you play football?", a: ["Yes, I can.", "No, I can't."] },
    { level: "easy", q: "Can he swim?", a: ["Yes, he can.", "No, he can't."] },
    { level: "easy", q: "Can she ride a horse?", a: ["Yes, she can.", "No, she can't."] },
    { level: "easy", q: "Is the teddy bear on the bed?", a: ["Yes, it's on the bed.", "No, it's next to the bed.", "No, it's under the bed."] },
    { level: "medium", q: "Where is the bike?", a: ["It's behind the tree.", "It's in front of the tree.", "It's next to the tree."] },
    { level: "medium", q: "Where is the skateboard?", a: ["It's behind the bag.", "It's in front of the bag.", "It's next to the bag."] },
    { level: "medium", q: "Where is the ball?", a: ["It's behind the chair.", "It's in front of the chair.", "It's next to the chair.", "It's under the chair."] },
    { level: "medium", q: "What sport can you play?", a: ["I can play football."] },
    { level: "medium", q: "What can your friend do at the park?", a: ["He can climb."] },
    { level: "hard", q: "Tell me two things you can do and two things you can't do.", a: ["I can swim, but I can't ride a horse."] },
    { level: "hard", q: "Look around the room: Where is the pencil? (Use between, behind, in front of, next to.)", a: ["It's next to the book."] },
    { level: "hard", q: "Can your mum or dad ride a horse? What can they do?", a: ["No, she can't. She can drive a car."] },
  ],
});
