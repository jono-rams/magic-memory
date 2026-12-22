/**
 * Persistence helpers for personal best records, user settings, daily challenges, and time formatting.
 */
import { getPreviousDateKey } from './deck';

const BEST_STORAGE_KEY = 'magic-memory-best-v1';
const SETTINGS_STORAGE_KEY = 'magic-memory-settings-v1';
const DAILY_STORAGE_KEY = 'magic-memory-daily-v1';

const DEFAULT_SETTINGS = {
  themeId: 'magic',
  modeId: 'classic',
  difficultyId: 'classic',
  muted: false,
};

const DEFAULT_DAILY_STATE = {
  byDate: {},
  currentStreak: 0,
  bestStreak: 0,
  lastCompletedDate: null,
};

/**
 * Safely parse JSON from window.localStorage.
 * @param {string} key - Storage key.
 * @param {*} fallback - Fallback value when missing or invalid.
 * @returns {*} Parsed value or fallback.
 */
const readStorage = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : fallback;
  } catch {
    return fallback;
  }
};

/**
 * Safely write JSON to window.localStorage.
 * @param {string} key - Storage key.
 * @param {*} value - Serializable value to store.
 */
const writeStorage = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing errors.
  }
};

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
export const loadBestScores = () => readStorage(BEST_STORAGE_KEY, {});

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

  // classic, moveLimit, and daily: fewer turns is better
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

  writeStorage(BEST_STORAGE_KEY, updated);
  return { scores: updated, isNewBest: true };
};

/**
 * Format a stored personal best record for compact HUD display.
 * @param {string} modeId - Game mode id.
 * @param {object|undefined} record - Saved personal best record.
 * @returns {string} Human-readable summary or fallback when unset.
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

/**
 * Load persisted user settings (theme, mode, difficulty, mute preference).
 * @returns {{ themeId: string, modeId: string, difficultyId: string, muted: boolean }} Settings object.
 */
export const loadSettings = () => {
  const saved = readStorage(SETTINGS_STORAGE_KEY, {});
  return {
    themeId: typeof saved.themeId === 'string' ? saved.themeId : DEFAULT_SETTINGS.themeId,
    modeId: typeof saved.modeId === 'string' ? saved.modeId : DEFAULT_SETTINGS.modeId,
    difficultyId:
      typeof saved.difficultyId === 'string'
        ? saved.difficultyId
        : DEFAULT_SETTINGS.difficultyId,
    muted: typeof saved.muted === 'boolean' ? saved.muted : DEFAULT_SETTINGS.muted,
  };
};

/**
 * Persist a partial settings update.
 * @param {Partial<{ themeId: string, modeId: string, difficultyId: string, muted: boolean }>} partial - Updated fields.
 * @returns {{ themeId: string, modeId: string, difficultyId: string, muted: boolean }} Full merged settings.
 */
export const saveSettings = (partial) => {
  const current = loadSettings();
  const next = { ...current, ...partial };
  writeStorage(SETTINGS_STORAGE_KEY, next);
  return next;
};

/**
 * Load Daily Challenge completion history and streak state.
 * @returns {{ byDate: Record<string, object>, currentStreak: number, bestStreak: number, lastCompletedDate: string|null }} Daily state.
 */
export const loadDailyState = () => {
  const saved = readStorage(DAILY_STORAGE_KEY, {});
  return {
    byDate: saved.byDate && typeof saved.byDate === 'object' ? saved.byDate : {},
    currentStreak:
      typeof saved.currentStreak === 'number' ? saved.currentStreak : 0,
    bestStreak: typeof saved.bestStreak === 'number' ? saved.bestStreak : 0,
    lastCompletedDate:
      typeof saved.lastCompletedDate === 'string'
        ? saved.lastCompletedDate
        : DEFAULT_DAILY_STATE.lastCompletedDate,
  };
};

/**
 * Record a completed Daily Challenge run.
 * Only the first completed run of each calendar day is stored as the official record.
 * @param {string} dateKey - Local YYYY-MM-DD date key.
 * @param {{ turns: number, maxStreak: number }} result - Completed run stats.
 * @returns {{ dailyState: object, isFirstCompletion: boolean, officialRecord: object }} Outcome summary.
 */
export const recordDailyResult = (dateKey, result) => {
  const state = loadDailyState();
  const existing = state.byDate[dateKey];

  if (existing) {
    return {
      dailyState: state,
      isFirstCompletion: false,
      officialRecord: existing,
    };
  }

  const prevDate = getPreviousDateKey(dateKey);
  const nextStreak =
    state.lastCompletedDate === prevDate ? state.currentStreak + 1 : 1;
  const nextBestStreak = Math.max(state.bestStreak, nextStreak);
  const officialRecord = {
    turns: result.turns,
    maxStreak: result.maxStreak,
    completedAt: new Date().toISOString(),
  };

  const updated = {
    byDate: {
      ...state.byDate,
      [dateKey]: officialRecord,
    },
    currentStreak: nextStreak,
    bestStreak: nextBestStreak,
    lastCompletedDate: dateKey,
  };

  writeStorage(DAILY_STORAGE_KEY, updated);
  return {
    dailyState: updated,
    isFirstCompletion: true,
    officialRecord,
  };
};
