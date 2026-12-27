// A little stage put together from cut-out pictures: a room (or a park), things and people at any place in it.
// Used where the PLACE is the point: near or far (Unit 1), who is speaking (Unit 2), behind / next to (Unit 3).
// It only draws; the tasks that use it are in shared/unit-scenes.js. No other file is needed (the styles load themselves).
//
//   sceneHtml({ room, rug, items, link, bubble, html, w })
// The stage is 160 wide (w: a narrow one, for pictures among the answers) and 90 high; x is the middle of a thing, y its lower edge (0 = the bottom), h its height.
//   room    'class' (default), 'home' or 'park'
//   rug     { x, w }: the round rug that means HERE (this / these); what is off the rug is THERE (that / those)
//   items   [{ src, x, y, h, z?, flip?, dim? }]   later ones, and a bigger z, stand in front
//   link    [x1, y1, x2, y2]: a dotted line, from a pointing finger to a thing far away
//   bubble  { tail, y, text }: somebody says it; tail: the x over the speaker's head, y: the lower edge of the bubble
//   html    anything else that lies on the stage (the numbered places of a task)
// A card may carry a scene in place of a picture: { scene: {…}, label } (shared/unit-kit.js, shared/quiz.js).

(() => {
  const root = (document.currentScript?.src || '').replace(/shared\/scene\.js.*$/, '');
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = root + 'shared/scene.css';
  document.head.appendChild(css);
})();

const SCENE_W = 160, SCENE_H = 90;
const sceneX = (x, w = SCENE_W) => `${(x / w * 100).toFixed(2)}%`;
const sceneY = y => `${(y / SCENE_H * 100).toFixed(2)}%`;

function sceneItemHtml(it, w) {
  return `<img class="sc-i ${it.flip ? 'flip' : ''} ${it.dim ? 'dim' : ''}" src="${it.src}" alt=""
    style="left: ${sceneX(it.x, w)}; bottom: ${sceneY(it.y)}; height: ${sceneY(it.h)}; z-index: ${it.z ?? 1}">`;
}

function sceneHtml({ room = 'class', rug, items = [], link, bubble, html = '', w = SCENE_W }) {
  const mat = rug ? `<i class="sc-rug" style="left: ${sceneX(rug.x, w)}; width: ${sceneX(rug.w, w)}"></i>` : '';
  const dots = link ? `<svg class="sc-link" viewBox="0 0 ${w} ${SCENE_H}" aria-hidden="true"><path d="M${link[0]} ${SCENE_H - link[1]}L${link[2]} ${SCENE_H - link[3]}"/></svg>` : '';
  // the bubble grows away from the speaker: to the right of one on the left, and the other way round
  const right = bubble && bubble.tail > w / 2;
  const said = bubble ? `<div class="sc-bubble" style="${right ? 'right' : 'left'}: ${sceneX(right ? w - bubble.tail - 6 : bubble.tail - 6, w)}; bottom: ${sceneY(bubble.y)}">${bubble.text}</div>
    <svg class="sc-tail" viewBox="0 0 12 10" style="left: ${sceneX(bubble.tail, w)}; bottom: ${sceneY(bubble.y)}" aria-hidden="true"><path d="M1 0L${right ? 9 : 1} 9L10 0"/></svg>` : '';
  return `<div class="sc" style="--sw: ${w}"><div class="sc-stage ${room}">${mat}${items.map(it => sceneItemHtml(it, w)).join('')}${dots}${html}${said}</div></div>`;
}

// n things of one kind in a row round x; ar: the picture's width divided by its height
function severalThings({ src, ar = 1, x, y, h, n = 3, z = 1, tight = .82 }) {
  const step = h * ar * tight;
  return Array.from({ length: n }, (_, k) => ({ src, x: x + (k - (n - 1) / 2) * step, y: y + (k % 2 ? -1.5 : 0), h, z: z + (k % 2) }));
}
