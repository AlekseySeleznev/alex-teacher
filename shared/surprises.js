// Little surprises: now and then something small and funny happens on the paper behind the lesson —
// a robin flaps across the top, a butterfly flutters by, a paper plane glides, a balloon floats up, the cat
// strolls along the bottom, the dog hops past or peeks up, Sam or Alice leans in, or a snail sets off on a
// very slow trip along the bottom (it takes a minute and a half: who spots it first?).
// They live in a layer BEHIND the app (#app and #copy-panel sit above it), so they never cover text,
// pictures or buttons: they only show on the bare paper and through the cast's transparent edges.
//
// The app calls surpriseMaybe() at calm moments (a right answer, a new pair); a surprise comes at most
// once every few minutes, by chance, never the same kind twice in a row.
// Teacher: S shows the next surprise in turn (to see them all), Shift+S switches them on and off (remembered).
// Off under prefers-reduced-motion. Needs shared/picture-book.css (the .surprise-pic styles).
// Pictures: bank/images/cast/ and bank/images/surprises/ (transparent PNGs; sheet "Surprises" in
// docs/picture-prompts.html). New kinds: add a function to SURPRISE_KINDS that puts its element in the
// layer and returns how long it runs (0 when it does not fit the screen).

const SURPRISE_KEY = 'surprises_on';
const SURPRISE_GAP = 150 * 1000;      // at least this long between two surprises
const SURPRISE_CHANCE = 0.35;         // the chance at a calm moment once the gap has passed
const SURPRISE_ROOT = (document.currentScript?.src || '').replace(/shared\/surprises\.js.*$/, '');
const CAST_DIR = SURPRISE_ROOT + 'bank/images/cast/', SURPRISE_DIR = SURPRISE_ROOT + 'bank/images/surprises/';

let surpriseLast = Date.now() - SURPRISE_GAP / 2, surpriseKindLast = null;
const surprisesOn = () => { try { return localStorage.getItem(SURPRISE_KEY) !== 'off'; } catch (e) { return true; } };
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const pickSome = list => list[Math.floor(Math.random() * list.length)];

function surpriseLayer() {
  let layer = document.getElementById('surprises');
  if (!layer) {
    layer = document.createElement('div');
    layer.id = 'surprises';
    layer.setAttribute('aria-hidden', 'true');
    document.body.prepend(layer);
  }
  return layer;
}
// a picture in the layer; faces: which way the drawing looks, go: which way it should look.
// Two pictures are the two frames of a flip-book (wings up, wings down) and take turns.
function surprisePic(srcs, faces, go, cls) {
  const wrap = document.createElement('div');
  wrap.className = `surprise-pic ${cls} ${srcs.length > 1 ? 'flap' : ''}`;
  wrap.innerHTML = srcs.map(src => `<img src="${src}" alt="" class="${faces === go ? '' : 'flip'}">`).join('');
  surpriseLayer().append(wrap);
  return wrap;
}
const cast = name => CAST_DIR + name + '.png', drawn = name => SURPRISE_DIR + name + '.png';
const leftOrRight = () => (Math.random() < 0.5 ? 'left' : 'right');
const between = (lo, hi) => lo + Math.random() * (hi - lo);
// something the children can see at a point: a picture, a button, or a box with a fill or an outline
// (the app's invisible layout boxes do not count)
function seenAt(x, y) {
  return document.elementsFromPoint(x, y).some(el => {
    if (el.closest('#surprises') || el === document.body || el === document.documentElement) return false;
    if (el.tagName === 'IMG' || el.tagName === 'BUTTON') return true;
    const st = getComputedStyle(el);
    return !/^(transparent|rgba\(0, 0, 0, 0\))$/.test(st.backgroundColor) || parseFloat(st.borderTopWidth) > 0;
  });
}
// is a side of the screen free of the app's own people (speakers, students), so a lean does not overlap them?
const sideIsFree = side => [0.35, 0.55, 0.75].every(f => !seenAt(innerWidth * (side === 'left' ? 0.06 : 0.94), innerHeight * f));
// is the bottom of the page free at x (in vw), so a pet peeking up there is not hidden behind the app?
const spotIsFree = x => [x + 2, x + 6, x + 10].every(vx => [0.82, 0.92].every(f => !seenAt(innerWidth * vx / 100, innerHeight * f)));

const PETS = { cat: 'left', dog: 'right' };      // the way each sitting pet picture looks
const SURPRISE_KINDS = {
  // a robin flaps across the top in gentle waves
  bird() {
    const go = leftOrRight();
    surprisePic([drawn('bird-1'), drawn('bird-2')], 'right', go, `fly ${go}`).style.top = between(2, 14) + 'vh';
    return 6000;
  },
  // a butterfly flutters across the upper half, up and down
  butterfly() {
    const go = leftOrRight();
    surprisePic([drawn('butterfly-1'), drawn('butterfly-2')], 'right', go, `flutter ${go}`).style.top = between(8, 36) + 'vh';
    return 9000;
  },
  // a paper plane glides down across the page
  plane() {
    const go = leftOrRight();
    surprisePic([drawn('plane')], 'right', go, `glide ${go}`).style.top = between(4, 20) + 'vh';
    return 5000;
  },
  // a balloon floats up from the bottom and sways
  balloon() {
    surprisePic([drawn('balloon')], 'right', 'right', 'float').style.left = between(8, 84) + 'vw';
    return 8000;
  },
  // the cat strolls along the bottom
  stroll() {
    const go = leftOrRight();
    surprisePic([drawn('cat-walk')], 'right', go, `walk ${go}`);
    return 10000;
  },
  // the dog hops across the bottom
  hop() {
    const go = leftOrRight();
    surprisePic([cast('dog')], PETS.dog, go, `hop ${go}`);
    return 7000;
  },
  // a sitting pet pops up from the bottom edge, looks around and sinks again
  peek() {
    const pet = pickSome(Object.keys(PETS));
    const spots = [8, 22, 36, 50, 64, 78].filter(x => spotIsFree(x));
    if (!spots.length) return 0;
    surprisePic([cast(pet)], PETS[pet], leftOrRight(), 'peek').style.left = pickSome(spots) + 'vw';
    return 4200;
  },
  // Sam (from the left) or Alice (from the right) leans in from the edge, sways, and goes
  lean() {
    const sides = ['left', 'right'].filter(sideIsFree);
    if (!sides.length) return 0;
    const side = pickSome(sides), looks = side === 'left' ? 'right' : 'left';
    surprisePic([cast(side === 'left' ? 'sam' : 'alice')], looks, looks, `lean ${side}`);
    return 4200;
  },
  // a snail crawls all the way along the bottom, through the next screens too
  snail() {
    surprisePic([drawn('snail')], 'right', 'right', 'crawl');
    return 90000;
  },
};

function showSurprise(kind) {
  if (reducedMotion() || document.querySelector('#surprises .surprise-pic')) return false;
  // a kind that does not fit this screen (no room) returns 0, and the next one is tried
  const kinds = kind ? [kind] : Object.keys(SURPRISE_KINDS).filter(k => k !== surpriseKindLast).sort(() => Math.random() - 0.5);
  let ms = 0;
  for (kind of kinds) if ((ms = SURPRISE_KINDS[kind]())) break;
  if (!ms) return false;
  surpriseLast = Date.now(); surpriseKindLast = kind;
  const mine = [...surpriseLayer().children];
  setTimeout(() => mine.forEach(el => el.remove()), ms);
  return true;
}

// called by the app at calm moments
function surpriseMaybe() {
  if (!surprisesOn() || Date.now() - surpriseLast < SURPRISE_GAP || Math.random() > SURPRISE_CHANCE) return;
  setTimeout(showSurprise, 900);        // after the right answer's own stamp
}

// The teacher's keys (by the key's place, so they work with a Thai or Russian keyboard layout too):
// S shows the next surprise in turn, so all of them can be seen one by one; Shift+S switches the
// surprises at calm moments on and off. A short note at the bottom says which.
const SURPRISE_NAMES = { bird: 'Robin', butterfly: 'Butterfly', plane: 'Paper plane', balloon: 'Balloon',
  stroll: 'Cat walks', hop: 'Dog hops', peek: 'Pet peeks up', lean: 'Sam or Alice leans in', snail: 'Snail' };
let surpriseTurn = 0;
function nextSurprise() {
  const kinds = Object.keys(SURPRISE_KINDS), kind = kinds[surpriseTurn % kinds.length];
  surpriseTurn++;
  surpriseLayer().replaceChildren();
  const shown = !reducedMotion() && showSurprise(kind);
  surpriseNote(`${surpriseTurn % kinds.length || kinds.length} of ${kinds.length} · ${SURPRISE_NAMES[kind] || kind}${shown ? '' : ' · no room on this screen'}`);
}
function surpriseNote(text) {
  document.querySelectorAll('.surprise-note').forEach(n => n.remove());
  const note = document.createElement('div');
  note.className = 'surprise-note';
  note.textContent = text;
  document.body.append(note);
  setTimeout(() => note.remove(), 2200);
}
document.addEventListener('keydown', e => {
  if (e.code !== 'KeyS' || e.repeat) return;
  if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('input, textarea')) return;
  e.preventDefault();
  if (!e.shiftKey) { nextSurprise(); return; }
  const on = !surprisesOn();
  try { localStorage.setItem(SURPRISE_KEY, on ? 'on' : 'off'); } catch (err) {}
  if (!on) surpriseLayer().replaceChildren();
  surpriseNote(on ? 'Surprises on' : 'Surprises off');
});
