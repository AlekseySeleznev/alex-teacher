// The sounds of all apps: short, soft and all in one key, made here by the browser (no sound files, no licence).
// Three sets: wood, strings and paper, bells and bubbles. One set plays all day in every app, the next day another one (see THE SET
// OF THE DAY). All three can be heard on docs/sound-choice.html; ?sounds=wood, string or bell in an app's address tries one out.
//
// One moment = one sound, so that the children learn what it means:
//   uiSound.button()   a press on a button (it comes by itself, see the end of this file)
//   uiSound.next()     a new card or a new question     uiSound.step()     one small step: a letter, a tile
//   uiSound.open()     a picture or a surprise opens    uiSound.listen()   just before the voice speaks
//   uiSound.right()    a right answer                   uiSound.again()    not yet: try again
//   uiSound.star()     a star, a point, three in a row  uiSound.end()      the end of a round
//   uiSound.roll()     numbers fly by                   uiSound.student()  … and one student is chosen
//   uiSound.count()    3, 2, 1 …                        uiSound.show()     … Show!
//   uiSound.second()   one of the last seconds          uiSound.time()     time is up
//   uiSound.note(hz, wait)   one calm note (pairs come up one by one)
//   uiSound.visitor('frog')  the small visitors of shared/surprises.js, each with its own sound: soft, and only while nobody speaks;
//                            visitor() sends the last one away
// shared/cheer.js plays right(), star() and end() itself: an app that calls cheer() adds no sound of its own.
// uiSound.setOf(date) says which set a day has; uiSound.use('bell') keeps one set on this page, use() goes back to the day's.
// uiSound.quiet(true) switches the sounds off on this page, for an app with its own sound button. Grade 1 has the 🔔 button
// (id="sound-toggle"); that choice is remembered.
(() => {
  const RATE = 44100;
  const NOTE = name => 440 * 2 ** ((({ C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 })[name[0]] - 9) / 12 + Number(name[1]) - 4);
  const hz = f => (typeof f === 'string' ? NOTE(f) : f);
  const blank = seconds => new Float32Array(Math.ceil(seconds * RATE));
  // chance that comes out the same every time, so that a sound never changes by itself
  const dice = seed => () => (seed = seed * 16807 % 2147483647) / 2147483647;

  // ── HOW A SOUND IS DRAWN, sample by sample ───────────────────
  // something struck: each part is [times the note, loudness, seconds until it has gone]
  function struck(out, at, freq, vol, parts, attack = 0.0015) {
    const from = Math.round(at * RATE);
    for (const [times, loud, gone] of parts) {
      const f = hz(freq) * times;
      if (f > 15000) continue;
      const w = 2 * Math.PI * f / RATE, r = Math.exp(-6.91 / (gone * RATE)), n = Math.min(out.length - from, Math.ceil(gone * 1.25 * RATE));
      const a = 2 * r * Math.cos(w), b = r * r;
      let y1 = 0, y2 = -Math.sin(w) / r;                       // one sine that dies away
      for (let i = 1; i < n; i++) {
        const y = a * y1 - b * y2;
        y2 = y1; y1 = y;
        out[from + i] += vol * loud * y * (1 - Math.exp(-i / (attack * RATE)));
      }
    }
  }
  // noise through a band that may move: paper, a hand clap, the knock of a stick
  function noise(out, at, dur, band, vol, { to = band, q = 1, shape = gone(6), seed = 7, rough = 0 } = {}) {
    const from = Math.round(at * RATE), n = Math.min(out.length - from, Math.ceil(dur * RATE)), rnd = dice(seed);
    const bandAt = typeof band === 'function' ? band : t => band * (to / band) ** t;
    let low = 0, mid = 0, crackle = 1, round1 = 0, round2 = 0;
    for (let i = 0; i < n; i++) {
      const t = i / n, g = 2 * Math.sin(Math.PI * Math.min(bandAt(t), 7000) / RATE);
      if (rough && i % 90 === 0) crackle = 1 - rough * rnd();
      const high = (rnd() * 2 - 1) - low - mid / q;
      mid += g * high; low += g * mid;
      round1 += g * 0.7 * (mid - round1); round2 += g * 0.7 * (round1 - round2);   // takes the hiss off the top
      out[from + i] += vol * 1.8 * round2 * shape(t) * crackle;
    }
  }
  const gone = speed => t => Math.min(1, t * 40) * Math.exp(-speed * t);     // starts at once, dies away
  // a tone that slides through the points of a list [part of the time, Hz]: bubbles, birds, frogs
  function slide(out, at, dur, points, vol, { shape = t => Math.sin(Math.PI * t) ** 0.8, over = [1] } = {}) {
    const from = Math.round(at * RATE), n = Math.min(out.length - from, Math.ceil(dur * RATE));
    let turn = 0, k = 0;
    for (let i = 0; i < n; i++) {
      const t = i / n;
      while (k < points.length - 2 && t > points[k + 1][0]) k++;
      const [t0, f0] = points[k], [t1, f1] = points[k + 1];
      turn += 2 * Math.PI * f0 * (f1 / f0) ** Math.min(1, (t - t0) / (t1 - t0)) / RATE;
      let y = 0;
      over.forEach((loud, h) => { y += loud * Math.sin(turn * (h + 1)); });
      out[from + i] += vol * y * shape(t) * Math.min(1, i / 90, (n - i) / 90);
    }
  }

  // ── THE INSTRUMENTS ──────────────────────────────────────────
  // a wooden bar with a soft stick (marimba)
  function bar(out, at, freq, vol = 1, ring = 1) {
    const long = 0.75 * ring * (523 / hz(freq)) ** 0.5;
    struck(out, at, freq, vol, [[1, 1, long], [3.98, 0.2, long * 0.3], [9.6, 0.05, long * 0.12]]);
    noise(out, at, 0.012, 900, vol * 0.5, { q: 0.8, seed: 11 });
  }
  // a tap on a small block of wood
  function tap(out, at, freq, vol = 1) {
    struck(out, at, freq, vol, [[1, 1, 0.09], [2.42, 0.35, 0.045], [4.1, 0.1, 0.02]], 0.0007);
    noise(out, at, 0.008, 1600, vol * 0.5, { q: 0.8, seed: 5 });
  }
  // a nylon string (ukulele): a pluck runs round a loop and loses its high notes first
  function string(out, at, freq, vol = 1, ring = 0.8) {
    const f = hz(freq), delay = RATE / f - 0.5, N = Math.floor(delay - 0.1), part = delay - N, c = (1 - part) / (1 + part);
    const from = Math.round(at * RATE), line = new Float32Array(N), keep = 10 ** (-3 / (f * ring));
    const place = Math.max(2, Math.round(N * 0.22));                          // where the finger plucks
    let s = 0, s2 = 0;
    for (let round = 0; round < 2; round++) for (let i = 0; i < N; i++) {     // a soft fingertip, not a nail
      s += 0.42 * ((i < place ? 1 : -place / (N - place)) - s); s2 += 0.42 * (s - s2);
      line[i] = s2;
    }
    let last = 0, in1 = 0, out1 = 0;
    const n = Math.min(out.length - from, Math.ceil(ring * 1.3 * RATE));
    for (let i = 0, k = 0; i < n; i++, k = (k + 1) % N) {
      const x = line[k], y = keep * (x + last) / 2;
      last = x;
      out1 = c * y + in1 - c * out1; in1 = y;
      line[k] = out1;
      out[from + i] += vol * 0.75 * x * Math.min(1, i / 40);
    }
    struck(out, at, 215, vol * 0.12, [[1, 1, 0.07], [1.9, 0.5, 0.05]]);       // the small wooden body
  }
  const strum = (out, at, notes, vol = 1, gap = 0.024, ring = 0.8) => notes.forEach((f, i) => string(out, at + i * gap, f, vol * (0.75 + 0.25 * i / notes.length), ring));
  // a small bell (music box)
  function bell(out, at, freq, vol = 1, ring = 1) {
    const long = 0.9 * ring * (1047 / hz(freq)) ** 0.4;
    struck(out, at, freq, vol, [[1, 0.75, long], [1.0016, 0.25, long], [2, 0.1, long * 0.6], [2.756, 0.1, long * 0.35], [5.4, 0.035, long * 0.12]], 0.002);
  }
  // paper: a page that turns, a fingertip or a playing card
  const paper = (out, at, dur, vol = 1) => noise(out, at, dur, 1300, vol, { to: 3400, q: 0.9, rough: 0.7, seed: 21, shape: t => Math.sin(Math.PI * t ** 0.7) ** 1.6 });
  const flick = (out, at, vol, band = 2300, seed = 31) => noise(out, at, 0.028, band, vol, { q: 1.3, seed });
  // a soap bubble: a round little sound that slides up
  const bubble = (out, at, low, high, vol = 1, dur = 0.08) => slide(out, at, dur, [[0, low], [1, high]], vol, { shape: t => Math.min(1, t * 14) * Math.exp(-3.2 * t) * (1 - t) ** 0.4, over: [1, 0.06] });
  // one clap of a few children
  function clap(out, at, vol, seed) {
    const rnd = dice(seed);
    for (let k = 0; k < 5; k++) noise(out, at + rnd() * 0.022, 0.075, 850 + rnd() * 700, vol * 0.5, { q: 1.6, shape: gone(8), seed: seed + k * 97 });
  }
  // little round sleigh bells, shaken once
  function jingle(out, at, vol, seed) {
    const rnd = dice(seed);
    for (let k = 0; k < 9; k++) struck(out, at + rnd() * 0.05, 2300 + rnd() * 2600, vol * (0.1 + 0.12 * rnd()), [[1, 1, 0.16 + rnd() * 0.14], [1.52, 0.4, 0.1]], 0.001);
  }
  const chirp = (out, at, dur, points, vol = 1) => slide(out, at, dur, points, vol, { over: [1, 0.05] });
  // ── THE VISITORS' OWN SOUNDS ─────────────────────────────────
  // the way through the points of a list [part of the time, Hz]
  const along = points => t => {
    let k = 0;
    while (k < points.length - 2 && t > points[k + 1][0]) k++;
    const [t0, f0] = points[k], [t1, f1] = points[k + 1];
    return f0 * (f1 / f0) ** Math.min(1, (t - t0) / (t1 - t0));
  };
  const pass = t => Math.sin(Math.PI * t) ** 1.3;                             // it comes, it is here, it goes
  const wind = (out, at, dur, points, vol = 1, seed = 61) => noise(out, at, dur, along(points), vol, { q: 1.5, seed, shape: pass });
  // one soft puff of air after another: wings, the cloth of a kite, a dog that pants
  function puffs(out, at, dur, every, band, vol, seed = 71) {
    for (let k = 0; k * every < dur; k++) {
      noise(out, at + k * every, every * 0.85, band, vol * (0.35 + 0.65 * pass((k * every) / dur)) * (k % 2 ? 1 : 0.65), { to: band * 0.6, q: 0.9, seed: seed + k * 13, shape: t => Math.sin(Math.PI * t) });
    }
  }
  // a soft paw on the floor, a hoof on a hard one
  function paw(out, at, freq, vol = 1) {
    struck(out, at, freq, vol, [[1, 0.8, 0.08], [1.9, 0.3, 0.04]], 0.004);
    noise(out, at, 0.04, freq * 2.2, vol, { q: 0.9, seed: 17 });
  }
  const hoof = (out, at, freq, vol = 1) => struck(out, at, freq, vol, [[1, 1, 0.07], [2.6, 0.3, 0.03]], 0.0015);
  const steps = (n, every, make) => { for (let k = 0; k < n; k++) make(k * every, k, 0.5 + 0.5 * pass((k + 0.5) / n)); };
  // an animal's voice: the note slides and the mouth opens and closes, both along a list of points
  function call(out, at, dur, notes, mouth, vol = 1, shape = t => Math.sin(Math.PI * t) ** 0.7) {
    const from = Math.round(at * RATE), n = Math.min(out.length - from, Math.ceil(dur * RATE)), note = along(notes), open = along(mouth), loud = [];
    for (let i = 0, turn = 0; i < n; i++) {
      const t = i / n;
      if (i % 64 === 0) for (let h = 1; h <= 10; h++) loud[h] = (0.1 + Math.exp(-(((h * note(t) - open(t)) / 520) ** 2))) / Math.sqrt(h);
      turn += 2 * Math.PI * note(t) / RATE;
      let y = 0;
      for (let h = 1; h <= 10; h++) y += loud[h] * Math.sin(turn * h);
      out[from + i] += vol * y * shape(t) * Math.min(1, i / 200, (n - i) / 200);
    }
  }
  const mew = (out, at, vol = 1) => call(out, at, 0.55, [[0, 500], [0.25, 690], [0.6, 640], [1, 440]], [[0, 700], [0.35, 1700], [0.7, 1300], [1, 650]], vol);
  const mrow = (out, at, vol = 1) => call(out, at, 0.34, [[0, 430], [0.5, 560], [1, 760]], [[0, 600], [0.6, 1400], [1, 1100]], vol);       // a cat that asks
  function woof(out, at, vol = 1, high = 1) {
    call(out, at, 0.15, [[0, 300 * high], [0.25, 410 * high], [1, 230 * high]], [[0, 500], [0.3, 950], [1, 480]], vol, t => Math.min(1, t * 9) * Math.exp(-2.6 * t));
    noise(out, at, 0.07, 900, vol * 0.7, { q: 1, seed: 23 });
  }
  const squeak = (out, at, freq, vol = 1) => slide(out, at, 0.07, [[0, freq], [0.5, freq * 1.25], [1, freq * 1.05]], vol, { over: [1, 0.12] });
  const sniff = (out, at, vol = 1) => [0, 0.13, 0.26].forEach((t, k) => noise(out, at + t, 0.09, 1900, vol, { to: 2700, q: 1.2, seed: 91 + k * 7, shape: x => Math.sin(Math.PI * x) }));
  const spring = (out, at, low, vol = 1) => bubble(out, at, low, low * 1.8, vol, 0.15);         // one jump
  const hum = (out, at, dur, note, vol = 1) => slide(out, at, dur, [[0, hz(note) * 0.97], [0.2, hz(note)], [1, hz(note) * 0.985]], vol, { shape: t => Math.sin(Math.PI * t) ** 0.6, over: [1, 0.22, 0.07] });
  // one small bird: two songs
  const SONGS = [
    (o, at, high = 1, vol = 1) => [0, 0.32].forEach(t => { chirp(o, at + t, 0.09, [[0, 2500 * high], [0.5, 3300 * high], [1, 2900 * high]], vol); chirp(o, at + t + 0.12, 0.12, [[0, 3300 * high], [0.4, 3600 * high], [1, 2500 * high]], vol); }),
    (o, at, high = 1, vol = 1) => [2700, 3100, 2700, 3100, 2700, 3400, 3000, 2500].forEach((f, i) => chirp(o, at + i * 0.095 + (i > 4 ? 0.06 : 0), 0.075, [[0, f * high * 0.94], [0.4, f * high], [1, f * high * 0.88]], vol * (0.7 + 0.3 * (i % 2)))),
  ];
  const BUZZ = [0.5, 0.6, 0.5, 0.35, 0.22, 0.14, 0.08];

  // the same small room round every sound: this is what makes them one family
  function room(dry) {
    const out = blank(dry.length / RATE + 0.3), now = [0, 0, 0, 0];
    const lines = [1117, 1399, 1699, 1979].map(n => ({ buf: new Float32Array(n), i: 0, low: 0, keep: 10 ** (-3 * n / (RATE * 0.32)) }));
    const pass = [225, 341].map(n => ({ buf: new Float32Array(n), i: 0 }));
    for (let i = 0; i < out.length; i++) {
      const direct = i < dry.length ? dry[i] : 0;
      let x = direct, sum = 0;
      for (const p of pass) { const d = p.buf[p.i], v = x - 0.6 * d; p.buf[p.i] = v; p.i = (p.i + 1) % p.buf.length; x = d + 0.6 * v; }
      lines.forEach((l, k) => { l.low += 0.45 * (l.buf[l.i] * l.keep - l.low); now[k] = l.low; sum += l.low; });
      lines.forEach((l, k) => { l.buf[l.i] = x * 0.5 + now[k] - sum / 2; l.i = (l.i + 1) % l.buf.length; });
      out[i] = direct + 0.16 * sum;
    }
    return out;
  }

  // how loud an ear finds it (LUFS): the weighting of the broadcast standard ITU-R BS.1770, the loudest eighth of a second
  const EAR = [[1.5308412300503478, -2.6509799951547297, 1.169079079921587, -1.6636551132560204, 0.7125954280732254],
    [1, -2, 1, -1.9891696736297957, 0.9891990357870394]];                       // for 44 100 samples a second
  function loudness(x) {
    let y = x, sum = 0, top = 0;
    for (const [b0, b1, b2, a1, a2] of EAR) {
      const z = new Float32Array(y.length);
      let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
      for (let i = 0; i < y.length; i++) {
        const v = b0 * y[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
        x2 = x1; x1 = y[i]; y2 = y1; y1 = v; z[i] = v;
      }
      y = z;
    }
    const long = Math.round(RATE / 8);
    for (let i = 0; i < y.length; i++) { sum += y[i] ** 2 - (i < long ? 0 : y[i - long] ** 2); top = Math.max(top, sum); }
    return -0.691 + 10 * Math.log10(Math.max(1e-10, top / long));
  }

  // ── THE SOUNDS ───────────────────────────────────────────────
  // how loud each moment is (LUFS), the same in every set. The recorded voice is at about -15, so every sound stays well under it;
  // what comes most often is the softest
  const LOUD = { button: -34, step: -33, next: -32, open: -29, listen: -31, right: -26, again: -30, star: -28, roll: -39, student: -28,
count: -33, show: -28, second: -38, time: -29, end: -25, note: -33 };
  // the visitors come seldom, so they may be heard: a little softer than a right answer, far under the voice. Wind and steps are softer than a song
  const VISITOR_LOUD = { bird: -29, flock: -29, butterfly: -34, bee: -32, plane: -32, loop: -32, leaf: -32, kite: -32, cloud: -33, snow: -31, bunny: -31, snail: -31, reindeer: -31, rabbit: -32, DEFAULT: -30 };
  // name: [seconds, one or more versions that take turns]. A right answer comes up to a hundred times a lesson, so it has three:
  // always short, happy and going up. "Try again" is kind, and never the funniest sound.
  const SETS = {
    wood: {
      button: [0.2, o => tap(o, 0, 620)],
      step: [0.2, o => tap(o, 0, 780)],
      next: [0.3, o => { tap(o, 0, 520, 0.6); tap(o, 0.07, 780, 1); }],
      open: [0.9, o => ['C5', 'D5', 'E5', 'G5'].forEach((f, i) => bar(o, i * 0.05, f, 0.6 + i * 0.13, 0.7))],
      listen: [0.7, o => bar(o, 0, 'G4', 1, 0.6)],
      right: [0.95, ...[['C5', 'G5'], ['E5', 'G5'], ['G4', 'C5']].map(([a, b]) => o => { bar(o, 0, a, 0.8, 0.8); bar(o, 0.1, b, 1, 0.9); })],
      again: [0.6, o => { bar(o, 0, 'E4', 0.8, 0.35); bar(o, 0.13, 'E4', 1, 0.4); }],                          // knock-knock
      star: [0.9, o => { [0, 0.055, 0.11].forEach((t, i) => bar(o, t, 'G5', 0.4 + i * 0.1, 0.4)); bar(o, 0.175, 'C6', 1, 0.9); }],
      roll: [0.2, ...[560, 660, 620, 720].map(f => o => tap(o, 0, f))],
      student: [1.2, o => ['G4', 'C5', 'E5'].forEach((f, i) => bar(o, i * 0.018, f, 0.75, 1.1))],
      count: [0.7, o => bar(o, 0, 'G4', 0.75, 0.6)],
      show: [1.1, o => ['C5', 'E5', 'G5'].forEach((f, i) => bar(o, i * 0.012, f, 0.7, 1))],
      second: [0.7, o => { tap(o, 0, 760, 0.9); tap(o, 0.5, 560, 0.7); }],                                      // tick, tock
      time: [1.6, o => ['G5', 'E5', 'C5'].forEach((f, i) => bar(o, i * 0.2, f, 0.9, 1.1))],
      end: [2.2, o => { ['C5', 'D5', 'E5', 'G5', 'A5'].forEach((f, i) => bar(o, i * 0.11, f, 0.7, 0.7)); ['C5', 'E5', 'G5', 'C6'].forEach((f, i) => bar(o, 0.66 + i * 0.012, f, 0.6, 1.2)); bar(o, 0.95, 'G5', 0.4, 0.8); bar(o, 1.06, 'C6', 0.6, 1.2); }],
      note: (o, freq) => bar(o, 0, freq, 1, 0.8),
    },
    string: {
      button: [0.2, o => { flick(o, 0, 1, 1500); tap(o, 0.004, 330, 0.35); }],
      step: [0.2, o => { flick(o, 0, 1, 2100); tap(o, 0.004, 440, 0.35); }],
      next: [0.35, o => paper(o, 0, 0.22)],
      open: [1, o => { flick(o, 0, 0.9); paper(o, 0.01, 0.13, 0.7); string(o, 0.13, 'G4', 0.8, 0.6); string(o, 0.15, 'E5', 0.6, 0.6); }],
      listen: [0.7, o => string(o, 0, 'C5', 1, 0.5)],
      right: [0.95, ...[['C5', 'E5', 'G5'], ['G4', 'C5', 'E5'], ['E5', 'G5', 'C6']].map(list => o => strum(o, 0, list, 1, 0.032, 0.6))],
      again: [0.7, o => slide(o, 0, 0.42, [[0, 294], [0.35, 288], [1, 392]], 1, { shape: t => Math.min(1, t * 22) * Math.exp(-2 * t) * (1 - t) ** 0.8, over: [1, 0.35, 0.14, 0.05] })],   // hm?
      star: [0.9, o => { string(o, 0, 'G5', 0.7, 0.4); string(o, 0.08, 'C6', 0.9, 0.7); string(o, 0.085, 'E6', 0.5, 0.6); }],
      roll: [0.2, ...[0, 1, 2, 3].map(k => o => flick(o, 0, 1.9, 1700 + (k % 3) * 300, 31 + k))],                // cards shuffle
      student: [1.3, o => strum(o, 0, ['G4', 'C5', 'E5', 'A5'], 0.8, 0.03, 1)],
      count: [0.6, o => string(o, 0, 'G4', 0.8, 0.45)],
      show: [1.1, o => strum(o, 0, ['G4', 'C5', 'E5', 'C6'], 0.8, 0.018, 0.8)],
      second: [0.5, o => string(o, 0, 'E5', 0.8, 0.2)],
      time: [1.7, o => ['G5', 'E5', 'C5', 'G4'].forEach((f, i) => string(o, i * 0.09, f, 0.8, 1.1))],
      end: [2.5, o => { [[0, ['G4', 'C5', 'E5', 'C6']], [0.27, ['A4', 'C5', 'F5', 'A5']], [0.54, ['G4', 'B4', 'D5', 'G5']], [0.86, ['G4', 'C5', 'E5', 'C6']]].forEach(([t, chord], i) => strum(o, t, chord, 0.6, 0.018, i === 3 ? 1.2 : 0.4)); clap(o, 1.24, 2.6, 41); clap(o, 1.42, 2.6, 77); }],
      note: (o, freq) => string(o, 0, freq, 1, 0.7),
    },
    bell: {
      button: [0.2, o => bubble(o, 0, 420, 700, 1, 0.07)],
      step: [0.2, o => bubble(o, 0, 520, 880, 1, 0.06)],
      next: [0.35, o => { bubble(o, 0, 360, 560, 0.7, 0.08); bubble(o, 0.075, 520, 860, 1, 0.09); }],
      open: [1, o => { bubble(o, 0, 380, 1000, 0.8, 0.13); bell(o, 0.13, 'E5', 0.5, 0.6); bell(o, 0.15, 'B5', 0.6, 0.6); }],
      listen: [0.7, o => bell(o, 0, 'G5', 1, 0.45)],
      right: [0.95, ...[['G5', 'C6'], ['E5', 'C6'], ['E5', 'G5']].map(([a, b]) => o => { bell(o, 0, a, 0.75, 0.5); bell(o, 0.1, b, 1, 0.6); })],
      again: [0.5, o => { bubble(o, 0, 560, 400, 0.7, 0.1); bubble(o, 0.11, 420, 290, 1, 0.16); }],             // bloop: a bubble goes down
      star: [1, o => ['C6', 'E6', 'G6'].forEach((f, i) => bell(o, i * 0.06, f, 0.75 - i * 0.1, 0.7))],
      roll: [0.2, ...[0, 1, 2, 3].map(k => o => bubble(o, 0, 380 + k * 45, 600 + k * 70, 0.5, 0.045))],
      student: [1.4, o => { bell(o, 0, 'C6', 1, 1.1); bell(o, 0, 'G5', 0.4, 0.9); }],
      count: [0.7, o => bell(o, 0, 'G5', 0.7, 0.45)],
      show: [1.1, o => { bell(o, 0, 'C6', 0.8, 0.8); bell(o, 0.02, 'E6', 0.6, 0.8); }],
      second: [0.5, o => bell(o, 0, 'E6', 0.5, 0.3)],
      time: [1.8, o => { bell(o, 0, 'C5', 0.8, 1.1); bell(o, 0, 'G5', 0.4, 1.1); }],
      end: [2.6, o => { ['G5', 'C6', 'E6', 'G6'].forEach((f, i) => bell(o, i * 0.13, f, 0.6, 0.7)); ['C6', 'E6', 'G5'].forEach(f => bell(o, 0.65, f, 0.5, 1.2)); ['G6', 'E6', 'A6', 'C7', 'G6'].forEach((f, i) => bell(o, 0.95 + i * 0.09, f, 0.16, 0.5)); }],
      note: (o, freq) => bell(o, 0, 2 * freq, 1, 0.5),
    },
  };
  // the visitors of shared/surprises.js and shared/season.js, by the name of the surprise, the same in every set. Each has two sounds that
  // take turns. The pets (cat … monkey) are the ones that peep up from the bottom edge. Three seconds and a half at most.
  const ALWAYS = {
    bird: [3.2,
      o => { puffs(o, 0, 3, 0.16, 900, 9); SONGS[0](o, 0.55); SONGS[0](o, 1.75, 1.05, 0.7); },
      o => { puffs(o, 0, 3, 0.16, 900, 9); SONGS[1](o, 0.8); }],
    flock: [3.6,
      o => { puffs(o, 0, 3.4, 0.16, 900, 8); puffs(o, 0.3, 3, 0.15, 1100, 5, 171); SONGS[0](o, 0.4); SONGS[1](o, 1.1, 1.1, 0.6); SONGS[0](o, 2, 0.93, 0.8); },
      o => { puffs(o, 0, 3.4, 0.16, 900, 8); puffs(o, 0.3, 3, 0.15, 1100, 5, 171); SONGS[1](o, 0.4, 0.95); SONGS[0](o, 1.3, 1.1, 0.7); SONGS[0](o, 2.1, 1, 0.6); }],
    butterfly: [3,
      o => [[0, 0.8], [1, 0.6], [1.75, 1.1]].forEach(([t, d], k) => puffs(o, t, d, 0.095, 1500, 1, 71 + k * 50)),
      o => [[0, 1.2], [1.4, 0.5], [2.05, 0.8]].forEach(([t, d], k) => puffs(o, t, d, 0.095, 1650, 1, 91 + k * 50))],
    bee: [3,
      o => slide(o, 0, 2.9, [[0, 214], [0.25, 236], [0.4, 222], [0.55, 240], [0.7, 208], [1, 190]], 1, { shape: t => pass(t) * (0.8 + 0.2 * Math.sin(t * 100)), over: BUZZ }),
      o => [[0, 0.9], [1, 0.5], [1.6, 1.2]].forEach(([t, d], i) => slide(o, t, d, [[0, 200 + i * 8], [0.4, 238 - i * 6], [1, 205 - i * 8]], i === 1 ? 0.7 : 1, { shape: x => Math.sin(Math.PI * x) ** 0.8, over: BUZZ }))],
    plane: [2.8,
      o => wind(o, 0, 2.7, [[0, 450], [0.5, 1500], [1, 550]]),
      o => wind(o, 0, 2.7, [[0, 700], [0.35, 1300], [0.6, 900], [1, 420]], 1, 131)],
    loop: [3.2,
      o => wind(o, 0, 3.1, [[0, 500], [0.35, 1000], [0.5, 1900], [0.66, 700], [0.8, 1400], [1, 500]]),
      o => wind(o, 0, 3.1, [[0, 420], [0.4, 800], [0.55, 1700], [0.72, 600], [1, 900]], 1, 131)],
    leaf: [2.8,
      o => { wind(o, 0, 2.7, [[0, 500], [0.4, 1100], [1, 450]], 0.8); [0.35, 1, 1.75].forEach((t, k) => paper(o, t, 0.4 - k * 0.05, 0.6)); },
      o => { wind(o, 0, 2.7, [[0, 700], [0.3, 500], [0.6, 1200], [1, 500]], 0.8, 131); [0.2, 0.75, 1.5, 1.9].forEach((t, k) => paper(o, t, 0.28 + k * 0.03, 0.55)); }],
    kite: [3.2,
      o => { wind(o, 0, 3.1, [[0, 450], [0.3, 950], [0.5, 650], [0.75, 1150], [1, 500]]); puffs(o, 0.4, 2.3, 0.085, 1000, 0.8); },
      o => { wind(o, 0, 3.1, [[0, 600], [0.4, 500], [0.65, 1200], [1, 600]], 1, 131); puffs(o, 0.9, 0.8, 0.085, 1100, 0.9); puffs(o, 2, 0.7, 0.075, 1100, 0.9, 171); }],
    cloud: [3.2,                                                                                                  // it is asleep: in … and out
      o => { wind(o, 0, 1.2, [[0, 420], [1, 800]], 0.8); wind(o, 1.35, 1.7, [[0, 720], [1, 340]]); },
      o => { wind(o, 0, 1.3, [[0, 460], [1, 720]], 0.7, 131); hum(o, 1.45, 1.4, 'E4', 0.1); wind(o, 1.4, 1.6, [[0, 660], [1, 360]], 0.8, 131); }],
    snow: [3.4, ...[211, 307].map(seed => o => {
      const rnd = dice(seed), notes = ['C6', 'D6', 'E6', 'G6', 'A6', 'C7', 'E7'];
      for (let k = 0; k < 17; k++) struck(o, k * 0.17 + rnd() * 0.1, notes[Math.floor(rnd() * 7)], 0.3 + 0.7 * pass((k + 1) / 18) * rnd(), [[1, 1, 0.4], [2.01, 0.12, 0.2]], 0.006);
    })],
    balloon: [2.6,
      o => slide(o, 0, 2.4, [[0, 300], [0.2, 370], [0.3, 355], [0.5, 460], [0.6, 440], [0.8, 580], [1, 680]], 1, { over: [1, 0.1, 0.03] }),
      o => slide(o, 0, 2.4, [[0, 340], [0.15, 330], [0.4, 480], [0.5, 465], [0.75, 620], [0.85, 600], [1, 780]], 1, { over: [1, 0.1, 0.03] })],
    balloons: [3.2, ...[[1, 1.2, 1.5], [1.5, 1, 1.25]].map(list => o => list.forEach((high, k) => slide(o, k * 0.4, 2.1, [[0, 290 * high], [0.3, 380 * high], [0.4, 365 * high], [0.7, 500 * high], [1, 600 * high]], 0.8, { over: [1, 0.1, 0.03] })))],
    bubbles: [2.8, ...[401, 503].map(seed => o => {
      const rnd = dice(seed);
      for (let k = 0; k < 13; k++) { const low = 300 + 260 * rnd(); bubble(o, k * 0.19 + rnd() * 0.12, low, low * (1.6 + 0.3 * rnd()), 0.5 + 0.5 * rnd()); }
    })],
    stroll: [3.1,
      o => { steps(6, 0.45, (t, k, v) => paw(o, t, k % 2 ? 330 : 380, 2.2 * v)); mew(o, 1.15); },
      o => { steps(6, 0.45, (t, k, v) => paw(o, t, k % 2 ? 330 : 380, 2.2 * v)); mrow(o, 0.75, 0.9); mrow(o, 1.65, 0.7); }],
    hop: [2.9,
      o => { steps(5, 0.5, (t, k, v) => { spring(o, t, 230, 0.5 * v); paw(o, t + 0.24, 280, 0.45 * v); }); woof(o, 1.02); woof(o, 1.27, 0.9); },
      o => { steps(5, 0.5, (t, k, v) => { spring(o, t, 230, 0.6 * v); paw(o, t + 0.24, 280, 0.5 * v); }); puffs(o, 0.7, 1.4, 0.17, 1200, 1.4); }],
    bunny: [2.6,
      o => steps(6, 0.42, (t, k, v) => { spring(o, t, k % 2 ? 380 : 340, 0.7 * v); paw(o, t + 0.2, 420, 0.4 * v); }),
      o => { steps(3, 0.42, (t, k, v) => { spring(o, t, 360, 0.7 * v); paw(o, t + 0.2, 420, 0.4 * v); }); sniff(o, 1.35, 1.6); steps(2, 0.42, t => spring(o, 1.85 + t, 380, 0.5)); }],
    chase: [2.9,
      o => { steps(20, 0.13, (t, k, v) => paw(o, t, k % 2 ? 400 : 460, 1.7 * v)); [0.6, 0.82, 1.7, 1.92].forEach((t, k) => woof(o, t, k < 2 ? 1 : 0.7)); },
      o => { steps(20, 0.13, (t, k, v) => paw(o, t, k % 2 ? 400 : 460, 1.7 * v)); mrow(o, 0.15, 0.8); [0.9, 1.12, 1.34].forEach((t, k) => woof(o, t, 1 - k * 0.15, 1.06)); }],
    frog: [0.9,
      o => [[0, 0.13, 520, 560], [0.17, 0.17, 600, 760]].forEach(([t, d, a, b]) => slide(o, t, d, [[0, a], [1, b]], 1, { shape: x => Math.sin(Math.PI * x) ** 0.6 * Math.max(0, Math.sin(2 * Math.PI * x * d * 52)) ** 0.8, over: [1, 0.5, 0.25, 0.1] })),
      o => [0, 0.36].forEach((t, i) => slide(o, t, 0.3, [[0, 210], [0.22, 430], [0.45, 300], [0.68, 390], [1, 340]], 1 - i * 0.25, { shape: x => Math.min(1, x * 25) * Math.exp(-2.6 * x) * (1 - x) ** 0.8, over: [1, 0.3, 0.12] }))],
    ducklings: [1,
      o => [0, 0.2, 0.44].forEach((t, i) => chirp(o, t, 0.1, [[0, 2300 + i * 90], [0.35, 2900 + i * 90], [1, 2100 + i * 90]])),
      o => [0, 0.2, 0.42].forEach((t, i) => slide(o, t, 0.13, [[0, 390 - i * 14], [0.3, 430 - i * 14], [1, 330 - i * 14]], 1, { shape: x => Math.sin(Math.PI * x) ** 0.9, over: [0.35, 0.55, 1, 0.75, 0.35, 0.4, 0.18, 0.1] }))],
    snail: [3.1,                                                                                                  // very, very slow
      o => [0, 1, 2].forEach((t, k) => { noise(o, t, 0.55, 420, 1.3, { to: 700, q: 1.4, seed: 61 + k, shape: x => Math.sin(Math.PI * x) }); bubble(o, t + 0.55, 250 + k * 20, 390 + k * 30, 0.8, 0.2); }),
      o => [0, 1.2].forEach((t, k) => { slide(o, t, 0.8, [[0, 230], [0.5, 290 + k * 30], [1, 250]], 0.5, { over: [1, 0.2] }); bubble(o, t + 0.85, 280, 430, 0.9, 0.18); })],
    friend: [1.3, o => { hum(o, 0, 0.26, 'G5'); hum(o, 0.34, 0.5, 'E5'); }, o => { hum(o, 0, 0.2, 'E5', 0.8); hum(o, 0.24, 0.2, 'G5'); hum(o, 0.5, 0.42, 'E5', 0.9); }],      // yoo-hoo!
    lean: [1.1, o => { hum(o, 0, 0.18, 'E5', 0.8); hum(o, 0.24, 0.42, 'A5'); }, o => { hum(o, 0, 0.18, 'G5', 0.8); hum(o, 0.24, 0.42, 'C6', 0.9); }],
    cat: [0.9, o => mew(o, 0), o => mrow(o, 0)],
    dog: [0.8, o => { woof(o, 0); woof(o, 0.26, 0.85); }, o => woof(o, 0, 1, 1.08)],
    hamster: [0.7, o => [0, 0.11, 0.3].forEach((t, k) => squeak(o, t, 2000 + k * 150)), o => [0, 0.14].forEach((t, k) => squeak(o, t, 2350 - k * 250))],
    rabbit: [0.9, o => sniff(o, 0), o => { sniff(o, 0, 0.8); sniff(o, 0.45, 0.6); }],
    monkey: [1.1,
      o => [0, 0.24, 0.48].forEach((t, k) => call(o, t, 0.18, [[0, 330 + k * 40], [0.5, 500 + k * 50], [1, 400 + k * 40]], [[0, 450], [0.5, 700], [1, 500]])),
      o => [0, 0.3].forEach(t => call(o, t, 0.24, [[0, 420], [0.6, 640], [1, 460]], [[0, 500], [0.5, 800], [1, 500]]))],
    sleigh: [2.8,
      o => [0, 0.21, 0.42, 0.84, 1.05, 1.26, 1.68, 1.89, 2.1].forEach((t, i) => jingle(o, t, (i % 3 ? 0.75 : 1) * (0.5 + 0.5 * pass((i + 1) / 10)), 51 + i * 13)),
      o => [0, 0.42, 0.84, 1.26, 1.68].forEach((t, i) => jingle(o, t, 0.5 + 0.5 * pass((i + 1) / 6), 151 + i * 13))],
    reindeer: [3,
      o => steps(6, 0.45, (t, k, v) => { hoof(o, t, k % 2 ? 560 : 660, 0.6 * v); hoof(o, t + 0.11, k % 2 ? 520 : 610, 0.4 * v); jingle(o, t, 0.4 * v, 51 + k * 13); }),
      o => steps(6, 0.45, (t, k, v) => { hoof(o, t, k % 2 ? 520 : 610, 0.6 * v); if (k % 2) jingle(o, t, 0.6 * v, 151 + k * 13); })],
    present: [1.4,
      o => { paper(o, 0, 0.4, 0.8); [0.45, 0.6, 0.75].forEach((t, k) => jingle(o, t, 0.6 - k * 0.12, 51 + k * 13)); },
      o => { [0, 0.16, 0.32].forEach(t => { paw(o, t, 360, 0.6); paper(o, t, 0.14, 0.5); }); jingle(o, 0.55, 0.6, 151); }],
  };

  // drawn once, at its own loudness, without the silence at the end
  function drawSound(level, seconds, make) {
    const dry = blank(seconds);
    make(dry);
    const x = room(dry);
    let top = 0, end = 0;
    for (const v of x) top = Math.max(top, Math.abs(v));
    for (let i = 0; i < x.length; i++) if (Math.abs(x[i]) > top / 31.6) end = i;           // 30 dB down: nobody hears the rest
    end = Math.min(x.length, end + Math.round(RATE * 0.15));
    const gain = Math.min(10 ** ((level - loudness(x)) / 20), 0.5 / top), y = x.slice(0, end);
    for (let i = 0; i < end; i++) y[i] *= gain * Math.min(1, (end - i) / 5500);
    return y;
  }

  // ── THE SET OF THE DAY ───────────────────────────────────────
  // Nothing is saved: the calendar date alone decides, so all apps and all computers agree. In every three days (a block of ORDER)
  // each set has one day, in a mixed order, and no set comes two days running. After thirty days the order starts again.
  const NAMES = { w: 'wood', s: 'string', b: 'bell' };
  const ORDER = 'wsb wbs wsb wbs bsw sbw bsw bws wsb swb'.replace(/ /g, '');
  const dayNumber = d => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5;      // whole days, whatever the time and the time zone
  const FIRST_DAY = dayNumber(new Date(2026, 11, 25));                                      // 25 December 2026: wood
  const setOf = (date = new Date()) => NAMES[ORDER[((dayNumber(date) - FIRST_DAY) % ORDER.length + ORDER.length) % ORDER.length]];
  const known = name => (Object.keys(SETS).includes(name) ? name : null);
  let fixed = known(typeof location === 'undefined' ? null : new URLSearchParams(location.search).get('sounds'));
  const setNow = () => fixed || setOf();

  const drawn = {};
  const versions = name => (ALWAYS[name] || SETS[setNow()][name]).slice(1);
  function samples(name, k) {
    const set = ALWAYS[name] ? 'always' : setNow(), sound = ALWAYS[name] || SETS[set][name];
    return drawn[`${set} ${name} ${k}`] ||= drawSound(ALWAYS[name] ? VISITOR_LOUD[name] || VISITOR_LOUD.DEFAULT : LOUD[name], sound[0], sound[1 + k]);
  }

  // ── PLAYING ──────────────────────────────────────────────────
  const KEY = 'grade1UiSounds';
  let on = true, quiet = false, ctx = null, played = 0;
  try { on = localStorage.getItem(KEY) !== 'off'; } catch (e) { /* private window */ }
  const silent = () => quiet || (!on && document.getElementById('sound-toggle') !== null);     // the 🔔 choice counts only where the button is

  // returns a function that fades the sound out
  function start(x, wait = 0) {
    try {
      // before the first click or key the browser keeps the page silent, and would play everything at once later
      if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return () => {};
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
      const buffer = ctx.createBuffer(1, x.length, RATE), source = ctx.createBufferSource(), gain = ctx.createGain();
      buffer.copyToChannel(x, 0);
      source.buffer = buffer;
      source.connect(gain).connect(ctx.destination);
      source.start(ctx.currentTime + wait);
      return () => { gain.gain.setTargetAtTime(0, ctx.currentTime, 0.03); };
    } catch (e) { return () => {}; /* no sound is fine */ }
  }
  const turns = {};
  function play(name) {
    played++;
    hushVisitor();
    if (silent()) return;
    const k = (turns[name] || 0) % versions(name).length;
    turns[name] = k + 1;
    start(samples(name, k));
  }

  // is a voice speaking: the browser's own, or a recording (shared/recorded-voice.js)?
  const speaking = () => Boolean(window.speechSynthesis?.speaking) || (typeof player !== 'undefined' && player instanceof HTMLMediaElement && !player.paused);
  let visitorTimer = null, visitorFade = null;
  function hushVisitor() {
    clearInterval(visitorTimer);
    visitorFade?.();
    visitorFade = null;
  }
  // a visitor waits until it has been quiet for a moment, gives up after five seconds, and stops as soon as somebody speaks.
  // Without a name, or with one that has no sound, it only sends the last one away.
  function visitor(name) {
    hushVisitor();
    if (!Object.hasOwn(ALWAYS, name) || silent()) return;
    let calm = 0, checks = 0, last = 50;
    visitorTimer = setInterval(() => {
      checks++;
      calm = speaking() ? 0 : calm + 1;
      if (visitorFade) { if (!calm || checks > last) hushVisitor(); return; }
      if (calm >= 7) {
        const k = (turns[name] || 0) % 2, x = samples(name, k);
        turns[name] = k + 1;
        visitorFade = start(x);
        last = checks + Math.ceil(x.length / RATE * 10) + 2;
      } else if (checks > last) clearInterval(visitorTimer);
    }, 100);
  }

  window.uiSound = {
    ...Object.fromEntries(['button', 'step', 'next', 'open', 'listen', 'right', 'again', 'star', 'roll', 'student', 'count', 'show', 'second', 'time', 'end']
      .map(name => [name, () => play(name)])),
    note(freq, wait = 0) {
      played++;
      const set = setNow();
      if (!silent()) start(drawn[`${set} note ${freq}`] ||= drawSound(LOUD.note, 0.8, o => SETS[set].note(o, freq)), wait);
    },
    visitor,
    setOf,
    use(name) { fixed = known(name); },
    quiet(off) { quiet = off; if (off) hushVisitor(); },
    isOn: () => on,                       // the switch for an app that has its own button (Grade 1: in the Help window)
    toggle() { on = !on; try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (err) { /* ignore */ } if (!on) hushVisitor(); },
  };

  // a press on a button that makes no other sound: a light tap
  addEventListener('click', e => {
    if (!e.target.closest?.('button')) return;
    const before = played;
    setTimeout(() => { if (played === before) play('button'); });
  }, true);

  // the sounds are drawn one by one while the page is resting, so that the first one does not come late
  addEventListener('load', () => {
    const list = Object.keys(SETS.wood).filter(name => name !== 'note').flatMap(name => versions(name).map((_, k) => [name, k]));
    const nextOne = () => { if (!list.length) return; samples(...list.shift()); setTimeout(nextOne, 40); };
    setTimeout(nextOne, 600);
  });

  // the 🔔 button
  function setButton(button) {
    button.textContent = on ? '🔔' : '🔕';
    button.title = on ? 'Sounds on' : 'Sounds off';
  }
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('sound-toggle');
    if (!button) return;
    setButton(button);
    button.addEventListener('click', e => {
      e.stopPropagation();
      on = !on;
      try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (err) { /* ignore */ }
      setButton(button);
    });
  });
})();
