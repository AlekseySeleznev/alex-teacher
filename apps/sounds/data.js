// Sounds: the words for each unit. Edit freely, then reload the page.
//
// sets:   the sounds that stand side by side. Most units have one set; Units 1 and 14 have more (a round takes two of them).
//         { gr: '[gr]ass [gr]apes …' }: the sound, then its words; [ ] marks the letters that make the sound.
//         The FIRST word is the example under the sound, so it is never asked. Give every sound at least four words.
//         a_e = the magic e: c[a]k[e].
// pairs:  "Same or different?": two words with only one sound between them. Only heard, so a new word is fine here.
//         The different letters are coloured by themselves; when the spelling gets in the way, mark them: [sh]eep-[ch]eap.
// build:  "Build the word": one part = one tile: gr-a-ss. The magic e is a part of its own: c-a-k-e.
//
// The words are the book's own first (bank/units, phonics), then easy ones the children know.
// Pairs that are too close even for a good ear on classroom speakers are left out: play / clay, blue / glue.
// Choose real words only. Leave out words that turn rude when a vowel slips (sheet, beach) and words with two readings (read, live, use).
// The voice is George's recordings (shared/recorded-voice.js). A new word is said by the computer's own voice until it is recorded
// (_sources/voice/record.py).

const SOUND_UNITS = {
  1: { name: 'First sounds',
    sets: [
      { b: '[b]ag [b]ed [b]ook [b]us', p: '[p]encil [p]en [p]eg [p]oster', d: '[d]oor [d]og [d]esk [d]oll' },
      { r: '[r]uler [r]ubber [r]ed [r]obot', l: '[l]ion [l]eg [l]emon [l]unch', w: '[w]indow [w]et [w]ater [w]in' },
      { c: '[c]at [c]up [c]upboard [c]omputer', g: '[g]oat [g]irl [g]arden [g]oose', t: '[t]able [t]en [t]eddy [t]omato' },
    ],
    pairs: 'pig-big coat-goat red-bed pen-ten rock-lock vet-wet right-light cat-hat [d]oor-[f]our pear-bear',
    build: 'b-a-g p-e-g d-o-g r-e-d l-e-g w-e-t c-a-t t-e-n c-u-p b-e-d' },

  2: { name: 'ch, sh, th',
    sets: [{ ch: '[ch]air tea[ch]er [ch]eese [ch]icken lun[ch]', sh: '[sh]oes fi[sh] [sh]irt [sh]eep [sh]op', th: '[th]umb ba[th] [th]ree tee[th] [th]irsty' }],
    pairs: 'ship-chip shop-chop [sh]eep-[ch]eap [ch]air-[sh]are wash-watch tin-thin tree-three mouse-mouth tank-thank [sh]oe-[ch]ew',
    build: 'f-i-sh sh-o-p b-a-th ch-i-p sh-i-p sh-ee-p t-ee-th th-i-n w-i-th' },

  3: { name: 'a, e, i, o, u',
    sets: [{ a: 'c[a]t v[a]n h[a]t m[a]p b[a]g', e: 'p[e]g b[e]d t[e]n l[e]g r[e]d', i: 'b[i]n f[i]g p[i]g s[i]x b[i]g',
      o: 'm[o]p d[o]g b[o]x f[o]x h[o]t', u: 'b[u]s j[u]g c[u]p s[u]n r[u]n' }],
    pairs: 'bad-bed pen-pan pig-peg hat-hot cat-cut cup-cap ten-tin dog-dig bug-bag pot-pet',
    build: 'c-a-t v-a-n p-e-g b-e-d b-i-n f-i-g m-o-p d-o-g b-u-s j-u-g' },

  4: { name: 'gr, br, fr',
    sets: [{ gr: '[gr]ass [gr]apes [gr]een [gr]andma [gr]ey', br: '[br]ush [br]ead [br]own [br]other [br]idge', fr: '[fr]og [fr]isbee [fr]iend [fr]uit [fr]idge' }],
    pairs: 'glass-grass fly-fry flute-fruit glow-grow brown-frown go-grow bed-bread room-broom fog-frog crown-brown',
    build: 'gr-a-ss br-u-sh fr-o-g gr-ee-n fr-o-m br-i-ck gr-a-b br-i-ng' },

  5: { name: 'dr, tr, cr',
    sets: [{ dr: '[dr]um [dr]ess [dr]ink [dr]aw [dr]iver', tr: '[tr]uck [tr]ee [tr]ain [tr]ousers [tr]ip', cr: '[cr]ayon [cr]ab [cr]y [cr]oss [cr]eam' }],
    pairs: 'dry-try train-drain cry-try trip-drip cream-dream crab-cab drum-crumb crown-clown tea-tree crash-trash',
    build: 'dr-e-ss dr-u-m tr-u-ck cr-a-b tr-i-p cr-o-ss dr-o-p dr-i-nk' },

  6: { name: 'fl, pl, bl',
    sets: [{ fl: '[fl]ower [fl]at [fl]y [fl]ag [fl]oor', pl: '[pl]um [pl]ate [pl]ay [pl]ane [pl]ant', bl: '[bl]anket [bl]ue [bl]ack [bl]ock [bl]ow' }],
    pairs: 'fly-fry play-pay plate-late lock-block blow-slow lane-plane broom-bloom black-back flute-fruit [tr]ain-[pl]ane',
    build: 'fl-a-t pl-u-m bl-a-ck fl-a-g bl-o-ck pl-u-g fl-a-sh' },

  7: { name: 'cl, gl, sl',
    sets: [{ cl: '[cl]oud [cl]ock [cl]ean [cl]own [cl]ass', gl: '[gl]oves [gl]ue [gl]ass [gl]obe [gl]ad', sl: '[sl]ide [sl]ippers [sl]eep [sl]ow [sl]ip' }],
    pairs: 'crown-clown grass-glass cap-clap clock-block side-slide love-glove sheep-sleep class-glass snow-slow lock-clock',
    build: 'cl-o-ck gl-a-ss cl-a-ss sl-ee-p sl-i-p cl-u-b cl-a-p gl-a-d' },

  8: { name: 'sm, sn, st, sk',
    sets: [{ sm: '[sm]ile [sm]all [sm]ell [sm]art', sn: '[sn]ow [sn]ake [sn]ail [sn]ack', st: '[st]airs [st]ar [st]op [st]ory', sk: '[sk]y [sk]ates [sk]irt [sk]ip' }],
    pairs: 'slow-snow nail-snail top-stop s[t]eak-s[n]ake mile-smile sell-smell sick-stick spy-sky state-skate chairs-stairs',
    build: 'st-o-p sk-i-p sm-e-ll sn-a-ck st-i-ck sk-i-n sn-a-p' },

  9: { name: 'a, a_e',
    sets: [{ a: 'c[a]t h[a]t b[a]g m[a]p v[a]n c[a]p', a_e: 'l[a]k[e] f[a]c[e] g[a]t[e] pl[a]n[e] c[a]k[e] g[a]m[e] n[a]m[e]' }],
    pairs: 'cap-cape tap-tape plan-plane mad-made back-bake get-gate let-late like-lake snack-snake wet-wait',
    build: 'l-a-k-e f-a-c-e g-a-t-e pl-a-n-e c-a-k-e g-a-m-e n-a-m-e c-a-t m-a-p' },

  10: { name: 'i, i_e',
    sets: [{ i: 'b[i]n p[i]g s[i]x b[i]g s[i]t f[i]sh', i_e: 'b[i]k[e] wh[i]t[e] k[i]t[e] l[i]n[e] n[i]n[e] f[i]v[e] t[i]m[e]' }],
    pairs: 'kit-kite bit-bite hid-hide fin-fine pin-pine Tim-time pip-pipe w[ai]t-wh[i]t[e] bake-bike lane-line',
    build: 'b-i-k-e wh-i-t-e k-i-t-e l-i-n-e n-i-n-e f-i-v-e t-i-m-e b-i-n p-i-g' },

  11: { name: 'o, o_e',
    sets: [{ o: 'd[o]g m[o]p b[o]x h[o]t f[o]x fr[o]g', o_e: 'n[o]s[e] b[o]n[e] r[o]p[e] h[o]m[e] st[o]n[e] ph[o]n[e] r[o]s[e]' }],
    pairs: 'not-note hop-hope got-goat want-won’t rod-road cot-coat b[or]n-b[o]n[e] f[u]n-ph[o]n[e] n[i]c[e]-n[o]s[e] ripe-rope',
    build: 'n-o-s-e b-o-n-e r-o-p-e h-o-m-e st-o-n-e r-o-s-e ph-o-n-e d-o-g h-o-t' },

  12: { name: 'u, u_e',
    sets: [{ u: 'b[u]s j[u]g c[u]p s[u]n d[u]ck r[u]n', u_e: 'J[u]n[e] t[u]b[e] fl[u]t[e] c[u]b[e] c[u]t[e] r[u]l[e]' }],
    pairs: 'cub-cube tub-tube cut-cute hug-huge j[a]m-J[u]n[e] duck-Duke cup-cube fruit-flute moon-man food-foot',
    build: 'J-u-n-e t-u-b-e fl-u-t-e c-u-b-e c-u-t-e r-u-l-e b-u-s c-u-p' },

  13: { name: 'e, ee',
    sets: [{ e: 'p[e]g b[e]d t[e]n l[e]g r[e]d p[e]n', ee: 'tr[ee] ch[ee]se gr[ee]n f[ee]t thr[ee] sh[ee]p sl[ee]p' }],
    pairs: 'fit-feet ship-sheep grin-green sit-seat fill-feel ten-teen met-meet fed-feed slip-sleep bed-bee',
    build: 'gr-ee-n f-ee-t sh-ee-p s-ee-d sl-ee-p m-ee-t t-e-n l-e-g' },

  14: { name: 'short, long',
    sets: [
      { a: 't[a]p c[a]p h[a]t m[a]p', a_e: 't[a]p[e] c[a]k[e] g[a]m[e] f[a]c[e]' },
      { i: 'p[i]p p[i]g b[i]n s[i]x', i_e: 'p[i]p[e] k[i]t[e] b[i]k[e] f[i]v[e]' },
      { u: 'c[u]b c[u]p b[u]s s[u]n', u_e: 'c[u]b[e] t[u]b[e] c[u]t[e] J[u]n[e]' },
      { o: 'm[o]p d[o]g h[o]t b[o]x', o_e: 'r[o]p[e] n[o]s[e] h[o]m[e] b[o]n[e]' },
    ],
    pairs: 'cub-cube tap-tape pip-pipe kit-kite hop-hope not-note cap-cape pin-pine cut-cute hid-hide',
    build: 'c-u-b c-u-b-e t-a-p t-a-p-e p-i-p p-i-p-e k-i-t-e h-o-p-e n-o-t-e' },

  15: { name: 'ng, nk',
    sets: [{ ng: 'ri[ng] ki[ng] swi[ng] si[ng] lo[ng] wi[ng]', nk: 'ba[nk] si[nk] pi[nk] dri[nk] thi[nk] i[nk]' }],
    pairs: 'ring-rink sing-sink wing-wink thing-think bang-bank sang-sank ping-pink win-wing thin-thing ban-bang',
    build: 'r-i-ng k-i-ng b-a-nk s-i-nk p-i-nk sw-i-ng dr-i-nk l-o-ng th-i-nk' },
};

// The wrong tiles in "Build the word": what a child could easily hear instead of the right part.
// (A part that only spells the same sound another way, such as c / k, is never a wrong tile.)
const MIX_UPS = {
  a: 'e u', e: 'i a', i: 'e a', o: 'u a', u: 'a o', ee: 'i a',
  b: 'p d', p: 'b t', d: 't b', t: 'd p', c: 'g t', g: 'k d', k: 'g t', ck: 'g t', f: 'v p', v: 'f b', s: 'sh t', ss: 'sh t',
  r: 'l w', l: 'r w', w: 'v r', m: 'n b', n: 'm t', h: 'f w', j: 'ch d', J: 'D T', ll: 'm n', wh: 'v r', ph: 'p v',
  sh: 'ch s', ch: 'sh j', th: 't s', ng: 'nk n', nk: 'ng k',
  gr: 'gl br', br: 'bl gr', fr: 'fl gr', dr: 'tr d', tr: 'dr cr', cr: 'cl tr', fl: 'fr pl', pl: 'bl fl', bl: 'pl br', cl: 'cr gl', gl: 'gr cl',
  sl: 'sn cl', sm: 'sn m', sn: 'sm sl', st: 'sk t', sk: 'st sm', sw: 'sl w',
};

// Our own pictures for some of the words: shown with the answer. A word without one is only written.
const SOUND_PICS = {
  bag: 'apps/heal-the-planet/images/bag.png', book: 'apps/heal-the-planet/images/book.png', teddy: 'apps/heal-the-planet/images/teddy.png',
  chair: 'apps/heal-the-planet/images/chair.png', box: 'apps/heal-the-planet/images/box.png',
  grass: 'apps/heal-the-planet/images/grow/grass.png', tree: 'apps/heal-the-planet/images/grow/tree.png',
  pencil: 'bank/images/unit-01/cut/pencil.png', poster: 'bank/images/unit-01/cut/poster.png', door: 'bank/images/unit-01/cut/door.png',
  ruler: 'bank/images/unit-01/cut/ruler.png', rubber: 'bank/images/unit-01/cut/rubber.png', window: 'bank/images/unit-01/cut/window.png',
  cupboard: 'bank/images/unit-01/cut/cupboard.png', computer: 'bank/images/unit-01/cut/computer.png', table: 'bank/images/unit-01/cut/table.png',
  dog: 'bank/images/cast/dog.png', cat: 'bank/images/cast/cat.png', brother: 'bank/images/cast/brother.png', grandma: 'bank/images/cast/grandma.png',
  robot: 'bank/images/cast-new/robot/robot.png', teacher: 'apps/who-am-i/images/characters/teacher.png',
  goat: 'bank/images/unit-13/goat.webp', goose: 'bank/images/unit-13/goose.webp', sheep: 'bank/images/unit-13/sheep.webp', slow: 'bank/images/unit-13/slow.webp',
  chicken: 'bank/images/unit-04/chicken.jpg', fridge: 'bank/images/unit-14/fridge.webp', floor: 'bank/images/unit-14/floor.webp',
  shoes: 'apps/unit-11-wear/images/clothes/shoes.webp', shirt: 'bank/images/unit-11/shirt.webp', dress: 'bank/images/unit-11/dress.webp',
  trousers: 'bank/images/unit-11/trousers.webp', gloves: 'bank/images/unit-11/gloves.webp', slippers: 'apps/unit-11-wear/images/clothes/slippers.webp',
  skirt: 'bank/images/unit-11/skirt.webp',
  cry: 'apps/who-am-i/images/actions/cry.jpg', fly: 'apps/who-am-i/images/actions/fly.jpg', play: 'apps/who-am-i/images/actions/play.jpg',
  sleep: 'apps/who-am-i/images/actions/sleep.jpg',
  frog: 'bank/images/surprises/frog.png', snail: 'bank/images/surprises/snail.png', cloud: 'bank/images/surprises/cloud.png',
  kite: 'bank/images/surprises/kite.png', duck: 'bank/images/surprises/duckling.png',
  bike: 'bank/images/unit-03/things/bike.webp', cake: 'bank/images/unit-07/cake.jpg', bank: 'bank/images/unit-09/bank.jpg',
};
