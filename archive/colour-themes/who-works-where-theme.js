// Colour themes. The pictures are drawn in black, white and two yellows; an SVG filter in
// index.html swaps the yellow for another colour, so the picture files stay as they are.
// Green and red are not offered: they mean "yes" and "no".

const THEME_KEY = 'whoworks_theme';
const PICTURE_YELLOW = [0.906, 0.659, 0.149];   // the main yellow inside the pictures

const THEMES = {
  yellow: {
    name: 'Yellow', recolor: null,
    vars: { accent: '#eab030', pale: '#fbe99b', paper: '#fff8e1', line: '#eee3b8', 'line-2': '#e3d9a8',
      shadow: '#eadfae', edge: '#cfc6a4', dot: '#e3dcc2', soft: '#e9e2c6', deep: '#b9861a', muted: '#6d6650',
      rel: '#1565c0', kid: '#8e24aa' },
  },
  // In blue and purple no other colour is left on screen: "his / her" and Sam's / Alice's frames
  // take a darker shade of the theme, and "he / she" is black so the two still look different.
  blue: {
    name: 'Blue', recolor: '#47a0dc',
    vars: { accent: '#47a0dc', pale: '#c5e2f6', paper: '#edf6fd', line: '#d6e8f5', 'line-2': '#c2dcef',
      shadow: '#cbe2f3', edge: '#a9c3d6', dot: '#cfe0ec', soft: '#d9e6f0', deep: '#2b76aa', muted: '#50626f',
      rel: '#1d1d1f', kid: '#1a6aa8' },
  },
  purple: {
    name: 'Purple', recolor: '#a97fd8',
    vars: { accent: '#a97fd8', pale: '#deccf2', paper: '#f6f1fc', line: '#e6daf4', 'line-2': '#d9c9ee',
      shadow: '#e0d2f1', edge: '#bfb0d4', dot: '#ddd2ea', soft: '#e5dcef', deep: '#7b52aa', muted: '#615670',
      rel: '#1d1d1f', kid: '#7a3aa8' },
  },
  pink: {
    name: 'Pink', recolor: '#ec7fab',
    vars: { accent: '#ec7fab', pale: '#f9cede', paper: '#fdf0f5', line: '#f6dbe6', 'line-2': '#f2cbda',
      shadow: '#f4d1df', edge: '#d8b0c0', dot: '#ecd5de', soft: '#eedbe3', deep: '#b84f7c', muted: '#6f5560',
      rel: '#1d1d1f', kid: '#a62a66' },
  },
  turquoise: {
    name: 'Turquoise', recolor: '#2fb9c6',
    vars: { accent: '#2fb9c6', pale: '#bfeaee', paper: '#ecfafb', line: '#d3eff2', 'line-2': '#bde6ea',
      shadow: '#c6eaee', edge: '#a5cdd1', dot: '#cde5e8', soft: '#d8ebed', deep: '#1f858f', muted: '#496266',
      rel: '#1d1d1f', kid: '#0f6f7a' },
  },
  orange: {
    name: 'Orange', recolor: '#f5923e',
    vars: { accent: '#f5923e', pale: '#fdd9b8', paper: '#fff3ea', line: '#fbe3d0', 'line-2': '#f8d6ba',
      shadow: '#f9dac1', edge: '#dcbba0', dot: '#efdccd', soft: '#f0e0d3', deep: '#bd6516', muted: '#6f5a49',
      rel: '#1d1d1f', kid: '#a35208' },
  },
};

// R - B is zero for black, white and grey, so only the yellow parts change
function recolorMatrix(hex) {
  const spread = PICTURE_YELLOW[0] - PICTURE_YELLOW[2];
  const d = [1, 3, 5].map((at, i) => (parseInt(hex.slice(at, at + 2), 16) / 255 - PICTURE_YELLOW[i]) / spread);
  return [
    1 + d[0], 0, -d[0], 0, 0,
    d[1], 1, -d[1], 0, 0,
    d[2], 0, 1 - d[2], 0, 0,
    0, 0, 0, 1, 0,
  ].map(v => v.toFixed(4)).join(' ');
}

let themeId = 'yellow';

function applyTheme(id) {
  themeId = Object.prototype.hasOwnProperty.call(THEMES, id) ? id : 'yellow';
  const theme = THEMES[themeId];
  const root = document.documentElement;
  Object.entries(theme.vars).forEach(([name, value]) => root.style.setProperty('--' + name, value));
  if (theme.recolor) {
    document.querySelector('#recolor feColorMatrix').setAttribute('values', recolorMatrix(theme.recolor));
    root.style.setProperty('--recolor', 'url(#recolor)');
  } else {
    root.style.removeProperty('--recolor');   // yellow shows the pictures untouched
  }
  document.getElementById('theme-dock').innerHTML = themePicker();   // moves the ring to the chosen circle
}

function savedTheme() {
  try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; }
}

function chooseTheme(id) {
  applyTheme(id);
  try { localStorage.setItem(THEME_KEY, themeId); } catch (e) { /* the choice then lasts until reload */ }
  render();
}

// The picker stays at the bottom of every screen, in #theme-dock (outside #app, which is redrawn).
// data-act="none": a click between the circles must not move the game on
const themePicker = () => `<div class="themes" data-act="none" aria-label="Colours"><span aria-hidden="true">🎨</span>${Object.entries(THEMES).map(([id, t]) =>
  `<button class="swatch ${id === themeId ? 'on' : ''}" style="--swatch: ${t.vars.accent}" data-act="theme"
    data-theme-id="${id}" title="${t.name}" aria-label="${t.name}" aria-pressed="${id === themeId}"></button>`).join('')}</div>`;
