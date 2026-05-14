import { configureStore } from '@reduxjs/toolkit';
import { appReducer } from './app-slice';  // Changé : import nommé
import { createAPI } from '../services/api';

const api = createAPI();

const store = configureStore({
  reducer: {
    app: appReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: {
        extraArgument: api,
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export { store };