/**
 * Persistence helpers for personal best records and time formatting.
 */

const STORAGE_KEY = 'magic-memory-best-v1';

/**
 * Format seconds as M:SS with zero-padded seconds.
 * @param {number} totalSeconds - Whole seconds to format.
 * @returns {string} Formatted duration string.
 */
export const formatTime = (totalSeconds) => {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Build a composite storage key for a mode and difficulty pair.
 * @param {string} modeId - Game mode id.
 * @param {string} difficultyId - Difficulty id.
 * @returns {string} Storage map key.
 */
export const getBestKey = (modeId, difficultyId) => `${modeId}:${difficultyId}`;

/**
 * Load all saved personal best records from localStorage.
 * @returns {Record<string, object>} Map of mode:difficulty keys to best records.
 */
export const loadBestScores = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
};

/**
 * Determine whether a candidate result beats an existing personal best.
 * @param {string} modeId - Game mode id.
 * @param {object} candidate - New result record.
 * @param {object|undefined} existing - Previous best record.
 * @returns {boolean} True when candidate is a new personal best.
 */
export const isBetterScore = (modeId, candidate, existing) => {
  if (!existing) return true;

  if (modeId === 'timed') {
    if (candidate.time !== existing.time) {
      return candidate.time < existing.time;
    }
    return candidate.turns < existing.turns;
  }

  if (modeId === 'countdown') {
    if (candidate.timeRemaining !== existing.timeRemaining) {
      return candidate.timeRemaining > existing.timeRemaining;
    }
    return candidate.turns < existing.turns;
  }

  // classic and moveLimit: fewer turns is better
  return candidate.turns < existing.turns;
};

/**
 * Save a new personal best if it beats the stored record.
 * @param {string} modeId - Game mode id.
 * @param {string} difficultyId - Difficulty id.
 * @param {object} candidate - New result record.
 * @returns {{ scores: Record<string, object>, isNewBest: boolean }} Updated map and flag.
 */
export const recordBestScore = (modeId, difficultyId, candidate) => {
  const scores = loadBestScores();
  const key = getBestKey(modeId, difficultyId);
  const existing = scores[key];

  if (!isBetterScore(modeId, candidate, existing)) {
    return { scores, isNewBest: false };
  }

  const updated = {
    ...scores,
    [key]: candidate,
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota or private browsing errors.
  }

  return { scores: updated, isNewBest: true };
};

/**
 * Format a stored personal best record for compact HUD display.
 * @param {string} modeId - Game mode id.
 * @param {object|undefined} record - Saved personal best record.
 * @returns {string} Human-readable summary or dash when unset.
 */
export const formatBestLabel = (modeId, record) => {
  if (!record) return 'None yet';

  if (modeId === 'timed') {
    return `${formatTime(record.time)} (${record.turns} turns)`;
  }
  if (modeId === 'countdown') {
    return `${formatTime(record.timeRemaining)} left`;
  }
  return `${record.turns} turns`;
};
