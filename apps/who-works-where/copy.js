// Copy the dialogues: while the pairs talk, the rest of the class copies short dialogues into their
// notebooks from the sheet on the left of the pair screens (the panel: ../../shared/copy-panel.js).
// Three dialogues per class, day and talk, made from the templates below.
// Uses index.html (FAMILY, JOBS, PLACES, img, shuffle, cap) and free.js (talkId, DAYS, INVITES, ASK_WHO).

const COPY_KEY = c => (talkId === 'free' ? 'whoworks_copy_free_' : 'whoworks_copy_') + c.replace('/', '_');

const pickOne = list => list[Math.floor(Math.random() * list.length)];
const srcOf = card => img(card.group, card.id);
const card = (group, id, mark) => (mark ? { group, id, mark } : { group, id });
const his = g => (g === 'he' ? 'his' : 'her');

// a relative and a job, never two of the same in one set
function relativeAndJob(used) {
  const person = pickOne(FAMILY.filter(f => !used.includes(f.id)));
  const job = pickOne(JOBS.filter(j => !used.includes(j.id)));
  used.push(person.id, job.id);
  return [person, job, person.g, cap(person.g)];
}

const JOB_TEMPLATES = [
  function whoAndWhere(used) {
    const [p, j, he, He] = relativeAndJob(used);
    return { cards: [card('family', p.id), card('items', j.id), card('places', j.place)], lines: [
      A(`Who is ${he}?`), B(`${He}’s my ${p.id}.`), A(`What’s ${his(he)} job?`),
      B(`${He}’s ${j.label}.`), A(`Where does ${he} work?`), B(`${He} works ${PLACES[j.place]}.`)] };
  },
  function doesNo(used) {
    const [p, j, he, He] = relativeAndJob(used);
    const wrong = pickOne(JOBS.filter(o => o.place !== j.place && !(ALSO_PLAUSIBLE_PLACES[j.id] || []).includes(o.place))).place;
    return { cards: [card('family', p.id), card('places', wrong, 'no'), card('places', j.place, 'yes')], lines: [
      A(`Does your ${p.id} work ${PLACES[wrong]}?`), B(`No, ${he} doesn’t.`), A(`Where does ${he} work?`),
      B(`${He} works ${PLACES[j.place]}.`), A(`What’s ${his(he)} job?`), B(`${He}’s ${j.label}.`)] };
  },
  function doesYes(used) {
    const [p, j, he, He] = relativeAndJob(used);
    return { cards: [card('family', p.id), card('places', j.place, 'yes'), card('workers', j.id)], lines: [
      A(`Who is ${he}?`), B(`${He}’s my ${p.id}.`), A(`Does ${he} work ${PLACES[j.place]}?`),
      B(`Yes, ${he} does.`), A(`What’s ${his(he)} job?`), B(`${He}’s ${j.label}.`)] };
  },
];

const FREE_TEMPLATES = [
  function invite() {
    const day = pickOne(DAYS), act = pickOne(Object.keys(INVITES)), who = pickOne(ASK_WHO);
    return { cards: [card('activities', act), card('family', who)], lines: [
      A(`Are you free on ${day}?`), B('Yes, that’s fine.'), A(`We can ${INVITES[act]}.`),
      B(`Great. I’ll ask my ${who}.`)] };
  },
  function notToday() {
    const busy = pickOne(Object.keys(BUSY)), act = pickOne(Object.keys(INVITES));
    const day = pickOne(DAYS.filter(d => d !== todayName()));
    return { cards: [card('activities', busy, 'no'), card('activities', act, 'yes')], lines: [
      A('Are you free after school today?'), B('Sorry. I’m not free today.'), A(`How about on ${day}?`),
      B('Yes, that’s fine.'), A(`We can ${INVITES[act]}.`), B('Great!')] };
  },
  function twoDays() {
    const [d1, d2] = shuffle(DAYS).slice(0, 2).sort((a, b) => DAYS.indexOf(a) - DAYS.indexOf(b));
    const busy = pickOne(Object.keys(BUSY)), act = pickOne(Object.keys(INVITES));
    return { cards: [card('activities', busy, 'no'), card('activities', act, 'yes')], lines: [
      A(`Are you free on ${d1}?`), B(`Sorry. I’m not free on ${d1}.`), A(`How about on ${d2}?`),
      B('Yes, that’s fine.'), A(`We can ${INVITES[act]}.`), B('Great!')] };
  },
];

// three dialogues, each from a different template
function makeCopySet() {
  const used = [];
  return shuffle(talkId === 'free' ? FREE_TEMPLATES : JOB_TEMPLATES).map(t => t(used));
}
