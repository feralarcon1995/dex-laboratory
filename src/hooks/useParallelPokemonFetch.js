import { useMemo } from 'react';
import { useGetMultiplePokemonQuery, useGetPokemonSpeciesQuery } from '../api/pokemonApi';

export const useParallelPokemonFetch = (ids) => {
  const cleanIds = useMemo(() => (ids || []).filter(Boolean), [ids]);

  const {
    data: details,
    isLoading: detailsLoading,
    isError: detailsError,
    refetch: refetchDetails
  } = useGetMultiplePokemonQuery(cleanIds, {
    skip: cleanIds.length === 0
  });

  const idA = cleanIds[0];
  const idB = cleanIds[1];

  const {
    data: speciesA,
    isLoading: speciesALoading,
    isError: speciesAError
  } = useGetPokemonSpeciesQuery(idA, { skip: !idA });

  const {
    data: speciesB,
    isLoading: speciesBLoading,
    isError: speciesBError
  } = useGetPokemonSpeciesQuery(idB, { skip: !idB });

  const data = useMemo(() => {
    if (!details || details.length === 0) return [];
    
    return details.map((detail, idx) => {
      const isA = idx === 0;
      const species = isA ? speciesA : speciesB;
      return {
        ...detail,
        species
      };
    });
  }, [details, speciesA, speciesB]);

  const isLoading = detailsLoading || (!!idA && speciesALoading) || (!!idB && speciesBLoading);
  const isError = detailsError || (!!idA && speciesAError) || (!!idB && speciesBError);

  return {
    data,
    isLoading,
    isError,
    refetch: refetchDetails
  };
};
