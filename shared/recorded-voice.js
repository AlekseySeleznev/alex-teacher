// The voice of Rhymes and Sounds: George's recordings in bank/audio/, made by _sources/voice/record.py.
// "cat" → cat.m4a, "The cat is on the mat." → the-cat-is-on-the-mat.m4a
// What is not recorded (a new word in an app's data.js) is said by the computer's own voice: load shared/british-voice.js too.
//   sayWords(['ship', 'chip'], k => …, 500)   says them one after another
//   hush()                                    stops
//   loadEarly(['ship', 'chip'])               gets them ready
const VOICE_FOLDER = new URL('../bank/audio/', document.currentScript.src).href;
const soundFile = text => `${VOICE_FOLDER}${text.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.m4a`;
// one player for everything: Safari lets a page start only a player that a key or a click has already started
const player = new Audio();
const unlock = () => { player.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='; player.play().catch(() => {}); };
let started = false;
['keydown', 'pointerdown'].forEach(type => addEventListener(type, () => { if (!started) { started = true; unlock(); } }, true));
// on the website the next words load early; opened from the computer they are there at once
const early = new Set();
function loadEarly(list) {
  if (!location.protocol.startsWith('http')) return;
  list.filter(text => !early.has(text)).forEach(text => { early.add(text); fetch(soundFile(text)).catch(() => {}); });
}
// says the words one after another; whenSaid(k) at the start of each, whenSaid(-1) at the end
let sayTurn = 0, sayTimer = null, utterance = null;
let voiceMuted = false;       // "Voice off" in shared/voice-switch.js: nothing is said, and whenSaid is not called
function hush() {
  sayTurn++;
  clearTimeout(sayTimer);
  player.onended = player.onerror = null;
  player.pause();
  try { speechSynthesis.cancel(); } catch (e) { /* no voice */ }
}
function computerVoice(text, done) {
  try {
    utterance = new SpeechSynthesisUtterance(text.replace(/’/g, "'"));
    utterance.lang = 'en-GB';
    utterance.rate = 0.8;
    const voice = britishVoice();
    if (voice) utterance.voice = voice;
    utterance.onend = utterance.onerror = done;
    speechSynthesis.speak(utterance);
  } catch (e) { /* no voice is fine */ }
}
function sayWords(list, whenSaid = () => {}, wait = 0, gap = 380) {
  hush();
  if (voiceMuted) return;
  const turn = sayTurn;
  let k = 0;
  loadEarly(list);
  const next = () => {
    if (turn !== sayTurn) return;
    whenSaid(k < list.length ? k : -1);
    if (k >= list.length) return;
    const text = list[k++];
    const done = () => { if (turn === sayTurn) sayTimer = setTimeout(next, gap); };
    let failed = false;
    const missing = () => {        // no recording: once, although both the file and play() complain
      if (failed || turn !== sayTurn) return;
      failed = true;
      computerVoice(text, done);
    };
    player.onended = done;
    player.onerror = missing;
    player.src = soundFile(text);
    player.play().catch(missing);
  };
  sayTimer = setTimeout(next, wait);
}
try { speechSynthesis.getVoices(); } catch (e) { /* the browser loads its voices now, not at the first word */ }
