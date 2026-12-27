// Unit 13. Edit freely. Picture paths start at the project folder.
addUnit({
  number: 13,
  title: "Look at all the animals!",
  grammar: ["This cow is bigger than that cow."],
  phonics: { sound: "Long vowels: ee", words: ["tree, cheese, green, feet, three"] },
  groups: [
    { name: "Farm animals", from: "teacher's list", words: [
      { en: "cow", image: "bank/images/unit-13/cow.webp" },
      { en: "goat", image: "bank/images/unit-13/goat.webp" },
      { en: "horse", image: "bank/images/unit-13/horse.webp" },
      { en: "sheep", image: "bank/images/unit-13/sheep.webp" },
      { en: "donkey", image: "bank/images/unit-13/donkey.webp" },
      { en: "goose", image: "bank/images/unit-13/goose.webp" },
    ] },
    { name: "Adjectives", from: "teacher's list", words: [
      { en: "loud", image: "bank/images/unit-13/loud.webp" },
      { en: "quiet", image: "bank/images/unit-13/quiet.webp" },
      { en: "fast", image: "bank/images/unit-13/fast.webp" },
      { en: "slow", image: "bank/images/unit-13/slow.webp" },
    ] },
  ],
  // speaking questions with model answers
  questions: [
    { level: "easy", q: "What's this?", a: ["It's a goat.", "It's a goose."] },
    { level: "easy", q: "Is a horse big or small?", a: ["It's big."] },
    { level: "easy", q: "Is a tortoise fast or slow?", a: ["It's slow."] },
    { level: "medium", q: "Which is bigger, the cow or the goat?", a: ["The cow is bigger."] },
    { level: "medium", q: "Is the goose louder than the rabbit?", a: ["Yes, it is."] },
    { level: "medium", q: "What can you see at the farm?", a: ["I can see a cow and a donkey."] },
    { level: "hard", q: "Say two things about a horse and a donkey.", a: ["The horse is bigger than the donkey. The donkey is slower than the horse."] },
    { level: "hard", q: "It's bigger than a goat and smaller than a horse. What is it?", a: ["It's a donkey."] },
  ],
});
