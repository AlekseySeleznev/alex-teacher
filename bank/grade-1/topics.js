// Grade 1 word sets that are not tied to one unit.
// Clothes for Review 3: "owner" is leo (his) or mia (her), "plural" means These are / Are they …?
// "colour" is the colour in the picture (Unit 10: He's got a red hat).
// Pictures are transparent PNGs in bank/grade-1/images/.
addTopics({
  grade: 1,
  groups: [
    { name: "Leo's clothes", from: "Review 3", words: [
      { en: "hat",      owner: "leo", colour: "red", plural: false, emoji: "🧢", image: "bank/grade-1/images/clothes/leo-hat.png" },
      { en: "coat",     owner: "leo", colour: "green", plural: false, emoji: "🧥", image: "bank/grade-1/images/clothes/leo-coat.png" },
      { en: "T-shirt",  owner: "leo", colour: "yellow", plural: false, emoji: "👕", image: "bank/grade-1/images/clothes/leo-t-shirt.png" },
      { en: "trousers", owner: "leo", colour: "blue", plural: true,  emoji: "👖", image: "bank/grade-1/images/clothes/leo-trousers.png" },
      { en: "shoes",    owner: "leo", colour: "brown", plural: true,  emoji: "👞", image: "bank/grade-1/images/clothes/leo-shoes.png" },
      { en: "socks",    owner: "leo", colour: "red", plural: true,  emoji: "🧦", image: "bank/grade-1/images/clothes/leo-socks.png" },
    ] },
    { name: "Mia's clothes", from: "Review 3", words: [
      { en: "hat",      owner: "mia", colour: "yellow", plural: false, emoji: "👒", image: "bank/grade-1/images/clothes/mia-hat.png" },
      { en: "coat",     owner: "mia", colour: "green", plural: false, emoji: "🧥", image: "bank/grade-1/images/clothes/mia-coat.png" },
      { en: "dress",    owner: "mia", colour: "orange", plural: false, emoji: "👗", image: "bank/grade-1/images/clothes/mia-dress.png" },
      { en: "T-shirt",  owner: "mia", colour: "pink", plural: false, emoji: "👚", image: "bank/grade-1/images/clothes/mia-t-shirt.png" },
      { en: "shoes",    owner: "mia", colour: "green", plural: true,  emoji: "🥿", image: "bank/grade-1/images/clothes/mia-shoes.png" },
      { en: "socks",    owner: "mia", colour: "pink", plural: true,  emoji: "🧦", image: "bank/grade-1/images/clothes/mia-socks.png" },
    ] },
    { name: "People", from: "Review 3", words: [
      { en: "Leo", emoji: "👦", image: "bank/grade-1/images/people/leo.png" },
      { en: "Mia", emoji: "👧", image: "bank/grade-1/images/people/mia.png" },
    ] },
  ],
});
