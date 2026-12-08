// Unit 4. Edit freely. Picture paths start at the project folder.
addUnit({
  number: 4,
  title: "Have you got a milkshake?",
  grammar: ["Have you got …?", "I have / haven't …", "Has he got …?", "He has / hasn't …"],
  phonics: { sound: "Consonant blends", words: ["gr: grass, grapes", "br: brush, bread", "fr: frog, frisbee"] },
  groups: [
    { name: "Food", from: "Dictation", words: [
      { en: "salad", image: "bank/images/unit-04/salad.jpg" },
      { en: "fries", image: "bank/images/unit-04/fries.jpg" },
      { en: "pizza", image: "bank/images/unit-04/pizza.jpg" },
      { en: "milkshake", image: "bank/images/unit-04/milkshake.jpg" },
      { en: "cheese sandwich", image: "bank/images/unit-04/cheese-sandwich.jpg" },
      { en: "chicken", image: "bank/images/unit-04/chicken.jpg" },
    ] },
    { name: "Numbers 20–100", from: "Dictation", words: [
      { en: "twenty", image: "bank/images/numbers/20.svg" },
      { en: "thirty", image: "bank/images/numbers/30.svg" },
      { en: "forty", image: "bank/images/numbers/40.svg" },
      { en: "fifty", image: "bank/images/numbers/50.svg" },
      { en: "sixty", image: "bank/images/numbers/60.svg" },
      { en: "seventy", image: "bank/images/numbers/70.svg" },
      { en: "eighty", image: "bank/images/numbers/80.svg" },
      { en: "ninety", image: "bank/images/numbers/90.svg" },
    ] },
  ],
  // speaking questions with model answers
  questions: [
    { level: "easy", q: "Have you got a milkshake?", a: ["Yes, I've got a milkshake.", "No, I haven't got a milkshake."] },
    { level: "easy", q: "Have you got a pizza?", a: ["Yes, I've got a pizza.", "No, I haven't got a pizza."] },
    { level: "easy", q: "Have you got a banana?", a: ["Yes, I've got a banana.", "No, I haven't got a banana."] },
    { level: "easy", q: "Has he got a sandwich?", a: ["Yes, he's got a sandwich.", "No, he hasn't got a sandwich."] },
    { level: "easy", q: "Has she got chicken?", a: ["Yes, she's got chicken.", "No, she hasn't got chicken."] },
    { level: "medium", q: "What have you got in your lunchbox today?", a: ["I've got a sandwich."] },
    { level: "medium", q: "What is your favourite food?", a: ["I like apples."] },
    { level: "medium", q: "How many grapes have you got?", a: ["I've got twenty grapes."] },
    { level: "medium", q: "What drink has she got?", a: ["She's got a milkshake.", "She's got juice.", "She's got coffee.", "She's got tea."] },
    { level: "medium", q: "How many apples can you see?", a: ["I can see two apples."] },
    { level: "hard", q: "Tell me three things you've got in your lunchbox and one thing you haven't got.", a: ["I've got a sandwich, but I haven't got a banana."] },
    { level: "hard", q: "Count by tens from 20 to 100! (20, 30, 40...)", a: ["Twenty, thirty, forty..."] },
    { level: "hard", q: "What food has your friend got? Describe their lunch.", a: ["He's got rice and chicken."] },
  ],
});
