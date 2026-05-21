import { configureStore } from '@reduxjs/toolkit';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import teamReducer, {
  addToTeam,
  clearTeam,
  createTeam,
  deleteTeam,
  removeFromTeam,
  renameTeam,
  reorderTeam,
  selectActiveTeam,
  selectActiveTeamCount,
  selectActiveTeamId,
  selectActiveTeamMembers,
  selectAllTeams,
  selectIsInActiveTeam,
  selectIsTeamFull,
  setActiveTeam
} from '../../../src/features/team/teamSlice';

const createTestStore = () =>
  configureStore({
    reducer: {
      team: teamReducer
    }
  });

const createPokemon = (id, name = `pokemon-${id}`) => ({
  id,
  name,
  sprite: `sprite-${id}.png`,
  types: [{ type: { name: 'electric' } }]
});

describe('team slice', () => {
  beforeEach(() => {
    vi.spyOn(Date, 'now').mockReturnValue(1_700_000_000_000);
  });

  it('starts with a default active team', () => {
    const store = createTestStore();
    const state = store.getState();

    expect(selectActiveTeamId(state)).toBe('default');
    expect(selectActiveTeam(state)).toMatchObject({
      id: 'default',
      name: 'My Team',
      members: []
    });
    expect(selectAllTeams(state)).toHaveLength(1);
  });

  it('creates, renames, activates, and deletes teams', () => {
    const store = createTestStore();

    store.dispatch(createTeam({ name: 'Kanto Team' }));
    const createdTeam = selectActiveTeam(store.getState());

    expect(createdTeam).toMatchObject({
      id: '1700000000000',
      name: 'Kanto Team',
      members: []
    });

    store.dispatch(renameTeam({ teamId: createdTeam.id, name: 'League Team' }));
    expect(selectActiveTeam(store.getState()).name).toBe('League Team');

    store.dispatch(setActiveTeam('default'));
    expect(selectActiveTeamId(store.getState())).toBe('default');

    store.dispatch(deleteTeam('default'));
    expect(selectActiveTeamId(store.getState())).toBe(createdTeam.id);
    expect(selectAllTeams(store.getState())).toHaveLength(1);
  });

  it('adds unique pokemon to the active team up to six members', () => {
    const store = createTestStore();

    for (let id = 1; id <= 7; id += 1) {
      store.dispatch(addToTeam({ pokemon: createPokemon(id) }));
    }
    store.dispatch(addToTeam({ pokemon: createPokemon(1, 'duplicate') }));

    expect(selectActiveTeamMembers(store.getState())).toHaveLength(6);
    expect(selectActiveTeamCount(store.getState())).toBe(6);
    expect(selectIsTeamFull(store.getState())).toBe(true);
    expect(selectIsInActiveTeam(store.getState(), 1)).toBe(true);
    expect(selectIsInActiveTeam(store.getState(), 7)).toBe(false);
  });

  it('removes, reorders, and clears team members', () => {
    const store = createTestStore();
    const pikachu = createPokemon(25, 'pikachu');
    const bulbasaur = createPokemon(1, 'bulbasaur');

    store.dispatch(addToTeam({ pokemon: pikachu }));
    store.dispatch(addToTeam({ pokemon: bulbasaur }));
    store.dispatch(removeFromTeam({ pokemonId: 25 }));

    expect(selectActiveTeamMembers(store.getState())).toEqual([
      expect.objectContaining({ id: 1, name: 'bulbasaur' })
    ]);

    store.dispatch(addToTeam({ pokemon: pikachu }));
    const currentMembers = selectActiveTeamMembers(store.getState());
    store.dispatch(reorderTeam({
      newOrder: [currentMembers[1], currentMembers[0]]
    }));

    expect(selectActiveTeamMembers(store.getState()).map((member) => member.id)).toEqual([25, 1]);

    store.dispatch(clearTeam());
    expect(selectActiveTeamMembers(store.getState())).toEqual([]);
  });
});
