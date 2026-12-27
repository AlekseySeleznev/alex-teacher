// Story pictures. Load after data.js:   storyPic(4, 0)  →  the html of picture 1 of the Unit 4 story
// A picture that is drawn (STORIES[4].drawn has its number) is images/unit-04/1.webp. All the others are put together here from
// the pictures we have; a few things (doors, clocks, the barn …) are drawn below in DRAW. The styles are in stage.css.
// Pages in another folder set STAGE_ROOT first (the way from the page to the project folder, with a / at the end).

const stageRoot = () => (typeof STAGE_ROOT === 'string' ? STAGE_ROOT : '../../');
const INK = '#3b2a1e';
const svg = (w, h, inner) => ({ w, h, html: `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><g fill="none" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${inner}</g></svg>` });
const rect = (x, y, w, h, fill, r = 1.5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const says = (x, y, size, text, fill = INK) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="900" text-anchor="middle" fill="${fill}" stroke="none" font-family="Nunito, sans-serif">${text}</text>`;

function clockFace(hour, minute) {
  const hand = (turn, length, width) => { const a = turn * Math.PI / 180; return `<path d="M50 50L${(50 + length * Math.sin(a)).toFixed(1)} ${(50 - length * Math.cos(a)).toFixed(1)}" stroke-width="${width}"/>`; };
  const numbers = Array.from({ length: 12 }, (_, k) => { const a = (k + 1) * Math.PI / 6; return says((50 + 35 * Math.sin(a)).toFixed(1), (54.6 - 35 * Math.cos(a)).toFixed(1), 13, k + 1); }).join('');
  return svg(100, 100, `<circle cx="50" cy="50" r="47" fill="#fffdf6" stroke-width="5"/>${numbers}${hand(hour * 30 + minute / 2, 17, 5)}${hand(minute * 6, 27, 3.6)}<circle cx="50" cy="50" r="3" fill="${INK}"/>`);
}
const barn = open => svg(150, 120, `
  <path d="M10 54L75 8L140 54V116H10Z" fill="#c9553a"/><path d="M2 58L75 5L148 58" stroke-width="6" stroke="#7b3a25"/><path d="M26 54V116M124 54V116" stroke="#a5402a" stroke-width="1.6"/>
  ${open
    ? `${rect(44, 56, 62, 60, '#4a3324')}<path d="M44 116V56L22 64V118Z" fill="#8a5a34"/><path d="M106 116V56L128 64V118Z" fill="#8a5a34"/>`
    : `${rect(44, 56, 62, 60, '#8a5a34')}<path d="M75 56V116M44 56L75 116M75 56L44 116M75 56L106 116M106 56L75 116" stroke-width="2"/>${rect(66, 82, 18, 6, '#e8c37a')}`}
  ${rect(112, 74, 20, 20, '#2f2119')}<path d="M112 84H132M122 74V94" stroke="#e8d9b8" stroke-width="${open ? 0 : 0}"/>`);

const DRAW = {
  'cupboard-shut': () => svg(90, 110, `${rect(4, 4, 82, 98, '#d98a45', 3)}${rect(1, 2, 88, 9, '#e39a55', 2)}<path d="M45 11V102" /><path d="M10 18H39V95H10ZM51 18H80V95H51Z" stroke-width="1.6" stroke="#8f5426"/><circle cx="41" cy="58" r="2.6" fill="#8f5426"/><circle cx="49" cy="58" r="2.6" fill="#8f5426"/><path d="M10 102V108M80 102V108" stroke-width="6"/>`),
  frame: () => svg(100, 110, `${rect(3, 3, 94, 104, '#b9793f', 3)}${rect(12, 12, 76, 86, '#fffaf0', 1)}`),
  doorway: () => svg(76, 130, `${rect(3, 3, 70, 127, '#a9713e', 2)}${rect(10, 10, 56, 120, '#26304d', 1)}<path d="M52 22a7 7 0 1 0 8 9a6 6 0 0 1-8-9z" fill="#f6e3a1" stroke="none"/><circle cx="22" cy="28" r="1.4" fill="#f6e3a1" stroke="none"/><circle cx="36" cy="18" r="1.2" fill="#f6e3a1" stroke="none"/>`),
  opening: () => svg(76, 130, `${rect(3, 3, 70, 127, '#a9713e', 2)}${rect(10, 10, 56, 120, '#f3dfae', 1)}`),
  'window-night': () => svg(100, 100, `${rect(3, 3, 94, 94, '#a9713e', 2)}${rect(11, 11, 78, 78, '#33406b', 1)}<path d="M76 20a9 9 0 1 0 8 13a8 8 0 0 1-8-13z" fill="#f6e3a1" stroke="none"/><g fill="#f6e3a1" stroke="none"><circle cx="24" cy="24" r="1.5"/><circle cx="40" cy="36" r="1.2"/><circle cx="58" cy="20" r="1.3"/></g>`),
  pegs: () => svg(120, 34, `${rect(3, 4, 114, 14, '#8a5a34', 2)}${[18, 46, 74, 102].map(x => `<path d="M${x} 9V20C${x} 29 ${x + 11} 29 ${x + 11} 21" stroke-width="4"/>`).join('')}`),
  plate: () => svg(100, 26, '<ellipse cx="50" cy="13" rx="47" ry="10.5" fill="#fffdf6"/><ellipse cx="50" cy="12" rx="31" ry="6" stroke-width="1.4"/><g fill="#e9b28f" stroke="none"><circle cx="40" cy="12" r="2"/><circle cx="55" cy="14" r="1.6"/><circle cx="62" cy="10" r="1.8"/><circle cx="48" cy="9.6" r="1.3"/></g>'),
  heart: () => svg(100, 90, '<path d="M50 84C-22 40 20-12 50 22C80-12 122 40 50 84Z" fill="#d8483b"/>'),
  notes: () => svg(100, 90, `<g fill="${INK}"><path d="M26 66V22L62 14V58" stroke-width="5" fill="none"/><ellipse cx="18" cy="67" rx="9" ry="7"/><ellipse cx="54" cy="59" rx="9" ry="7"/><path d="M86 48V16C88 24 96 24 95 34" stroke-width="4" fill="none"/><ellipse cx="80" cy="49" rx="7" ry="5.5"/></g>`),
  bang: () => svg(100, 100, `<path d="${Array.from({ length: 22 }, (_, k) => { const r = k % 2 ? 27 : [48, 41, 46][k % 3], a = k * Math.PI / 11; return `${k ? 'L' : 'M'}${(50 + r * Math.sin(a)).toFixed(1)} ${(50 - r * Math.cos(a)).toFixed(1)}`; }).join('')}Z" fill="#f9d25c"/>`),
  longarm: () => svg(60, 110, `<path d="M8 108L40 18" stroke-width="15"/><path d="M8 108L40 18" stroke="#d9a35c" stroke-width="10"/><path d="M14 92L20 95M20 74L26 77M26 57L32 60M32 40L38 43" stroke-width="1.8"/><path d="M33 20C24 6 44-2 47 9M40 22C52 26 60 14 51 8" stroke-width="8"/><path d="M33 20C24 6 44-2 47 9M40 22C52 26 60 14 51 8" stroke="#d9a35c" stroke-width="4"/>`),
  'photo-sam': () => svg(100, 110, `<g transform="rotate(-3 50 55)">${rect(5, 5, 90, 100, '#fffaf0', 2)}<rect x="13" y="13" width="74" height="74" fill="#d9c19a" stroke-width="1.4"/><image href="${stageRoot()}bank/images/cast-new/sam/sitting.png" x="18" y="17" width="64" height="70" preserveAspectRatio="xMidYMax meet" style="filter: sepia(1)"/></g>`),
  no: () => svg(100, 100, '<path d="M16 18C36 38 62 62 85 84M84 15C64 36 38 62 15 86" stroke="#d8483b" stroke-width="15"/>'),
  smile: () => svg(100, 100, '<circle cx="50" cy="50" r="46" fill="#f9d25c" stroke-width="3.4"/><path d="M34 34V44M66 34V44" stroke-width="6"/><path d="M24 58C32 84 68 84 76 58Z" fill="#fffdf6" stroke-width="3.4"/>'),
  bone: () => svg(120, 64, '<path d="M34 23C34 4 8 4 11 22C-3 28 3 46 14 45C16 62 38 58 37 42L83 40C85 59 110 57 107 41C121 36 117 18 105 20C105 3 80 3 82 22Z" fill="#fffaf0" stroke-width="3"/>'),
  cube: () => svg(100, 100, '<path d="M8 34L58 40V94L8 84Z" fill="#8fc1e3"/><path d="M58 40L92 24V76L58 94Z" fill="#6ba3cb"/><path d="M8 34L44 18L92 24L58 40Z" fill="#bcdcf0"/>'),
  tube: () => svg(120, 70, '<path d="M10 14L88 22V48L10 58Z" fill="#8cc9b5"/><path d="M10 12V60" stroke-width="7"/><path d="M88 26L98 29V41L88 45Z" fill="#fffaf0"/><path d="M98 25H110V45H98Z" fill="#d8483b"/><path d="M34 28L68 31V40L34 45Z" fill="#fffaf0" stroke-width="1.6"/>'),
  ring: () => svg(90, 110, '<circle cx="45" cy="70" r="31" stroke-width="14"/><circle cx="45" cy="70" r="31" stroke="#f2c84b" stroke-width="9"/><path d="M25 18L35 6H55L65 18L45 40Z" fill="#bfe3f2"/><path d="M25 18H65M38 18L45 40L52 18" stroke-width="1.8"/>'),
  barn: () => barn(false),
  'barn-open': () => barn(true),
};
const drawThing = name => {
  if (DRAW[name]) return DRAW[name]();
  let m = name.match(/^clock(\d\d?)(\d\d)?$/);
  if (m) return name === 'clock10' ? clockFace(10, 0) : clockFace(Number(m[1]), Number(m[2] || 0));
  m = name.match(/^tag(\d+)$/);
  return m ? svg(m[1].length > 2 ? 78 : 58, 40, `${rect(2, 2, m[1].length > 2 ? 74 : 54, 36, '#fffdf6', 8)}${says(m[1].length > 2 ? 39 : 29, 30.5, 30, m[1])}`) : null;
};
// a name from PICS, 'sam/happy' = a pose in cast-new, or a whole path from the project folder ('bank/…/cow.webp')
const picSrc = name => stageRoot() + (/\.\w+$/.test(name) ? name : name.includes('/') ? `${C}${name}.png` : PICS[name]);

const TURNS = { lie: 'rotate(90deg)', turn: 'rotate(62deg)', lean: 'rotate(11deg)', jump: 'rotate(-20deg)' };
function stageItem([name, x, y, h, how]) {
  const at = `left: ${(x / 1.5).toFixed(2)}%; bottom: ${y}%; height: ${h}%;`;
  const turn = how === 'flip' ? ' transform: scaleX(-1);' : TURNS[how] ? ` transform: ${TURNS[how]};` : '';
  const own = drawThing(name);
  if (own) return `<i class="st-i" style="${at} aspect-ratio: ${own.w} / ${own.h};${turn}">${own.html}</i>`;
  return `<img class="st-i" src="${picSrc(name)}" alt="" style="${at}${turn}">`;
}
function stageHtml({ bg, items, old, photo }) {
  const place = PLACES[bg];
  const back = place.src ? `background-image: url('${stageRoot()}${place.src}'); background-size: ${place.zoom || 100}% auto; background-position: ${place.x ?? 50}% ${place.y ?? 50}%;` : '';
  return `<div class="st ${place.room || ''} ${old ? 'old' : ''} ${photo ? 'photo' : ''}" style="${back}">${items.map(stageItem).join('')}</div>`;
}
const twoDigits = n => String(n).padStart(2, '0');
const isDrawn = (unit, k) => Boolean(STORIES[unit].drawn?.includes(k + 1));
const drawnSrc = (unit, k) => `${stageRoot()}apps/stories/images/unit-${twoDigits(unit)}/${k + 1}.webp`;
// clocks and numbers must be exact, so they are never drawn by Midjourney: they lie on a drawn picture too
const EXACT = /^(clock|tag)/;
function storyPic(unit, k) {
  const { stage } = STORIES[unit].frames[k];
  if (!isDrawn(unit, k)) return stageHtml(stage);
  return `<div class="st ${stage.old ? 'old' : ''} ${stage.photo ? 'photo' : ''}"><img class="st-full" src="${drawnSrc(unit, k)}" alt="">${stage.items.filter(it => EXACT.test(it[0])).map(stageItem).join('')}</div>`;
}

// the round portrait of somebody who speaks
function portrait(who) {
  const c = CAST[who];
  if (who === 'n') return `<i class="face book" title="${c.name}"><img src="${stageRoot()}shared/icons/words.png" alt=""></i>`;
  if (who === 'all') return `<i class="face three" title="${c.name}">${['sam', 'robot', 'alice'].map(w => `<b style="${faceStyle(CAST[w])}"></b>`).join('')}</i>`;
  return `<i class="face" title="${c.name}" style="${faceStyle(c)}"></i>`;
}
const faceStyle = ({ src, head: [size, x, y] }) => `background-image: url('${stageRoot()}${src}'); background-size: ${size}% auto; background-position: ${x}% ${y}%`;
