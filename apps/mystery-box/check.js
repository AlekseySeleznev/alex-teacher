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

  // 2. every table and every start: three different questions, and every animal can hide
  const tables = goodTables(set), hides = Object.fromEntries(all.map(c => [c, 0])), any = list => list[Math.floor(Math.random() * list.length)];
  const starts = tables.map(cards => goodStarts(set, cards));
  tables.flat().forEach(c => hides[c]++);
  // any two animals can be told apart, so a question that helps is there after a wrong guess too
  for (const cards of tables) for (const a of cards) for (const b of cards) {
    expect(a === b || questionsFor(set, cards).some(q => q.yes.includes(a) !== q.yes.includes(b)), `${a} and ${b} among ${cards}: no question tells them apart`);
  }

  // 3. whole games, for every start and every animal: the questions stay different, one of them always helps, the right animal never goes away,
  //    and it is found in time, both by a class that asks well and by one that asks anything that helps
  const most = { well: 0, anything: 0 }, TIMES = 6;
  let games = 0, fewer = 0, steps = 0, sameAnimal = 0, sameWord = 0;
  tables.forEach((cards, t) => starts[t].forEach(start => cards.forEach(hidden => {
    for (const how of ['well', 'anything']) for (let time = 0; time < TIMES; time++) {
      games++;
      let left = cards, shown = [...start], asked = [];
      while (left.length > 1 && asked.length < LIMIT) {
        const helps = shown.filter(q => hasNews(q, left)), name = `${hidden} among ${cards}, after ${asked.map(q => q.id)}`;
        expect(helps.length, `${name}: no question helps`);
        expect(new Set(shown).size === shown.length, `${name}: the same question twice on the screen`);
        if (!allDifferent(shown, otherWord)) sameWord++;
        expect(!shown.some(q => asked.includes(q)), `${name}: a question comes twice`);
        if (shown.length < OFFERED) fewer++;
        steps++; if (!allDifferent(shown, otherAnimal)) sameAnimal++;
        if (!helps.length) break;
        shown.forEach(q => used.add(q.id));
        const half = q => Math.abs(left.filter(c => q.yes.includes(c)).length - left.length / 2);
        const q = how === 'well' ? helps.sort((a, b) => half(a) - half(b))[0] : any(helps);
        left = left.filter(c => q.yes.includes(c) === q.yes.includes(hidden));
        expect(left.includes(hidden), `${name}: went away after ${q.id}`);
        asked.push(q);
        shown = nextQuestions(set, cards, left, shown, asked);
      }
      most[how] = Math.max(most[how], asked.length);
      expect(left.length === 1, `${hidden} among ${cards}: not found in ${LIMIT} questions`);
    }
  })));
  expect(sameWord < steps / 500, `the same word in two questions too often: ${sameWord} of ${steps}`);
  expect(!fewer, `${fewer} times there were fewer than ${OFFERED} questions`);

  set.questions.forEach(q => expect(used.has(q.id), `${q.id} never comes up`));
  all.forEach(c => expect(hides[c], `${c} never hides`));
  print(`Unit ${unit}: ${all.length} animals, ${tables.length} tables of ${ON_TABLE}, ${set.questions.length} questions, ${starts.flat().length} good starts, ${games} games. `
    + `Asked well, ${most.well} questions are always enough; asked anyhow, ${most.anything}. `
    + `The same animal in two of the three questions: ${(100 * sameAnimal / steps).toFixed(1)}%. ${allTexts(set).length} sentences.`);
  print('  ' + tables.map(t => t.join(' ')).join('\n  '));
  print(bad.size ? 'WRONG:\n' + [...bad].join('\n') : 'Everything is right.');
}
