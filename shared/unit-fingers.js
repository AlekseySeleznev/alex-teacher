// "Show fingers": the whole class answers at once. Every answer has a number; Space counts 3, 2, 1, "Show!" and the
// children hold up that many fingers; the next Space picks who says the sentence, the one after shows the answer.
// Practice of the unit kit (Units 12–15); load after shared/unit-tasks.js. Only for items with answers to choose from.
// The ✋ button on the exercise turns it off and on (localStorage 'practice_fingers', one switch for all units).
// state.fingers: '' (not yet) → 'count' → 'show' (hands are up).

const FINGER_BEAT = 850;   // one number, in ms
let fingersOn = true;
try { fingersOn = localStorage.getItem('practice_fingers') !== 'off'; } catch (e) { /* private window */ }

const hasFingers = item => fingersOn && Boolean(item?.choices);
const fingerHtml = (item, k) => (hasFingers(item) ? `<i class="finger">${k + 1}</i>` : '');
const fingerSwitch = item => (item.choices
  ? `<button class="small-btn fingers-btn ${fingersOn ? '' : 'off'}" data-act="fingers" aria-pressed="${fingersOn}" title="Show fingers: ${fingersOn ? 'on' : 'off'}">✋ Fingers</button>` : '');
const fingerBanner = () => (state.fingers === 'show' && !state.solved ? '<span class="fingers-up">✋ Show!</span>' : '');

// the big number lies over the screen, outside #app, so the question under it is not drawn again
const fingerCount = document.createElement('div');
fingerCount.className = 'finger-count';
document.body.append(fingerCount);
let fingerTimer = null;
function stopCount() {
  clearTimeout(fingerTimer);
  fingerCount.innerHTML = '';
}

function countDown(n) {
  fingerCount.innerHTML = `<b>${n}</b>`;
  uiSound.count();
  fingerTimer = setTimeout(() => (n > 1 ? countDown(n - 1) : handsUp()), FINGER_BEAT);
}
function handsUp() {
  state.fingers = 'show';
  render();      // clears the number (drawFingers)
  fingerCount.innerHTML = '<b class="show">✋ Show!</b>';
  uiSound.show();
  fingerTimer = setTimeout(stopCount, 1300);
}

// Space: true while the class is still counting. After a tap on an answer there is nothing left to vote on.
function stepFingers(item) {
  if (state.fingers === 'count') { stopCount(); handsUp(); return true; }
  if (!hasFingers(item) || state.fingers || state.asked || state.tried.length) return false;
  state.fingers = 'count';
  countDown(3);
  return true;
}
// every new drawing of the screen: a tapped answer, another item or another screen ends the count
function drawFingers() {
  if (state.fingers === 'count' && (state.solved || state.tried.length)) state.fingers = 'show';
  if (state.fingers !== 'count') stopCount();
}

function switchFingers() {
  fingersOn = !fingersOn;
  try { localStorage.setItem('practice_fingers', fingersOn ? 'on' : 'off'); } catch (e) { /* lasts until reload */ }
  state.fingers = '';
  render();
}
TASK_ACTS.fingers = switchFingers;
