import { configureStore } from '@reduxjs/toolkit';
import { pokemonApi } from '../api/pokemonApi';
import teamReducer from '../features/team/teamSlice';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';

const storageEngine = storage && storage.default ? storage.default : storage;

const teamPersistConfig = {
  key: 'team',
  storage: storageEngine,
  version: 1
};

const persistedTeamReducer = persistReducer(teamPersistConfig, teamReducer);

export const store = configureStore({
  reducer: {
    [pokemonApi.reducerPath]: pokemonApi.reducer,
    team: persistedTeamReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER]
      }
    }).concat(pokemonApi.middleware)
});

export const persistor = persistStore(store);
