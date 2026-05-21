import { useSelector, useDispatch } from 'react-redux';
import { useCallback } from 'react';
import {
  selectAllTeams,
  selectActiveTeamId,
  selectActiveTeam,
  selectActiveTeamMembers,
  selectActiveTeamCount,
  selectIsTeamFull,
  selectIsInActiveTeam,
  createTeam,
  renameTeam,
  deleteTeam,
  setActiveTeam,
  addToTeam,
  removeFromTeam,
  reorderTeam,
  clearTeam
} from '../features/team/teamSlice';

export const useFavorites = () => {
  const dispatch = useDispatch();
  const allTeams = useSelector(selectAllTeams);
  const activeTeamId = useSelector(selectActiveTeamId);
  const activeTeam = useSelector(selectActiveTeam);
  const members = useSelector(selectActiveTeamMembers);
  const count = useSelector(selectActiveTeamCount);
  const isFull = useSelector(selectIsTeamFull);

  const isInActiveTeam = useCallback(
    (pokemonId) => {
      return members.some((m) => m.id === pokemonId);
    },
    [members]
  );

  const handleCreateTeam = useCallback(
    (name) => {
      dispatch(createTeam({ name }));
    },
    [dispatch]
  );

  const handleRenameTeam = useCallback(
    (teamId, name) => {
      dispatch(renameTeam({ teamId, name }));
    },
    [dispatch]
  );

  const handleDeleteTeam = useCallback(
    (teamId) => {
      dispatch(deleteTeam(teamId));
    },
    [dispatch]
  );

  const handleSetActiveTeam = useCallback(
    (teamId) => {
      dispatch(setActiveTeam(teamId));
    },
    [dispatch]
  );

  const handleAddToTeam = useCallback(
    (pokemon, teamId = null) => {
      const spriteUrl = pokemon.sprite || pokemon.sprites?.front_default;
      const formattedPokemon = {
        id: pokemon.id,
        name: pokemon.name,
        sprite: spriteUrl,
        types: pokemon.types
      };
      dispatch(addToTeam({ teamId, pokemon: formattedPokemon }));
    },
    [dispatch]
  );

  const handleRemoveFromTeam = useCallback(
    (pokemonId, teamId = null) => {
      dispatch(removeFromTeam({ teamId, pokemonId }));
    },
    [dispatch]
  );

  const handleReorderTeam = useCallback(
    (newOrder, teamId = null) => {
      dispatch(reorderTeam({ teamId, newOrder }));
    },
    [dispatch]
  );

  const handleClearTeam = useCallback(
    (teamId = null) => {
      dispatch(clearTeam(teamId));
    },
    [dispatch]
  );

  return {
    allTeams,
    activeTeamId,
    activeTeam,
    members,
    count,
    isFull,
    isInActiveTeam,
    createTeam: handleCreateTeam,
    renameTeam: handleRenameTeam,
    deleteTeam: handleDeleteTeam,
    setActiveTeam: handleSetActiveTeam,
    addToTeam: handleAddToTeam,
    removeFromTeam: handleRemoveFromTeam,
    reorderTeam: handleReorderTeam,
    clearTeam: handleClearTeam
  };
};

export default useFavorites;
