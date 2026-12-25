// Grade 1, Unit 11 (Class Book pp. 80–85, Grammar Friends 1 pp. 54–57). Edit freely.
// Animals: "article" makes "a monkey / an elephant"; the plural is the word + s.
// "size" = how big it is drawn beside the others (1 = biggest), so "big" and "little" can be seen.
// "is" = true describing words, "not" = [a wrong word, the right word for the answer] ("Giraffes are short." – "No! They're tall.").
// "maybe" = words one could argue about, so no app offers them as wrong.
// "clues" = What is it? from the widest clue to the one that fits only this animal.
// A picture replaces the emoji as soon as "image" is added (prompts: docs/grade-1-picture-prompts.html).
addUnit({
  grade: 1,
  number: 11,
  title: "I like monkeys!",
  grammar: ["I like monkeys.", "I don't like elephants.", "It's big. / They're big."],
  phonics: { sound: "a in the middle", words: ["cat, man, fan"] },
  groups: [
    { name: "Zoo animals", from: "Unit 11", words: [
      { en: "elephant", article: "an", emoji: "🐘", size: 1, is: ["big", "grey"], not: [["little", "big"], ["green", "grey"]], maybe: ["tall", "long"],
        clues: ["It’s big.", "It’s got four legs.", "It’s grey."], image: "bank/grade-1/images/animals/elephant.webp" },
      { en: "giraffe", article: "a", emoji: "🦒", size: 1, is: ["tall", "big"], not: [["short", "tall"], ["little", "big"]], maybe: ["long", "orange", "brown"],
        clues: ["It’s big.", "It’s got four legs.", "It’s very tall."], image: "bank/grade-1/images/animals/giraffe.webp" },
      { en: "monkey", article: "a", emoji: "🐒", size: .5, is: ["little", "brown"], not: [["big", "little"], ["blue", "brown"]],
        clues: ["It’s little.", "It’s brown.", "It’s got two hands."], image: "bank/grade-1/images/animals/monkey.webp" },
      { en: "tiger", article: "a", emoji: "🐅", size: .8, is: ["big", "orange"], not: [["little", "big"], ["green", "orange"]], maybe: ["tall", "long", "brown"],
        clues: ["It’s big.", "It’s got four legs.", "It’s orange and black."], image: "bank/grade-1/images/animals/tiger.webp" },
      { en: "snake", article: "a", emoji: "🐍", size: .62, is: ["long", "green"], not: [["tall", "long"], ["short", "long"]], maybe: ["big", "little", "orange", "brown"],
        clues: ["It’s green.", "It’s long.", "It hasn’t got legs."], image: "bank/grade-1/images/animals/snake.png" },
      { en: "parrot", article: "a", emoji: "🦜", size: .4, is: ["little", "red"], not: [["big", "little"], ["green", "red"]], maybe: ["orange"],
        clues: ["It’s little.", "It’s got two legs.", "It’s a bird."], image: "bank/grade-1/images/animals/parrot.webp" },
      { en: "lion", article: "a", emoji: "🦁", size: .8, is: ["big"], not: [["little", "big"]], maybe: ["tall", "long", "orange", "brown"],
        clues: ["It’s big.", "It’s got four legs.", "It’s got long hair."], image: "bank/grade-1/images/animals/lion.webp" },
      { en: "zebra", article: "a", emoji: "🦓", size: .8, is: ["black and white"], not: [["green", "black and white"], ["orange", "black and white"]],
        clues: ["It’s got four legs.", "It’s black and white."], image: "bank/grade-1/images/animals/zebra.webp" },
      { en: "frog", article: "a", emoji: "🐸", size: .3, is: ["little", "green"], not: [["big", "little"], ["red", "green"]],
        clues: ["It’s green.", "It’s little.", "It’s got four legs."], image: "bank/grade-1/images/animals/frog.webp" },
      { en: "polar bear", article: "a", emoji: "🐻‍❄️", size: .9, is: ["big", "white"], not: [["little", "big"], ["black", "white"]], maybe: ["tall", "long"],
        clues: ["It’s big.", "It’s got four legs.", "It’s white."], image: "bank/grade-1/images/animals/polar-bear.webp" },
      { en: "seal", article: "a", emoji: "🦭", size: .6, is: [], not: [], image: "bank/grade-1/images/animals/seal.webp" },
    ] },
    { name: "Describing words", from: "Unit 11", words: [
      { en: "big", emoji: "🐘", image: "bank/grade-1/images/words/big.webp" },
      { en: "little", emoji: "🐸", image: "bank/grade-1/images/words/little.webp" },
      { en: "tall", emoji: "🦒", image: "bank/grade-1/images/words/tall.webp" },
      { en: "long", emoji: "🐍", image: "bank/grade-1/images/words/long.webp" },
      { en: "short", emoji: "✏️", image: "bank/grade-1/images/words/short.webp" },
    ] },
  ],
  questions: [],
});
