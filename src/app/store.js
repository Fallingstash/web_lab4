import { configureStore } from '@reduxjs/toolkit';
import { apiSlice } from '../api/apiSlice';
import historyReducer from '../features/history/historySlice.js';
import uiReducer from '../features/ui/uiSlice.js/index.js';

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    history: historyReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});