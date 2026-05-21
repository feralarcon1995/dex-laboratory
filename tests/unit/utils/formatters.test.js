import { describe, expect, it } from 'vitest';
import {
  capitalize,
  formatHeight,
  formatPokemonId,
  formatPokemonName,
  formatStatName,
  formatWeight
} from '../../../src/utils/formatters';

describe('formatters', () => {
  describe('formatPokemonId', () => {
    it('pads pokemon ids to four digits', () => {
      expect(formatPokemonId(25)).toBe('#0025');
      expect(formatPokemonId('7')).toBe('#0007');
    });

    it('returns an empty string when the id is missing', () => {
      expect(formatPokemonId()).toBe('');
      expect(formatPokemonId(null)).toBe('');
    });
  });

  describe('metric formatters', () => {
    it('converts decimeters to meters', () => {
      expect(formatHeight(7)).toBe('0.7 m');
      expect(formatHeight(20)).toBe('2.0 m');
    });

    it('converts hectograms to kilograms', () => {
      expect(formatWeight(69)).toBe('6.9 kg');
      expect(formatWeight(1000)).toBe('100.0 kg');
    });

    it('returns an empty string for missing measurements', () => {
      expect(formatHeight(undefined)).toBe('');
      expect(formatWeight(null)).toBe('');
    });
  });

  describe('name formatters', () => {
    it('capitalizes a single word', () => {
      expect(capitalize('piKACHU')).toBe('Pikachu');
    });

    it('formats hyphenated pokemon names', () => {
      expect(formatPokemonName('charizard-mega-x')).toBe('Charizard Mega X');
    });

    it('formats known special pokemon names', () => {
      expect(formatPokemonName('mr-mime')).toBe('Mr. Mime');
      expect(formatPokemonName('type-null')).toBe('Type: Null');
    });
  });

  describe('formatStatName', () => {
    it('returns short labels for canonical stat names', () => {
      expect(formatStatName('hp')).toBe('HP');
      expect(formatStatName('special-attack')).toBe('Sp. Atk');
      expect(formatStatName('special-defense')).toBe('Sp. Def');
    });

    it('capitalizes unknown stat names', () => {
      expect(formatStatName('accuracy')).toBe('Accuracy');
    });
  });
});
