import { configureStore } from '@reduxjs/toolkit';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { pokemonApi } from '../../../src/api/pokemonApi';

const createApiStore = () =>
  configureStore({
    reducer: {
      [pokemonApi.reducerPath]: pokemonApi.reducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(pokemonApi.middleware)
  });

const jsonResponse = (body, init = {}) =>
  new Response(JSON.stringify(body), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
    ...init
  });

describe('pokemonApi', () => {
  let store;

  beforeEach(() => {
    store = createApiStore();
  });

  afterEach(() => {
    store.dispatch(pokemonApi.util.resetApiState());
  });

  it('fetches and transforms paginated pokemon lists', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      jsonResponse({
        count: 2,
        results: [
          { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon/1/' },
          { name: 'ivysaur', url: 'https://pokeapi.co/api/v2/pokemon/2/' }
        ]
      })
    );
    vi.stubGlobal('fetch', fetchMock);

    const result = await store.dispatch(
      pokemonApi.endpoints.getPokemonList.initiate({ limit: 2, offset: 20 })
    );

    expect(fetchMock).toHaveBeenCalledWith(
      expect.objectContaining({
        url: 'https://pokeapi.co/api/v2/pokemon?limit=2&offset=20'
      })
    );
    expect(result.data).toEqual({
      count: 2,
      results: [
        {
          id: 1,
          name: 'bulbasaur',
          sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png'
        },
        {
          id: 2,
          name: 'ivysaur',
          sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/2.png'
        }
      ]
    });
  });

  it('filters non-displayable types and keeps their extracted ids', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
      jsonResponse({
        results: [
          { name: 'normal', url: 'https://pokeapi.co/api/v2/type/1/' },
          { name: 'shadow', url: 'https://pokeapi.co/api/v2/type/10002/' },
          { name: 'unknown', url: 'https://pokeapi.co/api/v2/type/10001/' },
          { name: 'fire', url: 'https://pokeapi.co/api/v2/type/10/' }
        ]
      })
    ));

    const result = await store.dispatch(pokemonApi.endpoints.getTypes.initiate());

    expect(result.data).toEqual([
      { id: '1', name: 'normal' },
      { id: '10', name: 'fire' }
    ]);
  });

  it('returns all pokemon names with ids for search data', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
      jsonResponse({
        results: [
          { name: 'pikachu', url: 'https://pokeapi.co/api/v2/pokemon/25/' },
          { name: 'raichu', url: 'https://pokeapi.co/api/v2/pokemon/26/' }
        ]
      })
    ));

    const result = await store.dispatch(pokemonApi.endpoints.getAllPokemonNames.initiate());

    expect(result.data).toEqual([
      { id: 25, name: 'pikachu' },
      { id: 26, name: 'raichu' }
    ]);
  });

  it('maps pokemon type responses to compact pokemon entries', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
      jsonResponse({
        pokemon: [
          { pokemon: { name: 'charmander', url: 'https://pokeapi.co/api/v2/pokemon/4/' } },
          { pokemon: { name: 'charmeleon', url: 'https://pokeapi.co/api/v2/pokemon/5/' } }
        ]
      })
    ));

    const result = await store.dispatch(pokemonApi.endpoints.getPokemonByType.initiate('fire'));

    expect(result.data).toEqual([
      { id: 4, name: 'charmander' },
      { id: 5, name: 'charmeleon' }
    ]);
  });

  it('fetches multiple pokemon and preserves the requested order', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(jsonResponse({ id: 25, name: 'pikachu' }))
      .mockResolvedValueOnce(jsonResponse({ id: 1, name: 'bulbasaur' }));
    vi.stubGlobal('fetch', fetchMock);

    const result = await store.dispatch(pokemonApi.endpoints.getMultiplePokemon.initiate([25, 1]));

    expect(result.data).toEqual([
      { id: 25, name: 'pikachu' },
      { id: 1, name: 'bulbasaur' }
    ]);
  });

  it('returns an empty list when multiple pokemon is called without ids', async () => {
    vi.stubGlobal('fetch', vi.fn());

    const result = await store.dispatch(pokemonApi.endpoints.getMultiplePokemon.initiate([]));

    expect(result.data).toEqual([]);
    expect(fetch).not.toHaveBeenCalled();
  });
});
