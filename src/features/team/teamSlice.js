import { createSlice } from '@reduxjs/toolkit';

const initialTeam = {
  id: 'default',
  name: 'My Team',
  members: [],
  createdAt: Date.now(),
  updatedAt: Date.now()
};

const initialState = {
  teams: [initialTeam],
  activeTeamId: 'default'
};

const teamSlice = createSlice({
  name: 'team',
  initialState,
  reducers: {
    createTeam(state, action) {
      const { name } = action.payload;
      const newTeam = {
        id: Date.now().toString(),
        name: name || `Team ${state.teams.length + 1}`,
        members: [],
        createdAt: Date.now(),
        updatedAt: Date.now()
      };
      state.teams.push(newTeam);
      state.activeTeamId = newTeam.id;
    },
    renameTeam(state, action) {
      const { teamId, name } = action.payload;
      const team = state.teams.find((t) => t.id === teamId);
      if (team) {
        team.name = name;
        team.updatedAt = Date.now();
      }
    },
    deleteTeam(state, action) {
      const teamId = action.payload;
      state.teams = state.teams.filter((t) => t.id !== teamId);
      
      if (state.teams.length === 0) {
        state.teams = [initialTeam];
        state.activeTeamId = 'default';
      } else if (state.activeTeamId === teamId) {
        state.activeTeamId = state.teams[0].id;
      }
    },
    setActiveTeam(state, action) {
      state.activeTeamId = action.payload;
    },
    addToTeam(state, action) {
      const { teamId, pokemon } = action.payload;
      const targetTeamId = teamId || state.activeTeamId;
      const team = state.teams.find((t) => t.id === targetTeamId);
      
      if (team) {
        if (team.members.length >= 6) return;
        const exists = team.members.some((m) => m.id === pokemon.id);
        if (exists) return;
        
        team.members.push({
          id: pokemon.id,
          name: pokemon.name,
          sprite: pokemon.sprite || pokemon.sprites?.front_default,
          types: pokemon.types,
          addedAt: Date.now()
        });
        team.updatedAt = Date.now();
      }
    },
    removeFromTeam(state, action) {
      const { teamId, pokemonId } = action.payload;
      const targetTeamId = teamId || state.activeTeamId;
      const team = state.teams.find((t) => t.id === targetTeamId);
      
      if (team) {
        team.members = team.members.filter((m) => m.id !== pokemonId);
        team.updatedAt = Date.now();
      }
    },
    reorderTeam(state, action) {
      const { teamId, newOrder } = action.payload;
      const targetTeamId = teamId || state.activeTeamId;
      const team = state.teams.find((t) => t.id === targetTeamId);
      
      if (team) {
        team.members = newOrder;
        team.updatedAt = Date.now();
      }
    },
    clearTeam(state, action) {
      const teamId = action.payload || state.activeTeamId;
      const team = state.teams.find((t) => t.id === teamId);
      if (team) {
        team.members = [];
        team.updatedAt = Date.now();
      }
    }
  }
});

export const {
  createTeam,
  renameTeam,
  deleteTeam,
  setActiveTeam,
  addToTeam,
  removeFromTeam,
  reorderTeam,
  clearTeam
} = teamSlice.actions;

export const selectAllTeams = (state) => state.team.teams;
export const selectActiveTeamId = (state) => state.team.activeTeamId;

export const selectActiveTeam = (state) => {
  const activeId = state.team.activeTeamId;
  return state.team.teams.find((t) => t.id === activeId) || state.team.teams[0];
};

export const selectActiveTeamMembers = (state) => {
  const activeTeam = selectActiveTeam(state);
  return activeTeam ? activeTeam.members : [];
};

export const selectActiveTeamCount = (state) => {
  const members = selectActiveTeamMembers(state);
  return members.length;
};

export const selectIsTeamFull = (state) => {
  return selectActiveTeamCount(state) >= 6;
};

export const selectIsInActiveTeam = (state, pokemonId) => {
  const members = selectActiveTeamMembers(state);
  return members.some((m) => m.id === pokemonId);
};

export const selectTeamById = (state, teamId) => {
  return state.team.teams.find((t) => t.id === teamId);
};

export default teamSlice.reducer;
