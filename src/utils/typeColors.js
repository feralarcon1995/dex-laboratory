export const typeColors = {
  fire: { bg: '#FDBA74', text: '#7C2D12', border: '#EA580C' },
  water: { bg: '#93C5FD', text: '#1E3A5F', border: '#2563EB' },
  grass: { bg: '#86EFAC', text: '#14532D', border: '#16A34A' },
  electric: { bg: '#FDE047', text: '#713F12', border: '#CA8A04' },
  psychic: { bg: '#F9A8D4', text: '#831843', border: '#DB2777' },
  ice: { bg: '#A5F3FC', text: '#164E63', border: '#0891B2' },
  dragon: { bg: '#818CF8', text: '#1E1B4B', border: '#4F46E5' },
  dark: { bg: '#4B5563', text: '#F3F4F6', border: '#1F2937' },
  fairy: { bg: '#FBCFE8', text: '#831843', border: '#EC4899' },
  fighting: { bg: '#FB923C', text: '#431407', border: '#EA580C' },
  flying: { bg: '#BAE6FD', text: '#0C4A6E', border: '#0EA5E9' },
  poison: { bg: '#D8B4FE', text: '#3B0764', border: '#9333EA' },
  ground: { bg: '#FDE68A', text: '#78350F', border: '#D97706' },
  rock: { bg: '#D1D5DB', text: '#1F2937', border: '#4B5563' },
  bug: { bg: '#BEF264', text: '#365314', border: '#65A30D' },
  ghost: { bg: '#A78BFA', text: '#1E1B4B', border: '#7C3AED' },
  steel: { bg: '#CBD5E1', text: '#1E293B', border: '#475569' },
  normal: { bg: '#E5E7EB', text: '#374151', border: '#9CA3AF' }
};

export const getTypeColor = (type) => {
  const normalizedType = type?.toLowerCase();
  return typeColors[normalizedType] || typeColors.normal;
};

export const getTypeGradient = (types) => {
  if (!types || types.length === 0) return 'linear-gradient(135deg, #E5E7EB 0%, #9CA3AF 100%)';
  if (types.length === 1) {
    const color = getTypeColor(types[0]);
    return `linear-gradient(135deg, ${color.bg} 0%, ${color.bg}cc 100%)`;
  }
  const color1 = getTypeColor(types[0]);
  const color2 = getTypeColor(types[1]);
  return `linear-gradient(135deg, ${color1.bg} 0%, ${color2.bg} 100%)`;
};
