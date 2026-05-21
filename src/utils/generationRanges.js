export const GENERATIONS = {
  1: { name: 'Kanto', range: [1, 151] },
  2: { name: 'Johto', range: [152, 251] },
  3: { name: 'Hoenn', range: [252, 386] },
  4: { name: 'Sinnoh', range: [387, 493] },
  5: { name: 'Unova', range: [494, 649] },
  6: { name: 'Kalos', range: [650, 721] },
  7: { name: 'Alola', range: [722, 809] },
  8: { name: 'Galar', range: [810, 905] },
  9: { name: 'Paldea', range: [906, 1025] }
};

export const getGenerationByDexNumber = (id) => {
  const numId = Number(id);
  if (isNaN(numId)) return null;

  for (const [gen, data] of Object.entries(GENERATIONS)) {
    const [start, end] = data.range;
    if (numId >= start && numId <= end) {
      return Number(gen);
    }
  }

  return null;
};

export const getGenerationLabel = (gen) => {
  const genData = GENERATIONS[gen];
  if (!genData) return '';
  return `${gen}ª Gen — ${genData.name}`;
};
