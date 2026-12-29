let audioCtx = null;
let muted = false;

function getContext() {
  if (muted) return null;
  try {
    if (typeof window === 'undefined') return null;
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    if (!audioCtx) {
      audioCtx = new AudioCtor();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function playTone(freq, duration, options = {}) {
  try {
    const ctx = getContext();
    if (!ctx) return;
    const {
      type = 'triangle',
      volume = 0.14,
      delay = 0,
      endFreq = null,
      attack = 0.01,
    } = options;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq && endFreq > 0) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore audio errors in restricted sandboxes
  }
}

export function unlockAudio() {
  try {
    const ctx = getContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  } catch {
    // No-op
  }
}

export function setMuted(nextMuted) {
  muted = Boolean(nextMuted);
}

export function isMuted() {
  return muted;
}

export function playStart() {
  playTone(392, 0.11, { type: 'triangle', volume: 0.15, delay: 0 });
  playTone(493.88, 0.11, { type: 'triangle', volume: 0.15, delay: 0.09 });
  playTone(587.33, 0.18, { type: 'triangle', volume: 0.17, delay: 0.18 });
}

export function playPopIn() {
  playTone(320, 0.08, { type: 'sine', volume: 0.08, endFreq: 520 });
}

export function playCorrect(combo = 1) {
  const step = Math.min(combo, 8) * 28;
  playTone(523.25 + step, 0.09, { type: 'triangle', volume: 0.14, delay: 0 });
  playTone(659.25 + step, 0.14, { type: 'triangle', volume: 0.15, delay: 0.07 });
}

export function playWrong() {
  playTone(230, 0.14, { type: 'sawtooth', volume: 0.12, endFreq: 160, delay: 0 });
  playTone(155, 0.2, { type: 'sawtooth', volume: 0.11, endFreq: 110, delay: 0.1 });
}

export function playPhoneCall() {
  for (let i = 0; i < 4; i += 1) {
    playTone(i % 2 === 0 ? 880 : 1046.5, 0.07, {
      type: 'sine',
      volume: 0.13,
      delay: i * 0.08,
    });
  }
}

export function playTick() {
  playTone(760, 0.035, { type: 'square', volume: 0.045 });
}

export function playBossIntro() {
  playTone(196, 0.18, { type: 'sawtooth', volume: 0.14, delay: 0 });
  playTone(233.08, 0.18, { type: 'sawtooth', volume: 0.13, delay: 0.14 });
  playTone(293.66, 0.28, { type: 'sawtooth', volume: 0.15, delay: 0.28 });
  playTone(146.83, 0.36, { type: 'triangle', volume: 0.16, delay: 0.28 });
}

export function playVictory() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, idx === notes.length - 1 ? 0.34 : 0.12, {
      type: 'triangle',
      volume: 0.16,
      delay: idx * 0.1,
    });
  });
}

export function playGameOver() {
  const notes = [392, 349.23, 311.13, 246.94];
  notes.forEach((n, idx) => {
    playTone(n, idx === notes.length - 1 ? 0.35 : 0.14, {
      type: 'triangle',
      volume: 0.14,
      delay: idx * 0.12,
    });
  });
}
