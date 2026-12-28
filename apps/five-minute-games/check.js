// Tests the sentences of Quick Games. From the project folder:
//   JSC=/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc
//   $JSC apps/stories/data.js apps/stories/stage.js apps/five-minute-games/data.js apps/five-minute-games/check.js
// It looks for pictures and recordings that are not there, units with too few sentences, and sentences that are both true and not true.
const problems = [], there = path => { try { read(path, 'binary'); return true; } catch (e) { return false; } };
const file = path => path.replace(/^(\.\.\/)+/, '');
const soundOf = text => `bank/audio/${text.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.m4a`;
const pictures = new Set();
const look = pic => {
  if (typeof pic === 'string') { if (!drawThing(pic)) pictures.add(file(picSrc(pic))); }
  else if (pic?.items) { if (!PLACES[pic.bg]) problems.push(`no place "${pic.bg}"`); else if (PLACES[pic.bg].src) pictures.add(PLACES[pic.bg].src); pic.items.forEach(it => look(it[0])); }
};
for (const [unit, list] of Object.entries(SENTENCES)) {
  if (list.length < 8) problems.push(`Unit ${unit}: only ${list.length} sentences`);
  for (const [pic, yes, no, short] of list) {
    look(pic);
    if (yes === no) problems.push(`Unit ${unit}: "${yes}" is also the wrong sentence`);
    if (!short) problems.push(`Unit ${unit}: "${yes}" has no short words for Oh no, it isn’t!`);
  }
  if (!READER[unit]) problems.push(`Unit ${unit}: nothing for The mind reader`);
}
for (const list of Object.values(HEAR)) list.forEach(([, pic]) => look(pic));
for (const list of Object.values(DO_AND_SAY)) list.forEach(([pic]) => look(pic));
pictures.forEach(p => { if (!there(p)) problems.push(`no picture: ${p}`); });
allTexts().forEach(t => { if (!there(soundOf(t))) problems.push(`not recorded: ${t}`); });
print(problems.length ? problems.join('\n') : `All right: ${Object.keys(SENTENCES).length} units, ${pictures.size} pictures, ${allTexts().length} recordings.`);
