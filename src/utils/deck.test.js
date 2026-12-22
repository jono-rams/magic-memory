import {
  createDailyShareText,
  createDeck,
  getLocalDateKey,
  getPreviousDateKey,
  shuffleArray,
} from './deck';

describe('deck utilities', () => {
  test('shuffleArray preserves elements without mutating input', () => {
    const input = [1, 2, 3, 4, 5];
    const result = shuffleArray(input);
    expect(result).toHaveLength(input.length);
    expect([...result].sort((a, b) => a - b)).toEqual(input);
    expect(input).toEqual([1, 2, 3, 4, 5]);
  });

  test('createDeck produces two unmatched cards per slot', () => {
    const deck = createDeck(6);
    expect(deck).toHaveLength(12);
    expect(deck.every((card) => card.matched === false)).toBe(true);

    const counts = deck.reduce((acc, card) => {
      acc[card.slot] = (acc[card.slot] || 0) + 1;
      return acc;
    }, {});
    expect(Object.keys(counts)).toHaveLength(6);
    expect(Object.values(counts).every((count) => count === 2)).toBe(true);
  });

  test('createDeck with a seed is deterministic across calls', () => {
    const first = createDeck(8, 'daily:2026-12-21');
    const second = createDeck(8, 'daily:2026-12-21');
    const otherDay = createDeck(8, 'daily:2026-12-22');

    expect(first).toEqual(second);
    expect(first.map((c) => c.slot)).not.toEqual(otherDay.map((c) => c.slot));
  });

  test('getLocalDateKey and getPreviousDateKey handle month boundaries', () => {
    expect(getLocalDateKey(new Date(2026, 0, 1))).toBe('2026-01-01');
    expect(getPreviousDateKey('2026-01-01')).toBe('2025-12-31');
    expect(getPreviousDateKey('2026-03-01')).toBe('2026-02-28');
  });

  test('createDailyShareText includes key daily stats', () => {
    const text = createDailyShareText({
      dateKey: '2026-12-21',
      turns: 10,
      maxStreak: 3,
      dailyStreak: 4,
      gridLabel: '4×4',
    });

    expect(text).toContain('2026-12-21');
    expect(text).toContain('4×4');
    expect(text).toContain('Turns: 10');
    expect(text).toContain('Best Streak: 3');
    expect(text).toContain('Daily Streak: 4 days');
  });
});
