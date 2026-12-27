// js/data.js

// Our own pictures (style A) for the words, from the word bank or another app; paths from the project folder.
// Words not here (and not in a unit with "bank") use the old pictures in images/, which stay on the teacher's computer only.
const B = 'bank/images/', U10 = 'apps/unit-10-talk/images/', U11 = 'apps/unit-11-wear/images/clothes/';
const OUR_PICTURES = {
    // Unit 2
    hot: B + 'unit-02/hot.jpg', cold: B + 'unit-02/cold.jpg', hungry: B + 'unit-02/hungry.jpg', thirsty: B + 'unit-02/thirsty.jpg',
    happy: B + 'unit-02/happy.jpg', sad: B + 'unit-02/sad.jpg', tired: B + 'unit-02/tired.jpg', angry: B + 'unit-02/angry.jpg',
    scared: B + 'unit-02/scared.jpg', brave: B + 'unit-02/brave.jpg', nervous: B + 'unit-02/nervous.jpg',
    // Unit 1 (its other pictures are found by their names)
    board: B + 'unit-01/board.webp', 'table': B + 'unit-01/table.webp', 'computer': B + 'unit-01/computer.webp', 'peg': B + 'unit-01/peg.webp', 'pencil case': B + 'unit-01/pencil-case.webp', 'poster': B + 'unit-01/poster.webp', 'picture': B + 'unit-01/picture.webp', 'drawers': B + 'unit-01/drawers.webp', 'cupboard': B + 'unit-01/cupboard.webp', 'CD player': B + 'unit-01/cd-player.webp',
    // Unit 3
    'ride a bike': U10 + 'activities/bike.jpg', 'ride a horse': B + 'unit-03/ride-a-horse.webp', skate: B + 'unit-03/skate.jpg',
    skateboard: B + 'unit-03/skateboard.jpg', 'play tennis': B + 'unit-03/play-tennis.jpg', 'play football': U10 + 'activities/football.jpg',
    behind: B + 'unit-03/behind.webp', 'in front of': B + 'unit-03/in-front-of.webp', 'next to': B + 'unit-03/next-to.webp', between: B + 'unit-03/between.webp',
    // Unit 4
    salad: B + 'unit-04/salad.jpg', fries: B + 'unit-04/fries.jpg', pizza: B + 'unit-04/pizza.jpg', milkshake: B + 'unit-04/milkshake.jpg',
    'cheese sandwich': B + 'unit-04/cheese-sandwich.jpg', chicken: B + 'unit-04/chicken.jpg',
    twenty: B + 'numbers/20.svg', thirty: B + 'numbers/30.svg', forty: B + 'numbers/40.svg', fifty: B + 'numbers/50.svg',
    sixty: B + 'numbers/60.svg', seventy: B + 'numbers/70.svg', eighty: B + 'numbers/80.svg', ninety: B + 'numbers/90.svg',
    // Unit 5
    art: B + 'unit-05/art.jpg', maths: B + 'unit-05/maths.jpg', English: B + 'unit-05/english.jpg', science: B + 'unit-05/science.jpg',
    PE: B + 'unit-05/pe.jpg', music: B + 'unit-05/music.jpg', playground: B + 'unit-05/playground.webp', 'sports field': B + 'unit-05/sports-field.webp',
    'art room': B + 'unit-05/art-room.webp', 'computer room': B + 'unit-05/computer-room.webp', gym: B + 'unit-05/gym.webp',
    // Unit 6 and After school
    'help my mum': B + 'unit-06/help-my-mum.jpg', 'visit my grandma': B + 'unit-06/visit-my-grandma.jpg', 'go swimming': U10 + 'activities/swimming.jpg',
    'watch TV': U10 + 'activities/watch-tv.jpg', 'listen to music': B + 'unit-06/listen-to-music.jpg', 'play with friends': B + 'unit-06/play-with-friends.jpg',
    'read a book': U10 + 'activities/read-book.jpg', 'write an email': B + 'unit-06/write-an-email.jpg', 'learn English': B + 'unit-05/english.jpg',
    // Unit 8
    'get up': B + 'unit-08/get-up.jpg', 'have breakfast': B + 'unit-08/have-breakfast.jpg', 'go to school': B + 'unit-08/go-to-school.jpg',
    'go home': U10 + 'activities/go-home.jpg', 'have dinner': B + 'unit-08/have-dinner.jpg', 'go to bed': B + 'unit-08/go-to-bed.jpg',
    'in the morning': B + 'unit-08/in-the-morning.jpg', 'in the afternoon': B + 'unit-08/in-the-afternoon.jpg',
    'in the evening': B + 'unit-08/in-the-evening.jpg', 'at night': B + 'unit-08/at-night.jpg',
    // Unit 9
    hospital: B + 'unit-09/hospital.jpg', school: B + 'unit-09/school.jpg', airport: B + 'unit-09/airport.jpg', 'police station': B + 'unit-09/police-station.jpg',
    'fire station': B + 'unit-09/fire-station.jpg', shop: B + 'unit-09/shop.jpg', station: B + 'unit-09/station.jpg', zoo: B + 'unit-09/zoo.jpg',
    supermarket: B + 'unit-09/supermarket.jpg', bank: B + 'unit-09/bank.jpg', garage: B + 'unit-09/garage.jpg',
    // Unit 10 (hot and cold: the weather pictures, not the feelings)
    raining: U10 + 'weather/raining.jpg', windy: U10 + 'weather/windy.jpg', snowing: U10 + 'weather/snowing.jpg', sunny: U10 + 'weather/sunny.jpg',
    'fly a kite': U10 + 'activities/kite.jpg', 'make a snowman': U10 + 'activities/snowman.jpg', 'wear coats': U10 + 'activities/coats.jpg',
    'go outside': U10 + 'activities/go-outside.jpg', 'go ice skating': U10 + 'activities/ice-skating.jpg',
    // Unit 11
    skirt: U11 + 'skirt.webp', scarf: U11 + 'scarf.webp', gloves: U11 + 'gloves.webp', jeans: U11 + 'jeans.webp', boots: U11 + 'boots.webp',
    shirt: U11 + 'shirt.webp', dress: U11 + 'dress.webp', trousers: U11 + 'trousers.webp',
    "o'clock": B + 'clocks/oclock.svg', 'quarter past': B + 'clocks/quarter-past.svg?v=2',
    'half past': B + 'clocks/half-past.svg', 'quarter to': B + 'clocks/quarter-to.svg',
    // Unit 12
    wedding: B + 'unit-12/wedding.jpg', bride: B + 'unit-12/bride.jpg', guests: B + 'unit-12/guests.jpg', cake: B + 'unit-12/cake.webp',
    band: B + 'unit-12/band.jpg', invitation: B + 'unit-12/invitation.webp', 'make a cake': B + 'unit-12/make-a-cake.webp', 'wash the car': B + 'unit-12/wash-the-car.webp',
    'brush my hair': B + 'unit-12/brush-my-hair.jpg', 'take photos': B + 'unit-12/take-photos.jpg', 'choose a dress': B + 'unit-12/choose-a-dress.webp',
    // Unit 13
    cow: B + 'unit-13/cow.webp', goat: B + 'unit-13/goat.webp', horse: B + 'unit-13/horse.webp', sheep: B + 'unit-13/sheep.webp',
    donkey: B + 'unit-13/donkey.webp', goose: B + 'unit-13/goose.webp', loud: B + 'unit-13/loud.webp', quiet: B + 'unit-13/quiet.webp',
    fast: B + 'unit-13/fast.webp', slow: B + 'unit-13/slow.webp',
    // Unit 14
    kind: B + 'unit-14/kind.webp', naughty: B + 'unit-14/naughty.webp', wet: B + 'unit-14/wet.webp', dry: B + 'unit-14/dry.webp',
    fridge: B + 'unit-14/fridge.webp', photo: B + 'unit-14/photo.webp', tidy: B + 'unit-14/tidy.webp', untidy: B + 'unit-14/untidy.webp',
    floor: B + 'unit-14/floor.webp', rubbish: B + 'unit-14/rubbish.webp', dirty: B + 'unit-14/dirty.jpg',
    // Unit 15
    man: B + 'cast/dad.png', men: B + 'unit-15/men.png', woman: B + 'cast/mum.png', women: B + 'unit-15/women.png',
    child: B + 'cast/cousin.png', children: B + 'unit-15/children.png', race: B + 'unit-15/race.jpg', 'finish line': B + 'unit-15/finish-line.webp',
    first: B + 'unit-15/first.webp', second: B + 'unit-15/second.webp', third: B + 'unit-15/third.webp', fourth: B + 'unit-15/fourth.webp',
};
// Unit 10 shows hot and cold as weather
const UNIT_PICTURES = { '10': { hot: U10 + 'weather/hot.jpg', cold: U10 + 'weather/cold.jpg' } };

// Not drawn yet (prompts in docs/picture-prompts.html, "After school 2"): on the website an emoji stands in.
// When a picture is drawn, put it in bank/images/unit-06/ and move its word to OUR_PICTURES.
const STILL_TO_DRAW = {
    'do my homework': '📚', 'have a music lesson': '🎹', 'help my parents': '🧺', 'clean up my room': '🧹',
    'visit my grandparents': '👵', 'play with my pet': '🐶', 'draw in my notebook': '✏️',
};

const dictationData = {
    "1": {
        title: "Unit 1. Our new things",
        // pictures from the word bank in our own style: bank/images/unit-01/<word>.jpg
        bank: "unit-01",
        words: [
            "classroom", "table", "computer", "board", "peg", "pencil case",
            "poster", "picture", "drawers", "cupboard", "CD player"
        ]
    },
    "2": {
        title: "Unit 2. They're happy now",
        words: [
            "hot", "cold", "hungry", "thirsty", "happy", 
            "sad", "tired", "angry", "scared", "brave", "nervous"
        ]
    },
    "3": {
        title: "Unit 3. I can ride a bike",
        words: [
            "ride a bike", "ride a horse", "skate", "skateboard", "play tennis", 
            "play football", "behind", "in front of", "next to", "between"
        ]
    },
    "4": {
        title: "Unit 4. Have you got a milkshake?",
        words: [
            "salad", "fries", "pizza", "milkshake", "cheese sandwich", 
            "chicken", "twenty", "thirty", "forty", "fifty", 
            "sixty", "seventy", "eighty", "ninety"
        ]
    },
    "5": {
        title: "Unit 5. We've got English",
        words: [
            "art", "maths", "English", "science", "PE",
            "music", "playground", "sports field", "art room",
            "computer room", "gym"
        ]
    },
    "6": {
        title: "Unit 6. Let's play after school",
        words: [
            "help my mum", "do my homework", "visit my grandma", "go swimming", "have a music lesson",
            "watch TV", "listen to music", "play with friends", "read a book", "write an email"
        ]
    },
    "8": {
        title: "Unit 8. What's the time?",
        words: [
            "get up", "have breakfast", "go to school", "go home", "have dinner",
            "go to bed", "in the morning", "in the afternoon", "in the evening", "at night"
        ],
        // Shown big instead of a picture until images/unit8/1..10.jpg exist
        emoji: ["⏰", "🥣", "🏫", "🏠", "🍽️", "🛏️", "🌅", "☀️", "🌇", "🌙"]
    },
    "9": {
        title: "Unit 9. Where does she work?",
        words: [
            "hospital", "school", "airport", "police station", "fire station", "shop",
            "station", "zoo", "supermarket", "bank", "garage"
        ]
    },
    "10": {
        title: "Unit 10. It's hot today!",
        words: [
            "raining", "windy", "hot", "cold", "snowing", "sunny",
            "fly a kite", "make a snowman", "wear coats", "go outside", "go ice skating"
        ]
    },
    "11": {
        title: "Unit 11. What are you wearing?",
        words: [
            "skirt", "scarf", "gloves", "jeans", "boots", "shirt", "dress", "trousers",
            "o'clock", "quarter past", "half past", "quarter to"
        ]
    },
    "12": {
        title: "Unit 12. You're sleeping!",
        words: [
            "wedding", "bride", "guests", "cake", "band", "invitation",
            "make a cake", "wash the car", "brush my hair", "take photos", "choose a dress"
        ]
    },
    "13": {
        title: "Unit 13. Look at all the animals!",
        words: [
            "cow", "goat", "horse", "sheep", "donkey", "goose",
            "loud", "quiet", "fast", "slow"
        ]
    },
    "14": {
        title: "Unit 14. Look at the photos!",
        words: [
            "kind", "naughty", "wet", "dry", "fridge", "photo",
            "tidy", "untidy", "floor", "rubbish", "dirty"
        ]
    },
    "15": {
        title: "Unit 15. Well done!",
        words: [
            "man", "men", "woman", "women", "child", "children",
            "race", "finish line", "first", "second", "third", "fourth"
        ]
    },
    "after-school": {
        title: "After school activities",
        imageFolder: "after-school",
        words: [
            "help my parents", "do my homework", "go swimming", "clean up my room",
            "play with friends", "read a book", "have a music lesson",
            "visit my grandparents", "learn English", "play with my pet",
            "draw in my notebook"
        ]
    },
    "final": {
        title: "Final Test Semester 1 preparation",
        words: [
            "salad", "chicken", "pizza", "fries", "milkshake",
            "twenty", "thirty", "forty", "fifty"
        ]
    }
};

