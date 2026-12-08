// Unit 10's part of the pair pool (the pool itself: shared/pair-pool.js).
// Uses helpers from index.html (state, splash, badge, img, TALKS, talkId).

// one queue and "Done" marks per class: each pair chooses its dialogue when it is called
const poolKey = c => 'unit10_pool_' + c.replace('/', '_');
const poolFor = () => 'Dialogues in pairs';
const poolInfo = () => '';

function renderCall() {
  const done = room.list.filter(p => p.done).length;
  const replay = findPair(state.pairId).done;
  const cards = Object.entries(TALKS).map(([id, t]) => `<button class="talk-card ${id === talkId ? 'on' : ''}"
    data-act="talk" data-id="${id}"><img src="${img(t.picture.group, t.picture.id)}" alt=""><span>${t.name}</span></button>`).join('');
  splash(`<div class="line">${replay ? 'Once more' : `Pair ${done + 1} of ${room.list.length}`}</div>
    <div class="called small">${badge(0)}${badge(1)}</div>
    <h1 class="choose-title">${state.students[1] === '?' ? 'Choose a partner, then a dialogue!' : 'Choose a dialogue!'}</h1>
    <div class="talks choose">${cards}</div>`,
    '<button class="next ready" data-act="next">Start ▶</button>',
    `<button class="back" data-act="back">${icon('pairs')} List</button>${replay ? '' : '<button class="back" data-act="skip">Later ⤵</button>'}`);
}
