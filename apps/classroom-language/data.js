// Classroom language: the phrases the children need in class, each with its own picture.
// say:  the phrase; words in [brackets] become gaps on the "First words" help level.
// who:  until the picture is drawn, these cast pictures stand in for it (bank/images/cast/, 'teacher' = the Who Am I? teacher).
// The drawn picture is images/<id>.jpg (square, white around); add its id to DRAWN once it is cut.
// Prompts for the pictures: docs/picture-prompts.html, "Classroom language".
const PHRASES = [
  { id: 'help',            say: 'Can you [help me], please?',        who: ['zoe', 'teacher'] },
  { id: 'toilet',          say: 'May I go [to the toilet], please?', who: ['omar'] },
  { id: 'not-finished',    say: "I'm [not finished].",               who: ['ben'] },
  { id: 'finished',        say: "I've [finished]!",                  who: ['alice'] },
  { id: 'pencil',          say: 'Can I have [a pencil], please?',    who: ['sam'] },
  { id: 'dont-understand', say: "I don't [understand].",             who: ['ruby'] },
  { id: 'say-again',       say: 'Can you [say it again], please?',   who: ['ben', 'teacher'] },
  { id: 'how-do-you-say',  say: 'How do you say … [in English]?',    who: ['omar', 'teacher'] },
  { id: 'late',            say: "Sorry [I'm late].",                 who: ['sam', 'teacher'] },
  { id: 'come-in',         say: 'May I [come in]?',                  who: ['alice'] },
  { id: 'water',           say: 'Can I drink [some water], please?', who: ['ruby'] },
  { id: 'my-turn',         say: "It's [my turn].",                   who: ['zoe', 'ben'] },
  { id: 'here-you-are',    say: 'Here [you are].',                   who: ['ruby', 'sam'] },
  { id: 'thank-you',       say: 'Thank [you].',                      who: ['sam', 'ruby'] },
];

// the pictures already in images/ (ids from PHRASES)
const DRAWN = [];
