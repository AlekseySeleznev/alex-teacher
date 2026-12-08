// Unit 9's part of the pair pool (the pool itself: shared/pair-pool.js).
// Uses helpers from index.html (state, splash, badge, TALKS, talkId).

// each dialogue has its own queue and "Done" marks (the keys stay as they were: saved pools depend on them)
const poolKey = c => (talkId === 'free' ? 'whoworks_pool_free_' : 'whoworks_pool_') + c.replace('/', '_');
// the dialogue chosen on the cover, above "Choose a class" and before "n of m done"
const poolFor = () => TALKS[talkId].name;
const poolInfo = () => `${TALKS[talkId].name} · `;

function renderCall() {
  const done = room.list.filter(p => p.done).length;
  const replay = findPair(state.pairId).done;
  splash(`<div class="line">${replay ? 'Once more' : `Pair ${done + 1} of ${room.list.length}`}</div>
    <div class="called">${badge(0)}${badge(1)}</div>
    <h1>${state.students[1] === '?' ? 'Choose a partner!' : 'Your turn!'}</h1>`,
    '<button class="next ready" data-act="next">Start ▶</button>',
    `<button class="back" data-act="back">${icon('pairs')} List</button>${replay ? '' : '<button class="back" data-act="skip">Later ⤵</button>'}`);
}
