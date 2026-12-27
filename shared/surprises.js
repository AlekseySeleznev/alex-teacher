// Little surprises: now and then something small and funny happens on the paper behind the lesson —
// a robin (or three) flaps across the top, a butterfly flutters by, a paper plane glides or loops the loop,
// a balloon or a bunch of them floats up, the cat strolls along the bottom, the dog or the rabbit hops past,
// a pet or one of Sam's friends pops up from the bottom edge, Sam or Alice leans in, snowflakes drift down,
// soap bubbles wobble up, a bee buzzes by, a leaf tumbles in the wind, a little cloud drifts along the top,
// a frog hops, a kite rises, three ducklings waddle past, the dog chases the cat, or a snail sets off on a very slow trip along the bottom (it takes a minute and a
// half: who spots it first?).
// They live in a layer BEHIND the app (#app and #copy-panel sit above it), so they never cover text,
// pictures or buttons: they only show on the bare paper and through the cast's transparent edges.
//
// The app calls surpriseMaybe() at calm moments (a right answer, a new pair); a surprise comes at most
// once every few minutes, by chance, never the same kind twice in a row.
// Teacher: S shows the next surprise in turn (to see them all), Shift+S switches them on and off (remembered).
// Off under prefers-reduced-motion. Styles: shared/surprises.css, loaded from here.
// Grade 1 apps: <script src="…/surprises.js" data-cast="grade-1" data-key="KeyF"> — Leo, Mia and the grade 1
// friends instead of Sam's, and F instead of S (S is "listen" there). The app's own boxes need z-index 1.
// Grade 1 (also any app opened with ?grade=1) shows only its own pictures, never a grade 2 one: SURPRISE_G1_PICS.
// Pictures: bank/images/cast/ and bank/images/surprises/ (transparent PNGs; sheet "Surprises" in
// docs/picture-prompts.html). New kinds: add a function to SURPRISE_KINDS that puts its element in the
// layer and returns how long it runs (0 when it does not fit the screen), and a sound of the same name to ALWAYS in
// shared/ui-sounds.js. Every surprise has its own soft sound; it waits until nobody speaks.

const SURPRISE_KEY = 'surprises_on';
const SURPRISE_GAP = 90 * 1000;       // at least this long between two surprises
const SURPRISE_CHANCE = 0.5;          // the chance at a calm moment once the gap has passed
const SURPRISE_ROOT = (document.currentScript?.src || '').replace(/shared\/surprises\.js.*$/, '');
const CAST_DIR = SURPRISE_ROOT + 'bank/images/cast/', SURPRISE_DIR = SURPRISE_ROOT + 'bank/images/surprises/';
const SURPRISE_SCRIPT = document.currentScript?.dataset || {};
const SURPRISE_GRADE_1 = SURPRISE_SCRIPT.cast === 'grade-1' || new URLSearchParams(location.search).get('grade') === '1';
const SURPRISE_G1 = SURPRISE_ROOT + 'bank/grade-1/images/';
// pictures the grade 1 words already have; the others are in bank/grade-1/images/surprises/
const SURPRISE_G1_PICS = { 'cat-walk': 'animals/cat.png', frog: 'animals/frog.webp', kite: 'things/kite.webp' };
const surpriseSrc = name => SURPRISE_GRADE_1 ? SURPRISE_G1 + (SURPRISE_G1_PICS[name] || `surprises/${name}.webp`) : SURPRISE_DIR + name + '.png';
const SURPRISE_KEY_CODE = SURPRISE_SCRIPT.key || 'KeyS';
if (!document.querySelector('link[href$="shared/surprises.css"]')) {
  document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: SURPRISE_ROOT + 'shared/surprises.css' }));
}

let surpriseLast = Date.now() - SURPRISE_GAP / 2, surpriseKindLast = null, surprisePet = null;
// kinds that come first half of the time (shared/season.js: snow, a sleigh … in December)
const SURPRISE_FAVOURITES = [];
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
const cast = name => CAST_DIR + name + '.png', drawn = surpriseSrc;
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

// everyone who can pop up from the bottom edge, and the way their picture looks
const PEEKERS = SURPRISE_GRADE_1
  ? { cat: [SURPRISE_G1 + 'animals/cat.png', 'right'], dog: [SURPRISE_G1 + 'animals/dog.png', 'right'],
    monkey: [SURPRISE_G1 + 'animals/monkey.webp', 'front'], rabbit: [SURPRISE_G1 + 'animals/rabbit.png', 'right'] }
  : { cat: [cast('cat'), 'left'], dog: [cast('dog'), 'right'],
  hamster: [SURPRISE_ROOT + 'bank/images/pets/hamster.png', 'front'], rabbit: [SURPRISE_ROOT + 'bank/images/pets/rabbit.png', 'right'] };
// Sam's friends who can rise from the bottom, say hello and sink again (all of them look at the class)
const SURPRISE_FRIENDS = SURPRISE_GRADE_1
  ? ['people/leo', 'people/mia', 'friends/girl-long-curly-brown', 'friends/boy-short-curly-blond', 'friends/girl-short-straight-brown',
     'friends/girl-long-straight-brown', 'friends/girl-long-straight-blond', 'friends/boy-short-straight-blond'].map(n => SURPRISE_G1 + n + '.png')
  : ['sam', 'alice', 'ben', 'ruby', 'zoe', 'omar'].map(cast);
// who leans in from the left and from the right
const SURPRISE_LEANERS = SURPRISE_GRADE_1 ? { left: SURPRISE_G1 + 'people/leo.png', right: SURPRISE_G1 + 'people/mia.png' } : { left: cast('sam'), right: cast('alice') };
const BALLOON_HUES = [0, 130, 200, 300];        // red, green, blue, pink: hue turns of the one red balloon

// many small things (snowflakes, bubbles) in one box over the whole page
function surpriseMany(cls, n, make) {
  const box = document.createElement('div');
  box.className = `surprise-pic many ${cls}`;
  for (let k = 0; k < n; k++) box.append(make(k));
  surpriseLayer().append(box);
  return box;
}
const dot = (cls, style) => Object.assign(document.createElement('i'), { className: cls, style });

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
    surprisePic([PEEKERS.dog[0]], PEEKERS.dog[1], go, `hop ${go}`);
    return 7000;
  },
  // a sitting pet pops up from the bottom edge, looks around and sinks again
  peek() {
    surprisePet = pickSome(Object.keys(PEEKERS));       // a cat mews, a dog says woof
    const [src, faces] = PEEKERS[surprisePet];
    const spots = [8, 22, 36, 50, 64, 78].filter(x => spotIsFree(x));
    if (!spots.length) return 0;
    surprisePic([src], faces, faces === 'front' ? 'front' : leftOrRight(), 'peek').style.left = pickSome(spots) + 'vw';
    return 4200;
  },
  // the rabbit hops across the bottom, a little faster than the dog
  bunny() {
    const go = leftOrRight();
    surprisePic([PEEKERS.rabbit[0]], 'right', go, `hop bunny ${go}`);
    return 6000;
  },
  // one of Sam's friends rises from the bottom edge, waves hello with a little sway and sinks again
  friend() {
    const spots = [6, 20, 34, 48, 62, 76].filter(x => spotIsFree(x));
    if (!spots.length) return 0;
    const who = pickSome(SURPRISE_FRIENDS);
    surprisePic([who], 'front', 'front', 'rise').style.left = pickSome(spots) + 'vw';
    return 4600;
  },
  // three robins fly across together, one after another
  flock() {
    const go = leftOrRight(), top = between(3, 12);
    [0, 1, 2].forEach(k => {
      const bird = surprisePic([drawn('bird-1'), drawn('bird-2')], 'right', go, `fly ${go}`);
      Object.assign(bird.style, { top: top + [0, 5, -3][k] + 'vh', height: [9, 7.5, 8][k] + 'vh', animationDelay: k * .5 + 's', animationFillMode: 'both' });
    });
    return 7200;
  },
  // a bunch of balloons in different colours floats up together
  balloons() {
    const x = between(10, 70);
    [...BALLOON_HUES].sort(() => Math.random() - 0.5).slice(0, 3).forEach((hue, k) => {
      const b = surprisePic([drawn('balloon')], 'right', 'right', 'float');
      Object.assign(b.style, { left: x + k * 5 + 'vw', height: [20, 17, 22][k] + 'vh', animationDelay: k * .35 + 's', animationFillMode: 'both', filter: `hue-rotate(${hue}deg)` });
    });
    return 9000;
  },
  // the paper plane loops the loop across the top half (always left to right: going the other way
  // it would fly upside down)
  loop() {
    const w = innerWidth, h = innerHeight, y = h * between(.21, .27), r = h * .09, mid = w * between(.4, .6);
    const path = `M ${-w * .12} ${y} L ${mid} ${y} A ${r} ${r} 0 1 1 ${mid + 1} ${y} L ${w * 1.12} ${y + h * .12}`;
    surprisePic([drawn('plane')], 'right', 'right', 'loop').style.offsetPath = `path('${path}')`;
    return 6000;
  },
  // a bumblebee buzzes across in little loops
  bee() {
    const go = leftOrRight();
    surprisePic([drawn('bee-1'), drawn('bee-2')], 'right', go, `buzz ${go}`).style.top = between(8, 40) + 'vh';
    return 8000;
  },
  // a leaf is blown across the page, tumbling (Unit 10: windy)
  leaf() {
    const go = leftOrRight();
    surprisePic([drawn('leaf')], 'right', go, `tumble ${go}`).style.top = between(4, 22) + 'vh';
    return 6500;
  },
  // a sleepy little cloud drifts slowly along the top
  cloud() {
    const go = leftOrRight();
    surprisePic([drawn('cloud')], 'right', go, `drift ${go}`).style.top = between(1, 8) + 'vh';
    return 20000;
  },
  // a frog hops along the bottom in big jumps, with a rest between them
  frog() {
    const go = leftOrRight();
    surprisePic([drawn('frog')], 'right', go, `leap ${go}`);
    return 8000;
  },
  // a kite rises from the bottom corner, dances in the wind and flies off at the top
  kite() {
    const go = leftOrRight();
    surprisePic([drawn('kite')], 'right', go, `kite ${go}`);
    return 9000;
  },
  // three ducklings waddle along the bottom in a line
  ducklings() {
    const go = leftOrRight();
    [0, 1, 2].forEach(k => Object.assign(surprisePic([drawn('duckling')], 'right', go, `waddle ${go}`).style,
      { height: [12, 10, 10][k] + 'vh', animationDelay: k * .9 + 's', animationFillMode: 'both' }));
    return 11000;
  },
  // the cat runs across the bottom, and the dog runs after it
  chase() {
    const go = leftOrRight();
    surprisePic([drawn('cat-walk')], 'right', go, `run ${go}`);
    Object.assign(surprisePic([drawn('dog-run')], 'right', go, `run dog ${go}`).style, { animationDelay: '.5s', animationFillMode: 'both' });
    return 5800;
  },
  // a few snowflakes drift down over the page (Unit 10 weather)
  snow() {
    surpriseMany('snow', 26, () => dot('flake', `left:${between(0, 100)}vw; --s:${between(1.3, 2.6)}vh; --dx:${between(-6, 6)}vw;
      animation-duration:${between(6, 9)}s; animation-delay:${between(0, 2.5)}s`));
    return 11500;
  },
  // soap bubbles wobble up from the bottom
  bubbles() {
    const x = between(10, 80);
    surpriseMany('bubbles', 12, () => dot('bubble', `left:${x + between(-8, 8)}vw; --s:${between(3, 7)}vh; --dx:${between(-5, 5)}vw;
      animation-duration:${between(5, 7.5)}s; animation-delay:${between(0, 2)}s`));
    return 9500;
  },
  // Sam (from the left) or Alice (from the right) leans in from the edge, sways, and goes
  lean() {
    const sides = ['left', 'right'].filter(sideIsFree);
    if (!sides.length) return 0;
    const side = pickSome(sides), looks = side === 'left' ? 'right' : 'left';
    surprisePic([SURPRISE_LEANERS[side]], looks, looks, `lean ${side}`);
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
  let kinds = kind ? [kind] : Object.keys(SURPRISE_KINDS).filter(k => k !== surpriseKindLast).sort(() => Math.random() - 0.5);
  if (!kind && Math.random() < 0.5) kinds = [...kinds.filter(k => SURPRISE_FAVOURITES.includes(k)), ...kinds.filter(k => !SURPRISE_FAVOURITES.includes(k))];
  let ms = 0;
  for (kind of kinds) if ((ms = SURPRISE_KINDS[kind]())) break;
  if (!ms) return false;
  surpriseLast = Date.now(); surpriseKindLast = kind;
  window.uiSound?.visitor(kind === 'peek' && surprisePet ? surprisePet : kind);        // its own soft sound, only while nobody speaks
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
const SURPRISE_NAMES = { bird: SURPRISE_GRADE_1 ? 'Bird' : 'Robin', butterfly: 'Butterfly', plane: 'Paper plane', balloon: 'Balloon',
  stroll: 'Cat walks', hop: 'Dog hops', peek: 'Pet peeks up', lean: SURPRISE_GRADE_1 ? 'Leo or Mia leans in' : 'Sam or Alice leans in', snail: 'Snail',
  bunny: 'Rabbit hops', friend: 'A friend says hello', flock: SURPRISE_GRADE_1 ? 'Three birds' : 'Three robins', balloons: 'Bunch of balloons',
  loop: 'Plane loops the loop', snow: 'Snowflakes', bubbles: 'Soap bubbles', bee: 'Bumblebee', leaf: 'Leaf in the wind',
  cloud: 'Little cloud', frog: 'Frog hops', kite: 'Kite', ducklings: 'Ducklings', chase: 'Dog chases the cat' };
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
  if (e.code !== SURPRISE_KEY_CODE || e.repeat) return;
  if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('input, textarea')) return;
  e.preventDefault();
  if (!e.shiftKey) { nextSurprise(); return; }
  const on = !surprisesOn();
  try { localStorage.setItem(SURPRISE_KEY, on ? 'on' : 'off'); } catch (err) {}
  if (!on) { surpriseLayer().replaceChildren(); window.uiSound?.visitor(); }
  surpriseNote(on ? 'Surprises on' : 'Surprises off');
});
