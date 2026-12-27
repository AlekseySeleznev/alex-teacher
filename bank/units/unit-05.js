// Unit 5. Edit freely. Picture paths start at the project folder.
addUnit({
  number: 5,
  title: "We've got English!",
  grammar: ["What / When have we got …?", "We've got …", "our / their"],
  phonics: { sound: "Consonant blends", words: ["dr: drum, dress", "tr: truck, tree", "cr: crayon, crab"] },
  groups: [
    { name: "School subjects", from: "Dictation", words: [
      { en: "art", image: "bank/images/unit-05/art.jpg" },
      { en: "maths", image: "bank/images/unit-05/maths.jpg?v=2" },
      { en: "English", image: "bank/images/unit-05/english.jpg" },
      { en: "science", image: "bank/images/unit-05/science.jpg" },
      { en: "PE", image: "bank/images/unit-05/pe.jpg" },
      { en: "music", image: "bank/images/unit-05/music.jpg" },
    ] },
    { name: "School rooms", from: "Dictation", words: [
      { en: "playground", image: "bank/images/unit-05/playground.webp" },
      { en: "sports field", image: "bank/images/unit-05/sports-field.webp" },
      { en: "art room", image: "bank/images/unit-05/art-room.webp" },
      { en: "computer room", image: "bank/images/unit-05/computer-room.webp" },
      { en: "gym", image: "bank/images/unit-05/gym.webp" },
    ] },
  ],
  // speaking questions with model answers
  questions: [
    { level: "easy", q: "Have we got English today?", a: ["Yes, we've got English.", "No, we haven't got English."] },
    { level: "easy", q: "Have you got PE on Monday?", a: ["Yes, I've got PE on Monday.", "No, I haven't got PE on Monday."] },
    { level: "easy", q: "Do you like Art?", a: ["Yes, I do. I like Art.", "No, I don't. I don't like Art."] },
    { level: "easy", q: "Is there a computer room in our school?", a: ["Yes, there is.", "No, there isn't."] },
    { level: "easy", q: "Is the playground big?", a: ["Yes, it's big.", "No, it isn't big."] },
    { level: "medium", q: "What subjects have we got today?", a: ["We've got Maths and Art."] },
    { level: "medium", q: "When have we got Music?", a: ["We've got Music on Monday."] },
    { level: "medium", q: "What do we do in the Art room?", a: ["We draw pictures."] },
    { level: "medium", q: "What is your favourite school subject?", a: ["I like PE."] },
    { level: "medium", q: "Where do you play sports at school?", a: ["I play on the sports field."] },
    { level: "hard", q: "Tell me about your school timetable on Tuesday.", a: ["On Tuesday, I've got Maths and PE."] },
    { level: "hard", q: "What have we got in the computer room / gym / art room?", a: ["We've got computers."] },
    { level: "hard", q: "Compare two school subjects: Which one do you like and which one don't you like?", a: ["I like PE, but I don't like Maths."] },
  ],
});
