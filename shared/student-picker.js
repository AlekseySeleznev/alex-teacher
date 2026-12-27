// A small circle in the corner: click it (or press R) to pick a student number.
// Boys (1–15) and girls (16–33) take turns: boy, girl, boy, girl… No number comes twice;
// when one group is used up, the other goes on. ↺ starts again (a new class).
// Settings on the script tag: data-first="15" data-total="33"; data-hidden hides the circle until show(true).
// An app with classes calls studentPicker.setClass({ name, boys, total, absent }): that class's numbers,
// absent students never come, and each class keeps its own list of numbers already picked.
// The numbers already picked stay while the browser tab is open (sessionStorage).
// The big number goes back to the corner by itself after a moment, so the question stays visible.
// Apps call studentPicker.autoPick() on the first Space of a new card: it picks only while the switch next to the
// circle says "Auto" (saved in localStorage 'studentPicker_auto'); turned off, the circle still picks on a click or R.
// An app that shows the student itself listens for 'studentpicker:picked' (detail: the number, when it lands) and
// 'studentpicker:closed' (the big number has gone); studentPicker.count() gives { picked, total }, reset() starts again.
// data-classes (with shared/classes.js before it): the class that is here now and its absent children. Beside the circle
// stands one button with the class; it opens the window with everything else (absent, start again, Auto).
(() => {
  const script = document.currentScript;
  let FIRST = Number(script.dataset.first) || 15;
  let TOTAL = Number(script.dataset.total) || 33;
  let KEY = 'grade1StudentPicker';
  let away = [];   // absent today: never picked
  const sound = name => window.uiSound && uiSound[name] && uiSound[name]();

  let picked = [];
  const load = () => {
    picked = [];
    try { picked = JSON.parse(sessionStorage.getItem(KEY) || '[]'); } catch (e) { /* private window */ }
  };
  load();
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(picked)); } catch (e) { /* ignore */ } };

  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  // the numbers that may come next: the other group than last time (a boy first)
  function pool() {
    const left = n => !picked.includes(n) && !away.includes(n);
    const boys = range(1, FIRST).filter(left);
    const girls = range(FIRST + 1, TOTAL).filter(left);
    const last = picked[picked.length - 1];
    const girlsTurn = last !== undefined && last <= FIRST;
    const turn = girlsTurn ? girls : boys;
    return turn.length ? turn : (girlsTurn ? boys : girls);
  }

  const style = document.createElement('style');
  style.textContent = `
  .sp-corner { position: fixed; right: 12px; bottom: 10px; z-index: 50; display: flex; align-items: center; gap: 6px; }
  .sp-circle { width: clamp(52px, 8vh, 84px); height: clamp(52px, 8vh, 84px); border-radius: 50%;
    border: 4px solid #2b2118; background: #fff; color: #2b2118; cursor: pointer;
    font: 900 clamp(1.2rem, 3.4vh, 2rem)/1 "Arial Rounded MT Bold", ui-rounded, system-ui, sans-serif;
    box-shadow: 0 4px 0 #ead9bd; transition: transform .12s; }
  .sp-circle:hover { transform: scale(1.08); }
  .sp-reset { width: 30px; height: 30px; border-radius: 50%; border: 2px solid #ead9bd; background: #fff; color: #7a6a58; cursor: pointer; font-size: 15px; opacity: .7; }
  .sp-reset:hover { opacity: 1; }
  .sp-auto { height: 30px; padding: 0 10px; border-radius: 15px; border: 2px solid #2b2118; background: #2b2118; color: #fff;
    font: 800 12px system-ui, sans-serif; cursor: pointer; }
  .sp-auto.off { background: #fff; color: #7a6a58; border-color: #ead9bd; text-decoration: line-through; }
  .sp-left { font: 700 12px system-ui, sans-serif; color: #7a6a58; }
  .sp-class { display: grid; justify-items: start; min-height: 44px; padding: .2em .9em; border: 3px solid #2b2118; border-radius: 1em; background: #fff; color: #2b2118; cursor: pointer;
    font: 900 clamp(15px, 2.4vh, 26px)/1.15 "Nunito", "Arial Rounded MT Bold", system-ui, sans-serif; }
  .sp-class:hover { background: #fdf0cf; } .sp-class .sp-left { font: inherit; font-weight: 700; color: #64533f; }
  .sp-overlay { position: fixed; inset: 0; z-index: 60; display: none; place-items: center; background: rgba(43, 33, 24, .35); }
  .sp-overlay.show { display: grid; }
  .sp-big { display: grid; place-items: center; width: min(56vh, 70vw); aspect-ratio: 1; border-radius: 50%;
    background: #fff; border: 12px solid var(--sp-c, #2b2118); color: var(--sp-c, #2b2118);
    font: 900 min(30vh, 38vw)/1 "Arial Rounded MT Bold", ui-rounded, system-ui, sans-serif;
    box-shadow: 0 14px 0 rgba(0, 0, 0, .15); }
  .sp-big.land { animation: sp-land .45s cubic-bezier(.2, 1.6, .4, 1); }
  @keyframes sp-land { from { transform: scale(.6); } to { transform: scale(1); } }`;
  document.head.appendChild(style);

  const corner = document.createElement('div');
  corner.className = 'sp-corner';
  const withClasses = 'classes' in script.dataset && window.Classes;
  corner.innerHTML = withClasses ? '<button type="button" class="sp-circle" title="Choose a student (R)">🎲</button><button type="button" class="sp-class" title="The class, and who is absent"><b></b><span class="sp-left"></span></button>'
    : '<span class="sp-left"></span><button type="button" class="sp-reset" title="Start again (new class)">↺</button><button type="button" class="sp-circle" title="Pick a student (R)">🎲</button><button type="button" class="sp-auto" title="Pick a student by itself on each new question"></button>';
  const overlay = document.createElement('div');
  overlay.className = 'sp-overlay';
  overlay.innerHTML = '<div class="sp-big"></div>';
  document.body.append(corner, overlay);
  const circle = corner.querySelector('.sp-circle');
  const big = overlay.querySelector('.sp-big');
  const leftText = corner.querySelector('.sp-left');

  const colour = n => (n <= FIRST ? '#2e6bd6' : '#d6336c');
  function showCorner() {
    const last = picked[picked.length - 1];
    circle.textContent = last || '🎲';
    circle.style.color = last ? colour(last) : '';
    circle.style.borderColor = last ? colour(last) : '';
    const left = Math.max(0, TOTAL - away.length - picked.length);
    leftText.textContent = withClasses ? (picked.length ? `${left} left` : `${TOTAL - away.length} here`) : picked.length ? `${left} left` : '';
  }
  showCorner();

  let rolling = false;
  function pick() {
    if (rolling) return;
    if (!pool().length) picked = []; // everybody had a turn: start again
    const choices = pool();
    if (!choices.length) return;
    const result = choices[Math.floor(Math.random() * choices.length)];
    rolling = true;
    overlay.classList.add('show');
    big.classList.remove('land');
    let steps = 0;
    const spin = () => {
      const n = choices[Math.floor(Math.random() * choices.length)];
      big.textContent = n;
      big.style.setProperty('--sp-c', '#c9b89c');
      sound('roll');
      steps++;
      if (steps < 14) { setTimeout(spin, 40 + steps * 6); return; }
      picked.push(result);
      save();
      big.textContent = result;
      big.style.setProperty('--sp-c', colour(result));
      void big.offsetWidth;
      big.classList.add('land');
      sound('student');
      showCorner();
      rolling = false;
      document.dispatchEvent(new CustomEvent('studentpicker:picked', { detail: result }));
      const shownNow = result;
      setTimeout(() => { if (big.textContent === String(shownNow)) close(); }, 1600);
    };
    spin();
  }

  const isOpen = () => overlay.classList.contains('show');
  function close() {
    if (rolling || !isOpen()) return;
    overlay.classList.remove('show');
    document.dispatchEvent(new CustomEvent('studentpicker:closed'));
  }

  function reset() {
    picked = [];
    save();
    showCorner();
  }
  const count = () => ({ picked: picked.length, total: Math.max(0, TOTAL - away.length) });

  circle.addEventListener('click', e => { e.stopPropagation(); circle.blur(); pick(); });
  let auto = true;
  try { auto = localStorage.getItem('studentPicker_auto') !== 'off'; } catch (e) { /* private window */ }
  // the switch: does a new question pick a student by itself?
  function setAuto(on) {
    auto = on;
    try { localStorage.setItem('studentPicker_auto', auto ? 'on' : 'off'); } catch (err) { /* ignore */ }
    showAuto();
    document.dispatchEvent(new CustomEvent('studentpicker:auto'));
  }
  const autoBtn = corner.querySelector('.sp-auto');
  function showAuto() {
    if (!autoBtn) return;
    autoBtn.textContent = 'Auto';
    autoBtn.classList.toggle('off', !auto);
    autoBtn.setAttribute('aria-pressed', String(auto));
    autoBtn.title = auto ? 'Auto pick is ON: a new question picks a student. Click to turn off.' : 'Auto pick is OFF: click the circle or press R to pick. Click to turn on.';
  }
  showAuto();
  autoBtn?.addEventListener('click', e => { e.stopPropagation(); autoBtn.blur(); setAuto(!auto); sound('button'); });
  corner.querySelector('.sp-reset')?.addEventListener('click', e => {
    e.stopPropagation();
    e.currentTarget.blur();
    reset();
    sound('button');
  });
  corner.querySelector('.sp-class')?.addEventListener('click', e => {
    e.stopPropagation();
    e.currentTarget.blur();
    sound('button');
    Classes.open({ again: reset, auto: () => auto, setAuto });
  });
  // picks only while the switch is on; tells the app whether it did
  const autoPick = () => { if (!auto || corner.style.display === 'none') return false; pick(); return true; };
  overlay.addEventListener('click', e => { e.stopPropagation(); close(); });
  // while the big number is open, keys only close it and never reach the app
  document.addEventListener('keydown', e => {
    if (document.querySelector('dialog[open]')) return;   // a window of the app is open: the keys belong to it
    if (isOpen()) { e.preventDefault(); e.stopImmediatePropagation(); if (e.key !== 'r' && e.key !== 'R') close(); return; }
    if (corner.style.display === 'none') return;
    if ((e.key === 'r' || e.key === 'R') && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); e.stopImmediatePropagation(); pick(); }
  }, true);

  if ('hidden' in script.dataset) corner.style.display = 'none';
  // the circle only where the app wants it; R works only while it is shown
  const show = on => { corner.style.display = on ? '' : 'none'; if (!on) close(); };
  function setClass({ name, boys, total, absent = [] }) {
    KEY = 'studentPicker_' + String(name).replace(/\W/g, '_');
    FIRST = boys;
    TOTAL = total;
    away = absent.filter(n => n >= 1 && n <= total);
    load();
    picked = picked.filter(n => n <= total && !away.includes(n));
    showCorner();
  }

  if (withClasses) {
    const fromList = () => {
      const c = Classes.current();
      corner.querySelector('.sp-class b').textContent = c.name;
      setClass({ name: c.id, boys: c.boys, total: c.total, absent: [...Classes.absent()] });
    };
    fromList();
    document.addEventListener('classes:changed', fromList);
  }
  const isAuto = () => auto && corner.style.display !== 'none';

  window.studentPicker = { pick, autoPick, isAuto, isOpen, show, setClass, count, reset };
})();
