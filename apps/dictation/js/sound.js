// js/sound.js
// Quiet, short sound cues. Most of them are the sounds of all apps (shared/ui-sounds.js); the pause, the spelling notes and
// the tunes are made here.
// Rules: every cue is under ~2 seconds, soft, melody-free, and the whole thing can be muted (M).

const Sound = (() => {
    // ---- saved preferences (safe if localStorage is blocked) ----
    const store = {
        get(key, fallback) {
            try {
                const v = localStorage.getItem('dictation.' + key);
                return v === null ? fallback : v;
            } catch (e) { return fallback; }
        },
        set(key, value) {
            try { localStorage.setItem('dictation.' + key, value); } catch (e) { /* ignore */ }
        }
    };

    let muted = store.get('muted', '0') === '1';
    uiSound.quiet(muted);
    const volume = 1;   // fixed; the cues themselves are already quiet

    let ctx = null;
    let master = null;

    function ensure() {
        if (!ctx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return null;
            ctx = new AC();
            master = ctx.createGain();
            master.gain.value = muted ? 0 : volume;
            master.connect(ctx.destination);
        }
        if (ctx.state === 'suspended') ctx.resume();
        return ctx;
    }

    function applyMaster() {
        if (master) master.gain.setTargetAtTime(muted ? 0 : volume, ctx.currentTime, 0.05);
        const chime = document.getElementById('focus-chime');
        if (chime) chime.volume = volume;
    }

    // One soft note: quick fade-in, smooth fade-out
    function tone(freq, opts = {}) {
        if (muted) return;
        const c = ensure();
        if (!c) return;
        const { at = 0, dur = 0.4, gain = 0.25, type = 'sine', to = null, dest = null } = opts;
        const t = c.currentTime + at;

        const osc = c.createOscillator();
        const env = c.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, t);
        if (to) osc.frequency.exponentialRampToValueAtTime(to, t + dur);

        env.gain.setValueAtTime(0.0001, t);
        env.gain.exponentialRampToValueAtTime(gain, t + 0.015);
        env.gain.exponentialRampToValueAtTime(0.0001, t + dur);

        osc.connect(env);
        env.connect(dest || master);
        osc.start(t);
        osc.stop(t + dur + 0.05);
    }

    // ---- the short tune played after "Spell it" ----
    const TUNE_MAX_SECONDS = 9;   // safety cap, whatever the tune data says
    let tuneBus = null;

    function stopTune() {
        if (!tuneBus || !ctx) return;
        const bus = tuneBus;
        tuneBus = null;
        bus.gain.setTargetAtTime(0, ctx.currentTime, 0.03);   // quick fade-out, no click
        setTimeout(() => bus.disconnect(), 400);
    }

    // notes: [{ freq, beats }], plays the first `count` notes at `bpm`.
    // Returns the length in seconds (0 if nothing is played).
    function playTune(notes, bpm, count) {
        if (muted) return 0;
        const c = ensure();
        if (!c) return 0;
        stopTune();

        const bus = c.createGain();
        bus.connect(master);
        tuneBus = bus;

        const secondsPerBeat = 60 / bpm;
        let t = 0.05;
        for (const n of notes.slice(0, count)) {
            if (t >= TUNE_MAX_SECONDS) break;
            const dur = n.beats * secondsPerBeat;
            if (!n.rest) {
                const len = Math.max(0.18, dur * 0.95);
                tone(n.freq, { at: t, dur: len, gain: 0.3, dest: bus });
                tone(n.freq * 2, { at: t, dur: len * 0.5, gain: 0.045, dest: bus });   // music-box shimmer
            }
            t += dur;
        }
        setTimeout(() => { if (tuneBus === bus) { tuneBus = null; bus.disconnect(); } }, (t + 0.6) * 1000);
        return t;
    }

    return {
        isMuted: () => muted,

        setMuted(value) {
            muted = !!value;
            store.set('muted', muted ? '1' : '0');
            uiSound.quiet(muted);
            applyMaster();
        },

        // ---- cues ----
        chime() {                                   // start of dictation (existing recording)
            const el = document.getElementById('focus-chime');
            if (!el || muted) return;
            el.volume = volume;
            el.currentTime = 0;
            el.play().catch(() => {});
        },
        word() { uiSound.next(); },                 // next word appears
        low() { uiSound.second(); },                // 5 seconds left
        pause() { tone(440, { to: 330, dur: 0.35, gain: 0.2 }); },
        resume() { tone(330, { to: 440, dur: 0.35, gain: 0.2 }); },
        pencilsDown() { uiSound.time(); },
        tick() { uiSound.roll(); },                 // roller step
        land() { uiSound.student(); },              // roller stops
        answer() { uiSound.open(); },
        note(freq, steps = 1) {                     // one tune note per spelled letter
            const dur = steps > 1 ? 0.95 : 0.5;
            tone(freq, { dur, gain: 0.2 });
            tone(freq * 2, { dur: dur * 0.6, gain: 0.03 });   // faint overtone, a bit like a music box
        },
        playTune,
        stopTune,
        preview() { uiSound.button(); }             // when sound is switched back on
    };
})();
