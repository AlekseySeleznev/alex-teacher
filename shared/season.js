// Seasons: all through December the apps dress up for the New Year. Sam and Alice wear their winter holiday
// clothes wherever they appear (the cover, finish pages, the quiz, Practice speakers, surprises), a garland of
// lights hangs over the cover, and a sleigh, a reindeer, a present and the snowflakes come as surprises more often.
// From January 1st everything is as usual again by itself.
//
// Pictures: bank/images/season/new-year/ (sheets "New Year 1" and "New Year 2" in docs/picture-prompts.html).
// Only the pictures listed in "drawn" are used (add a name there once its picture is cut), so nothing changes
// and nothing is asked from the server until they exist.
// To see it in another month: add ?season=new-year to the address; ?season=none switches it off.
// Load it after shared/surprises.js. Styles: html[data-season] rules in shared/picture-book.css.

const SEASON_ROOT = (document.currentScript?.src || '').replace(/shared\/season\.js.*$/, '');
const SEASONS = {
  'new-year': { months: [11],                       // December (January is 0)
    dress: ['sam', 'alice'], garland: true, surprises: ['sleigh', 'reindeer', 'present'], favourites: ['snow'],
    drawn: ['sam', 'alice', 'garland', 'sleigh', 'reindeer', 'present'] },   // cut 2026-12-08 from _sources/season/
};
const SEASON = (() => {
  const asked = new URLSearchParams(location.search).get('season');
  if (asked) return SEASONS[asked] ? asked : '';
  const month = new Date().getMonth();
  return Object.keys(SEASONS).find(id => SEASONS[id].months.includes(month)) || '';
})();
const SEASON_DIR = SEASON_ROOT + `bank/images/season/${SEASON}/`;
const seasonHas = {};                  // picture name -> true once it has loaded

// swaps the everyday cast pictures for the season's ones in a part of the page
function seasonDress(root) {
  const pictures = root.tagName === 'IMG' ? [root] : root.querySelectorAll('img');
  for (const picture of pictures) {
    const m = (picture.getAttribute('src') || '').match(/bank\/images\/cast\/([a-z-]+)\.png/);
    if (m && seasonHas[m[1]]) picture.src = SEASON_DIR + m[1] + '.png';
  }
}

// the season's surprises (shared/surprises.js), added once their picture has loaded
const SEASON_SURPRISES = {
  // a sleigh full of presents flies across the top
  sleigh() {
    const go = leftOrRight();
    surprisePic([SEASON_DIR + 'sleigh.png'], 'right', go, `fly sleigh ${go}`).style.top = between(11, 20) + 'vh';   // below the garland
    return 6000;
  },
  // a reindeer walks along the bottom
  reindeer() {
    const go = leftOrRight();
    surprisePic([SEASON_DIR + 'reindeer.png'], 'right', go, `walk ${go}`);
    return 10000;
  },
  // a present pops up from the bottom edge, wiggles and sinks again
  present() {
    const spots = [8, 22, 36, 50, 64, 78].filter(x => spotIsFree(x));
    if (!spots.length) return 0;
    surprisePic([SEASON_DIR + 'present.png'], 'front', 'front', 'peek').style.left = pickSome(spots) + 'vw';
    return 4200;
  },
};
const SEASON_SURPRISE_NAMES = { sleigh: 'Sleigh', reindeer: 'Reindeer', present: 'Present' };

if (SEASON) {
  const season = SEASONS[SEASON];
  document.documentElement.dataset.season = SEASON;
  if (typeof SURPRISE_FAVOURITES !== 'undefined') SURPRISE_FAVOURITES.push(...season.favourites);
  season.drawn.forEach(name => {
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
    picture.src = SEASON_DIR + name + '.png';
  });
  // every new screen the app draws gets dressed too
  new MutationObserver(changes => changes.forEach(c => c.addedNodes.forEach(n => { if (n.nodeType === 1) seasonDress(n); })))
    .observe(document.documentElement, { childList: true, subtree: true });
}
