// Grade 1, Unit 10. Pictures are transparent PNGs in bank/grade-1/images/.
// Friends: our own 8 children (names are ours, not the book's); "hair" = length, texture, colour.
// 5 girls and 3 boys: the long-haired brown child was drawn as a "boy" but looks like a girl, so she is Nina.
// Eyes: 6 children who differ only in eye colour. Animals: "legs" and Shapes: "sides" are for "It's got four …".
addUnit({
  grade: 1,
  number: 10,
  title: "A new friend!",
  grammar: ["He's got short hair.", "She hasn't got long hair.", "It's got four sides.", "It hasn't got four sides."],
  phonics: { sound: "Digraph: th", words: ["three, bath, teeth"] },
  groups: [
    { name: "Hair", from: "Unit 10", words: [
      { en: "long", image: "bank/grade-1/images/friends/girl-long-straight-blond.png" },
      { en: "short", image: "bank/grade-1/images/friends/boy-short-straight-blond.png" },
      { en: "blond", image: "bank/grade-1/images/friends/girl-short-curly-blond.png" },
      { en: "brown", image: "bank/grade-1/images/friends/girl-short-straight-brown.png" },
      { en: "curly", image: "bank/grade-1/images/friends/boy-short-curly-brown.png" },
      { en: "straight", image: "bank/grade-1/images/friends/girl-long-straight-brown.png" },
    ] },
    { name: "Friends", from: "Unit 10", words: [
      { en: "Lily", who: "she", hair: ["long", "straight", "blond"], image: "bank/grade-1/images/friends/girl-long-straight-blond.png" },
      { en: "Rosa", who: "she", hair: ["long", "curly", "brown"], image: "bank/grade-1/images/friends/girl-long-curly-brown.png" },
      { en: "Kim", who: "she", hair: ["short", "curly", "blond"], image: "bank/grade-1/images/friends/girl-short-curly-blond.png" },
      { en: "Amy", who: "she", hair: ["short", "straight", "brown"], image: "bank/grade-1/images/friends/girl-short-straight-brown.png" },
      { en: "Jack", who: "he", hair: ["short", "straight", "blond"], image: "bank/grade-1/images/friends/boy-short-straight-blond.png" },
      { en: "Ben", who: "he", hair: ["short", "curly", "brown"], image: "bank/grade-1/images/friends/boy-short-curly-brown.png" },
      { en: "Max", who: "he", hair: ["short", "curly", "blond"], image: "bank/grade-1/images/friends/boy-short-curly-blond.png" },
      { en: "Nina", who: "she", hair: ["long", "straight", "brown"], image: "bank/grade-1/images/friends/girl-long-straight-brown.png" },
    ] },
    { name: "Eyes", from: "Unit 10", words: [
      { en: "brown eyes", who: "she", eyes: "brown", image: "bank/grade-1/images/friends/girl-brown-eyes.png" },
      { en: "green eyes", who: "she", eyes: "green", image: "bank/grade-1/images/friends/girl-green-eyes.png" },
      { en: "blue eyes", who: "she", eyes: "blue", image: "bank/grade-1/images/friends/girl-blue-eyes.png" },
      { en: "brown eyes", who: "he", eyes: "brown", image: "bank/grade-1/images/friends/boy-brown-eyes.png" },
      { en: "green eyes", who: "he", eyes: "green", image: "bank/grade-1/images/friends/boy-green-eyes.png" },
      { en: "blue eyes", who: "he", eyes: "blue", image: "bank/grade-1/images/friends/boy-blue-eyes.png" },
    ] },
    { name: "Things", from: "Unit 10", words: [
      { en: "doll", article: "a", image: "bank/grade-1/images/things/doll.png" },
      { en: "ball", article: "a", image: "bank/grade-1/images/things/ball.png" },
      { en: "puzzle", article: "a", image: "bank/grade-1/images/things/puzzle.png" },
      { en: "book", article: "a", image: "bank/grade-1/images/things/book.png" },
      { en: "bag", article: "a", image: "bank/grade-1/images/things/bag.png" },
      { en: "bike", article: "a", image: "bank/grade-1/images/things/bike.png" },
    ] },
    { name: "Animals", from: "Unit 10", words: [
      { en: "cat", legs: 4, image: "bank/grade-1/images/animals/cat.png" },
      { en: "dog", legs: 4, image: "bank/grade-1/images/animals/dog.png" },
      { en: "rabbit", legs: 4, image: "bank/grade-1/images/animals/rabbit.png" },
      { en: "bird", legs: 2, image: "bank/grade-1/images/animals/bird.png" },
      { en: "fish", legs: 0, image: "bank/grade-1/images/animals/fish.png" },
      { en: "snake", legs: 0, image: "bank/grade-1/images/animals/snake.png" },
    ] },
    { name: "Shapes", from: "Unit 10", words: [
      { en: "square", sides: 4, emoji: "🟥", image: "bank/grade-1/images/shapes/square.png" },
      { en: "circle", sides: 0, emoji: "🔵", image: "bank/grade-1/images/shapes/circle.png" },
      { en: "triangle", sides: 3, emoji: "🔺", image: "bank/grade-1/images/shapes/triangle.png" },
      { en: "rectangle", sides: 4, image: "bank/grade-1/images/shapes/rectangle.png" },
      { en: "diamond", sides: 4, emoji: "🔷", image: "bank/grade-1/images/shapes/diamond.png" },
    ] },
  ],
  questions: [],
});
