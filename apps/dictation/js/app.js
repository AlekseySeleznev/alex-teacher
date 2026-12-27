// js/app.js

// 1. Extract the unit ID from the URL parameters (e.g., ?unit=2).
//    Unknown IDs fall back to Unit 1 for BOTH the words and the images.
const urlParams = new URLSearchParams(window.location.search);
const requestedUnit = urlParams.get('unit');
const unitId = (requestedUnit && dictationData[requestedUnit]) ? requestedUnit : '1';

// 2. Retrieve the current unit data from the data.js object
const currentUnit = dictationData[unitId];
const wordsList = currentUnit.words;
const TOTAL_WORDS = wordsList.length;
// Time per word grows with the word: a short word like "zoo" needs less than "have a music lesson".
// 14 seconds plus 2 per letter, between 20 and 50 seconds, times the pace chosen on the first screen.
const PACES = { less: 0.8, normal: 1, more: 1.25 };
const PACE_KEY = 'dictation.pace';
let pace = 'normal';
try { if (PACES[localStorage.getItem(PACE_KEY)]) pace = localStorage.getItem(PACE_KEY); } catch (e) { /* private window */ }
const letters = word => word.replace(/[^A-Za-z]/g, '').length;
const secondsFor = index => Math.round(Math.min(50, Math.max(20, 14 + 2 * letters(wordsList[index]))) * PACES[pace]);
let wordMs = 25000;                  // the time of the word on screen
const LOW_TIME_MS = 5000;            // bar turns warm in the last 5 seconds
const PENCILS_DOWN_MS = 3500;        // how long "Pencils down!" stays on screen
const SPELL_STEP_MS = 700;           // pause between spelled letters

let currentWordIndex = 0;
let activeScreen = 'screen-welcome';
let group1 = []; // boys of the class (1 .. boys), minus the ones absent today
let group2 = []; // girls (boys + 1 .. total), minus the absent ones
let studentForWord = {};   // word index -> student chosen for it (so ← → never re-rolls)

// Timer state (timestamp based, so it never drifts)
let timerInterval = null;
let wordDeadline = 0;
let remainingMs = 0;
let isPaused = false;
let lowWarned = false;
let pencilsTimeout = null;
let isRolling = false;
let answerShown = false;
let spellTimer = null;
let finaleTimer = null;

// The pictures to try for a word, in order:
// 1. our own picture (OUR_PICTURES in data.js: the word bank or another app; a unit with "bank" looks in
//    bank/images/<bank>/<word>.jpg, "pencil case" -> pencil-case.jpg);
// 2. the old pictures in images/<unit folder>/<n>.jpg: only on the teacher's computer, never committed
//    (they have cartoon characters that belong to others), so on the website they are simply not there;
// then the unit's emoji, if it has one (see showPicture).
function getImagePaths(index) {
    const word = wordsList[index];
    const file = word.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const paths = [];
    const ours = (UNIT_PICTURES[unitId] || {})[word] || OUR_PICTURES[word];
    if (ours) paths.push('../../' + ours);
    else if (currentUnit.bank) paths.push(`../../bank/images/${currentUnit.bank}/${file}.jpg`);
    const folder = currentUnit.imageFolder || ((unitId === 'final') ? 'final' : `unit${unitId}`);
    paths.push(`images/${folder}/${index + 1}.jpg`);
    return paths;
}

// Load every picture of the unit up front so words never flash blank
function preloadImages() {
    for (let i = 0; i < TOTAL_WORDS; i++) {
        const img = new Image();
        img.src = getImagePaths(i)[0];
    }
}

// Restart a CSS animation on an element
function restartAnimation(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
}

// Shows the picture for a word. If the file is missing and the unit has an
// emoji for that word, a big emoji is shown instead.
function showPicture(imgId, fallbackId, index) {
    const img = document.getElementById(imgId);
    const fallback = document.getElementById(fallbackId);
    const emoji = (currentUnit.emoji && currentUnit.emoji[index]) || STILL_TO_DRAW[wordsList[index]];

    fallback.classList.add('hidden');
    img.classList.remove('hidden');
    img.dataset.index = index;
    const paths = getImagePaths(index);
    let tried = 0;

    img.onerror = () => {
        if (Number(img.dataset.index) !== index) return;
        if (++tried < paths.length) { img.src = paths[tried]; return; }
        if (emoji) {
            img.classList.add('hidden');
            fallback.textContent = emoji;
            fallback.classList.remove('hidden');
            restartAnimation(fallback, 'swap');
        }
    };
    restartAnimation(img, 'swap');
    img.src = paths[0];
}

// Row of dots: finished words, the current word, words still to come
function renderDots(id) {
    const el = document.getElementById(id);
    if (el.children.length !== TOTAL_WORDS) {
        el.innerHTML = '';
        for (let i = 0; i < TOTAL_WORDS; i++) {
            const dot = document.createElement('div');
            el.appendChild(dot);
        }
    }
    Array.from(el.children).forEach((dot, i) => {
        dot.className = 'dot' + (i < currentWordIndex ? ' done' : (i === currentWordIndex ? ' current' : ''));
    });
    el.setAttribute('aria-label', `Word ${currentWordIndex + 1} of ${TOTAL_WORDS}`);
}

// Helper function to build the date in "Thursday 26th March 2026" format
function getFormattedDate() {
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    const now = new Date();
    const dayName = days[now.getDay()];
    const date = now.getDate();
    const monthName = months[now.getMonth()];
    const year = now.getFullYear();

    // Determine the correct English ordinal suffix (st, nd, rd, th)
    let suffix = "th";
    if (date < 11 || date > 13) {
        switch (date % 10) {
            case 1: suffix = "st"; break;
            case 2: suffix = "nd"; break;
            case 3: suffix = "rd"; break;
        }
    }

    return `${dayName} ${date}${suffix} ${monthName} ${year}`;
}

// Set the correct title and the actual date on the welcome screen
document.title = `${currentUnit.title} – Dictation`;
document.getElementById('welcome-subtitle').innerText = currentUnit.title;
document.getElementById('date-display').innerText = getFormattedDate();
preloadImages();

// --- SMALL MESSAGE + KEYBOARD-ONLY EXTRAS (M = sound on/off, F = full screen) ---
function showToast(text) {
    const toast = document.getElementById('toast');
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove('show'), 1400);
}

function toggleMute() {
    Sound.setMuted(!Sound.isMuted());
    showToast(Sound.isMuted() ? '🔇 Sound off' : '🔊 Sound on');
    if (!Sound.isMuted()) Sound.preview();
}

function toggleFullscreen() {
    if (document.fullscreenElement) {
        document.exitFullscreen();
    } else if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
    }
}

// A clicked button must not keep keyboard focus, otherwise Space/Enter
// would trigger it a second time
document.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (btn) btn.blur();
});

// --- HIDDEN MOUSE: the pointer disappears during the dictation so it never distracts ---
let cursorTimer = null;

function scheduleCursorHide() {
    clearTimeout(cursorTimer);
    document.body.classList.remove('hide-cursor');
    if (activeScreen === 'screen-dictation') {
        cursorTimer = setTimeout(() => document.body.classList.add('hide-cursor'), 2000);
    }
}

document.addEventListener('mousemove', scheduleCursorHide);

function goPrev() {
    if (activeScreen === 'screen-dictation') {
        prevDictationWord();
    } else if (!isRolling && (activeScreen === 'screen-check-student' || activeScreen === 'screen-check-word')) {
        prevCheckWord();
    }
}

function goNext() {
    if (activeScreen === 'screen-dictation') {
        nextDictationWord();
    } else if (activeScreen === 'screen-check-word') {
        nextCheckWord();
    } else if (activeScreen === 'screen-check-student' && !isRolling && currentWordIndex < TOTAL_WORDS - 1) {
        nextCheckWord();   // never jump to the finish screen from the roller by accident
    }
}

// --- KEYBOARD / PRESENTATION REMOTE ---
// ←/→ or PageUp/PageDown : previous / next word
// Space or Enter          : the one "main" action of the screen
//                           dictation: pause · roller: roll, then OK · check: show answer, then next word
// R reroll · S spell the word · M sound · F full screen · Esc menu
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const isSpace = (key === ' ' || e.code === 'Space');
    const isPrev = (key === 'ArrowLeft' || key === 'PageUp');
    const isNext = (key === 'ArrowRight' || key === 'PageDown');
    const isEnter = (key === 'Enter');

    if (isSpace || isPrev || isNext || isEnter || key === 'Escape') e.preventDefault();
    if (e.repeat) return;

    if (key === 'Escape') { requestExit(); return; }
    if (key === 'm') { toggleMute(); return; }
    if (key === 'f') { toggleFullscreen(); return; }

    switch (activeScreen) {
        case 'screen-welcome':
            if (isSpace || isEnter) startDictation();
            break;

        case 'screen-dictation':
            if (isPrev) prevDictationWord();
            else if (isNext) nextDictationWord();
            else if (isSpace) togglePause();
            break;

        case 'screen-pencils-down':
            if (isSpace || isEnter || isNext) skipPencilsDown();
            break;

        case 'screen-check-student':
            if (isPrev || isNext) {
                if (isPrev) goPrev(); else goNext();
            } else if (isSpace || isEnter) {
                if (!document.getElementById('btn-confirm-student').classList.contains('hidden')) {
                    confirmStudent();
                } else if (!isRolling) {
                    rollStudent();
                }
            } else if (key === 'r' && !document.getElementById('btn-reroll').classList.contains('hidden')) {
                rollStudent();
            }
            break;

        case 'screen-check-word':
            if (isPrev) prevCheckWord();
            else if (isNext) nextCheckWord();
            else if (isSpace || isEnter) mainCheckAction();
            else if (key === 's') spellAnswer();
            break;
    }
});

// the way out at the top left; after the dictation there is nothing to lose, so it does not ask
function leaveDictation() {
    if (activeScreen === 'screen-finish') window.location.href = 'index.html';
    else requestExit();
}

function requestExit() {
    if (activeScreen === 'screen-welcome') {
        window.location.href = 'index.html';
        return;
    }
    // Freeze the clock while the question is open
    const wasRunning = (activeScreen === 'screen-dictation' && !isPaused);
    if (wasRunning) pauseTimer();
    if (confirm('Back to all units?')) {
        window.location.href = 'index.html';
    } else if (wasRunning) {
        resumeTimer();
    }
}

// ── THE CLASS ──
// The class sizes (how many, how many boys) and today's absent students come from the pair screens
// (Pair Maker, Units 9–11: the same "pairs_..." keys); the dictation only reads them.
const CLASSES = ['2/1', '2/2', '2/3'];
const CLASS_KEY = 'dictation.class';
const pairsKey = (name, c) => 'pairs_' + name + '_' + c.replace('/', '_');
function readJson(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
}
function todayStamp() {
    const d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
}
function classInfo(c) {
    const v = readJson(pairsKey('cfg', c));
    const cfg = v && v.total >= 2 && v.total <= 40 && v.boys >= 0 && v.boys <= v.total ? v : { total: 33, boys: 15 };
    const away = readJson(pairsKey('absent', c));
    const absent = away && away.date === todayStamp() && Array.isArray(away.list) ? away.list.filter(n => n <= cfg.total) : [];
    return { total: cfg.total, boys: cfg.boys, absent };
}
let className = CLASSES[0];
try { if (CLASSES.includes(localStorage.getItem(CLASS_KEY))) className = localStorage.getItem(CLASS_KEY); } catch (e) { /* private window */ }
let room = classInfo(className);

const range = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const boysHere = () => range(1, room.boys).filter(n => !room.absent.includes(n));
const girlsHere = () => range(room.boys + 1, room.total).filter(n => !room.absent.includes(n));

function chooseClass(c) {
    if (!CLASSES.includes(c)) return;
    className = c;
    room = classInfo(c);
    try { localStorage.setItem(CLASS_KEY, c); } catch (e) { /* lasts until reload */ }
    renderWelcomeChoices();
}
function choosePace(p) {
    if (!PACES[p]) return;
    pace = p;
    try { localStorage.setItem(PACE_KEY, p); } catch (e) { /* lasts until reload */ }
    renderWelcomeChoices();
}
// the class and pace buttons on the first screen
function renderWelcomeChoices() {
    document.querySelectorAll('[data-class]').forEach(b => b.classList.toggle('on', b.dataset.class === className));
    document.querySelectorAll('[data-pace]').forEach(b => b.classList.toggle('on', b.dataset.pace === pace));
    const here = room.total - room.absent.length;
    document.getElementById('class-note').textContent = room.absent.length
        ? `${here} of ${room.total} here today` : `${room.total} students`;
    const times = wordsList.map((_, i) => secondsFor(i));
    document.getElementById('pace-note').textContent = `${Math.min(...times)}–${Math.max(...times)} seconds a word`;
}

function initStudents() {
    room = classInfo(className);   // absent students marked on the pair screens since the page opened
    group1 = boysHere();
    group2 = girlsHere();
    studentForWord = {};
    resetSpellSession();   // a new run through the words: the "Thai tune at least once" counter starts over
}

// Boys and girls take turns: word 1 a boy, word 2 a girl … (a class with no boys or no girls uses the other group)
function getStudentPool() {
    const boysTurn = currentWordIndex % 2 === 0;
    if (boysTurn ? !boysHere().length : !girlsHere().length) return boysTurn ? group2 : group1;
    return boysTurn ? group1 : group2;
}
// everyone in the group has had a turn: they all come again
function refillPool() {
    const pool = getStudentPool();
    const fresh = pool === group1 ? boysHere() : girlsHere();
    pool.push(...fresh.filter(n => !pool.includes(n)));
}

// Removes a student from the specified pool
function setStudentFromPool(pool, student) {
    const index = pool.indexOf(student);
    if (index !== -1) {
        pool.splice(index, 1);
    }
}

function showScreen(screenId) {
    ['screen-welcome', 'screen-dictation', 'screen-pencils-down',
     'screen-check-student', 'screen-check-word', 'screen-finish'].forEach((id) => {
        document.getElementById(id).classList.add('hidden');
    });

    document.getElementById(screenId).classList.remove('hidden');
    activeScreen = screenId;
    // "Back" is there only when there is a word to go back to
    document.querySelectorAll('.step-back').forEach((b) => b.classList.toggle('hidden', currentWordIndex === 0));

    scheduleCursorHide();
}

// --- TIMER ---
function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function setPausedUI(paused) {
    document.getElementById('timer-bar').classList.toggle('paused', paused);
    document.getElementById('pause-note').classList.toggle('hidden', !paused);
}

function startWordTimer() {
    stopTimer();
    isPaused = false;
    lowWarned = false;
    setPausedUI(false);
    wordMs = secondsFor(currentWordIndex) * 1000;
    remainingMs = wordMs;
    wordDeadline = Date.now() + remainingMs;
    renderTimer(remainingMs);
    timerInterval = setInterval(tick, 100);
}

function renderTimer(leftMs) {
    const bar = document.getElementById('timer-bar');
    bar.style.width = (leftMs / wordMs * 100) + '%';
    bar.classList.toggle('low', leftMs <= LOW_TIME_MS);
}

function tick() {
    if (isPaused) return;
    const left = Math.max(0, wordDeadline - Date.now());
    renderTimer(left);

    if (left <= LOW_TIME_MS && left > 0 && !lowWarned) {
        lowWarned = true;
        Sound.low();
    }

    if (left <= 0) {
        stopTimer();
        currentWordIndex++;
        if (currentWordIndex >= TOTAL_WORDS) {
            finishDictation();
        } else {
            loadDictationWord(true);
        }
    }
}

function pauseTimer() {
    if (isPaused || !timerInterval) return;
    remainingMs = Math.max(0, wordDeadline - Date.now());
    isPaused = true;
    setPausedUI(true);
}

function resumeTimer() {
    if (!isPaused) return;
    wordDeadline = Date.now() + remainingMs;
    isPaused = false;
    setPausedUI(false);
}

function togglePause() {
    if (activeScreen !== 'screen-dictation') return;
    if (isPaused) { resumeTimer(); Sound.resume(); }
    else { pauseTimer(); Sound.pause(); }
}

// --- PHASE 1: DICTATION ---
function startDictation() {
    Sound.chime();

    initStudents();
    currentWordIndex = 0;
    showScreen('screen-dictation');
    loadDictationWord(false);
}

function loadDictationWord(withSound) {
    showPicture('dictation-img', 'dictation-fallback', currentWordIndex);
    renderDots('dictation-dots');
    if (withSound) Sound.word();
    startWordTimer();
}

function prevDictationWord() {
    if (currentWordIndex > 0) {
        currentWordIndex--;
        loadDictationWord(true);
    }
}

function nextDictationWord() {
    if (currentWordIndex < TOTAL_WORDS - 1) {
        currentWordIndex++;
        loadDictationWord(true);
    } else {
        finishDictation();
    }
}

// Short "Pencils down!" pause before the checking phase
function finishDictation() {
    stopTimer();
    clearTimeout(pencilsTimeout);
    currentWordIndex = 0;
    showScreen('screen-pencils-down');
    Sound.pencilsDown();
    pencilsTimeout = setTimeout(skipPencilsDown, PENCILS_DOWN_MS);
}

function skipPencilsDown() {
    clearTimeout(pencilsTimeout);
    if (activeScreen === 'screen-pencils-down') startCheckPhase();
}

// --- PHASE 2: CHECKING ---
function startCheckPhase() {
    cancelSpell();
    showScreen('screen-check-student');
    isRolling = false;
    renderDots('check-student-dots');

    const display = document.getElementById('student-number');
    const assigned = studentForWord[currentWordIndex];

    if (assigned !== undefined) {
        // Coming back to a word: show the same student again instead of rolling a new one
        display.innerText = assigned;
        display.setAttribute('data-chosen', assigned);
        markBoyGirl(assigned);
        document.getElementById('btn-roll').classList.add('hidden');
        document.getElementById('btn-reroll').classList.remove('hidden');
        document.getElementById('btn-confirm-student').classList.remove('hidden');
    } else {
        display.innerText = "?";
        display.removeAttribute('data-chosen');
        markBoyGirl(null);
        document.getElementById('btn-roll').classList.remove('hidden');
        document.getElementById('btn-reroll').classList.add('hidden');
        document.getElementById('btn-confirm-student').classList.add('hidden');
    }
}

// A reroll on an already chosen word gives that student back to the pool
function releaseAssigned() {
    const student = studentForWord[currentWordIndex];
    if (student !== undefined) {
        const pool = getStudentPool();
        if (!pool.includes(student)) pool.push(student);
        delete studentForWord[currentWordIndex];
    }
}

function rollStudent() {
    if (isRolling) return;
    isRolling = true;
    releaseAssigned();

    if (getStudentPool().length === 0) refillPool();
    if (getStudentPool().length === 0) { isRolling = false; return; }   // nobody here today

    const display = document.getElementById('student-number');
    markBoyGirl(null);   // no colour while the numbers run
    let counter = 0;

    document.getElementById('btn-roll').classList.add('hidden');
    document.getElementById('btn-reroll').classList.add('hidden');
    document.getElementById('btn-confirm-student').classList.add('hidden');

    let intervalTime = 50;
    let rollInterval = function() {
        // Show random numbers of the class for the scrolling effect
        let tempRandom = Math.floor(Math.random() * room.total) + 1;
        display.innerText = tempRandom;
        counter++;

        if (counter > 15) {
            const randomIndex = Math.floor(Math.random() * getStudentPool().length);
            const chosenStudent = getStudentPool()[randomIndex];

            display.innerText = chosenStudent;
            display.setAttribute('data-chosen', chosenStudent);
            markBoyGirl(chosenStudent);
            Sound.land();

            isRolling = false;
            document.getElementById('btn-reroll').classList.remove('hidden');
            document.getElementById('btn-confirm-student').classList.remove('hidden');
        } else {
            Sound.tick();
            setTimeout(rollInterval, intervalTime += 20);
        }
    };
    setTimeout(rollInterval, intervalTime);
}

// the number's circle: blue for a boy, pink for a girl (as on the pair screens)
function markBoyGirl(n) {
    const box = document.getElementById('student-number');
    box.classList.toggle('boy', n !== null && n <= room.boys);
    box.classList.toggle('girl', n !== null && n > room.boys);
}

function confirmStudent() {
    const chosen = parseInt(document.getElementById('student-number').getAttribute('data-chosen'));
    if (studentForWord[currentWordIndex] === undefined) {
        setStudentFromPool(getStudentPool(), chosen);
        studentForWord[currentWordIndex] = chosen;
    }

    showCheckWordScreen();
}

function mainButtonLabel() {
    return currentWordIndex === TOTAL_WORDS - 1 ? 'Finish ▶' : 'Next word ▶';
}

function showCheckWordScreen() {
    cancelSpell();
    showScreen('screen-check-word');
    document.getElementById('check-word-title').innerText = `Word #${currentWordIndex + 1}`;

    showPicture('check-img', 'check-fallback', currentWordIndex);
    answerShown = false;
    document.getElementById('answer-display').innerText = "";
    document.getElementById('btn-answer').textContent = 'Show the answer';
    document.getElementById('btn-spell').classList.add('hidden');
}

// One main button / key: first it reveals the answer, then it moves on
function mainCheckAction() {
    if (!answerShown) showAnswer();
    else nextCheckWord();
}

function showAnswer() {
    if (answerShown) return;
    answerShown = true;

    const display = document.getElementById('answer-display');
    display.innerHTML = '';
    Array.from(wordsList[currentWordIndex]).forEach((ch) => {
        const span = document.createElement('span');
        span.className = ch === ' ' ? 'letter space' : 'letter';
        span.textContent = ch === ' ' ? ' ' : ch;
        // written in, letter by letter, as with a pen (shared/motion.css)
        if (ch !== ' ') { span.classList.add('ink'); span.style.setProperty('--d', `${70 * display.children.length}ms`);
            span.addEventListener('animationend', () => span.classList.remove('ink'), { once: true }); }  // "Spell it" lights them later
        display.appendChild(span);
    });

    Sound.answer();
    document.getElementById('btn-answer').textContent = mainButtonLabel();
    document.getElementById('btn-spell').classList.remove('hidden');
}

// "Spell it": the letters light up one by one with a soft note so the class can spell aloud
function cancelSpell() {
    clearTimeout(spellTimer);
    spellTimer = null;
    clearTimeout(finaleTimer);
    finaleTimer = null;
    Sound.stopTune();
    const display = document.getElementById('answer-display');
    display.classList.remove('finale');
    display.querySelectorAll('.letter').forEach((l) => l.classList.remove('dim', 'on'));
}

// A random tune from the bank (js/melodies.js) plays while the letters light up:
// one note per letter, a held note keeps its letter lit twice as long. The tune runs on
// across the spaces, so a phrase like "do my homework" is one continuous melody.
// At the end the opening of the tune is played once at its real tempo.
function spellAnswer() {
    if (activeScreen !== 'screen-check-word') return;
    if (!answerShown) showAnswer();
    cancelSpell();

    const melody = pickSpellMelody();
    showToast('🎵 ' + melody.name);

    const spans = Array.from(document.querySelectorAll('#answer-display .letter'));
    spans.forEach((l, i) => {
        l.classList.add('dim');
        l.style.setProperty('--i', i);
    });

    let step = 0;
    let noteNo = 0;
    let previous = null;

    const next = () => {
        if (previous) previous.classList.remove('on');
        // Spaces between words appear at once; no note is used up and the tune does not restart
        while (step < spans.length && spans[step].classList.contains('space')) {
            spans[step].classList.remove('dim');
            step++;
        }
        if (step >= spans.length) {
            spans.forEach((l) => l.classList.remove('dim', 'on'));
            spellTimer = setTimeout(() => playFinale(melody), 350);
            return;
        }

        const span = spans[step];
        span.classList.remove('dim');
        span.classList.add('on');

        const note = melody.spell[noteNo % melody.spell.length];
        Sound.note(note.freq, note.steps);

        previous = span;
        step++;
        noteNo++;
        spellTimer = setTimeout(next, SPELL_STEP_MS * note.steps);
    };
    next();
}

// The word is complete: play the start of the tune at its real tempo (about 7 seconds at most)
// while the letters do a small wave
function playFinale(melody) {
    spellTimer = null;
    const seconds = Sound.playTune(melody.parsed, melody.bpm, melody.finale);
    if (seconds > 0) {
        const display = document.getElementById('answer-display');
        display.classList.add('finale');
        finaleTimer = setTimeout(() => display.classList.remove('finale'), seconds * 1000 + 300);
    }
}

function prevCheckWord() {
    if (currentWordIndex > 0) {
        currentWordIndex--;
        startCheckPhase();
    }
}

function nextCheckWord() {
    if (currentWordIndex < TOTAL_WORDS - 1) {
        currentWordIndex++;
        startCheckPhase();
    } else {
        cancelSpell();
        showScreen('screen-finish');
        if (typeof cheer === 'function') cheer({ big: true });
    }
}

function startDirectCheck() {
    initStudents();
    currentWordIndex = 0;
    startCheckPhase();
}

function resetApp() {
    stopTimer();
    cancelSpell();
    clearTimeout(pencilsTimeout);
    currentWordIndex = 0;
    initStudents();
    showScreen('screen-welcome');
}

// the class and pace on the first screen (after the class code above has run)
renderWelcomeChoices();
