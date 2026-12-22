import {
  formatBestLabel,
  formatTime,
  isBetterScore,
  loadDailyState,
  loadSettings,
  recordBestScore,
  recordDailyResult,
  saveSettings,
} from './storage';

describe('storage utilities', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  test('formatTime formats M:SS cleanly and clamps negatives', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(9)).toBe('0:09');
    expect(formatTime(125)).toBe('2:05');
    expect(formatTime(-5)).toBe('0:00');
  });

  test('isBetterScore compares scores according to mode rules', () => {
    expect(isBetterScore('classic', { turns: 8 }, undefined)).toBe(true);
    expect(isBetterScore('classic', { turns: 8 }, { turns: 10 })).toBe(true);
    expect(isBetterScore('classic', { turns: 12 }, { turns: 10 })).toBe(false);

    expect(
      isBetterScore('timed', { time: 20, turns: 9 }, { time: 25, turns: 7 })
    ).toBe(true);
    expect(
      isBetterScore('timed', { time: 25, turns: 7 }, { time: 25, turns: 9 })
    ).toBe(true);
    expect(
      isBetterScore('timed', { time: 25, turns: 10 }, { time: 25, turns: 9 })
    ).toBe(false);

    expect(
      isBetterScore(
        'countdown',
        { timeRemaining: 15, turns: 9 },
        { timeRemaining: 10, turns: 7 }
      )
    ).toBe(true);
    expect(
      isBetterScore(
        'countdown',
        { timeRemaining: 15, turns: 7 },
        { timeRemaining: 15, turns: 9 }
      )
    ).toBe(true);
  });

  test('recordBestScore persists only improvements', () => {
    const first = recordBestScore('classic', 'classic', { turns: 10 });
    expect(first.isNewBest).toBe(true);
    expect(formatBestLabel('classic', first.scores['classic:classic'])).toBe(
      '10 turns'
    );

    const worse = recordBestScore('classic', 'classic', { turns: 14 });
    expect(worse.isNewBest).toBe(false);
    expect(worse.scores['classic:classic'].turns).toBe(10);
  });

  test('loadSettings and saveSettings merge and persist preferences', () => {
    expect(loadSettings()).toEqual({
      themeId: 'magic',
      modeId: 'classic',
      difficultyId: 'classic',
      muted: false,
    });

    saveSettings({ themeId: 'forest', muted: true });
    expect(loadSettings()).toEqual({
      themeId: 'forest',
      modeId: 'classic',
      difficultyId: 'classic',
      muted: true,
    });
  });

  test('recordDailyResult saves first run per day and tracks streak', () => {
    const day1 = recordDailyResult('2026-12-20', { turns: 12, maxStreak: 2 });
    expect(day1.isFirstCompletion).toBe(true);
    expect(day1.dailyState.currentStreak).toBe(1);

    const replay = recordDailyResult('2026-12-20', { turns: 9, maxStreak: 4 });
    expect(replay.isFirstCompletion).toBe(false);
    expect(replay.officialRecord.turns).toBe(12);
    expect(replay.dailyState.currentStreak).toBe(1);

    const day2 = recordDailyResult('2026-12-21', { turns: 10, maxStreak: 3 });
    expect(day2.isFirstCompletion).toBe(true);
    expect(day2.dailyState.currentStreak).toBe(2);
    expect(day2.dailyState.bestStreak).toBe(2);
    expect(loadDailyState().byDate['2026-12-21'].turns).toBe(10);
  });
});
