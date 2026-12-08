// Unit 9 quiz questions (the quiz itself: shared/quiz.js). Made from the unit's own jobs and places
// (JOBS, PLACES, wrongJobs, wrongPlaces in index.html), so answers that could also be argued as true
// (a cashier in a shop …) are never offered next to the right one.

const bare = label => label.replace(/^an? /, '');            // 'a doctor' -> 'doctor'
const placeName = id => PLACES[id].replace(/^(in|on) /, '');  // 'in an airport' -> 'an airport'

// places whose pictures could be taken for each other: never offered as a wrong answer for the other
const PLACE_ALIKE = [['shop', 'supermarket'], ['office', 'bank'], ['factory', 'garage']];
const otherPlaces = p => Object.keys(PLACES).filter(o => o !== p && !PLACE_ALIKE.some(a => a.includes(o) && a.includes(p)));

const QUIZ_KINDS = {
  // a worker: What's the job?
  job() {
    const job = draw('quiz-job', JOBS);
    return { ask: 'What’s the job?', pics: [img('workers', job.id)],
      options: [job, ...shuffle(wrongJobs(job)).slice(0, 3)].map(j => ({ text: j.label })), answer: 0 };
  },
  // a job word: find the worker
  findJob() {
    const job = draw('quiz-job', JOBS);
    return { ask: `Find ${job.label.replace(/^an? /, 'the ')}!`,
      options: [job, ...shuffle(wrongJobs(job)).slice(0, 3)].map(j => ({ pic: img('workers', j.id), label: j.label })), answer: 0 };
  },
  // a worker: Where does the doctor work? He works in a ___.
  where() {
    const job = draw('quiz-job', JOBS);
    return { ask: `Where does the ${bare(job.label)} work?`, pics: [img('workers', job.id)],
      options: [job.place, ...shuffle(wrongPlaces(job)).slice(0, 3)].map(p => ({ text: PLACES[p] })), answer: 0 };
  },
  // a job word: find the place where they work
  findPlace() {
    const job = draw('quiz-job', JOBS);
    return { ask: `A ${bare(job.label)} works ___.`.replace(/^A ([aeiou])/i, 'An $1'),
      options: [job.place, ...shuffle(wrongPlaces(job)).slice(0, 3)].map(p => ({ pic: img('places', p), label: PLACES[p] })), answer: 0 };
  },
  // a place: What's this?
  place() {
    const p = draw('quiz-place', Object.keys(PLACES));
    const others = shuffle(otherPlaces(p)).slice(0, 3);
    return { ask: 'What’s this?', pics: [img('places', p)],
      options: [p, ...others].map(o => ({ text: `It’s ${placeName(o)}.` })), answer: 0 };
  },
  // a place: Is it a …? Yes, it is. / No, it isn't.
  isIt() {
    const p = draw('quiz-place', Object.keys(PLACES));
    const yes = Math.random() < 0.5, said = yes ? p : pickAny(otherPlaces(p));
    return { ask: `Is it ${placeName(said)}?`, pics: [img('places', p)],
      options: [{ text: 'Yes, it is.' }, { text: 'No, it isn’t.' }], answer: yes ? 0 : 1, fixed: true };
  },
};
const pickAny = list => list[Math.floor(Math.random() * list.length)];

// 10 questions: the kinds take turns in a new order each round, so every kind comes up
function makeQuiz() {
  const out = [];
  let kinds = [];
  for (let guard = 0; out.length < QUIZ_LENGTH && guard < 60; guard++) {
    if (!kinds.length) kinds = shuffle(Object.keys(QUIZ_KINDS));
    const q = QUIZ_KINDS[kinds.pop()]();
    if (q && !out.some(o => o.ask === q.ask)) out.push(q);
  }
  return out;
}
