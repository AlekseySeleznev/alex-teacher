// Family and Friends uses British English, so the apps should speak with a British voice.
// Returns a voice for speechSynthesis, or null to let the browser decide.
function britishVoice() {
  const voices = speechSynthesis.getVoices();
  const british = voices.filter(v => /^en[-_]GB/i.test(v.lang));
  // macOS also lists novelty voices as British
  const normal = british.filter(v => !/^(Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley)\b/.test(v.name));
  const good = ['Kate', 'Serena', 'Stephanie', 'Daniel', 'Google UK English Female'];
  for (const name of good) {
    const found = normal.find(v => v.name.startsWith(name));
    if (found) return found;
  }
  return normal[0] || british[0] || voices.find(v => v.lang.startsWith('en')) || null;
}
