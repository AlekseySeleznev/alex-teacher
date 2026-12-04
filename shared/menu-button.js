// Adds the "Menu" button that leads back to menu.html.
// Use at the end of <body>:  <script src="../../shared/menu-button.js"></script>
// If it covers something in an app, add data-corner="top-left" (or top-right, bottom-right),
// or data-offset="120" to move it that many pixels away from the top or bottom edge.
// Grade 1 apps add data-grade="1" (or open with ?grade=1) to go back to the grade 1 menu.
(() => {
  const script = document.currentScript;
  const [v, h] = (script.dataset.corner || 'bottom-left').split('-');

  const offset = Number(script.dataset.offset) || 8;

  const link = document.createElement('a');
  const grade1 = script.dataset.grade === '1' || new URLSearchParams(location.search).get('grade') === '1';
  link.href = new URL(grade1 ? '../menu.html?grade=1' : '../menu.html', script.src).href;
  link.textContent = '🏠 Menu';
  link.tabIndex = -1; // Space and Enter belong to the app, not to this button
  link.style.cssText = `position:fixed; ${v}:${offset}px; ${h}:8px; z-index:2147483000; padding:6px 12px;
    border-radius:999px; background:rgba(255,255,255,.92); color:#1f2a44; border:1px solid rgba(31,42,68,.25);
    box-shadow:0 2px 8px rgba(0,0,0,.18); font:700 14px/1.2 system-ui,sans-serif; text-decoration:none;
    opacity:.75;`;
  link.addEventListener('mouseenter', () => { link.style.opacity = '1'; });
  link.addEventListener('mouseleave', () => { link.style.opacity = '.75'; });
  // some apps move on when you click anywhere; this click must not count
  link.addEventListener('click', e => e.stopPropagation());

  const style = document.createElement('style');
  style.textContent = '@media print { [data-menu-button] { display:none !important; } }';
  link.dataset.menuButton = '';

  document.head.appendChild(style);
  document.body.appendChild(link);
})();
