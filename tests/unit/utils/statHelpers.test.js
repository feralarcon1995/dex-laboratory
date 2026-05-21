import { describe, expect, it } from 'vitest';
import {
  calculateTotalStats,
  compareStats,
  getStatColor,
  getStatPercentage,
  STAT_MAX
} from '../../../src/utils/statHelpers';

describe('stat helpers', () => {
  describe('getStatColor', () => {
    it('returns the expected design token for each stat range', () => {
      expect(getStatColor(49)).toBe('var(--color-error)');
      expect(getStatColor(50)).toBe('var(--color-warning)');
      expect(getStatColor(80)).toBe('var(--color-success)');
    });
  });

  describe('getStatPercentage', () => {
    it('normalizes a stat against the maximum pokemon stat value', () => {
      expect(getStatPercentage(STAT_MAX)).toBe(100);
      expect(getStatPercentage(STAT_MAX / 2)).toBe(50);
    });

    it('caps values at one hundred percent and handles invalid values', () => {
      expect(getStatPercentage(STAT_MAX * 2)).toBe(100);
      expect(getStatPercentage('invalid')).toBe(0);
    });
  });

  describe('calculateTotalStats', () => {
    it('adds base_stat and value based stat entries', () => {
      const stats = [{ base_stat: 45 }, { value: 49 }, { base_stat: 65 }];

      expect(calculateTotalStats(stats)).toBe(159);
    });

    it('returns zero for missing or invalid stats', () => {
      expect(calculateTotalStats()).toBe(0);
      expect(calculateTotalStats({})).toBe(0);
    });
  });

  describe('compareStats', () => {
    it('compares canonical stats and marks the winner for each row', () => {
      const pikachuStats = [
        { stat: { name: 'hp' }, base_stat: 35 },
        { stat: { name: 'attack' }, base_stat: 55 },
        { stat: { name: 'defense' }, base_stat: 40 },
        { stat: { name: 'special-attack' }, base_stat: 50 },
        { stat: { name: 'special-defense' }, base_stat: 50 },
        { stat: { name: 'speed' }, base_stat: 90 }
      ];
      const bulbasaurStats = [
        { name: 'hp', value: 45 },
        { name: 'attack', value: 49 },
        { name: 'defense', value: 49 },
        { name: 'special-attack', value: 65 },
        { name: 'special-defense', value: 65 },
        { name: 'speed', value: 45 }
      ];

      expect(compareStats(pikachuStats, bulbasaurStats)).toEqual([
        { stat: 'hp', displayName: 'HP', valueA: 35, valueB: 45, winner: 'b' },
        { stat: 'attack', displayName: 'Atk', valueA: 55, valueB: 49, winner: 'a' },
        { stat: 'defense', displayName: 'Def', valueA: 40, valueB: 49, winner: 'b' },
        { stat: 'special-attack', displayName: 'Sp. Atk', valueA: 50, valueB: 65, winner: 'b' },
        { stat: 'special-defense', displayName: 'Sp. Def', valueA: 50, valueB: 65, winner: 'b' },
        { stat: 'speed', displayName: 'Speed', valueA: 90, valueB: 45, winner: 'a' }
      ]);
    });

    it('returns an empty comparison when either pokemon is missing stats', () => {
      expect(compareStats(null, [])).toEqual([]);
      expect(compareStats([], undefined)).toEqual([]);
    });
  });
});
