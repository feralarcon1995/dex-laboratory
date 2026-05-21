import { usePrefetch } from '../api/pokemonApi';

export const usePrefetchPokemon = () => {
  const prefetch = usePrefetch('getPokemonDetail');

  const prefetchPokemon = (nameOrId) => {
    if (!nameOrId) return;
    prefetch(nameOrId, { force: false });
  };

  return prefetchPokemon;
};
