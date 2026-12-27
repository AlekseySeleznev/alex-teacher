// The "‹ Menu" button that leads back to menu.html, the same in every activity, and the Help window of an activity.
// Use at the end of <body>:  <script src="../../shared/menu-button.js"></script>
//
// Where it stands: always at the top left, before the screen's name (docs/style-rules.md, section 2): in the element with
// data-menu-here, if the app has one (the first place in its header); otherwise it floats in the corner, so the first screen
// leaves about 8.6vh free there. On the inner screens (body.in-game) the way out one level up stands in the same place:
// wayOut() in shared/picture-book.js, in the same .mb look.
// Grade 1 activities add data-grade="1" (or open with ?grade=1) to go back to the grade 1 menu.
//
// Help: an app that sets  window.HELP = { about: 'one sentence', rows: [['Space', 'what it does'], …] }  before this script gets a
// "Help" button (in the element with data-help-here, or beside Menu) and the ? key. A row that begins with [ keys ] shows them as keys.
(() => {
  const script = document.currentScript;
  const grade1 = script.dataset.grade === '1' || new URLSearchParams(location.search).get('grade') === '1';
  if (grade1) document.documentElement.classList.add('g1');     // an app can give the grade 1 pages their own look
  const place = document.querySelector('[data-menu-here]');

  const style = document.createElement('style');
  style.textContent = `
  .mb { box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center; gap: .4em; min-height: 44px; padding: .3em 1em .3em .8em; border: 2px solid #2b2118; border-radius: 99px; background: #fff; color: #2b2118;
    font: 900 clamp(15px, 2.5vh, 28px)/1.1 "Nunito", "Arial Rounded MT Bold", system-ui, sans-serif; text-decoration: none; white-space: nowrap; cursor: pointer; }
  .mb:hover { background: #fdf0cf; } .mb:focus-visible { outline: 3px solid #23746f; outline-offset: 3px; }
  .mb svg { width: .8em; height: .8em; flex: none; }
  .mb-float { position: fixed; left: 2vw; top: 1.8vh; z-index: 2147483000; display: flex; gap: .6vw; }
  .mb-help { width: min(94vw, 105vh); max-height: 92vh; margin: auto; padding: 3vh 3vw; border: 3px solid #2b2118; border-radius: 3vh; background: #fffaf0; color: #2b2118; font: 700 clamp(15px, 2.8vh, 32px)/1.35 "Nunito", "Arial Rounded MT Bold", system-ui, sans-serif; overflow: auto; }
  .mb-help::backdrop { background: #2b211899; }
  .mb-help h2 { font-size: 1.5em; font-weight: 900; margin: 0 0 .3em; } .mb-help p { margin: 0 0 1em; color: #64533f; }
  .mb-help dl { display: grid; grid-template-columns: max-content 1fr; gap: .6em 1em; align-items: center; margin: 0; } .mb-help dt { justify-self: end; display: flex; gap: .3em; font-weight: 900; } .mb-help dd { margin: 0; }
  .mb-help kbd { padding: .15em .6em; border: 2px solid #2b2118; border-bottom-width: 5px; border-radius: .4em; background: #fff; font: inherit; font-weight: 900; white-space: nowrap; }
  .mb-help .mb { margin-top: 1.2em; width: 100%; background: #f6c457; }
  @media print { [data-menu-button], .mb { display: none !important; } }`;
  document.head.appendChild(style);

  // Space and Enter on these buttons press them; they never reach the app behind. A click does not count as "go on" there either.
  const own = node => {
    node.addEventListener('click', e => e.stopPropagation());
    for (const kind of ['keydown', 'keyup']) node.addEventListener(kind, e => { if ([' ', 'Enter'].includes(e.key)) e.stopPropagation(); });
    return node;
  };
  const link = own(document.createElement('a'));
  link.className = 'mb';
  link.href = new URL(grade1 ? '../menu.html?grade=1' : '../menu.html', script.src).href;
  link.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>Menu';
  link.dataset.menuButton = '';
  const home = place || Object.assign(document.createElement('div'), { className: 'mb-float' });
  if (!place) document.body.appendChild(home);
  home.prepend(link);

  if (window.HELP) {
    const box = document.createElement('dialog'), safe = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
    box.className = 'mb-help';
    box.setAttribute('aria-label', 'Help');
    const row = ([what, text]) => `<dt>${what.split('|').map(k => (k[0] === '=' ? safe(k.slice(1)) : `<kbd>${safe(k)}</kbd>`)).join('')}</dt><dd>${safe(text)}</dd>`;
    box.innerHTML = `<h2>${safe(window.HELP.title || document.title)}</h2>${window.HELP.about ? `<p>${safe(window.HELP.about)}</p>` : ''}<dl>${window.HELP.rows.map(row).join('')}</dl><button type="button" class="mb">Got it</button>`;
    for (const kind of ['keydown', 'keyup']) box.addEventListener(kind, e => e.stopPropagation());
    box.addEventListener('click', e => { e.stopPropagation(); if (e.target === box || e.target.closest('.mb')) box.close(); });
    document.body.appendChild(box);
    const button = own(document.createElement('button')), here = document.querySelector('[data-help-here]');
    button.type = 'button';
    button.className = 'mb';
    button.textContent = '? Help';
    button.dataset.menuButton = '';
    button.addEventListener('click', () => { button.blur(); box.showModal(); });
    if (here) here.prepend(button); else link.after(button);
    document.addEventListener('keydown', e => { if (e.key === '?' && !document.querySelector('dialog[open]')) box.showModal(); });
  }

  // ?open=next (from the menu) goes straight to that chapter of a unit's cover: its button is pressed for the teacher
  const chapter = new URLSearchParams(location.search).get('open');
  if (chapter) document.querySelector(`.chapter[data-act="${CSS.escape(chapter)}"]`)?.click();
})();
