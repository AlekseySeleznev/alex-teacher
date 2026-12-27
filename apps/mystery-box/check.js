// The test of data.js, for every animal, every table of six cards and every choice of questions. In this folder:
//   /System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc data.js check.js
for (const [unit, set] of Object.entries(SETS)) {
  const all = Object.keys(set.cards), bad = new Set(), used = new Set();
  const expect = (ok, text) => { if (!ok) bad.add(text); };

  // 1. the facts: what the pictures show must be what the questions say
  for (const q of set.questions) {
    expect(q.yes.length && q.yes.length < all.length, `${q.id}: the same answer for every card`);
    expect(q.yes.every(c => all.includes(c)), `${q.id}: a card that does not exist`);
    if (!q.compare) continue;
    expect(all.includes(q.than) && !q.yes.includes(q.than), `${q.id}: ${q.than} must stand on a card, and it is not ${q.compare} than itself`);
    for (const c of all) {
      const more = set.cards[c].size - set.cards[q.than].size;
      if (q.compare === 'bigger') expect(q.yes.includes(c) === more > 0, `${q.id}: ${c} is drawn wrong`);
      if (q.compare === 'smaller') expect(q.yes.includes(c) === more < 0, `${q.id}: ${c} is drawn wrong`);
    }
  }
  for (const a of set.questions) for (const b of set.questions) {
    if (a.compare === 'bigger' && b.compare === 'smaller' && a.than === b.than) expect(!a.yes.some(c => b.yes.includes(c)), `${a.id} and ${b.id}`);
  }

  // 2. every box there can be: each animal must be found with the questions on the screen, asked in ANY order
  const tables = goodTables(set), hides = Object.fromEntries(all.map(c => [c, 0]));
  let boxes = 0, longest = 0, starts = 0;
  for (const cards of tables) for (const list of goodStarts(set, cards)) {
    starts++;
    list.forEach(q => used.add(q.id));
    longest = Math.max(longest, fewest(cards, list));
    for (const hidden of cards) {
      boxes++; hides[hidden]++;
      const left = cards.filter(c => list.every(q => q.yes.includes(c) === q.yes.includes(hidden)));
      expect(left.length === 1 && left[0] === hidden, `${hidden} among ${cards} cannot be found with ${list.map(q => q.id)}`);
    }
  }
  expect(OFFERED <= LIMIT, 'more questions on the screen than the class may ask');

  // 3. whole games with a class that asks anything: the right animal never goes away, and there is always a new question
  for (let game = 0; game < 20000; game++) {
    const any = list => list[Math.floor(Math.random() * list.length)];
    const cards = any(tables), hidden = any(cards), shown = [...any(goodStarts.cache?.[cards] || ((goodStarts.cache ||= {})[cards] = goodStarts(set, cards)))], gone = [...shown];
    let left = cards;
    for (let k = 0; k < LIMIT && left.length > 1; k++) {
      const q = any(shown), yes = q.yes.includes(hidden);
      left = left.filter(c => q.yes.includes(c) === yes);
      expect(left.includes(hidden), `${hidden} went away after ${q.id}`);
      const more = newQuestions(set, cards, left, gone);
      if (!more.length) { shown.splice(shown.indexOf(q), 1); continue; }
      const one = any(more);
      gone.push(one); used.add(one.id);
      shown.splice(shown.indexOf(q), 1, one);
    }
    expect(shown.length, `no questions left for ${cards}`);
  }

  set.questions.forEach(q => expect(used.has(q.id), `${q.id} never comes up`));
  all.forEach(c => expect(hides[c], `${c} never hides`));
  print(`Unit ${unit}: ${all.length} animals, ${tables.length} tables of ${ON_TABLE}, ${set.questions.length} questions, ${starts} good starts, ${boxes} boxes tested. `
    + `Asked well, ${longest} questions are always enough. ${allTexts(set).length} sentences.`);
  print('  ' + tables.map(t => t.join(' ')).join('\n  '));
  print(bad.size ? 'WRONG:\n' + [...bad].join('\n') : 'Everything is right.');
}
