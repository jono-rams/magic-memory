/**
 * Deck generation, deterministic seeding, and Daily Challenge formatting helpers.
 */

/**
 * Hash a string to a 32-bit unsigned integer using FNV-1a.
 * @param {string} str - Input seed string.
 * @returns {number} 32-bit unsigned hash value.
 */
export const hashString = (str) => {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
};

/**
 * Create a deterministic PRNG (Mulberry32) from a string seed.
 * @param {string} seed - Seed string such as a YYYY-MM-DD date key.
 * @returns {() => number} Pseudo-random generator returning values in [0, 1).
 */
export const createSeededRng = (seed) => {
  let state = hashString(seed);
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/**
 * Unbiased Fisher-Yates shuffle returning a new array.
 * @param {Array} items - Items to shuffle.
 * @param {() => number} [rng=Math.random] - Random number generator function.
 * @returns {Array} Shuffled shallow copy.
 */
export const shuffleArray = (items, rng = Math.random) => {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

/**
 * Return the local calendar date as YYYY-MM-DD.
 * @param {Date} [date=new Date()] - Date to format.
 * @returns {string} Local date key.
 */
export const getLocalDateKey = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Return the local calendar date key for the day immediately before dateKey.
 * @param {string} dateKey - Date key formatted as YYYY-MM-DD.
 * @returns {string} Previous day's YYYY-MM-DD key.
 */
export const getPreviousDateKey = (dateKey) => {
  const [year, month, day] = dateKey.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() - 1);
  return getLocalDateKey(date);
};

/**
 * Create a shuffled deck of paired cards for the given pair count.
 * When seed is provided, the resulting layout is deterministic for all players.
 * @param {number} pairs - Number of distinct pairs.
 * @param {string|null} [seed=null] - Optional seed string for deterministic layout.
 * @returns {Array<{ id: number, slot: number, matched: boolean }>} Deck array.
 */
export const createDeck = (pairs, seed = null) => {
  const rng = seed ? createSeededRng(seed) : Math.random;
  const slots = Array.from({ length: pairs }, (_, index) => index);
  const doubled = [...slots, ...slots];
  return shuffleArray(doubled, rng).map((slot, idx) => ({
    id: idx + 1,
    slot,
    matched: false,
  }));
};

/**
 * Format a compact shareable text summary for a completed Daily Challenge.
 * @param {object} params - Share summary parameters.
 * @param {string} params.dateKey - Daily Challenge date (YYYY-MM-DD).
 * @param {number} params.turns - Turns taken.
 * @param {number} params.maxStreak - Longest consecutive match streak.
 * @param {number} params.dailyStreak - Consecutive days completed.
 * @param {string} params.gridLabel - Grid dimensions (e.g. '4×4').
 * @returns {string} Multi-line shareable summary.
 */
export const createDailyShareText = ({
  dateKey,
  turns,
  maxStreak,
  dailyStreak,
  gridLabel,
}) => {
  const lines = [
    `Magic Memory Daily (${dateKey})`,
    `Board: ${gridLabel} | Turns: ${turns} | Best Streak: ${maxStreak}`,
  ];
  if (dailyStreak > 0) {
    lines.push(`Daily Streak: ${dailyStreak} day${dailyStreak === 1 ? '' : 's'}`);
  }
  return lines.join('\n');
};
