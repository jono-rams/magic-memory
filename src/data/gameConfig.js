/**
 * Core configuration for difficulties, game modes, and visual themes.
 */

export const DIFFICULTIES = [
  {
    id: 'classic',
    label: 'Classic',
    gridLabel: '4×3',
    pairs: 6,
    cols: 4,
    rows: 3,
    countdownSeconds: 45,
    moveLimit: 12,
  },
  {
    id: 'medium',
    label: 'Medium',
    gridLabel: '4×4',
    pairs: 8,
    cols: 4,
    rows: 4,
    countdownSeconds: 65,
    moveLimit: 16,
  },
  {
    id: 'hard',
    label: 'Hard',
    gridLabel: '6×4',
    pairs: 12,
    cols: 6,
    rows: 4,
    countdownSeconds: 100,
    moveLimit: 26,
  },
  {
    id: 'expert',
    label: 'Expert',
    gridLabel: '6×6',
    pairs: 18,
    cols: 6,
    rows: 6,
    countdownSeconds: 160,
    moveLimit: 40,
  },
];

export const DAILY_DIFFICULTY_ID = 'medium';

export const MODES = [
  {
    id: 'classic',
    label: 'Classic',
    description: 'Relaxed matching with a brief starting peek',
  },
  {
    id: 'timed',
    label: 'Speedrun',
    description: 'Beat your fastest clear time',
  },
  {
    id: 'countdown',
    label: 'Blitz',
    description: 'Clear the board before time runs out',
  },
  {
    id: 'moveLimit',
    label: 'Move Limit',
    description: 'Win within a fixed turn budget',
  },
  {
    id: 'daily',
    label: 'Daily Challenge',
    description: 'One shared 4×4 board each day',
  },
];

export const THEMES = [
  {
    id: 'magic',
    label: 'Classic Magic',
    title: 'Magic Match',
    confettiColors: ['#d9467a', '#f5b841', '#9b6dff', '#38bdf8', '#ffffff'],
  },
  {
    id: 'christmas',
    label: 'Christmas',
    title: 'Holiday Match',
    confettiColors: ['#d63649', '#2e9e66', '#f2c96b', '#ffffff', '#7dd3fc'],
  },
  {
    id: 'autumn',
    label: 'Cozy Autumn',
    title: 'Autumn Match',
    confettiColors: ['#e06d2b', '#f2b950', '#c0392b', '#d97706', '#fde68a'],
  },
  {
    id: 'forest',
    label: 'Enchanted Forest',
    title: 'Forest Match',
    confettiColors: ['#2dd4bf', '#34d399', '#fde047', '#a78bfa', '#e0f2fe'],
  },
];

/**
 * Look up a difficulty definition by id.
 * @param {string} id - Difficulty identifier.
 * @returns {object} Difficulty configuration object.
 */
export const getDifficulty = (id) =>
  DIFFICULTIES.find((item) => item.id === id) || DIFFICULTIES[0];

/**
 * Look up the next harder difficulty, or null if already on Expert.
 * @param {string} id - Current difficulty identifier.
 * @returns {object|null} Next difficulty configuration or null.
 */
export const getNextDifficulty = (id) => {
  const index = DIFFICULTIES.findIndex((item) => item.id === id);
  if (index === -1 || index >= DIFFICULTIES.length - 1) {
    return null;
  }
  return DIFFICULTIES[index + 1];
};

/**
 * Look up a mode definition by id.
 * @param {string} id - Mode identifier.
 * @returns {object} Mode configuration object.
 */
export const getMode = (id) =>
  MODES.find((item) => item.id === id) || MODES[0];

/**
 * Look up a theme definition by id.
 * @param {string} id - Theme identifier.
 * @returns {object} Theme configuration object.
 */
export const getTheme = (id) =>
  THEMES.find((item) => item.id === id) || THEMES[0];
