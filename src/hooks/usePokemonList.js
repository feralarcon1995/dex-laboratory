import { useState, useEffect, useCallback } from 'react';
import { useGetPokemonListQuery } from '../api/pokemonApi';

const LIMIT = 20;

export const usePokemonList = () => {
  const [offset, setOffset] = useState(0);
  const [pokemon, setPokemon] = useState([]);

  const { data, isLoading, isFetching, error } = useGetPokemonListQuery({
    limit: LIMIT,
    offset
  });

  useEffect(() => {
    if (data?.results) {
      if (offset === 0) {
        setPokemon(data.results);
      } else {
        setPokemon((prev) => {
          const newItems = data.results.filter(
            (item) => !prev.some((p) => p.id === item.id)
          );
          return [...prev, ...newItems];
        });
      }
    }
  }, [data, offset]);

  const loadMore = useCallback(() => {
    if (!isFetching && data?.results?.length === LIMIT) {
      setOffset((prev) => prev + LIMIT);
    }
  }, [isFetching, data]);

  const reset = useCallback(() => {
    setOffset(0);
    setPokemon([]);
  }, []);

  const hasMore = data ? pokemon.length < data.count : true;

  return {
    pokemon,
    isLoading: isLoading && pokemon.length === 0,
    isFetching,
    isFetchingMore: isFetching && pokemon.length > 0,
    hasMore,
    loadMore,
    reset,
    totalCount: data?.count || 0,
    error
  };
};

export default usePokemonList;
