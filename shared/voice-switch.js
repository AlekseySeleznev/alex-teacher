// "Voice on / Voice off" at the top right: silences the spoken voice, as Mute on a remote does, until it is switched on again.
// Each computer remembers it for each game. The other sounds stay. Used by Rhymes and Stories (Mystery Box has its own).
// Load it after shared/recorded-voice.js and before the app:
//   <script src="../../shared/voice-switch.js" data-save="stories_voice"></script>      the name it is saved under; data-key="V" when M is taken
//   voiceIsOn()                    for a screen that needs something else when nobody speaks
//   onVoiceSwitch = on => { … }    called after every switch
// The button is not part of the app's screens: it keeps its corner while they change, and the app's own teacher's bar stands to the left of it.
(() => {
  const { save, key = 'M' } = document.currentScript.dataset;
  let on = true;
  try { on = localStorage.getItem(save) !== 'off'; } catch (e) { /* private window */ }
  window.voiceIsOn = () => on;
  window.onVoiceSwitch = () => {};

  const style = document.createElement('style');
  style.textContent = `
  .voice-switch { position: fixed; top: 1.4vh; right: 1.6vw; z-index: 6; box-sizing: border-box; width: calc(15vh + 2.2vw); display: flex; align-items: center; justify-content: center; gap: .4em;
    padding: .8vh 0; border: .3vh solid var(--edge); border-radius: 99px; background: var(--card); color: inherit; font-size: 2.2vh; font-weight: 700; white-space: nowrap; opacity: .92; }
  .voice-switch:hover, .voice-switch:focus-visible { opacity: 1; }
  .voice-switch svg { width: 1.25em; height: 1.25em; flex: none; }
  .voice-off .voice-switch { border-color: var(--no); color: var(--no); }
  #app .teacher { right: calc(15vh + 4.4vw); }
  .voice-off .teacher [data-act="listen"] { display: none; }
  /* a 4:3 screen has little room beside the name of the game: only the little speaker */
  @media (max-aspect-ratio: 3/2) { .in-game .voice-switch { width: calc(5vh + 1vw); } .in-game .voice-switch span { display: none; } .in-game #app .teacher { right: calc(5vh + 3.2vw); } }
  @media print { .voice-switch { display: none; } }`;
  document.head.appendChild(style);

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'voice-switch';
  button.title = `${key}: the voice on or off`;
  function draw() {
    voiceMuted = !on;           // shared/recorded-voice.js
    document.body.classList.toggle('voice-off', !on);
    button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5h4l5-4.5v14l-5-4.5H3z" fill="currentColor"/>${
      on ? '<path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>' : '<path d="M16 9.5l5 5M21 9.5l-5 5"/>'}</svg><span>${on ? 'Voice on' : 'Voice off'}</span>`;
    button.setAttribute('aria-label', on ? 'Voice on' : 'Voice off');
  }
  function turn() {
    on = !on;
    if (!on) hush();
    try { localStorage.setItem(save, on ? 'on' : 'off'); } catch (e) { /* lasts until reload */ }
    draw();
    window.onVoiceSwitch(on);
  }
  // the click and Space on this button never reach the app: there they would mean "go on"
  button.addEventListener('click', e => { e.stopPropagation(); button.blur(); turn(); });
  for (const kind of ['keydown', 'keyup']) button.addEventListener(kind, e => { if ([' ', 'Enter'].includes(e.key)) e.stopPropagation(); });
  document.addEventListener('keydown', e => { if (e.code === `Key${key}` && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey) turn(); });
  document.body.appendChild(button);
  draw();
})();
