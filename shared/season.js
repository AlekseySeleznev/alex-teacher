// Seasons: from December 1st to January 14th the apps dress up for the New Year. Sam and Alice wear their winter holiday
// clothes wherever they appear (the cover, finish pages, the quiz, Practice speakers, surprises), a garland of
// lights hangs over the cover, and a sleigh, a reindeer, a present and the snowflakes come as surprises more often.
// From January 15th everything is as usual again by itself.
//
// Pictures: bank/images/season/new-year/ (sheets "New Year 1" and "New Year 2" in docs/picture-prompts.html).
// Only the pictures listed in "drawn" are used (add a name there once its picture is cut), so nothing changes
// and nothing is asked from the server until they exist.
// To see it in another month: add ?season=new-year to the address; ?season=none switches it off.
// Load it after shared/surprises.js. Styles: shared/season.css (loaded from here).
// Grade 1 apps: their "Well done!" screen has class="season-garland-here" (the garland hangs over it).

const SEASON_ROOT = (document.currentScript?.src || '').replace(/shared\/season\.js.*$/, '');
const SEASONS = {
  'new-year': { from: [12, 1], to: [1, 14],          // [month, day], both days included; it goes over the New Year
    dress: ['sam', 'alice', 'leo', 'mia'], garland: true, surprises: ['sleigh', 'reindeer', 'present'], favourites: ['snow'],
    drawn: ['sam', 'alice', 'garland', 'sleigh', 'reindeer', 'present',   // cut 2026-12-08 from _sources/season/
      'leo', 'mia'] },   // grade 1, cut 2026-12-09 (prompt in docs/grade-1-picture-prompts.html)
};
const SEASON = (() => {
  const asked = new URLSearchParams(location.search).get('season');
  if (asked) return SEASONS[asked] ? asked : '';
  const now = new Date(), today = (now.getMonth() + 1) * 100 + now.getDate();
  const on = ({ from, to }) => {
    const a = from[0] * 100 + from[1], b = to[0] * 100 + to[1];
    return a <= b ? today >= a && today <= b : today >= a || today <= b;
  };
  return Object.keys(SEASONS).find(id => on(SEASONS[id])) || '';
})();
// change this (and the mark in season.css) when the garland or season.css changes, so browsers drop their saved copy
const SEASON_VERSION = '?v=20261225a';
const SEASON_DIR = SEASON_ROOT + `bank/images/season/${SEASON}/`;
// grade 1 has its own sleigh, reindeer, present and garland (Leo and Mia's holiday clothes lie in SEASON_DIR)
const SEASON_GRADE_1 = typeof SURPRISE_GRADE_1 !== 'undefined' && SURPRISE_GRADE_1;
const seasonPic = name => SEASON_GRADE_1 && !['leo', 'mia'].includes(name) ? SEASON_ROOT + `bank/grade-1/images/season/${SEASON}/${name}.webp` : SEASON_DIR + name + '.png';
const seasonHas = {};                  // picture name -> true once it has loaded

// swaps the everyday cast pictures for the season's ones in a part of the page
function seasonDress(root) {
  const pictures = root.tagName === 'IMG' ? [root] : root.querySelectorAll('img');
  for (const picture of pictures) {
    // a lesson about what someone wears keeps the everyday clothes (<main data-season-keep>)
    if (picture.closest('[data-season-keep]')) continue;
    // Sam, Alice … (bank/images/cast/) and the grade 1 Leo and Mia (bank/grade-1/images/people/)
    const m = (picture.getAttribute('src') || '').match(/bank\/(?:images\/cast|grade-1\/images\/people)\/([a-z-]+)\.png/);
    if (m && seasonHas[m[1]]) picture.src = SEASON_DIR + m[1] + '.png';
  }
}

// the season's surprises (shared/surprises.js), added once their picture has loaded
const SEASON_SURPRISES = {
  // a sleigh full of presents flies across the top
  sleigh() {
    const go = leftOrRight();
    surprisePic([seasonPic('sleigh')], 'right', go, `fly sleigh ${go}`).style.top = between(11, 20) + 'vh';   // below the garland
    return 6000;
  },
  // a reindeer walks along the bottom
  reindeer() {
    const go = leftOrRight();
    surprisePic([seasonPic('reindeer')], 'right', go, `walk ${go}`);
    return 10000;
  },
  // a present pops up from the bottom edge, wiggles and sinks again
  present() {
    const spots = [8, 22, 36, 50, 64, 78].filter(x => spotIsFree(x));
    if (!spots.length) return 0;
    surprisePic([seasonPic('present')], 'front', 'front', 'peek').style.left = pickSome(spots) + 'vw';
    return 4200;
  },
};
const SEASON_SURPRISE_NAMES = { sleigh: 'Sleigh', reindeer: 'Reindeer', present: 'Present' };

if (SEASON) {
  const season = SEASONS[SEASON];
  if (!document.querySelector('link[href*="shared/season.css"]')) {
    document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: SEASON_ROOT + 'shared/season.css' + SEASON_VERSION }));
  }
  document.documentElement.dataset.season = SEASON;
  document.documentElement.classList.toggle('season-grade-1', SEASON_GRADE_1);
  if (typeof SURPRISE_FAVOURITES !== 'undefined') SURPRISE_FAVOURITES.push(...season.favourites);
  season.drawn.filter(name => !(SEASON_GRADE_1 && ['sam', 'alice'].includes(name))).forEach(name => {
    const picture = new Image();
    picture.onload = () => {
      seasonHas[name] = true;
      if (season.dress.includes(name)) seasonDress(document.body || document.documentElement);
      if (name === 'garland') document.documentElement.classList.add('season-garland');
      if (SEASON_SURPRISES[name] && typeof SURPRISE_KINDS !== 'undefined') {
        SURPRISE_KINDS[name] = SEASON_SURPRISES[name];
        if (typeof SURPRISE_NAMES !== 'undefined') SURPRISE_NAMES[name] = SEASON_SURPRISE_NAMES[name];
        if (typeof SURPRISE_FAVOURITES !== 'undefined') SURPRISE_FAVOURITES.push(name);
      }
    };
    picture.src = seasonPic(name) + (name === 'garland' ? SEASON_VERSION : '');
  });
  // every new screen the app draws gets dressed too
  new MutationObserver(changes => changes.forEach(c => c.addedNodes.forEach(n => { if (n.nodeType === 1) seasonDress(n); })))
    .observe(document.documentElement, { childList: true, subtree: true });
}
