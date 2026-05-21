import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const extractIdFromUrl = (url) => {
  if (!url) return '';
  const parts = url.split('/').filter(Boolean);
  return parts[parts.length - 1];
};

export const pokemonApi = createApi({
  reducerPath: 'pokemonApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://pokeapi.co/api/v2' }),
  keepUnusedDataFor: 7200,
  refetchOnMountOrArgChange: false,
  refetchOnFocus: false,
  endpoints: (builder) => ({
    getPokemonList: builder.query({
      query: ({ limit = 20, offset = 0 }) => `/pokemon?limit=${limit}&offset=${offset}`,
      providesTags: ['PokemonList'],
      transformResponse: (response) => {
        return {
          count: response.count,
          results: response.results.map((item) => {
            const id = extractIdFromUrl(item.url);
            return {
              id: Number(id),
              name: item.name,
              sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
            };
          })
        };
      }
    }),
    getPokemonDetail: builder.query({
      query: (nameOrId) => `/pokemon/${nameOrId}`,
      providesTags: (result, error, nameOrId) => [{ type: 'PokemonDetail', id: nameOrId }],
      keepUnusedDataFor: 7200
    }),
    getPokemonSpecies: builder.query({
      query: (id) => `/pokemon-species/${id}`,
      providesTags: (result, error, id) => [{ type: 'PokemonSpecies', id }]
    }),
    getAllPokemonNames: builder.query({
      query: () => '/pokemon?limit=1500&offset=0',
      keepUnusedDataFor: 86400,
      transformResponse: (response) => {
        return response.results.map((item) => {
          const id = extractIdFromUrl(item.url);
          return {
            id: Number(id),
            name: item.name
          };
        });
      }
    }),
    getTypes: builder.query({
      query: () => '/type',
      keepUnusedDataFor: 86400,
      transformResponse: (response) => {
        return response.results
          .filter((t) => t.name !== 'unknown' && t.name !== 'shadow')
          .map((t) => ({
            name: t.name,
            id: extractIdFromUrl(t.url)
          }));
      }
    }),
    getPokemonByType: builder.query({
      query: (typeName) => `/type/${typeName}`,
      providesTags: (result, error, typeName) => [{ type: 'PokemonByType', id: typeName }],
      transformResponse: (response) => {
        return response.pokemon.map((p) => {
          const id = extractIdFromUrl(p.pokemon.url);
          return {
            id: Number(id),
            name: p.pokemon.name
          };
        });
      }
    }),
    getMultiplePokemon: builder.query({
      async queryFn(ids, _queryApi, _extraOptions, baseQuery) {
        if (!ids || ids.length === 0) return { data: [] };
        
        try {
          const results = await Promise.all(
            ids.map((id) => baseQuery(`/pokemon/${id}`))
          );
          
          const errors = results.filter((r) => r.error);
          if (errors.length > 0) {
            return { error: errors[0].error };
          }
          
          return { data: results.map((r) => r.data) };
        } catch (err) {
          return { error: err };
        }
      },
      providesTags: (result, error, ids) => {
        if (!ids) return [];
        return ids.map((id) => ({ type: 'PokemonDetail', id }));
      }
    })
  })
});

export const {
  useGetPokemonListQuery,
  useGetPokemonDetailQuery,
  useGetPokemonSpeciesQuery,
  useGetAllPokemonNamesQuery,
  useGetTypesQuery,
  useGetPokemonByTypeQuery,
  useGetMultiplePokemonQuery,
  usePrefetch
} = pokemonApi;
