/**
 * Synthesized Web Audio sound cues for Magic Memory.
 * Uses zero external audio files and degrades gracefully when Web Audio is unavailable.
 */

let audioCtx = null;

/**
 * Lazily create and return the shared AudioContext.
 * @returns {AudioContext|null} Shared audio context or null if unsupported.
 */
const getAudioContext = () => {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;

  if (!audioCtx) {
    try {
      audioCtx = new AudioContextClass();
    } catch {
      return null;
    }
  }

  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }

  return audioCtx;
};

/**
 * Schedule a simple shaped tone on the Web Audio graph.
 * @param {object} options - Tone parameters.
 * @param {number} options.frequency - Starting frequency in Hz.
 * @param {number} [options.endFrequency] - Optional ending frequency for pitch glide.
 * @param {number} options.duration - Duration in seconds.
 * @param {number} [options.delay=0] - Delay before starting in seconds.
 * @param {number} [options.gain=0.12] - Peak gain volume.
 * @param {OscillatorType} [options.type='sine'] - Oscillator waveform.
 */
const playTone = ({
  frequency,
  endFrequency,
  duration,
  delay = 0,
  gain = 0.12,
  type = 'sine',
}) => {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);
  if (typeof endFrequency === 'number') {
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(40, endFrequency),
      now + duration
    );
  }

  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.exponentialRampToValueAtTime(gain, now + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(amp);
  amp.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
};

/**
 * Play a soft card-flip sound.
 * @param {boolean} muted - Whether audio is muted.
 */
export const playFlip = (muted = false) => {
  if (muted) return;
  playTone({
    frequency: 360,
    endFrequency: 520,
    duration: 0.07,
    gain: 0.08,
    type: 'triangle',
  });
};

/**
 * Play a rising match chime that scales slightly with consecutive streak.
 * @param {number} [streak=1] - Current consecutive match streak.
 * @param {boolean} [muted=false] - Whether audio is muted.
 */
export const playMatch = (streak = 1, muted = false) => {
  if (muted) return;
  const semitoneBoost = Math.min(Math.max(0, streak - 1), 8);
  const multiplier = Math.pow(2, semitoneBoost / 12);

  playTone({
    frequency: 523.25 * multiplier, // C5 base
    duration: 0.16,
    delay: 0,
    gain: 0.11,
    type: 'sine',
  });
  playTone({
    frequency: 659.25 * multiplier, // E5 base
    duration: 0.24,
    delay: 0.075,
    gain: 0.12,
    type: 'triangle',
  });
};

/**
 * Play a subtle low thud on card mismatch.
 * @param {boolean} muted - Whether audio is muted.
 */
export const playMismatch = (muted = false) => {
  if (muted) return;
  playTone({
    frequency: 210,
    endFrequency: 145,
    duration: 0.16,
    gain: 0.1,
    type: 'sine',
  });
};

/**
 * Play a bright ascending arpeggio fanfare when the board is cleared.
 * @param {boolean} muted - Whether audio is muted.
 */
export const playWin = (muted = false) => {
  if (muted) return;
  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
  notes.forEach((freq, idx) => {
    playTone({
      frequency: freq,
      duration: idx === notes.length - 1 ? 0.42 : 0.2,
      delay: idx * 0.09,
      gain: 0.12,
      type: idx === notes.length - 1 ? 'triangle' : 'sine',
    });
  });
};

/**
 * Play a gentle descending tone when a game is lost.
 * @param {boolean} muted - Whether audio is muted.
 */
export const playLoss = (muted = false) => {
  if (muted) return;
  playTone({
    frequency: 311.13, // Eb4
    endFrequency: 261.63, // C4
    duration: 0.24,
    delay: 0,
    gain: 0.1,
    type: 'triangle',
  });
  playTone({
    frequency: 246.94, // B3
    endFrequency: 185.0, // F#3
    duration: 0.34,
    delay: 0.16,
    gain: 0.1,
    type: 'sine',
  });
};
