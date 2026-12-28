// The drawings of Quick Games: the tiger, the window, the magic frame, the nut. Painted like our pictures: flat colour that does
// not quite reach a thin, uneven ink line (the filter #ink-hand makes both a little shaky).
// When a real picture is there, put it in images/ (parrot.webp, tiger-asleep.webp, tiger-awake.webp) and write its name in PAINTED.
const PAINTED = [];

document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="ink-hand" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`);
const drawing = (view, inner, cls = '') => `<svg class="art ${cls}" viewBox="${view}" aria-hidden="true"><g filter="url(#ink-hand)">${inner}</g></svg>`;
const paint = (d, fill, more = '') => `<path class="paint" d="${d}" fill="${fill}" ${more}/>`;
const edge = (d, more = '') => `<path class="edge" d="${d}" ${more}/>`;
const painted = name => `<img class="art" src="images/${name}.webp" alt="">`;

// ── THE TIGER ──────────────────────────────────────────────────
const FUR = '#ee9a3d', CREAM = '#fff1d6', STRIPE = '#4a2e1c';
const stripes = list => list.map(d => paint(d, STRIPE)).join('');
const TIGER_BODY = `
  ${edge('M392 196 C446 204 470 172 452 140', 'style="stroke-width:25"')}
  <path d="M392 196 C446 204 470 172 452 140" fill="none" stroke="${FUR}" stroke-width="18" stroke-linecap="round"/>
  <path d="M417 187 L425 209 M441 172 L460 186 M445 150 L466 152" stroke="${STRIPE}" stroke-width="7" fill="none" stroke-linecap="round"/>
  ${paint('M148 214 C140 150 170 88 250 80 C330 70 398 104 406 168 C408 196 400 214 386 217 C310 222 220 222 148 214Z', FUR)}
  ${paint('M176 214 C200 192 290 190 330 214 C280 221 220 220 176 214Z', CREAM)}
  ${paint('M300 214 C290 168 330 146 366 158 C396 170 402 202 390 216 C360 222 326 220 300 214Z', '#f3a850')}
  ${stripes(['M222 86 C226 104 226 124 218 142 C214 122 212 104 214 88Z', 'M258 79 C264 100 264 122 256 144 C250 122 248 100 249 80Z', 'M296 79 C304 96 306 112 300 130 C292 114 288 98 288 79Z', 'M334 87 C344 100 348 112 346 126 C336 114 328 102 326 85Z',
    'M364 104 C376 114 382 126 383 138 C372 130 362 118 357 101Z'])}
  ${edge('M148 216 C138 150 168 86 250 78 C332 68 400 102 408 168 C411 198 402 216 386 219 C310 224 220 224 148 216')}
  ${edge('M302 216 C290 168 330 144 366 156')}`;
const PAWS = `
  ${paint('M34 226 C30 206 52 196 80 198 C104 200 112 214 106 227 C84 233 54 232 34 226Z', '#f3a850')}${paint('M128 227 C124 208 146 198 172 200 C196 202 204 216 197 228 C176 233 148 233 128 227Z', '#f3a850')}
  ${edge('M32 228 C28 206 52 194 80 196 C106 198 114 214 108 229 C84 235 54 234 32 228 M56 230 V218 M80 231 V218 M126 229 C122 208 146 196 172 198 C198 200 206 216 199 230 C176 235 148 235 126 229 M150 231 V219 M174 231 V219')}`;
const CHEST = paint('M60 160 C52 190 54 212 66 222 H192 C204 200 204 176 194 150Z', FUR) + paint('M88 176 C92 200 104 214 118 222 C134 214 146 200 148 176Z', CREAM) + edge('M58 160 C50 190 50 208 56 220');
const tigerHead = face => `
  ${paint('M50 76 C38 52 48 34 66 36 C80 40 88 52 90 66Z M182 76 C196 54 186 34 168 36 C152 40 144 52 142 66Z', FUR)}${paint('M58 68 C52 54 56 46 66 47 C74 50 78 58 79 66Z M174 68 C181 54 176 46 168 47 C158 50 154 58 153 66Z', '#5a3a26')}
  ${edge('M48 78 C36 50 48 31 67 34 C82 38 90 52 92 66 M184 78 C198 52 186 31 167 34 C150 38 142 52 140 66')}
  ${paint('M34 130 C30 84 70 60 116 60 C164 60 204 86 198 132 C194 176 160 200 116 200 C72 200 38 174 34 130Z', FUR)}
  ${paint('M70 160 C76 140 98 136 116 146 C134 136 158 140 162 160 C164 184 142 197 116 197 C90 197 68 184 70 160Z', CREAM)}
  ${stripes(['M110 62 C113 72 113 84 116 96 C119 84 120 72 122 62Z', 'M86 66 C92 76 96 84 101 94 C101 82 99 72 96 63Z', 'M146 66 C140 76 136 84 131 94 C131 82 133 72 136 63Z',
    'M35 122 C48 122 58 126 66 132 C54 134 44 134 35 133Z', 'M38 146 C50 144 58 146 64 150 C54 156 47 157 41 157Z', 'M198 122 C184 122 174 126 166 132 C178 134 188 134 198 133Z', 'M195 146 C182 144 174 146 168 150 C178 156 186 157 192 157Z'])}
  ${edge('M32 130 C28 82 70 57 116 57 C166 57 207 84 201 132 C196 178 160 203 116 203 C72 203 36 176 32 130')}
  ${paint('M102 146 C108 141 124 141 130 146 C128 155 122 160 116 160 C110 160 104 155 102 146Z', '#d9705c')}${edge('M101 146 C108 140 124 140 131 146 C129 156 122 161 116 161 C110 161 103 156 101 146')}
  ${face}`;
const ASLEEP = edge('M70 124 C78 134 92 134 99 125 M133 125 C140 134 154 134 162 124', 'style="stroke-width:5"') + edge('M116 161 V170 C110 179 98 179 93 173 M116 170 C122 179 134 179 139 173');
const AWAKE = `<ellipse cx="86" cy="118" rx="15" ry="17" fill="#fff"/><ellipse cx="146" cy="118" rx="15" ry="17" fill="#fff"/>${edge('M71 118 a15 17 0 1 0 30 0 a15 17 0 1 0 -30 0 M131 118 a15 17 0 1 0 30 0 a15 17 0 1 0 -30 0 M66 98 L98 106 M166 98 L134 106')}
  <circle cx="89" cy="120" r="6.5" fill="#2b1c12"/><circle cx="143" cy="120" r="6.5" fill="#2b1c12"/>
  ${paint('M88 168 C104 164 128 164 144 168 C146 190 132 200 116 200 C100 200 86 190 88 168Z', '#8c2f26')}${paint('M100 191 C108 184 124 184 132 191 C126 198 106 198 100 191Z', '#e58876')}
  ${paint('M94 167 L99 179 L105 166Z M127 166 L133 179 L138 167Z', '#fff')}${edge('M87 167 C104 163 128 163 145 167 C147 191 132 202 116 202 C100 202 85 191 87 167')}`;
const tigerHtml = awake => (PAINTED.includes(awake ? 'tiger-awake' : 'tiger-asleep') ? painted(awake ? 'tiger-awake' : 'tiger-asleep')
  : drawing('0 0 490 250', TIGER_BODY + (awake ? CHEST + PAWS + `<g transform="translate(0 -30)">${tigerHead(AWAKE)}</g>` : `<g transform="translate(0 10)">${tigerHead(ASLEEP)}</g>` + PAWS)));

// ── THE OTHERS ─────────────────────────────────────────────────
const parrotHtml = () => (PAINTED.includes('parrot') ? painted('parrot') : '<img class="art" src="../../bank/images/pets/budgie.png" alt="">');
const robotHtml = pose => `<img class="art" src="../../bank/images/cast-new/robot/${pose || 'robot'}.png" alt="">`;
const NUT = drawing('0 0 100 100', paint('M50 16 C78 18 88 44 80 66 C74 84 62 92 50 92 C38 92 26 84 20 66 C12 44 22 18 50 16Z', '#b9793f') + paint('M14 44 C16 20 34 10 50 10 C68 10 84 20 87 44 C66 36 34 36 14 44Z', '#7b4a24') + edge('M12 45 C15 18 34 8 50 8 C68 8 86 18 89 45 C66 36 34 36 12 45 M20 48 C16 74 34 94 50 94 C66 94 85 74 81 48 M50 8 C49 4 51 1 55 0'));
const WINDOW = lit => `<svg class="window" viewBox="0 0 150 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H150V100H0Z M9 9V91H141V9Z" fill="#a9713e" fill-rule="evenodd"/>${lit ? '' : '<path d="M72 9H78V91H72Z M9 47H141V52H9Z" fill="#a9713e"/>'}
  <path d="M9 9H141V91H9Z M1 1H149V99H1Z ${lit ? '' : 'M72 9V47H9M78 9V47H141M9 52H72V91M141 52H78V91'}" fill="none" stroke="#3b2a1e" stroke-width=".8"/></svg>`;
const FAN = drawing('0 0 200 150', [['#d8483b', -22, 48], ['#2f6fb5', 0, 100], ['#e6b400', 22, 152]].map(([c, r, x]) => `<g transform="rotate(${r} ${x} 150)"><rect class="paint" x="${x - 33}" y="${r ? 34 : 22}" width="66" height="94" rx="9" fill="#fffdf6"/><rect x="${x - 26}" y="${r ? 41 : 29}" width="52" height="80" rx="5" fill="none" stroke="${c}" stroke-width="8"/><rect class="edge" x="${x - 34}" y="${r ? 33 : 21}" width="68" height="96" rx="9"/></g>`).join('')
  + `<text x="100" y="94" font-size="52">?</text>`);
const STARS = drawing('0 0 200 150', paint('M22 24 H178 V124 H22Z', '#23746f') + paint('M36 38 H164 V110 H36Z', '#fff6df') + edge('M20 22 H180 V126 H20Z M35 37 H165 V111 H35Z')
  + [[100, 74, 30], [54, 60, 11], [148, 88, 13]].map(([x, y, r]) => { const p = Array.from({ length: 10 }, (_, k) => { const a = k * Math.PI / 5, q = k % 2 ? r * .45 : r; return `${k ? 'L' : 'M'}${(x + q * Math.sin(a)).toFixed(1)} ${(y - q * Math.cos(a)).toFixed(1)}`; }).join('') + 'Z'; return paint(p, '#f2b53a') + edge(p); }).join(''));
const DARK = drawing('0 0 200 150', paint('M24 14 H176 V136 H24Z', '#a9713e') + paint('M38 28 H162 V122 H38Z', '#2c3558') + edge('M22 12 H178 V138 H22Z M37 27 H163 V123 H37Z') + '<text x="100" y="101" font-size="72">?</text>');
