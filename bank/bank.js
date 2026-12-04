// The word bank. Load this file first, then bank/units/*.js and bank/topics.js.
// Plain scripts, so pages also work when opened by double-click.
window.BANK = { units: [], topics: [] };
// "grade" is 2 unless a file says otherwise (grade 1 files live in bank/grade-1/)
window.addUnit = unit => { BANK.units.push({ grade: 2, ...unit }); BANK.units.sort((a, b) => a.number - b.number); };
window.addTopics = ({ grade = 2, groups }) => { BANK.topics.push(...groups.map(g => ({ grade, ...g }))); };
