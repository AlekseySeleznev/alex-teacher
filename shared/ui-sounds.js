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
//   uiSound.visitor('frog')  the small visitors of shared/surprises.js: very soft, and only while nobody speaks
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
    let low = 0, mid = 0, crackle = 1, round1 = 0, round2 = 0;
    for (let i = 0; i < n; i++) {
      const t = i / n, g = 2 * Math.sin(Math.PI * Math.min(band * (to / band) ** t, 7000) / RATE);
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
    count: -33, show: -28, second: -38, time: -29, end: -25, note: -33, bird: -35, bee: -37, frog: -34, ducks: -35, sleigh: -34, bubbles: -34 };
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
  // the small visitors, the same in every set
  const ALWAYS = {
    bird: [1.3,
      o => [0, 0.32].forEach(t => { chirp(o, t, 0.09, [[0, 2500], [0.5, 3300], [1, 2900]]); chirp(o, t + 0.12, 0.12, [[0, 3300], [0.4, 3600], [1, 2500]]); }),
      o => [2700, 3100, 2700, 3100, 2700, 3400, 3000, 2500].forEach((f, i) => chirp(o, i * 0.095 + (i > 4 ? 0.06 : 0), 0.075, [[0, f * 0.94], [0.4, f], [1, f * 0.88]], 0.7 + 0.3 * (i % 2)))],
    bee: [1.9,
      o => slide(o, 0, 1.7, [[0, 205], [0.3, 232], [0.55, 215], [1, 188]], 1, { shape: t => Math.sin(Math.PI * t) ** 2 * (0.8 + 0.2 * Math.sin(t * 60)), over: BUZZ }),
      o => [0, 0.27].forEach((t, i) => slide(o, t, 0.2 + i * 0.1, [[0, 200], [0.4, 228], [1, 210]], 1, { shape: x => Math.sin(Math.PI * x) ** 0.7, over: BUZZ }))],
    frog: [0.9,
      o => [[0, 0.13, 520, 560], [0.17, 0.17, 600, 760]].forEach(([t, d, a, b]) => slide(o, t, d, [[0, a], [1, b]], 1, { shape: x => Math.sin(Math.PI * x) ** 0.6 * Math.max(0, Math.sin(2 * Math.PI * x * d * 52)) ** 0.8, over: [1, 0.5, 0.25, 0.1] })),
      o => [0, 0.36].forEach((t, i) => slide(o, t, 0.3, [[0, 210], [0.22, 430], [0.45, 300], [0.68, 390], [1, 340]], 1 - i * 0.25, { shape: x => Math.min(1, x * 25) * Math.exp(-2.6 * x) * (1 - x) ** 0.8, over: [1, 0.3, 0.12] }))],
    ducks: [1,
      o => [0, 0.2, 0.44].forEach((t, i) => chirp(o, t, 0.1, [[0, 2300 + i * 90], [0.35, 2900 + i * 90], [1, 2100 + i * 90]])),
      o => [0, 0.2, 0.42].forEach((t, i) => slide(o, t, 0.13, [[0, 390 - i * 14], [0.3, 430 - i * 14], [1, 330 - i * 14]], 1, { shape: x => Math.sin(Math.PI * x) ** 0.9, over: [0.35, 0.55, 1, 0.75, 0.35, 0.4, 0.18, 0.1] }))],
    sleigh: [2,
      o => [0, 0.21, 0.42, 0.84, 1.05, 1.26].forEach((t, i) => jingle(o, t, i % 3 ? 0.75 : 1, 51 + i * 13)),
      o => [0, 0.42, 0.84].forEach((t, i) => jingle(o, t, 1 - i * 0.22, 151 + i * 13))],
    bubbles: [1.1,
      o => [[0, 330, 560], [0.13, 420, 760], [0.24, 300, 520], [0.42, 480, 900], [0.56, 390, 720]].forEach(([t, a, b]) => bubble(o, t, a, b)),
      o => { slide(o, 0, 0.06, [[0, 620], [1, 190]], 1, { shape: gone(4) }); noise(o, 0, 0.03, 1500, 0.5); }],
  };
  // the surprises that have a voice; the others (cat, dog, snail, kite …) stay silent
  const VISITORS = { bird: 'bird', flock: 'bird', bee: 'bee', frog: 'frog', ducklings: 'ducks', sleigh: 'sleigh', bubbles: 'bubbles', balloon: 'bubbles', balloons: 'bubbles' };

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
    return drawn[`${set} ${name} ${k}`] ||= drawSound(LOUD[name], sound[0], sound[1 + k]);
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
  // a visitor waits until it has been quiet for a moment, gives up after five seconds, and stops as soon as somebody speaks
  function visitor(kind) {
    const name = VISITORS[kind];
    if (!name || silent()) return;
    hushVisitor();
    let calm = 0, checks = 0;
    visitorTimer = setInterval(() => {
      checks++;
      calm = speaking() ? 0 : calm + 1;
      if (visitorFade) { if (!calm || checks > 70) hushVisitor(); return; }
      if (calm >= 7) {
        const k = (turns[name] || 0) % 2;
        turns[name] = k + 1;
        visitorFade = start(samples(name, k));
        checks = 45;                         // it is over in two seconds and a half
      } else if (checks > 50) clearInterval(visitorTimer);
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
