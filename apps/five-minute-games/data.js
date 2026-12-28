// Quick Games: the sentences and the pictures. The games are in games.js (the frame) and say-it.js, magic.js, mind-reader.js, noise.js, do-and-say.js, the noises in noises.js.
//
// A picture is written in one of three ways:
//   'cow'                       a name from PICS, or 'sam/happy' (a pose in bank/images/cast-new), or 'clock3' (drawn): apps/stories/stage.js
//   A + 'bike.jpg'              a path from the project folder
//   { bg: 'farm', items: […] }  a little stage: [name, x of its middle (0–150), y of its lower edge, height, 'flip']   (apps/stories/stage.js)
//
// Every sentence uses only words and grammar of its unit and of the units before it, nothing later.
// Everything George says is listed by allTexts() at the end; after a change run _sources/voice/record-five-minute-games.py.

const BU = 'bank/images/unit-', A = 'apps/who-works-where/images/activities/', WEAR = 'apps/unit-11-wear/images/people/', PLACE = 'bank/images/cast-new/word-cards/';
const OWN = 'apps/five-minute-games/images/', CLOSED_BOX = 'bank/images/unit-03/things/box.webp';     // OWN: the bank's things without their white paper, to stand on a stage
const TITLES = {
  1: 'Our new things', 2: 'They’re happy now!', 3: 'I can ride a bike!', 4: 'Have you got a milkshake?', 5: 'We’ve got English!',
  6: 'Let’s play after school!', 7: 'Let’s buy presents!', 8: 'What’s the time?', 9: 'Where does she work?', 10: 'It’s hot today!',
  11: 'What are you wearing?', 12: 'You’re sleeping!', 13: 'Look at all the animals!', 14: 'Look at the photos!', 15: 'Well done!',
};

// ── little stages that are used more than once ──
const two = (pose, other = pose) => ({ bg: 'home', items: [[`sam/${pose}`, 48, 5, 76], [`alice/${other}`, 102, 5, 74]] });
const holds = (who, thing, h = 34, size = 84) => ({ bg: 'kitchen', items: [[who, 48, 4, size], [thing, 104, 10, h]] });
// somebody between two things: the heart is over the good one, the cross over the other
const likes = (who, good, bad, size = 80, [h1, h2] = [38, 38]) => ({ bg: 'home', items: [[good, 26, 6, h1], ['heart', 26, 62, 22], [who, 75, 4, size], [bad, 124, 6, h2], ['no', 124, 62, 22]] });
const both = (a, b, bg = 'farm') => ({ bg, items: [a, b] });
const album = items => ({ bg: 'home', photo: true, items });
const party = items => ({ bg: 'home', items });
const box = items => ({ bg: 'class', items });

// ── TRUE OR NOT TRUE ───────────────────────────────────────────
// [picture, the true sentence, a sentence that is not true, the short words]
// The short words: 'it is' → "Oh no, it isn’t!" and "Oh yes, it is!". Three games use these lists: the parrot, "Oh no, it isn’t!" and the tiger.
// The tiger needs sentences that sound nearly alike (cupboard / board, thirty / thirteen), so there are some in every unit.
const SENTENCES = {
  1: [
    [BU + '01/pencil-case.webp', 'This is a pencil case.', 'This is a poster.', 'it is'],
    [BU + '01/table.webp', 'This is a table.', 'This is a computer.', 'it is'],
    [BU + '01/cupboard.webp', 'This is a cupboard.', 'This is a board.', 'it is'],
    [BU + '01/board.webp', 'This is a board.', 'This is a cupboard.', 'it is'],
    [BU + '01/drawers.webp', 'These are drawers.', 'These are pegs.', 'they are'],
    [box([['book', 34, 12, 52], ['book', 75, 8, 52], ['book', 116, 12, 52]]), 'These are books.', 'These are pencils.', 'they are'],
    [box([['pencil', 36, 14, 50], ['pencil', 75, 10, 50], ['pencil', 114, 14, 50]]), 'These are pencils.', 'These are books.', 'they are'],
    [BU + '01/computer.webp', 'This is a computer.', 'This is a picture.', 'it is'],
    [BU + '01/poster.webp', 'This is a poster.', 'This is a table.', 'it is'],
  ],
  2: [
    [two('happy'), 'They’re happy.', 'They’re sad.', 'they are'],
    [two('sad'), 'They’re sad.', 'They’re happy.', 'they are'],
    [two('hungry'), 'They’re hungry.', 'They’re angry.', 'they are'],
    [two('angry'), 'They’re angry.', 'They’re hungry.', 'they are'],
    [two('cold'), 'They’re cold.', 'They’re hot.', 'they are'],
    [two('hot'), 'They’re hot.', 'They’re cold.', 'they are'],
    [two('tired'), 'They’re tired.', 'They’re thirsty.', 'they are'],
    [two('thirsty'), 'They’re thirsty.', 'They’re tired.', 'they are'],
    [two('scared'), 'They’re scared.', 'They’re brave.', 'they are'],
  ],
  3: [
    [BU + '03/ride-a-horse.webp', 'She can ride a horse.', 'She can ride a bike.', 'she can'],
    [A + 'bike.jpg', 'He can ride a bike.', 'He can ride a horse.', 'he can'],
    [BU + '03/skate.jpg', 'She can skate.', 'She can swim.', 'she can'],
    [BU + '03/play-tennis.jpg', 'He can play tennis.', 'He can play football.', 'he can'],
    [A + 'football.jpg', 'He can play football.', 'He can play tennis.', 'he can'],
    [BU + '03/behind.webp', 'The dog is behind the box.', 'The dog is in front of the box.', 'it is'],
    [BU + '03/in-front-of.webp', 'The dog is in front of the box.', 'The dog is behind the box.', 'it is'],
    [BU + '03/next-to.webp', 'The dog is next to the box.', 'The dog is behind the box.', 'it is'],
    [BU + '03/between.webp', 'The dog is between the boxes.', 'The dog is behind the boxes.', 'it is'],
  ],
  4: [
    [holds('sam/thumbs-up', 'pizza'), 'He’s got a pizza.', 'He’s got a salad.', 'he has'],
    [holds('alice/happy', 'milkshake', 44), 'She’s got a milkshake.', 'She’s got a sandwich.', 'she has'],
    [holds('family/dad', 'salad'), 'He’s got a salad.', 'He’s got a pizza.', 'he has'],
    [holds('family/mum', OWN + 'chicken.webp', 34), 'She’s got chicken.', 'She’s got fries.', 'she has'],
    [holds('sam/surprised', OWN + 'fries.webp', 44), 'He’s got fries.', 'He’s got chicken.', 'he has'],
    [holds('alice/thumbs-up', 'sandwich'), 'She’s got a sandwich.', 'She’s got a milkshake.', 'she has'],
    [{ bg: 'sunny', items: [['sam/happy', 26, 4, 66], ['alice/happy', 54, 4, 64], ['sandwiches', 108, 6, 34], ['tag30', 108, 48, 24]] }, 'They’ve got thirty sandwiches.', 'They’ve got thirteen sandwiches.', 'they have'],
    [{ bg: 'sunny', items: [['family/mum', 26, 4, 84], ['family/dad', 54, 4, 88], ['sandwiches', 108, 6, 34], ['tag50', 108, 48, 24]] }, 'They’ve got fifty sandwiches.', 'They’ve got fifteen sandwiches.', 'they have'],
  ],
  5: [
    [BU + '05/art.jpg', 'We’ve got art.', 'We’ve got maths.', 'we have'],
    [BU + '05/maths.jpg', 'We’ve got maths.', 'We’ve got art.', 'we have'],
    [BU + '05/english.jpg', 'We’ve got English.', 'We’ve got science.', 'we have'],
    [BU + '05/science.jpg', 'We’ve got science.', 'We’ve got English.', 'we have'],
    [BU + '05/music.jpg', 'We’ve got music.', 'We’ve got PE.', 'we have'],
    [BU + '05/pe.jpg', 'We’ve got PE.', 'We’ve got music.', 'we have'],
    [BU + '05/art-room.webp', 'This is the art room.', 'This is the computer room.', 'it is'],
    [BU + '05/computer-room.webp', 'This is the computer room.', 'This is the art room.', 'it is'],
    [BU + '05/gym.webp', 'This is the gym.', 'This is the playground.', 'it is'],
  ],
  // here the class is the children in the picture: "Oh no, we don’t!"
  6: [
    [A + 'homework.jpg', 'We do our homework.', 'We go swimming.', 'we do'],
    [A + 'swimming.jpg', 'We go swimming.', 'We do our homework.', 'we do'],
    [A + 'read-book.jpg', 'We read books.', 'We write emails.', 'we do'],
    [BU + '06/write-an-email.jpg', 'We write emails.', 'We read books.', 'we do'],
    [BU + '06/play-with-friends.jpg', 'We play with friends.', 'We help our mum.', 'we do'],
    [BU + '06/help-my-mum.jpg', 'We help our mum.', 'We visit our grandma.', 'we do'],
    [BU + '06/visit-my-grandma.jpg', 'We visit our grandma.', 'We help our mum.', 'we do'],
    [BU + '06/listen-to-music.jpg', 'We listen to music.', 'We have a music lesson.', 'we do'],
    [A + 'music-lesson.jpg', 'We have a music lesson.', 'We listen to music.', 'we do'],
  ],
  7: [
    [likes('sam/happy', 'sweets', OWN + 'nuts.webp'), 'He likes sweets.', 'He likes nuts.', 'he does'],
    [likes('alice/happy', OWN + 'chocolate.webp', 'sweets', 78), 'She likes chocolate.', 'She likes sweets.', 'she does'],
    [likes('family/dad', OWN + 'pastries.webp', OWN + 'chocolate.webp', 90), 'He likes pastries.', 'He likes chocolate.', 'he does'],
    [likes('family/grandma', 'cake', OWN + 'pastries.webp', 84), 'She likes cake.', 'She likes pastries.', 'she does'],
    [likes('family/mum', OWN + 'nuts.webp', 'cake', 86), 'She likes nuts.', 'She likes cake.', 'she does'],
    [likes('family/lily', 'balloon', OWN + 'tie.webp', 82, [50, 40]), 'She likes balloons.', 'She likes ties.', 'she does'],
    [likes('family/paul', 'sweets', 'balloon', 92, [38, 50]), 'He likes sweets.', 'He likes balloons.', 'he does'],
    [likes('family/grandpa', OWN + 'nuts.webp', 'sweets', 88), 'He likes nuts.', 'He likes sweets.', 'he does'],
  ],
  8: [
    ['clock3', 'It’s three o’clock.', 'It’s two o’clock.', 'it is'],
    ['clock9', 'It’s nine o’clock.', 'It’s five o’clock.', 'it is'],
    ['clock5', 'It’s five o’clock.', 'It’s nine o’clock.', 'it is'],
    [BU + '08/get-up.jpg', 'He gets up.', 'He goes to bed.', 'he does'],
    [BU + '08/go-to-bed.jpg', 'He goes to bed.', 'He gets up.', 'he does'],
    [BU + '08/have-breakfast.jpg', 'They have breakfast.', 'They have dinner.', 'they do'],
    [BU + '08/have-dinner.jpg', 'They have dinner.', 'They have breakfast.', 'they do'],
    [BU + '08/go-to-school.jpg', 'He goes to school.', 'He goes home.', 'he does'],
  ],
  9: [
    [BU + '09/doctor.jpg', 'She works in a hospital.', 'She works in a shop.', 'she does'],
    [BU + '09/shopkeeper.jpg', 'She works in a shop.', 'She works in a hospital.', 'she does'],
    [BU + '09/teacher.jpg', 'He works in a school.', 'He works in a zoo.', 'he does'],
    [BU + '09/zookeeper.jpg', 'He works in a zoo.', 'He works in a school.', 'he does'],
    [BU + '09/pilot.jpg', 'She works in an airport.', 'She works in a bank.', 'she does'],
    [BU + '09/banker.jpg', 'She works in a bank.', 'She works in an airport.', 'she does'],
    [BU + '09/police-officer.jpg', 'He works in a police station.', 'He works in a fire station.', 'he does'],
    [BU + '09/firefighter.jpg', 'He works in a fire station.', 'He works in a police station.', 'he does'],
    [BU + '09/mechanic.jpg', 'He works in a garage.', 'He works in a supermarket.', 'he does'],
  ],
  10: [
    [{ bg: 'sunny', items: [] }, 'It’s sunny.', 'It’s snowing.', 'it is'],
    [{ bg: 'raining', items: [] }, 'It’s raining.', 'It’s sunny.', 'it is'],
    [{ bg: 'windy', items: [] }, 'It’s windy.', 'It’s snowing.', 'it is'],
    [{ bg: 'snowing', items: [] }, 'It’s snowing.', 'It’s raining.', 'it is'],
    ['apps/unit-10-talk/images/weather/hot-2.jpg', 'It’s hot.', 'It’s cold.', 'it is'],
    ['apps/unit-10-talk/images/weather/cold-2.jpg', 'It’s cold.', 'It’s hot.', 'it is'],
    ['apps/unit-10-talk/images/weather/windy-2.jpg', 'It’s windy.', 'It’s sunny.', 'it is'],
    ['apps/unit-10-talk/images/weather/raining-2.jpg', 'It’s raining.', 'It’s snowing.', 'it is'],
  ],
  11: [
    [WEAR + 'crocodile-jeans.webp', 'The crocodile is wearing jeans.', 'The crocodile is wearing a skirt.', 'it is'],
    [WEAR + 'tiger-dress.webp', 'The tiger is wearing a dress.', 'The tiger is wearing jeans.', 'it is'],
    [WEAR + 'ducks-boots.webp', 'The ducks are wearing boots.', 'The ducks are wearing gloves.', 'they are'],
    [WEAR + 'monkeys-gloves.webp', 'The monkeys are wearing gloves.', 'The monkeys are wearing boots.', 'they are'],
    [WEAR + 'grandma-hoodie.webp', 'She’s wearing a hoodie.', 'She’s wearing a dress.', 'she is'],
    [WEAR + 'grandpa-scarf.webp', 'He’s wearing a scarf.', 'He’s wearing gloves.', 'he is'],
    [WEAR + 'mum-raincoat.webp', 'She’s wearing a raincoat.', 'She’s wearing a skirt.', 'she is'],
    [WEAR + 'sam-alice-trousers.webp', 'They’re wearing trousers.', 'They’re wearing skirts.', 'they are'],
    [WEAR + 'grandparents-raincoats.webp', 'They’re wearing raincoats.', 'They’re wearing hoodies.', 'they are'],
  ],
  12: [
    [BU + '12/wash-the-car.webp', 'They’re washing the car.', 'They’re making a cake.', 'they are'],
    [BU + '12/make-a-cake.webp', 'They’re making a cake.', 'They’re washing the car.', 'they are'],
    [BU + '12/take-photos.jpg', 'He’s taking photos.', 'He’s reading a book.', 'he is'],
    [BU + '12/brush-my-hair.jpg', 'She’s brushing her hair.', 'She’s choosing a dress.', 'she is'],
    [BU + '12/choose-a-dress.webp', 'She’s choosing a dress.', 'She’s brushing her hair.', 'she is'],
    [BU + '08/go-to-bed.jpg', 'He’s sleeping.', 'He’s swimming.', 'he is'],
    [A + 'swimming.jpg', 'She’s swimming.', 'She’s sleeping.', 'she is'],
    [A + 'read-book.jpg', 'She’s reading a book.', 'She’s writing an email.', 'she is'],
    [A + 'football.jpg', 'He’s playing football.', 'He’s playing tennis.', 'he is'],
  ],
  13: [
    [both(['cow', 48, 4, 80], ['duck', 112, 4, 24, 'flip']), 'The cow is bigger than the duck.', 'The duck is bigger than the cow.', 'it is'],
    [both(['bank/images/surprises/frog.png', 40, 4, 22], ['goat', 104, 4, 62]), 'The frog is smaller than the goat.', 'The frog is bigger than the goat.', 'it is'],
    [both(['horse-fast', 66, 14, 50], ['duck', 128, 4, 22]), 'The horse is faster than the duck.', 'The horse is slower than the duck.', 'it is'],
    [both(['goose-loud', 52, 4, 66], ['bank/images/pets/rabbit.png', 118, 4, 32]), 'The goose is louder than the rabbit.', 'The goose is quieter than the rabbit.', 'it is'],
    [both(['horse', 44, 4, 76], ['sheep', 110, 4, 48]), 'The horse is bigger than the sheep.', 'The horse is smaller than the sheep.', 'it is'],
    [both(['bank/images/surprises/snail.png', 40, 4, 16], ['dog-run', 100, 4, 44]), 'The snail is slower than the dog.', 'The snail is faster than the dog.', 'it is'],
    [both(['bank/images/pets/rabbit.png', 40, 4, 28], ['donkey', 104, 4, 72]), 'The rabbit is smaller than the donkey.', 'The rabbit is bigger than the donkey.', 'it is'],
    [both(['cow', 46, 4, 80], ['goose', 112, 4, 42, 'flip']), 'The cow is bigger than the goose.', 'The goose is bigger than the cow.', 'it is'],
  ],
  // photos: something that was
  14: [
    [BU + '14/wet.webp', 'The dog was wet.', 'The dog was dry.', 'it was'],
    [BU + '14/dry.webp', 'The dog was dry.', 'The dog was wet.', 'it was'],
    [BU + '14/tidy.webp', 'The room was tidy.', 'The room was untidy.', 'it was'],
    [BU + '14/untidy.webp', 'The room was untidy.', 'The room was tidy.', 'it was'],
    [BU + '14/kind.webp', 'They were kind.', 'They were naughty.', 'they were'],
    [BU + '14/naughty.webp', 'The dog was naughty.', 'The dog was kind.', 'it was'],
    [album([['table', 48, 4, 44], ['cake', 110, 4, 32]]), 'The cake was on the floor.', 'The cake was on the table.', 'it was'],
    [album([['table', 75, 4, 46], ['cake', 75, 48, 34]]), 'The cake was on the table.', 'The cake was on the floor.', 'it was'],
  ],
  15: [
    [party([['children', 75, 6, 52]]), 'There were some children.', 'There were some men.', 'there were'],
    [party([['men', 75, 6, 66]]), 'There were some men.', 'There were some women.', 'there were'],
    [party([['women', 75, 6, 64]]), 'There were some women.', 'There were some men.', 'there were'],
    [party([['cat', 40, 6, 36], ['cat-walk', 78, 6, 40], ['cat', 114, 6, 36, 'flip']]), 'There were some cats.', 'There were some dogs.', 'there were'],
    [party([['table', 75, 4, 40], ['cake', 58, 42, 26], ['cake', 92, 42, 26]]), 'There weren’t any children.', 'There were some children.', 'there were'],
    [party([['sam/jumping', 48, 6, 70], ['first', 108, 20, 48]]), 'Sam was first.', 'Sam was fourth.', 'he was'],
    [party([['alice/happy', 48, 6, 68], ['third', 108, 20, 48]]), 'Alice was third.', 'Alice was first.', 'she was'],
    [party([['balloon', 40, 30, 52], ['balloon', 75, 38, 52], ['balloon', 110, 30, 52]]), 'There were some balloons.', 'There were some cakes.', 'there were'],
  ],
};
const NOT = { is: 'isn’t', are: 'aren’t', can: 'can’t', has: 'hasn’t', have: 'haven’t', does: 'doesn’t', do: 'don’t', was: 'wasn’t', were: 'weren’t' };
const ohNo = short => `Oh no, ${short.replace(/\w+$/, w => NOT[w])}!`;
const ohYes = short => `Oh yes, ${short}!`;
const SORRY = 'Oops! Sorry!';

// ── THE MIND READER ────────────────────────────────────────────
// The class asks these questions, the mind reader answers. Six cards come up. [picture, what is new in the question]
const face = name => `sam/${name}`;
const READER = {
  1: { ask: 'Is it the _?', no: 'No, it isn’t.', yes: 'Yes, it is!', cards: [[BU + '01/table.webp', 'table'], [BU + '01/computer.webp', 'computer'], [BU + '01/pencil-case.webp', 'pencil case'], [BU + '01/poster.webp', 'poster'], [BU + '01/cupboard.webp', 'cupboard'], [BU + '01/board.webp', 'board'], [BU + '01/picture.webp', 'picture']] },
  2: { ask: 'Is he _?', no: 'No, he isn’t.', yes: 'Yes, he is!', cards: ['happy', 'sad', 'hungry', 'thirsty', 'angry', 'scared', 'tired', 'cold'].map(w => [face(w), w]) },
  3: { ask: 'Can you _?', no: 'No, I can’t.', yes: 'Yes, I can!', cards: [[A + 'bike.jpg', 'ride a bike'], [BU + '03/ride-a-horse.webp', 'ride a horse'], [BU + '03/skate.jpg', 'skate'], [BU + '03/skateboard.jpg', 'skateboard'], [BU + '03/play-tennis.jpg', 'play tennis'], [A + 'football.jpg', 'play football']] },
  4: { ask: 'Have you got _?', no: 'No, I haven’t.', yes: 'Yes, I have!', cards: [['pizza', 'a pizza'], ['salad', 'a salad'], ['milkshake', 'a milkshake'], ['sandwich', 'a sandwich'], [BU + '04/chicken.jpg', 'chicken'], [BU + '04/fries.jpg', 'fries']] },
  5: { ask: 'Have we got _?', no: 'No, we haven’t.', yes: 'Yes, we have!', cards: [[BU + '05/art.jpg', 'art'], [BU + '05/maths.jpg', 'maths'], [BU + '05/english.jpg', 'English'], [BU + '05/science.jpg', 'science'], [BU + '05/music.jpg', 'music'], [BU + '05/pe.jpg', 'PE']] },
  6: { ask: 'Do you _?', no: 'No, I don’t.', yes: 'Yes, I do!', cards: [[A + 'homework.jpg', 'do your homework'], [A + 'swimming.jpg', 'go swimming'], [BU + '06/help-my-mum.jpg', 'help your mum'], [BU + '06/listen-to-music.jpg', 'listen to music'], [BU + '06/play-with-friends.jpg', 'play with friends'], [BU + '06/visit-my-grandma.jpg', 'visit your grandma']] },
  7: { ask: 'Does he like _?', no: 'No, he doesn’t.', yes: 'Yes, he does!', cards: [[BU + '07/chocolate.jpg', 'chocolate'], [BU + '07/sweets.jpg', 'sweets'], [BU + '07/cake.jpg', 'cake'], [BU + '07/nuts.jpg', 'nuts'], [BU + '07/pastries.jpg', 'pastries'], [BU + '07/balloon.jpg', 'balloons']] },
  8: { ask: 'Is it _ o’clock?', no: 'No, it isn’t.', yes: 'Yes, it is!', cards: [['clock1', 'one'], ['clock3', 'three'], ['clock4', 'four'], ['clock6', 'six'], ['clock8', 'eight'], ['clock11', 'eleven'], ['clock12', 'twelve']] },
  9: { ask: 'Does she work in _?', no: 'No, she doesn’t.', yes: 'Yes, she does!', cards: [[PLACE + 'hospital.webp', 'a hospital'], [PLACE + 'school.webp', 'a school'], [PLACE + 'bank.webp', 'a bank'], [PLACE + 'airport.webp', 'an airport'], [PLACE + 'fire-station.webp', 'a fire station'], [PLACE + 'police-station.webp', 'a police station'], [PLACE + 'supermarket.webp', 'a supermarket']] },
  10: { ask: 'Is it _?', no: 'No, it isn’t.', yes: 'Yes, it is!', cards: ['sunny', 'raining', 'windy', 'snowing', 'hot', 'cold'].map(w => [`apps/unit-10-talk/images/weather/${w}-2.jpg`, w]) },
  11: { ask: 'Are you wearing _?', no: 'No, I’m not.', yes: 'Yes, I am!', cards: [[BU + '11/boots.webp', 'boots'], [BU + '11/gloves.webp', 'gloves'], [BU + '11/jeans.webp', 'jeans'], [BU + '11/scarf.webp', 'a scarf'], [BU + '11/shirt.webp', 'a shirt'], [BU + '11/skirt.webp', 'a skirt'], [BU + '11/hoodie.webp', 'a hoodie']] },
  12: { ask: 'Are you _?', no: 'No, I’m not.', yes: 'Yes, I am!', cards: [[BU + '12/take-photos.jpg', 'taking photos'], [A + 'bike.jpg', 'riding a bike'], [A + 'read-book.jpg', 'reading a book'], [A + 'swimming.jpg', 'swimming'], [BU + '08/go-to-bed.jpg', 'sleeping'], [A + 'football.jpg', 'playing football']] },
  13: { ask: 'Is it a _?', no: 'No, it isn’t.', yes: 'Yes, it is!', cards: [['cow', 'cow'], ['horse', 'horse'], ['goat', 'goat'], ['sheep', 'sheep'], ['donkey', 'donkey'], ['goose', 'goose']] },
  14: { title: 'Who was naughty?', ask: 'Was it _?', no: 'No, it wasn’t.', yes: 'Yes, it was!', cards: [['sam/sam', 'Sam'], ['alice/alice', 'Alice'], ['family/dad', 'Dad'], ['family/grandma', 'Grandma'], ['cat', 'the cat'], ['dog', 'the dog'], ['robot/robot', 'Robot']] },
  15: { title: 'Look at the party!', ask: 'Were there any _?', no: 'No, there weren’t.', yes: 'Yes, there were!', cards: [['children', 'children'], ['men', 'men'], ['women', 'women'], ['balloon', 'balloons'], ['cake', 'cakes'], ['cat', 'cats'], ['duck', 'ducks']] },
};
const questionOf = (unit, card) => READER[unit].ask.replace('_', card[1]);

// ── THE MAGIC SCREEN ───────────────────────────────────────────
// The class says it, the teacher presses Space, and it happens. swap: every sentence has its own picture.
// Unit 13 is different: one little duck grows, runs and gets loud (games.js).
const duckBox = items => ({ bg: 'park', items });
const table = (...things) => ({ bg: 'kitchen', items: [['table', 75, 2, 44], ...things] });
const MAGIC = {
  2: { start: 'sam/sam', swap: ['happy', 'sad', 'hungry', 'angry', 'hot', 'cold', 'tired', 'scared'].map(w => [`He’s ${w}!`, { bg: 'home', items: [[`sam/${w}`, 75, 4, 88]] }]) },
  3: { swap: [
    ['It’s behind the box!', duckBox([['duck', 75, 36, 42], [CLOSED_BOX, 75, 6, 50]])],
    ['It’s in front of the box!', duckBox([[CLOSED_BOX, 75, 18, 54], ['duck', 75, 4, 36]])],
    ['It’s next to the box!', duckBox([[CLOSED_BOX, 54, 8, 52], ['duck', 114, 6, 38]])],
    ['It’s between the boxes!', duckBox([[CLOSED_BOX, 27, 10, 40], [CLOSED_BOX, 123, 10, 40], ['duck', 75, 6, 38]])],
  ] },
  4: { swap: [
    ['We’ve got a pizza!', table(['pizza', 75, 40, 34])], ['We’ve got a salad!', table(['salad', 75, 42, 34])], ['We’ve got a milkshake!', table(['milkshake', 75, 43, 42])],
    ['We’ve got sandwiches!', table(['sandwiches', 75, 40, 34])], ['We’ve got a cake!', table(['cake', 75, 43, 38])], ['We’ve got balloons!', table(['balloon', 52, 40, 52], ['balloon', 75, 46, 52], ['balloon', 98, 40, 52])],
  ] },
  8: { swap: [[1, 'one'], [3, 'three'], [5, 'five'], [7, 'seven'], [9, 'nine'], [10, 'ten'], [12, 'twelve']].map(([n, w]) => [`It’s ${w} o’clock!`, `clock${n}`]) },
  10: { weather: true, swap: ['sunny', 'raining', 'windy', 'snowing', 'hot', 'cold'].map(w => [`It’s ${w}!`, { bg: w, items: [] }]) },
  11: { swap: [
    ['He’s wearing a coat!', { bg: 'street', items: [['sam-coat', 75, 2, 88]] }], ['He’s wearing a raincoat!', { bg: 'street', items: [['sam-raincoat', 75, 2, 88]] }],
    ['He’s wearing a hat!', { bg: 'street', items: [['sam-sunhat', 75, 2, 92]] }], ['He’s wearing a scarf!', { bg: 'street', items: [['sam-woolly', 75, 2, 94]] }],
    ['He’s wearing a tie!', { bg: 'street', items: [[WEAR + 'sam-tie.webp', 75, 2, 88]] }],
  ] },
  13: { duck: true, orders: ['Bigger!', 'Smaller!', 'Faster!', 'Slower!', 'Louder!', 'Quieter!'] },
};
const PARDON = 'Pardon? Say it again!';
const magicTexts = unit => MAGIC[unit].orders || MAGIC[unit].swap.map(s => s[0]);

// ── WHAT’S THAT NOISE? ─────────────────────────────────────────
// [the noise (noises.js), picture, the question, the answer]
const strikes = [2, 3, 4, 5, 6, 7], HOURS = { 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven' };
const WEATHER_ASK = 'What’s the weather like?';
const HEAR = {
  10: [
    ['rain', { bg: 'raining', items: [] }, WEATHER_ASK, 'It’s raining.'],
    ['wind', { bg: 'windy', items: [] }, WEATHER_ASK, 'It’s windy.'],
    ['birds', { bg: 'sunny', items: [] }, WEATHER_ASK, 'It’s sunny.'],
  ],
  8: strikes.map(n => [`strike${n}`, `clock${n}`, 'What’s the time?', `It’s ${HOURS[n]} o’clock.`]),
  12: [
    ['camera', BU + '12/take-photos.jpg', 'What’s he doing?', 'He’s taking photos.'],
    ['keyboard', BU + '06/write-an-email.jpg', 'What’s he doing?', 'He’s writing an email.'],
    ['tennis', BU + '03/play-tennis.jpg', 'What’s he doing?', 'He’s playing tennis.'],
    ['basketball', A + 'basketball.jpg', 'What’s she doing?', 'She’s playing basketball.'],
    ['swimming', A + 'swimming.jpg', 'What’s she doing?', 'She’s swimming.'],
    ['piano', A + 'music-lesson.jpg', 'What’s she doing?', 'She’s having a music lesson.'],
    ['bike', A + 'bike.jpg', 'What’s he doing?', 'He’s riding a bike.'],
    ['horse', BU + '03/ride-a-horse.webp', 'What’s she doing?', 'She’s riding a horse.'],
    ['spray', BU + '12/wash-the-car.webp', 'What are they doing?', 'They’re washing the car.'],
    ['spoon', BU + '12/make-a-cake.webp', 'What are they doing?', 'They’re making a cake.'],
    ['sleep', BU + '08/go-to-bed.jpg', 'What’s he doing?', 'He’s sleeping.'],
  ],
};

// ── DO ONE, SAY ANOTHER ────────────────────────────────────────
// [picture, what the children say]. Everything here can be mimed beside a chair.
const WHAT_DOING = 'What are you doing?';
const DO_AND_SAY = {
  12: [
    [A + 'bike.jpg', 'I’m riding a bike!'], [A + 'swimming.jpg', 'I’m swimming!'], [BU + '03/play-tennis.jpg', 'I’m playing tennis!'], [BU + '12/take-photos.jpg', 'I’m taking photos!'],
    [BU + '12/brush-my-hair.jpg', 'I’m brushing my hair!'], [A + 'read-book.jpg', 'I’m reading a book!'], [BU + '06/write-an-email.jpg', 'I’m writing an email!'], [BU + '08/go-to-bed.jpg', 'I’m sleeping!'],
    [BU + '12/make-a-cake.webp', 'I’m making a cake!'], [BU + '12/wash-the-car.webp', 'I’m washing the car!'], [A + 'football.jpg', 'I’m playing football!'], [BU + '03/ride-a-horse.webp', 'I’m riding a horse!'],
  ],
};

// ── ALL THAT GEORGE SAYS ───────────────────────────────────────
function allTexts() {
  const out = [SORRY, PARDON, WHAT_DOING];
  for (const list of Object.values(SENTENCES)) for (const [, yes, no, short] of list) out.push(yes, no, ohNo(short), ohYes(short));
  for (const [unit, r] of Object.entries(READER)) out.push(r.no, r.yes, ...r.cards.map(c => questionOf(unit, c)));
  for (const unit of Object.keys(MAGIC)) out.push(...magicTexts(unit));
  for (const list of Object.values(HEAR)) for (const [, , ask, answer] of list) out.push(ask, answer);
  for (const list of Object.values(DO_AND_SAY)) out.push(...list.map(d => d[1]));
  return [...new Set(out)];
}
