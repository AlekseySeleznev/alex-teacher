// Grade 1, Unit 12 (Class Book pp. 86–91, Grammar Friends 1 pp. 58–61). Edit freely.
// "mass" = a word without -s here (rice, milk: nobody counts them; fish and yogurt stand without -s in the book too).
// Tomatoes, apples, oranges, bananas and eggs are in unit-09.js.
// Not here: tea, hot chocolate (no picture yet). Grapes are in unit-09.js.
// The .webp pictures are drawn by our own script (_sources/grade-1/draw/); a better picture may take the same name.
addUnit({
  grade: 1,
  number: 12,
  title: "Dinnertime!",
  grammar: ["Do you like fish?", "Yes, I do. / No, I don't.", "What do you like?", "I like yogurt."],
  phonics: { sound: "e in the middle", words: ["bed, pen, red"] },
  groups: [
    { name: "Food", from: "Unit 12", words: [
      { en: "rice", mass: true, emoji: "🍚", image: "bank/grade-1/images/food/rice.webp" },
      { en: "meat", mass: true, emoji: "🥩", image: "bank/grade-1/images/food/meat.webp" },
      { en: "carrot", article: "a", emoji: "🥕", image: "bank/grade-1/images/food/carrot.webp" },
      { en: "yogurt", mass: true, image: "bank/grade-1/images/food/yogurt.webp" },
      { en: "fish", mass: true, emoji: "🐟", image: "bank/grade-1/images/food/fish.webp" },
      { en: "bread", mass: true, emoji: "🍞", image: "bank/grade-1/images/food/bread.webp" },
      { en: "ice cream", mass: true, emoji: "🍦", image: "bank/grade-1/images/food/ice-cream.webp" },
    ] },
    { name: "Drinks", from: "Unit 12", words: [
      { en: "milk", mass: true, emoji: "🥛", image: "bank/grade-1/images/food/milk.webp" },
      { en: "juice", mass: true, emoji: "🧃", image: "bank/grade-1/images/food/juice.webp" },
      { en: "water", mass: true, emoji: "💧", image: "bank/grade-1/images/food/water.webp" },
    ] },
  ],
  questions: [],
});
