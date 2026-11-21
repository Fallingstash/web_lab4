import { configureStore } from '@reduxjs/toolkit';
import { apiSlice } from '../api/apiSlice'; 

export const store = configureStore({
  reducer: {
    // Сюда мы добавим только API. Другие срезы (например, тему) пока оставим в Context.
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  // Middleware нужен, чтобы RTK Query мог кэшировать запросы и управлять ими
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});