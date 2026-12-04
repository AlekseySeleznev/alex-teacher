// Soft interface sounds, made in the browser (no sound files).
// Used by grade 1 apps. uiSound.tick() next card · pop() answer · done() end of round · click() button · roll() picker · ding() picked
// The 🔔 button (id="sound-toggle") turns them off; the choice is remembered.
(() => {
  const KEY = 'grade1UiSounds';
  let on = true;
  try { on = localStorage.getItem(KEY) !== 'off'; } catch (e) { /* private window */ }
  let ctx = null;

  // one soft note: frequency, start delay, length (seconds), loudness, wave
  function note(freq, delay = 0, length = .12, volume = .06, type = 'sine') {
    if (!on) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
      const t = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(volume, t + .01);
      gain.gain.exponentialRampToValueAtTime(.0001, t + length);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + length + .02);
    } catch (e) { /* no sound is fine */ }
  }

  window.uiSound = {
    tick:  () => note(520, 0, .07, .04),
    click: () => note(440, 0, .05, .035, 'triangle'),
    pop:   () => { note(660, 0, .1, .05, 'triangle'); note(990, .07, .16, .05, 'triangle'); },
    done:  () => [523, 659, 784, 1047].forEach((f, i) => note(f, i * .11, .35, .05, 'triangle')),
    roll:  () => note(760 + Math.random() * 200, 0, .03, .02),
    ding:  () => { note(1319, 0, .7, .06); note(1976, 0, .5, .025); },
  };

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
      uiSound.click();
    });
  });
})();
