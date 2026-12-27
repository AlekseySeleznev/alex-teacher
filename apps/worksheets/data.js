// The printed sheets: one for every unit, two sides of A4, about 50 minutes. The page that draws them is index.html.
//   words     1. Look and write: [word, picture, the text before the boxes]. Two rows of three; the first word is the example.
//   sounds    2. gap: 'sh|ip' = the letters between the bars are written by the child (sh|, |a|, |ng); bank: the letters to choose from
//                circle: [picture, first word, second word, which is right: 0 or 1]
//   tick      3. [picture, first sentence, second sentence, which is right: 0 or 1]. A picture may be a little stage (apps/stories/stage.js)
//   remember  4. Words from older units: cross out the word that does not belong. [four words, which one (0–3)]
//   story     5. The unit's story (apps/stories) in six sentences, 1–6. mix: the order of the pictures on the paper
//   fill      6. bank: the words, *word = used in the example. text: 'We’re |happy| today.' The first one is the example.
//   write     7. Lines about the child: [the beginning, what a child could write]; draw: the text in the drawing box
// Pictures: a name from PICS (apps/stories/data.js), a path from the project folder, or a stage.
// LINE: the black-and-white colouring pictures that are ready (prompts: docs/worksheet-picture-prompts.html). Such a picture takes
//   the place of the colour one: '01-poster' = images/01-poster.webp for the word "poster" of Unit 1, 's-bag' = the sound picture "bag".
// After a change here, make the PDFs again: _sources/worksheets/make-pdfs.py
const LINE = [];
// sound pictures that can use the picture of a word
const SAME = { 's-fries': '04-fries', 's-dress': '11-dress', 's-drawers': '01-drawers', 's-gloves': '11-gloves', 's-skirt': '11-skirt', 's-skates': '03-skate', 's-bike': '03-bike',
  's-sheep': '13-sheep', 's-bank': '09-bank', 's-sleep': '08-bed' };

const U = 'bank/images/unit-', W = 'bank/images/cast-new/word-cards/', K = 'apps/unit-11-wear/images/', R = 'bank/images/rhymes/', SO = 'bank/images/sounds/', N = 'bank/images/cast-new/';
const near = (...items) => ({ bg: 'class', items });

const SHEETS = {
  1: {
    title: 'Our classroom',
    words: [['poster', U + '01/poster.webp'], ['computer', U + '01/computer.webp'], ['table', U + '01/table.webp'], ['cupboard', U + '01/cupboard.webp'], ['drawers', U + '01/drawers.webp'], ['picture', U + '01/picture.webp']],
    sounds: { ask: 'Say the word. Write the first letter.', bank: '*b, c, d, p, t, w', gap: [['b|ag', 'apps/heal-the-planet/images/bag.png'], ['p|en', SO + 'pen.webp'], ['c|at', 'cat'], ['w|indow', 'window'], ['d|oor', 'door'], ['t|ree', 'tree']] },
    tick: [
      [near(['sam/pointing', 50, 4, 74], ['pencil case', 96, 6, 30]), 'This is a pencil case.', 'That is a pencil case.', 0],
      [near(['alice/there', 32, 4, 74], ['door', 130, 34, 44]), 'This is a door.', 'That is a door.', 1],
      [near(['sam/thumbs-up', 48, 4, 74], ['book', 84, 5, 28], ['book', 106, 5, 28, 'flip']), 'These are books.', 'Those are books.', 0],
      [near(['alice/there', 28, 4, 74], ['pencil', 122, 40, 18], ['pencil', 136, 40, 18]), 'These are pencils.', 'Those are pencils.', 1],
    ],
    remember: [[['cat', 'dog', 'red', 'bird'], 2], [['pen', 'ruler', 'rubber', 'hand'], 3], [['mum', 'car', 'dad', 'sister'], 1]],
    story: ['This is Sam’s new pencil case.', 'Oh no! Where is it? Is it in the drawers?', 'No. These are books.', 'Those are pencils! What’s in the cupboard?', 'It’s Robot! This is the pencil case.', 'Those are Robot’s pictures!'], mix: [4, 1, 6, 3, 5, 2],
    fill: { bank: '*is, is, are, are, This, These', ask: 'Read and write.', text: ['This |is| my school bag.', 'These |are| my pencils.', 'That |is| our board.', 'Those |are| our pegs.', '|This| is a ruler.', '|These| are rubbers.'] },
    write: { lines: [['This is my', 'school bag'], ['These are my', 'pens and pencils'], ['I like my', 'pencil case']], draw: 'My school bag' },
  },
  2: {
    title: 'How are you?',
    words: [['happy', 'sam/happy'], ['scared', 'sam/scared'], ['hungry', 'sam/hungry'], ['thirsty', 'sam/thirsty'], ['angry', 'sam/angry'], ['tired', 'alice/tired']],
    sounds: { ask: 'Say the word. Write the letters.', bank: 'sh, ch, th', gap: [['sh|ip', SO + 'ship.webp'], ['ch|air', 'chair'], ['bro|th|er', 'bank/images/cast/brother.png'], ['ch|ips', SO + 'chip.webp'], ['sh|oe', R + 'shoe.png'], ['th|ree', 'tag3']] },
    tick: [
      [near(['sam/cold', 52, 4, 78], ['alice/cold', 98, 4, 74]), 'They’re hot.', 'They’re cold.', 1],
      [near(['sam/hungry', 52, 4, 78], ['alice/hungry', 98, 4, 76]), 'They’re hungry.', 'They’re thirsty.', 0],
      [near(['sam/sad', 52, 4, 76], ['alice/sad', 98, 4, 74]), 'They’re happy.', 'They aren’t happy.', 1],
      [near(['sam/tired', 52, 4, 78], ['alice/tired', 98, 4, 76]), 'Are they tired? Yes, they are.', 'Are they tired? No, they aren’t.', 0],
    ],
    remember: [[['table', 'cupboard', 'apple', 'drawers'], 2], [['pencil', 'cow', 'pen', 'ruler'], 1], [['one', 'two', 'three', 'green'], 3]],
    story: ['It’s night. Alice is tired. Sam is hungry.', 'Knock, knock! Who’s at the door?', 'Look! It’s a big black monster!', 'Alice is brave. “Open the door!”', 'It’s a dog and a cat. They’re cold and wet.', 'They’re in the kitchen. Now they’re happy.'], mix: [3, 5, 1, 6, 2, 4],
    fill: { bank: '*We’re, They’re, Are, are, aren’t, I’m', ask: 'Read and write.', text: ['Sam and I are friends. |We’re| happy.', 'Look at the cats. |They’re| cold.', '|Are| they hungry? Yes, they are.', 'Are they sad? No, they |aren’t|.', 'Are you tired? Yes, we |are|.', 'How are you? |I’m| fine.'] },
    write: { lines: [['Today I’m', 'happy'], ['I’m not', 'sad'], ['My friend is', 'hungry']], draw: 'My friend and me' },
  },
  3: {
    title: 'I can do it!',
    words: [['skate', 'skates'], ['tennis', U + '03/things/tennis.webp', 'play'], ['horse', U + '03/ride-a-horse.webp', 'ride a'], ['football', 'football', 'play'], ['bike', 'bike', 'ride a'], ['skateboard', U + '03/things/skateboard.webp']],
    sounds: { ask: 'Say the word. Write the letter.', bank: 'a, e, i, o, u', gap: [['v|a|n', SO + 'van.webp'], ['b|e|d', 'bed'], ['b|i|n', SO + 'bin.webp'], ['m|o|p', SO + 'mop.webp'], ['b|u|s', SO + 'bus.webp'], ['j|u|g', SO + 'jug.webp']] },
    tick: [
      [{ bg: 'park', items: [[U + '03/ride-a-horse.webp', 76, 4, 84]] }, 'She can ride a horse.', 'She can’t ride a horse.', 0],
      [{ bg: 'park', items: [['bike', 112, 12, 46, 'turn'], ['robot/robot-looking', 44, 15, 66, 'lie']] }, 'He can ride a bike.', 'He can’t ride a bike.', 1],
      [{ bg: 'park', items: [['robot/robot-looking', 88, 4, 48], ['tree', 74, 4, 92]] }, 'He’s behind the tree.', 'He’s in front of the tree.', 0],
      [{ bg: 'park', items: [['chair', 36, 6, 66], ['cat', 75, 5, 48], ['chair', 114, 6, 66]] }, 'The cat is between the chairs.', 'The cat is behind the chairs.', 0],
    ],
    remember: [[['happy', 'sad', 'poster', 'tired'], 2], [['peg', 'thirsty', 'board', 'table'], 1], [['hot', 'cold', 'angry', 'pencil'], 3]],
    story: ['Robot is on a bike. Can he ride it?', 'Crash! No, he can’t.', 'Can he skate? No, he can’t.', 'Robot is sad. He’s behind the tree.', 'Oh no! The ball is in the tree.', 'Robot can get the ball!'], mix: [2, 6, 4, 1, 3, 5],
    fill: { bank: '*can, can, can’t, can’t, Can, next', ask: 'Read and write.', text: ['Can he swim? Yes, he |can|.', 'Can she skate? No, she |can’t|.', 'A bird |can| fly.', 'A fish |can’t| ride a bike.', '|Can| you play tennis? Yes, I can.', 'My friend is |next| to me.'] },
    write: { lines: [['I can', 'swim'], ['I can’t', 'ride a horse'], ['My friend can', 'play football']], draw: 'I can do this!' },
  },
  4: {
    title: 'What have you got?',
    words: [['pizza', 'pizza'], ['salad', 'salad'], ['chicken', U + '04/chicken.jpg'], ['milkshake', 'milkshake'], ['fries', U + '04/fries.jpg'], ['sandwich', 'sandwich', 'cheese']],
    sounds: { ask: 'Say the word. Write the letters.', bank: 'gr, br, fr', gap: [['gr|ass', 'apps/heal-the-planet/images/grow/grass.png'], ['fr|og', 'bank/images/surprises/frog.png'], ['br|other', 'bank/images/cast/brother.png'], ['gr|andma', 'family/grandma'], ['fr|ies', U + '04/fries.jpg']] },
    tick: [
      [{ bg: 'park', items: [['sam/thumbs-up', 52, 4, 80], ['sandwich', 104, 6, 34]] }, 'He’s got a sandwich.', 'He’s got a pizza.', 0],
      [{ bg: 'park', items: [['family/grandma', 52, 4, 92], ['salad', 108, 6, 42]] }, 'She’s got a pizza.', 'She’s got a salad.', 1],
      [{ bg: 'park', items: [['family/mum', 40, 4, 92], ['sandwiches', 100, 5, 46], ['tag50', 100, 58, 26]] }, 'She’s got fifty sandwiches.', 'She’s got fifteen sandwiches.', 0],
      [{ bg: 'park', items: [['alice/sad', 52, 4, 78], ['plate', 104, 10, 14]] }, 'She’s got a sandwich.', 'She hasn’t got a sandwich.', 1],
    ],
    remember: [[['swim', 'skate', 'scared', 'ride a bike'], 2], [['behind', 'happy', 'next to', 'between'], 1], [['computer', 'cupboard', 'poster', 'hungry'], 3]],
    story: ['Sam has got twenty sandwiches.', 'Dad has got thirty sandwiches.', 'Mum has got fifty sandwiches!', 'Oh no! They’ve got a hundred sandwiches.', 'Look! The animals are hungry.', 'Grandma has got two milkshakes.'], mix: [5, 3, 1, 4, 6, 2],
    fill: { bank: '*have, have, haven’t, has, hasn’t, got', ask: 'Read and write.', text: ['I |have| got a pizza.', 'Have you got fries? No, I |haven’t|.', 'Has she got a salad? Yes, she |has|.', 'Has he got a milkshake? No, he |hasn’t|.', 'What |have| you got?', 'He’s |got| a cheese sandwich.'] },
    write: { lines: [['I’ve got', 'a sandwich and an apple'], ['I haven’t got', 'a pizza'], ['My friend has got', 'a milkshake']], draw: 'My lunch' },
  },
  5: {
    title: 'Our school',
    words: [['music', U + '05/music.jpg'], ['maths', U + '05/maths.jpg'], ['science', U + '05/science.jpg'], ['English', U + '05/english.jpg'], ['gym', 'gym'], ['playground', U + '05/playground.webp']],
    sounds: { ask: 'Say the word. Write the letters.', bank: 'dr, tr, cr', gap: [['dr|ess', U + '11/dress.webp'], ['tr|ee', 'tree'], ['cr|y', 'apps/who-am-i/images/actions/cry.jpg'], ['dr|aw', R + 'draw.png'], ['tr|ay', R + 'tray.svg'], ['dr|awers', 'drawers']] },
    tick: [
      [{ bg: 'art', items: [['sam/happy', 46, 4, 66], ['alice/happy', 104, 4, 64]] }, 'They’ve got PE.', 'They’ve got art.', 1],
      [{ bg: 'gym', items: [['sam/jumping', 46, 6, 66], ['alice/jumping', 106, 6, 64]] }, 'This is our gym.', 'This is our art room.', 0],
      [{ bg: 'computers', items: [['robot/robot', 50, 3, 60], ['computer', 108, 4, 54]] }, 'He’s in the computer room.', 'He’s in the playground.', 0],
      [{ bg: 'class', items: [['board', 76, 48, 46], ['notes', 118, 50, 36], ['sam/happy', 50, 3, 60], ['alice/happy', 104, 3, 58]] }, 'We’ve got maths.', 'We’ve got music.', 1],
    ],
    remember: [[['pizza', 'salad', 'fries', 'tennis'], 3], [['thirty', 'sad', 'fifty', 'ninety'], 1], [['skate', 'swim', 'board', 'play football'], 2]],
    story: ['It’s Monday. Robot is at school.', 'They’ve got PE. Where’s his arm?', 'They’ve got art. Robot is a picture!', 'They’ve got music. Beep! Beep! Beep!', 'Robot is in the computer room.', '“Hello, Mum! Hello, Dad! My family!”'], mix: [6, 2, 5, 1, 4, 3],
    fill: { bank: '*got, When, our, our, their, haven’t', ask: 'Read and write.', text: ['What have we |got| on Monday?', '|When| have we got art? On Friday.', 'We’ve got a big school. This is |our| playground.', 'They’ve got a cat. It’s |their| cat.', 'Have we got PE today? No, we |haven’t|.', 'We’ve got English now. Look at |our| books!'] },
    write: { lines: [['Today we’ve got', 'English and maths'], ['On Monday we’ve got', 'PE'], ['I like', 'art and music']], draw: 'Our classroom' },
  },
  6: {
    title: 'After school',
    words: [['book', 'read a book', 'read a'], ['music', U + '06/listen-to-music.jpg', 'listen to'], ['email', U + '06/write-an-email.jpg', 'write an'], ['homework', 'homework', 'do my'], ['grandma', U + '06/visit-my-grandma.jpg', 'visit my'], ['mum', U + '06/help-my-mum.jpg', 'help my']],
    sounds: { ask: 'Say the word. Write the letters.', bank: 'fl, pl, bl', gap: [['fl|owers', 'apps/heal-the-planet/images/grow/flowers.png'], ['pl|ane', 'bank/images/surprises/plane.png'], ['bl|ock', R + 'block.svg'], ['pl|ay', R + 'play.webp'], ['fl|y', 'apps/who-am-i/images/actions/fly.jpg'], ['fl|oor', U + '14/floor.webp']] },
    tick: [
      ['read a book', 'I read a book after school.', 'I watch TV after school.', 0],
      ['apps/unit-10-talk/images/activities/watch-tv.jpg', 'I play with friends.', 'I watch TV.', 1],
      [U + '06/play-with-friends.jpg', 'We play after school.', 'We do our homework.', 0],
      ['music lesson', 'I have a music lesson.', 'I listen to music.', 0],
    ],
    remember: [[['maths', 'gym', 'art', 'science'], 1], [['pizza', 'chicken', 'salad', 'English'], 3], [['playground', 'art room', 'milkshake', 'gym'], 2]],
    story: ['Alice has a music lesson after school.', 'Lily does her homework.', 'Dad helps Mum.', 'Sam is sad. He’s with Grandma.', 'Grandma plays football!', 'They all play. Goal!'], mix: [3, 5, 2, 6, 1, 4],
    fill: { bank: '*do, visit, listen, have, don’t, play', ask: 'Read and write.', text: ['After school I |do| my homework.', 'I |visit| my grandma on Sunday.', 'I |listen| to music in my room.', 'I |have| a music lesson on Friday.', 'I |don’t| watch TV. I read a book.', 'We |play| football with our friends.'] },
    write: { lines: [['After school I', 'play with my friends'], ['On Sunday I', 'visit my grandma'], ['I don’t', 'watch TV']], draw: 'Me after school' },
  },
  7: {
    title: 'A special birthday',
    words: [['sweets', 'sweets'], ['balloon', 'balloon'], ['nuts', U + '07/nuts.jpg'], ['chocolate', U + '07/chocolate.jpg'], ['present', U + '07/present.jpg'], ['card', U + '07/card.jpg']],
    sounds: { ask: 'Say the word. Write the letters.', bank: 'cl, gl, sl', gap: [['cl|oud', 'bank/images/surprises/cloud.png'], ['gl|oves', U + '11/gloves.webp'], ['sl|ide', R + 'slide.svg'], ['cl|ock', 'clock3'], ['sl|eep', R + 'sleep.webp'], ['sl|ippers', K + 'clothes/slippers.webp']] },
    tick: [
      [{ bg: 'home', items: [['dog', 46, 4, 62], ['heart', 80, 58, 24], ['cake', 108, 5, 44]] }, 'He likes cake.', 'He doesn’t like cake.', 0],
      [{ bg: 'home', items: [['cat', 46, 4, 58], ['no', 80, 56, 26], ['balloon', 112, 20, 66]] }, 'She likes balloons.', 'She doesn’t like balloons.', 1],
      [{ bg: 'home', items: [['family/grandma', 42, 4, 90], ['heart', 78, 60, 22], [U + '13/horse.webp', 112, 4, 78]] }, 'Does she like horses? Yes, she does.', 'Does she like horses? No, she doesn’t.', 0],
      [{ bg: 'home', items: [['sam/nervous', 44, 4, 78], ['no', 80, 56, 26], ['salad', 112, 6, 42]] }, 'What does he like? He likes salad.', 'He doesn’t like salad.', 1],
    ],
    remember: [[['read', 'write', 'listen', 'chicken'], 3], [['PE', 'forty', 'maths', 'science'], 1], [['scared', 'nervous', 'pizza', 'brave'], 2]],
    story: ['It’s Pepper’s birthday. What does she like?', 'She doesn’t like sweets.', 'Bang! She doesn’t like balloons.', 'Biscuit likes cake!', 'Sam and Alice have got a new bed for her.', 'Pepper doesn’t like the bed. She likes the box!'], mix: [6, 3, 1, 5, 2, 4],
    fill: { bank: '*like, likes, does, Does, doesn’t, like', ask: 'Read and write.', text: ['What does he |like|?', 'He |likes| chocolate. It’s good!', '|Does| she like nuts? Yes, she does.', 'Does he like cards? No, he |doesn’t|.', 'What |does| your mum like?', 'She doesn’t |like| sweets.'] },
    write: { lines: [['I like', 'cake and balloons'], ['My friend likes', 'chocolate'], ['My mum doesn’t like', 'sweets']], draw: 'A present for my friend' },
  },
  8: {
    title: 'What’s the time?',
    words: [['up', U + '08/get-up.jpg', 'get'], ['breakfast', U + '08/have-breakfast.jpg', 'have'], ['school', U + '08/go-to-school.jpg', 'go to'], ['home', 'apps/unit-10-talk/images/activities/go-home.jpg', 'go'], ['dinner', U + '08/have-dinner.jpg', 'have'], ['bed', U + '08/go-to-bed.jpg', 'go to']],
    sounds: { ask: 'Say the word. Write the letters.', bank: 'sm, sn, st, sk', gap: [['st|ar', R + 'star.png'], ['sn|ail', 'bank/images/surprises/snail.png'], ['sm|ile', 'smile'], ['sk|irt', U + '11/skirt.webp'], ['st|one', R + 'stone.svg'], ['sk|ates', 'skates']] },
    tick: [
      ['clock7', 'It’s seven o’clock.', 'It’s eleven o’clock.', 0],
      ['clock4', 'It’s twelve o’clock.', 'It’s four o’clock.', 1],
      [{ bg: 'home', items: [['clock9', 32, 50, 44], ['bed', 104, 0, 70], ['alice/tired', 64, 3, 62]] }, 'She goes to bed at nine o’clock.', 'She gets up at six o’clock.', 0],
      [{ bg: 'kitchen', items: [['clock8', 32, 50, 44], ['table', 96, 3, 40], ['apps/stories/images/stage/breakfast.webp', 96, 40, 22], ['sam/happy', 56, 3, 60]] }, 'He has dinner at five o’clock.', 'He has breakfast at eight o’clock.', 1],
    ],
    remember: [[['sweets', 'chocolate', 'homework', 'cake'], 2], [['art', 'gym', 'music', 'maths'], 1], [['mum', 'grandma', 'friends', 'balloon'], 3]],
    story: ['It’s eight o’clock. Sam gets up. He’s late!', 'Sam doesn’t have breakfast.', '“Stop, Sam!” But Sam goes to school.', 'It’s nine o’clock. Where are his friends?', '“Sam! It’s Saturday!”', 'It’s ten o’clock. Sam has breakfast at home.'], mix: [4, 6, 2, 5, 1, 3],
    fill: { bank: '*What’s, gets, has, goes, at, in', ask: 'Read and write.', text: ['|What’s| the time?', 'She |gets| up at six o’clock.', 'He |has| breakfast at seven o’clock.', 'She |goes| to school at eight o’clock.', 'I have dinner |in| the evening.', 'We go to bed |at| night.'] },
    write: { lines: [['I get up at', 'six o’clock'], ['I have breakfast at', 'seven o’clock'], ['I go to bed at', 'nine o’clock']], draw: 'Me in the morning' },
  },
  9: {
    title: 'Where do they work?',
    words: [['school', W + 'school.webp'], ['hospital', W + 'hospital.webp'], ['shop', W + 'shop.webp'], ['airport', W + 'airport.webp'], ['garage', W + 'garage.webp'], ['bank', W + 'bank.webp']],
    sounds: { ask: 'Look and say. Circle the right word.', circle: [[R + 'cap.png', 'cap', 'cape', 0], ['bank/images/surprises/plane.png', 'plan', 'plane', 1], [R + 'mat.svg', 'mat', 'mate', 0], [R + 'rake.svg', 'rack', 'rake', 1], [R + 'gate.svg', 'gate', 'get', 0], ['cake', 'cat', 'cake', 1]] },
    tick: [
      [{ bg: 'park', items: [['hospital', 104, 20, 74], ['doctor', 52, 3, 84]] }, 'She works in a hospital.', 'She works in a shop.', 0],
      [{ bg: 'park', items: [['fire station', 104, 20, 70], ['firefighter', 48, 3, 84]] }, 'She works in a police station.', 'She works in a fire station.', 1],
      [{ bg: 'garage', items: [['family/dad', 78, 3, 88]] }, 'Where does he work? In a garage.', 'Where does he work? In a bank.', 0],
      [{ bg: 'park', items: [[W + 'school.webp', 104, 24, 60], ['apps/who-am-i/images/characters/teacher.png', 54, 3, 86]] }, 'Does he work in a zoo? Yes, he does.', 'Does he work in a zoo? No, he doesn’t.', 1],
    ],
    remember: [[['get up', 'have dinner', 'nuts', 'go to bed'], 2], [['chocolate', 'science', 'sweets', 'cake'], 1], [['morning', 'afternoon', 'evening', 'sandwich'], 3]],
    story: ['Robot needs a doctor.', 'The doctor works in a hospital.', 'Mum works in an animal hospital.', 'The firefighter works in a fire station.', 'They go to the garage.', 'Dad works in the garage. Thank you, Dad!'], mix: [2, 4, 6, 1, 5, 3],
    fill: { bank: '*Where, works, work, does, doesn’t, in', ask: 'Read and write.', text: ['|Where| does she work?', 'She |works| in a school.', 'Does he |work| in a shop?', 'Yes, he |does|.', 'Does she work in a zoo? No, she |doesn’t|.', 'My dad works |in| a bank.'] },
    write: { lines: [['My mum works in', 'a shop'], ['My teacher works in', 'a school'], ['I like the', 'zoo']], draw: 'A place in my town' },
  },
  10: {
    title: 'It’s hot today!',
    words: [['sunny', N + 'weather/sunny.jpg'], ['raining', N + 'weather/raining.jpg'], ['windy', N + 'weather/windy.jpg'], ['snowing', N + 'weather/snowing.jpg'], ['cold', 'alice/cold'], ['hot', N + 'weather/hot.jpg']],
    sounds: { ask: 'Look and say. Circle the right word.', circle: [['bank/images/surprises/kite.png', 'kit', 'kite', 1], [R + 'fin.svg', 'fin', 'fine', 0], ['bike', 'big', 'bike', 1], [R + 'slide.svg', 'slid', 'slide', 1], [R + 'wig.svg', 'wig', 'wide', 0], [SO + 'bin.webp', 'bin', 'nine', 0]] },
    tick: [
      [{ bg: 'raining', items: [['sam-raincoat', 76, 3, 76]] }, 'It’s raining.', 'It’s sunny.', 0],
      [{ bg: 'windy', items: [['alice/there', 76, 3, 64]] }, 'It’s snowing.', 'It’s windy.', 1],
      [{ bg: 'hot', items: [['sam-all', 76, 3, 78]] }, 'Put on your coat!', 'Don’t put on your coat!', 1],
      [{ bg: 'sunny', items: [['sam-sunhat', 76, 3, 76]] }, 'Put on your sun hat!', 'Don’t put on your sun hat!', 0],
    ],
    remember: [[['hospital', 'station', 'milkshake', 'airport'], 2], [['get up', 'go home', 'have dinner', 'shop'], 3], [['doctor', 'balloon', 'teacher', 'farmer'], 1]],
    story: ['It’s sunny. Sam puts on his sun hat.', 'It’s raining. He puts on his raincoat.', 'It’s windy. He puts on his coat.', 'It’s snowing. He puts on his woolly hat.', 'Now it’s hot! Alice is happy.', 'Sam can’t walk. Too many clothes!'], mix: [5, 1, 4, 6, 3, 2],
    fill: { bank: '*What’s, like, It’s, Put, Don’t, cold', ask: 'Read and write.', text: ['|What’s| the weather like?', 'What’s the weather |like| today?', '|It’s| sunny. Let’s play!', 'It’s raining. |Put| on your raincoat!', 'It’s hot. |Don’t| put on your coat!', 'It’s snowing. I’m |cold|!'] },
    write: { lines: [['Today it’s', 'hot and sunny'], ['It’s raining. I', 'read a book'], ['I like', 'windy days']], draw: 'The weather today' },
  },
  11: {
    title: 'What are you wearing?',
    words: [['skirt', U + '11/skirt.webp'], ['scarf', U + '11/scarf.webp'], ['gloves', U + '11/gloves.webp'], ['trousers', U + '11/trousers.webp'], ['boots', U + '11/boots.webp'], ['dress', U + '11/dress.webp']],
    sounds: { ask: 'Look and say. Circle the right word.', circle: [[R + 'stone.svg', 'stop', 'stone', 1], [SO + 'mop.webp', 'mop', 'home', 0], [R + 'hose.svg', 'hot', 'hose', 1], [R + 'log.svg', 'log', 'nose', 0], ['bone', 'box', 'bone', 1], [R + 'dot.svg', 'dot', 'rope', 0]] },
    tick: [
      [K + 'people/tiger-dress.webp', 'It’s wearing a skirt.', 'It’s wearing a dress.', 1],
      [K + 'people/grandpa-scarf.webp', 'He’s wearing a scarf.', 'He’s wearing gloves.', 0],
      [K + 'people/ducks-boots.webp', 'They’re wearing boots.', 'They’re wearing jeans.', 0],
      [K + 'people/crocodile-jeans.webp', 'It’s wearing shorts.', 'It’s wearing jeans.', 1],
    ],
    remember: [[['sunny', 'windy', 'garage', 'raining'], 2], [['shop', 'bank', 'zoo', 'cold'], 3], [['dinner', 'police station', 'breakfast', 'lunch'], 1]],
    story: ['It’s quarter past three. Where’s Dad’s coat?', 'This is Mr Long. He’s wearing a long coat.', 'He’s at the café. He likes cake.', '“What are you wearing, Mr Long?”', 'One shoe is red and one shoe is yellow!', 'It’s Sam and Alice!'], mix: [3, 6, 2, 4, 1, 5],
    fill: { bank: '*wearing, I’m, He’s, They’re, What, past', ask: 'Read and write.', text: ['What are you |wearing|?', '|I’m| wearing my new shoes.', '|What| is she wearing? A blue dress.', 'Look at Grandpa. |He’s| wearing a scarf.', 'Look at the ducks. |They’re| wearing boots.', 'It’s quarter |past| three.'] },
    write: { lines: [['I’m wearing', 'a shirt and shorts'], ['My friend is wearing', 'a skirt'], ['My teacher is wearing', 'trousers']], draw: 'Me in funny clothes' },
  },
  12: {
    title: 'The wedding',
    words: [['cake', 'wedding cake'], ['invitation', U + '12/invitation.webp'], ['bride', R + 'bride.webp'], ['band', R + 'band.webp'], ['guests', U + '12/guests.jpg'], ['wedding', U + '12/wedding.jpg']],
    sounds: { ask: 'Look and say. Circle the right word.', circle: [['cube', 'cub', 'cube', 1], [SO + 'bus.webp', 'bus', 'use', 0], ['tube', 'tub', 'tube', 1], [SO + 'jug.webp', 'jug', 'June', 0], ['bank/images/surprises/duckling.png', 'duck', 'cute', 0], [R + 'bun.svg', 'bun', 'tune', 0]] },
    tick: [
      ['make a cake', 'They’re washing the car.', 'They’re making a cake.', 1],
      [{ bg: 'home', items: [['lily-brush', 78, 0, 94]] }, 'She’s brushing her hair.', 'She’s choosing a dress.', 0],
      [{ bg: 'park', items: [['family/paul', 76, 3, 92]] }, 'He’s taking photos.', 'He’s making a cake.', 0],
      ['wash the car', 'What are they doing? They’re washing the car.', 'What are they doing? They’re taking photos.', 0],
    ],
    remember: [[['scarf', 'gloves', 'windy', 'skirt'], 2], [['hot', 'cold', 'snowing', 'hospital'], 3], [['boots', 'pizza', 'jeans', 'trousers'], 1]],
    story: ['Mum and Alice are making a cake.', 'Alice is choosing a dress. Where’s the cake?', 'Dad is washing the car.', 'Lily is brushing her hair.', 'Uncle Paul is taking photos.', 'The dog and the cat are eating the cake!'], mix: [6, 4, 2, 1, 3, 5],
    fill: { bank: '*making, washing, brushing, taking, doing, wearing', ask: 'Read and write.', text: ['We’re |making| a cake.', 'Dad is |washing| the car.', 'She’s |brushing| her hair.', 'He’s |taking| photos of the bride.', 'What are they |doing|?', 'I’m |wearing| a new shirt today.'] },
    write: { lines: [['Now I’m', 'writing and drawing'], ['My friend is', 'reading'], ['My teacher is', 'helping us']], draw: 'What are we doing?' },
  },
  13: {
    title: 'The farm',
    words: [['goat', U + '13/goat.webp'], ['horse', 'horse'], ['sheep', 'sheep'], ['donkey', 'donkey'], ['goose', 'goose'], ['cow', 'cow']],
    sounds: { ask: 'Say the word. Write e or ee.', bank: 'ee, e', gap: [['tr|ee', 'tree'], ['b|e|d', 'bed'], ['sh|ee|p', 'sheep'], ['p|e|n', SO + 'pen.webp'], ['sl|ee|p', R + 'sleep.webp'], ['thr|ee', 'tag3']] },
    tick: [
      [{ bg: 'park', items: [['cow', 52, 4, 84], ['duck', 116, 4, 30, 'flip']] }, 'The cow is bigger than the duck.', 'The cow is smaller than the duck.', 0],
      [{ bg: 'park', items: [['horse-fast', 96, 16, 58], [U + '13/slow.webp', 26, 4, 34]] }, 'The horse is slower.', 'The horse is faster.', 1],
      [{ bg: 'park', items: [['goose-loud', 46, 4, 78], [U + '13/quiet.webp', 112, 4, 44]] }, 'The sheep is quieter than the goose.', 'The sheep is louder than the goose.', 0],
      [{ bg: 'park', items: [['family/dad', 52, 3, 92], ['sam/sam', 104, 3, 64]] }, 'Sam is taller than Dad.', 'Dad is taller than Sam.', 1],
    ],
    remember: [[['wedding', 'bride', 'shoes', 'band'], 2], [['dress', 'taking photos', 'scarf', 'shirt'], 1], [['raining', 'sunny', 'windy', 'station'], 3]],
    story: ['The cow is bigger than Little Duck.', 'The horse is faster than Little Duck.', 'The goose is louder than Little Duck.', 'The animals are hungry. They can’t open the door.', 'Little Duck is smaller than the window.', 'The door is open! Thank you, Little Duck!'], mix: [2, 5, 1, 6, 4, 3],
    fill: { bank: '*bigger, smaller, faster, slower, louder, than', ask: 'Read and write.', text: ['An elephant is |bigger| than a cow.', 'A mouse is |smaller| than a cat.', 'A horse is |faster| than a sheep.', 'A snail is |slower| than a dog.', 'A lion is |louder| than a fish.', 'I’m taller |than| my little brother.'] },
    write: { lines: [['I’m taller than', 'my sister'], ['My dad is bigger than', 'me'], ['My friend is faster than', 'my cat']], draw: 'A big animal and a small animal' },
  },
  14: {
    title: 'Where were you?',
    words: [['wet', 'wet'], ['fridge', U + '14/fridge.webp'], ['photo', 'photo'], ['untidy', 'untidy'], ['naughty', 'naughty'], ['rubbish', U + '14/rubbish.webp']],
    sounds: { ask: 'Look and say. Circle the right word.', circle: [['cube', 'cub', 'cube', 1], [R + 'cap.png', 'cap', 'cape', 0], ['bank/images/surprises/kite.png', 'kit', 'kite', 1], ['bank/images/surprises/plane.png', 'plan', 'plane', 1], [R + 'fin.svg', 'fin', 'fine', 0], ['tube', 'tub', 'tube', 1]] },
    tick: [
      ['wet', 'The dog was dry.', 'The dog was wet.', 1],
      ['untidy', 'The room was untidy.', 'The room was tidy.', 0],
      [{ bg: 'kitchen', items: [['cat', 50, 3, 46], ['dog', 98, 3, 60]] }, 'They were in the kitchen.', 'They weren’t in the kitchen.', 0],
      [{ bg: 'pool', items: [['sam/happy', 48, 4, 64], ['alice/happy', 104, 4, 62]] }, 'Were they at school? Yes, they were.', 'Were they at school? No, they weren’t.', 1],
    ],
    remember: [[['cow', 'goat', 'guests', 'sheep'], 2], [['bigger', 'gloves', 'faster', 'louder'], 1], [['bride', 'band', 'cake', 'donkey'], 3]],
    story: ['Grandma has got old photos.', 'The boy was wet.', 'His bedroom was untidy.', 'The cake was on the floor. He was naughty!', '“Hello! Oh no! My old photos!”', 'It wasn’t Sam. It was Dad!'], mix: [4, 2, 6, 3, 1, 5],
    fill: { bank: '*was, were, wasn’t, weren’t, was, Were', ask: 'Read and write.', text: ['I |was| at home yesterday.', 'Sam and Alice |were| at the park.', 'Was he sad? No, he |wasn’t|.', '|Were| you at school? Yes, I was.', 'Were they dry? No, they |weren’t|.', 'Was she kind? Yes, she |was|.'] },
    write: { lines: [['Yesterday I was', 'at home'], ['On Sunday I was', 'at the park'], ['I wasn’t', 'naughty']], draw: 'Me yesterday' },
  },
  15: {
    title: 'Sports day',
    words: [['race', U + '15/race.jpg'], ['children', 'children'], ['men', 'men'], ['women', 'women'], ['first', 'first'], ['third', 'third']],
    sounds: { ask: 'Say the word. Write ng or nk.', bank: 'ng, nk', gap: [['swi|ng', R + 'swing.svg'], ['si|nk', R + 'sink.svg'], ['ri|ng', 'ring'], ['ba|nk', W + 'bank.webp'], ['wi|ng', R + 'wing.svg']] },
    tick: [
      [{ bg: 'home', items: [['balloon', 40, 30, 60], ['balloon', 76, 36, 56], ['balloon', 112, 28, 60]] }, 'There were some balloons.', 'There weren’t any balloons.', 0],
      [{ bg: 'home', items: [['table', 76, 4, 50], ['cake', 58, 50, 30], ['cake', 94, 50, 30]] }, 'There was one cake.', 'There were two cakes.', 1],
      [{ bg: 'field', items: [['children', 76, 4, 74]] }, 'There were some children.', 'There weren’t any children.', 0],
      [{ bg: 'field', items: [['cat-walk', 104, 4, 36], ['dog-run', 44, 4, 44], ['second', 104, 48, 30], ['first', 44, 54, 30]] }, 'The dog is second.', 'The dog is first.', 1],
    ],
    remember: [[['fridge', 'floor', 'horse', 'rubbish'], 2], [['tidy', 'kind', 'dirty', 'wedding'], 3], [['slower', 'photo', 'smaller', 'quieter'], 1]],
    story: ['There were some cakes and some balloons.', 'But there weren’t any children.', 'There was a cat. There was a dog.', 'Robot was at the third door.', 'Surprise! There were some men, women and children.', 'Robot was very happy.'], mix: [5, 3, 1, 4, 6, 2],
    fill: { bank: '*second, third, fourth, some, any, children', ask: 'Read and write.', text: ['A is the first letter. B is the |second| letter.', 'C is the |third| letter.', 'D is the |fourth| letter.', 'One child, two |children|.', 'There were |some| balloons at the party.', 'There weren’t |any| robots at the race.'] },
    write: { lines: [['There were some', 'cakes and balloons'], ['There weren’t any', 'robots'], ['I was', 'very happy']], draw: 'A party or a race' },
  },
};
