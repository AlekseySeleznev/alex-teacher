// The noises of "What’s that noise?", the duck and the tiger, made by the browser from numbers (no files), like shared/ui-sounds.js.
//   playNoise('camera')        playNoise('quack', .3)   quieter          stopNoise()
// A real recording is better: put it in sounds/ (camera.m4a) and write its name in RECORDED; the made one is then not used.
const RECORDED = [];
const NOISE_RATE = 32000;

const dice = seed => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;       // the same noise sounds the same every time
const hump = t => Math.sin(Math.PI * t), dies = speed => t => Math.min(1, t * 60) * Math.exp(-speed * t);
// a tone; freq: a number or a list [[part of the time, Hz], …]; over: the loudness of each overtone, or a function of its Hz
function tone(out, at, dur, freq, vol, { over = [1], shape = dies(5), shake = 0, shakeHz = 6 } = {}) {
  const from = Math.round(at * NOISE_RATE), n = Math.min(out.length - from, Math.round(dur * NOISE_RATE)), points = Array.isArray(freq) ? freq : [[0, freq], [1, freq]];
  const many = typeof over === 'function' ? 24 : over.length;
  let turn = 0, k = 0;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    while (k < points.length - 2 && t > points[k + 1][0]) k++;
    const [t0, f0] = points[k], [t1, f1] = points[k + 1], f = (f0 + (f1 - f0) * Math.min(1, (t - t0) / (t1 - t0))) * (1 + shake * Math.sin(2 * Math.PI * shakeHz * i / NOISE_RATE));
    turn += 2 * Math.PI * f / NOISE_RATE;
    let y = 0;
    for (let h = 1; h <= many && f * h < NOISE_RATE * .45; h++) y += (typeof over === 'function' ? over(f * h) : over[h - 1]) * Math.sin(turn * h);
    out[from + i] += vol * y * shape(t) * Math.min(1, (n - i) / 200);
  }
}
// something struck: every part of the sound dies away in its own time. parts: [times the note, loudness, seconds]
function struck(out, at, freq, vol, parts) {
  for (const [times, loud, long] of parts) {
    const from = Math.round(at * NOISE_RATE), n = Math.min(out.length - from, Math.round(long * 4 * NOISE_RATE)), w = 2 * Math.PI * freq * times / NOISE_RATE;
    for (let i = 0; i < n; i++) out[from + i] += vol * loud * Math.sin(w * i) * Math.exp(-i / (long * NOISE_RATE)) * Math.min(1, i / 30);
  }
}
// air and water: noise in a band round so many Hz (a number or [[part, Hz], …]); q: how narrow
function hiss(out, at, dur, band, vol, { q = 1, shape = hump, seed = 7 } = {}) {
  const from = Math.round(at * NOISE_RATE), n = Math.min(out.length - from, Math.round(dur * NOISE_RATE)), rnd = dice(seed), points = Array.isArray(band) ? band : [[0, band], [1, band]];
  let low = 0, mid = 0, k = 0;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    while (k < points.length - 2 && t > points[k + 1][0]) k++;
    const [t0, f0] = points[k], [t1, f1] = points[k + 1], f = f0 + (f1 - f0) * Math.min(1, (t - t0) / (t1 - t0));
    const g = 2 * Math.sin(Math.PI * Math.min(f, 5200) / NOISE_RATE), high = (rnd() * 2 - 1) - low - mid / q;
    mid += g * high; low += g * mid;
    out[from + i] += vol * mid * shape(t);
  }
}
const near = (f, at, wide) => Math.exp(-(((f - at) / wide) ** 2));      // a mouth: which overtones are loud

const NOISES = {
  camera: [3.2, o => [0, 1, 2].forEach(k => { const t = .1 + k * 1; hiss(o, t, .03, 2600, 1.6, { shape: dies(7) }); struck(o, t, 900, .3, [[1, 1, .012], [2.7, .6, .008]]); hiss(o, t + .07, .05, 1500, 1.3, { shape: dies(6), seed: 9 }); tone(o, t + .14, .28, [[0, 420], [1, 700]], .06, { over: [1, .6, .5, .3], shape: hump }); })],
  keyboard: [4.2, o => { const r = dice(41); let t = .1; for (let k = 0; k < 24; k++) { const v = .7 + r() * .5; hiss(o, t, .022, 2400 + r() * 1200, v, { shape: dies(8), seed: 50 + k }); struck(o, t, 190 + r() * 90, v * .35, [[1, 1, .014]]); t += k % 7 === 6 ? .3 : .075 + r() * .09; }
    tone(o, t + .25, .45, [[0, 500], [1, 1900]], .16, { shape: hump }); }],
  tennis: [4.6, o => { for (let k = 0; k < 6; k++) { const t = .15 + k * .72, v = k % 2 ? .5 : 1; struck(o, t, 400, v, [[1, 1, .035], [1.9, .5, .02], [3.1, .25, .012]]); hiss(o, t, .05, 1300, v * .9, { shape: dies(8) }); struck(o, t + .42, 170, v * .4, [[1, 1, .03]]); hiss(o, t + .42, .03, 700, v * .35, { shape: dies(8) }); } }],
  basketball: [4.6, o => { const thud = (t, v) => { tone(o, t, .16, [[0, 150], [.3, 92], [1, 78]], v, { over: [1, .4, .15], shape: dies(7) }); hiss(o, t, .035, 800, v * .7, { shape: dies(8) }); };
    for (let k = 0; k < 5; k++) thud(.1 + k * .4, 1); hiss(o, 2.75, .32, [[0, 3600], [1, 1900]], .55, { q: .8 }); [3.15, 3.55, 3.83, 4.02, 4.15].forEach((t, k) => thud(t, .8 * .72 ** k)); }],
  swimming: [4.4, o => { const r = dice(77); for (let k = 0; k < 4; k++) { const t = .1 + k * 1.02; hiss(o, t, .62, [[0, 700], [.3, 2100], [1, 600]], .95, { q: .7, seed: 3 + k, shape: x => Math.min(1, x * 9) * (1 - x) ** 1.4 });
    for (let b = 0; b < 7; b++) { const f = 350 + r() * 500; tone(o, t + .45 + r() * .5, .05 + r() * .04, [[0, f], [1, f * 1.9]], .16, { shape: hump }); } } }],
  piano: [4.8, o => { const C = 261.6, key = (t, half, v = .5) => struck(o, t, C * 2 ** (half / 12), v, [[1, 1, .42], [2, .5, .28], [3, .22, .18], [4, .12, .1], [6, .05, .05]]);
    [[.1, 0], [.55, 0], [1, 7], [1.45, 7], [1.95, 9], [2.45, 8], [2.95, 9], [3.45, 7]].forEach(([t, h]) => key(t, h)); }],
  bike: [3.8, o => { for (const t of [.15, .75, 2.1, 2.7]) for (let k = 0; k < 8; k++) struck(o, t + k * .042, k % 2 ? 2080 : 2230, .28, [[1, 1, .1], [2.63, .35, .05], [4.1, .12, .03]]);
    for (let k = 0; k < 44; k++) hiss(o, .05 + k * .082, .008, 3200, .28, { shape: dies(6), seed: 90 + k }); }],
  horse: [4, o => { for (let k = 0; k < 8; k++) [[0, 560, .7], [.13, 480, .55], [.25, 640, 1]].forEach(([d, f, v]) => { const t = .1 + k * .47 + d; struck(o, t, f, v, [[1, 1, .022], [2.4, .4, .012]]); hiss(o, t, .02, 1000, v * .5, { shape: dies(7), seed: k + 2 }); }); }],
  spray: [4.4, o => { hiss(o, .1, 2.5, [[0, 2200], [.3, 4200], [.6, 2700], [1, 4300]], .8, { q: .55, shape: t => Math.min(1, t * 12, (1 - t) * 14) }); [2.9, 3.28, 3.66].forEach(t => tone(o, t, .24, [[0, 820], [.5, 1500], [1, 980]], .2, { over: [1, .4, .3, .1], shape: hump, shake: .03, shakeHz: 38 })); }],
  spoon: [4, o => { const r = dice(13); for (let k = 0; k < 19; k++) { const t = .1 + k * .2; struck(o, t, 1750 + 260 * Math.sin(k * 1.9), .3 + r() * .2, [[1, 1, .07], [2.32, .5, .04], [3.8, .2, .02]]); hiss(o, t + .02, .16, 1700, .3, { shape: hump, seed: 60 + k }); } }],
  sleep: [6.2, o => { for (let k = 0; k < 2; k++) { const t = .1 + k * 3; const r = x => hump(x) * (.35 + .65 * Math.abs(Math.sin(2 * Math.PI * 14 * x)) ** 1.5); hiss(o, t, 1.3, [[0, 240], [.7, 420], [1, 330]], 2.6, { q: 2.2, shape: r }); tone(o, t, 1.3, [[0, 70], [1, 92]], .26, { over: [1, .8, .7, .5, .4, .25], shape: r }); hiss(o, t + 1.6, 1.1, [[0, 1500], [1, 900]], .3, { q: 2 }); } }],
  rain: [4.6, o => { const r = dice(31); hiss(o, 0, 4.6, 2600, .5, { q: .5, shape: t => Math.min(1, t * 9, (1 - t) * 6) }); for (let k = 0; k < 90; k++) { const f = 900 + r() * 1700; tone(o, .2 + r() * 4, .03, [[0, f], [1, f * 1.5]], .1 + r() * .12, { shape: dies(4) }); }
    hiss(o, 1.7, 2.6, [[0, 160], [.2, 90], [1, 60]], 4.5, { q: .8, seed: 19, shape: t => Math.min(1, t * 14) * Math.exp(-3 * t) * (.6 + .4 * Math.sin(t * 40)) }); }],
  wind: [4.8, o => { hiss(o, 0, 4.8, [[0, 260], [.25, 780], [.45, 380], [.7, 980], [1, 280]], 1.3, { q: 5, shape: t => Math.min(1, t * 6, (1 - t) * 5) }); hiss(o, 0, 4.8, 500, .5, { q: .7, seed: 5, shape: t => hump(t) * (.6 + .4 * Math.sin(t * 17)) }); }],
  birds: [4.4, o => { const r = dice(23); [.1, .95, 1.5, 2.4, 3.2, 3.7].forEach((t, b) => { const f = b % 2 ? 2500 : 3300, many = b % 2 ? 3 : 5; for (let k = 0; k < many; k++) tone(o, t + k * (b % 2 ? .19 : .1), b % 2 ? .15 : .07, [[0, f * (1 + r() * .1)], [.5, f * 1.28], [1, f * .92]], .34, { shape: hump }); }); }],
  quack: [.75, o => [.02, .36].forEach((t, k) => tone(o, t, .26, [[0, 290], [.3, 262], [1, 205]], .5 - k * .08, { over: f => near(f, 1150, 420) + .5 * near(f, 2300, 500) + .25 * near(f, 300, 200), shape: x => Math.min(1, x * 14) * (1 - x) ** .7 }))],
  roar: [1.7, o => { const grr = t => Math.min(1, t * 7) * (1 - t) ** .8 * (.55 + .45 * Math.sin(t * 270)); tone(o, .02, 1.6, [[0, 78], [.25, 128], [.6, 110], [1, 62]], .5, { over: f => near(f, 420, 260) + .5 * near(f, 1000, 350) + .5 * near(f, 120, 90), shape: grr, shake: .05, shakeHz: 27 }); hiss(o, .02, 1.6, [[0, 350], [.3, 720], [1, 260]], 1.7, { q: 1.1, shape: grr }); }],
};
// the big clock strikes: strike3
const strike = many => [many * 1.05 + 1.6, o => { for (let k = 0; k < many; k++) struck(o, .05 + k * 1.05, 294, .6, [[1, .8, .75], [2, .5, .55], [2.4, .35, .4], [3.01, .28, .3], [4.2, .2, .16], [5.4, .1, .08], [.5, .4, .9]]); }];

const noiseMade = {};
function makeNoise(name) {
  if (noiseMade[name]) return noiseMade[name];
  const n = name.match(/^strike(\d+)$/), [seconds, build] = n ? strike(Number(n[1])) : NOISES[name], out = new Float32Array(Math.round(seconds * NOISE_RATE));
  build(out);
  let top = 0, all = 0;
  for (const x of out) { top = Math.max(top, Math.abs(x)); all += x * x; }
  const level = Math.min(.8 / top, .15 / Math.sqrt(all / out.length));       // clicks may be sharp, long noises stay soft
  for (let i = 0; i < out.length; i++) out[i] *= level;
  return (noiseMade[name] = out);
}
let noiseCtx = null, noiseNow = null;
const noisePlayer = typeof Audio === 'function' ? new Audio() : null;
function stopNoise() {
  if (noiseNow) { try { noiseNow.stop(); } catch (e) { /* it has ended */ } }
  noiseNow = null;
  noisePlayer?.pause();
}
function playNoise(name, volume = 1) {
  stopNoise();
  if (RECORDED.includes(name)) { noisePlayer.src = `sounds/${name}.m4a`; noisePlayer.volume = volume; noisePlayer.play().catch(() => {}); return; }
  try {
    noiseCtx = noiseCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (noiseCtx.state === 'suspended') noiseCtx.resume();
    const samples = makeNoise(name), buffer = noiseCtx.createBuffer(1, samples.length, NOISE_RATE), gain = noiseCtx.createGain();
    buffer.copyToChannel(samples, 0);
    noiseNow = noiseCtx.createBufferSource();
    noiseNow.buffer = buffer;
    gain.gain.value = volume;
    noiseNow.connect(gain).connect(noiseCtx.destination);
    noiseNow.start();
  } catch (e) { /* no sound is fine */ }
}
