// Weather on the screen: while a question or a dialogue step is about one weather, the page around the cards
// shows it, as a little hint: rain falls, snow drifts, leaves blow in the wind, the sun shines (and on a hot day
// the air shimmers), frost sits in the corners on a cold day.
//
// The app calls weatherFx('windy') whenever it draws a screen (weatherFx(null) for none). The same weather again
// changes nothing, so it keeps running smoothly while the class answers; a new one fades the old one out.
// The weather lives in a layer BEHIND the app, like shared/surprises.js, so it never covers text or pictures.
// Under prefers-reduced-motion only the still parts stay (the sun, the frost). Styles: shared/picture-book.css.

const WEATHER_FX_ROOT = (document.currentScript?.src || '').replace(/shared\/weather-fx\.js.*$/, '');
let weatherFxNow = null;

const fxBetween = (lo, hi) => lo + Math.random() * (hi - lo);
// n little things, each starting somewhere in its loop, so the weather is already there when the screen comes
function fxMany(box, n, cls, make) {
  for (let k = 0; k < n; k++) {
    const el = document.createElement('i');
    el.className = cls;
    const { dur, style = '' } = make(k);
    el.style.cssText = `${style} animation-duration: ${dur}s; animation-delay: -${fxBetween(0, dur)}s;`;
    box.append(el);
  }
}
const fxSun = (box, cls = '') => box.insertAdjacentHTML('beforeend', `<div class="fx-sun ${cls}"><i></i><b></b></div>`);

const WEATHER_FX = {
  raining(box) {
    fxMany(box, 70, 'drop', () => ({ dur: fxBetween(.8, 1.3), style: `left: ${fxBetween(-5, 102)}vw; --h: ${fxBetween(3, 6)}vh;` }));
  },
  snowing(box) {
    fxMany(box, 45, 'flake', () => ({ dur: fxBetween(8, 14),
      style: `left: ${fxBetween(0, 100)}vw; --s: ${fxBetween(1.2, 2.6)}vh; --dx: ${fxBetween(-6, 6)}vw;` }));
  },
  windy(box) {
    fxMany(box, 8, 'gust', () => ({ dur: fxBetween(3, 5), style: `top: ${fxBetween(5, 85)}vh; --w: ${fxBetween(12, 22)}vw;` }));
    fxMany(box, 9, 'leaf', () => ({ dur: fxBetween(6, 9), style: `top: ${fxBetween(0, 75)}vh; --s: ${fxBetween(6, 9)}vh;
      background-image: url("${WEATHER_FX_ROOT}bank/images/surprises/leaf.png");` }));
  },
  sunny(box) { fxSun(box); },
  hot(box) {
    fxSun(box, 'hot');
    fxMany(box, 9, 'heat', () => ({ dur: fxBetween(3, 5), style: `left: ${fxBetween(0, 96)}vw;` }));
  },
  cold(box) {
    fxMany(box, 30, 'spark', () => ({ dur: fxBetween(2, 4),
      style: `left: ${fxBetween(0, 100)}vw; top: ${fxBetween(0, 100)}vh; --s: ${fxBetween(2, 3.6)}vh;` }));
  },
};

function weatherFx(w) {
  w = w ? String(w).replace(/-2$/, '') : null;
  if (!WEATHER_FX[w]) w = null;
  if (w === weatherFxNow) return;
  weatherFxNow = w;
  document.querySelectorAll('.weather-fx').forEach(old => {
    old.classList.add('going');
    setTimeout(() => old.remove(), 700);
  });
  if (!w) return;
  const box = document.createElement('div');
  box.className = `weather-fx ${w}`;
  box.setAttribute('aria-hidden', 'true');
  WEATHER_FX[w](box);
  document.body.prepend(box);
}
