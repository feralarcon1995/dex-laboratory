import { formatStatName } from './formatters';

export const STAT_MAX = 255;

export const getStatColor = (value) => {
  const numValue = Number(value);
  if (numValue < 50) return 'var(--color-error)';
  if (numValue < 80) return 'var(--color-warning)';
  return 'var(--color-success)';
};

export const getStatPercentage = (value) => {
  const numValue = Number(value);
  if (isNaN(numValue)) return 0;
  return Math.min((numValue / STAT_MAX) * 100, 100);
};

export const calculateTotalStats = (stats) => {
  if (!stats || !Array.isArray(stats)) return 0;
  return stats.reduce((acc, statObj) => {
    const val = statObj?.base_stat || statObj?.value || 0;
    return acc + val;
  }, 0);
};

export const compareStats = (statsA, statsB) => {
  if (!statsA || !statsB) return [];

  const getStatVal = (stats, name) => {
    const found = stats.find(s => {
      const sName = s.stat?.name || s.name || '';
      return sName.toLowerCase() === name.toLowerCase();
    });
    return found?.base_stat || found?.value || 0;
  };

  const statNames = ['hp', 'attack', 'defense', 'special-attack', 'special-defense', 'speed'];

  return statNames.map(name => {
    const valueA = getStatVal(statsA, name);
    const valueB = getStatVal(statsB, name);
    
    let winner = 'tie';
    if (valueA > valueB) winner = 'a';
    if (valueB > valueA) winner = 'b';

    return {
      stat: name,
      displayName: formatStatName(name),
      valueA,
      valueB,
      winner
    };
  });
};
export { formatStatName };
