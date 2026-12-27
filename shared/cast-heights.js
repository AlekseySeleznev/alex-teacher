/* Real heights of the grade 2 cast (bank/images/cast-new/), so pictures shown together keep their sizes.
   Every PNG in the bank is 800 px tall whoever is in it, so Sam next to Dad would be as tall as Dad.
   castHeight(file, dadPx) gives the CSS height for a picture when Dad, standing, is dadPx tall:
     img.style.height = castHeight('family/grandma.png', 400) + 'px';
   Heights are for standing pictures. For sitting or jumping poses the result is only a rough guide. */
(function () {
  // Standing height, as a part of Dad's height.
  const PEOPLE = { dad: 1, grandpa: 0.96, mum: 0.93, grandma: 0.89, sam: 0.65, alice: 0.64 };

  // Pictures where something sticks up above the head (a raised hand): the part of the
  // picture's height that is above the top of the head. Every other picture starts at the head.
  const ABOVE_HEAD = {
    'family/dad-waving.png': 28 / 780,
    'family/grandma-waving.png': 15 / 800,
    'family/mum-waving.png': 12 / 800,
    'family/grandpa-waving.png': 45 / 800,
  };

  function who(file) {
    const name = file.split('/').pop().replace('.png', '');
    if (file.startsWith('sam/') || name === 'sam-and-alice') return 'sam';
    if (file.startsWith('alice/')) return 'alice';
    return Object.keys(PEOPLE).find(p => name === p || name.startsWith(p + '-')) || null;
  }

  function castHeight(file, dadPx) {
    const p = who(file);
    if (!p) return dadPx;
    return Math.round(PEOPLE[p] * dadPx / (1 - (ABOVE_HEAD[file] || 0)));
  }

  window.CAST_HEIGHTS = PEOPLE;
  window.castHeight = castHeight;
})();
