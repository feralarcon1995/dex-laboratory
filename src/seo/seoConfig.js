export const seoConfig = {
  home: {
    title: 'Explore Every Pokémon',
    description: 'Dex Laboratory is the ultimate, ultra-smooth Pokédex. Search, filter by types or generations, manage multiple Pokémon teams, and run real-time combat simulations.'
  },
  detail: (name, id) => ({
    title: `${name} (${id})`,
    description: `Complete details for ${name}: base stats, abilities, types, sprites, and technical description. Add it to your team or compare it in Dex Laboratory.`
  }),
  team: {
    title: 'My Pokémon Team',
    description: 'Manage your Pokémon teams, customize their names, and analyze offensive coverage, defensive coverage, and competitive synergy rating.'
  },
  compare: (nameA, nameB) => ({
    title: `Compare: ${nameA} vs ${nameB}`,
    description: `Detailed technical comparison between ${nameA} and ${nameB}. Radar chart of base stats, type analysis, and estimated advantage percentage.`
  }),
  notFound: {
    title: '404 - Page Not Found',
    description: 'The page you are looking for does not exist or has been moved. Return to the main Pokédex to continue your research.'
  }
};
