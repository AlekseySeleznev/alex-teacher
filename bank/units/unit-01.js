// Unit 1. Edit freely. Picture paths start at the project folder.
addUnit({
  number: 1,
  title: "Our new things",
  grammar: ["This / That is …", "These / Those are …"],
  phonics: { sound: "Review of the alphabet and initial sounds", words: [] },
  groups: [
    { name: "School things", from: "Dictation", words: [
      { en: "classroom", image: "bank/images/unit-01/classroom.jpg" },
      { en: "table", image: "bank/images/unit-01/table.webp" },
      { en: "computer", image: "bank/images/unit-01/computer.webp" },
      { en: "board", image: "bank/images/unit-01/board.webp" },   // a whiteboard, but the word is "board"
      { en: "peg", image: "bank/images/unit-01/peg.webp" },
      { en: "pencil case", image: "bank/images/unit-01/pencil-case.webp" },
      { en: "poster", image: "bank/images/unit-01/poster.webp" },
      { en: "picture", image: "bank/images/unit-01/picture.webp" },
      { en: "drawers", image: "bank/images/unit-01/drawers.webp" },
      { en: "cupboard", image: "bank/images/unit-01/cupboard.webp" },
      { en: "CD player", image: "bank/images/unit-01/cd-player.webp" },
    ] },
  ],
  // speaking questions with model answers
  questions: [
    { level: "easy", q: "Is this your desk?", a: ["Yes, it is.", "No, it isn't."] },
    { level: "easy", q: "Is that a board?", a: ["Yes, it is.", "No, it isn't."] },
    { level: "easy", q: "Are these your pencils?", a: ["Yes, they are.", "No, they aren't."] },
    { level: "easy", q: "Are those chairs red?", a: ["Yes, they're red.", "No, they aren't red."] },
    { level: "easy", q: "Is this a coat peg?", a: ["Yes, it is.", "No, it isn't."] },
    { level: "easy", q: "What's this in English?", a: ["It's a computer.", "It's a table.", "It's a pencil case."] },
    { level: "easy", q: "Can you spell 'table', please?", a: ["T-A-B-L-E."] },
    { level: "medium", q: "What is this in my hand?", a: ["It's a pencil.", "It's a ruler.", "It's a crayon.", "It's a paperclip.", "It's a book."] },
    { level: "medium", q: "What are those on the table?", a: ["They're a book and a pencil.", "They're a crayon and a ruler.", "They're a book and a paperclip."] },
    { level: "medium", q: "How many posters are there on the wall?", a: ["There are two posters."] },
    { level: "medium", q: "How many desks are there in our classroom?", a: ["There are three desks."] },
    { level: "medium", q: "What colour is that bag?", a: ["It's red."] },
    { level: "medium", q: "What are those on the wall?", a: ["They're posters.", "They're pictures."] },
    { level: "medium", q: "Where is your bag?", a: ["It's on the peg.", "It's under my chair."] },
    { level: "hard", q: "Point to something far from you and tell me: What is that / What are those?", a: ["That's a window."] },
    { level: "hard", q: "Describe your classroom: What things are near you and what are far?", a: ["A pencil is near me."] },
    { level: "hard", q: "How many boys and girls are there in the class today? Count them.", a: ["There are twenty girls."] },
  ],
});
