export const formatPokemonId = (id) => {
  if (!id) return '';
  const cleanId = String(id);
  return `#${cleanId.padStart(4, '0')}`;
};

export const formatHeight = (height) => {
  if (height === undefined || height === null) return '';
  return `${(height / 10).toFixed(1)} m`;
};

export const formatWeight = (weight) => {
  if (weight === undefined || weight === null) return '';
  return `${(weight / 10).toFixed(1)} kg`;
};

export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const formatPokemonName = (name) => {
  if (!name) return '';
  
  const specialNames = {
    'mr-mime': 'Mr. Mime',
    'mime-jr': 'Mime Jr.',
    'mr-rime': 'Mr. Rime',
    'type-null': 'Type: Null',
    'tapu-koko': 'Tapu Koko',
    'tapu-lele': 'Tapu Lele',
    'tapu-bulu': 'Tapu Bulu',
    'tapu-fini': 'Tapu Fini'
  };

  const lowerName = name.toLowerCase();
  if (specialNames[lowerName]) {
    return specialNames[lowerName];
  }

  return name
    .split('-')
    .map(word => capitalize(word))
    .join(' ');
};

export const formatStatName = (stat) => {
  if (!stat) return '';
  const statMap = {
    'hp': 'HP',
    'attack': 'Atk',
    'defense': 'Def',
    'special-attack': 'Sp. Atk',
    'special-defense': 'Sp. Def',
    'speed': 'Speed'
  };
  return statMap[stat.toLowerCase()] || capitalize(stat);
};
