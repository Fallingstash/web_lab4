import { createSlice, nanoid } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: { notifications: [] },
  reducers: {
    notificationAdded: {
      reducer: (state, action) => { state.notifications.push(action.payload); },
      prepare: (message, options = {}) => ({
        payload: { id: nanoid(), message, ...options },
      }),
    },
    notificationRemoved: (state, action) => {
      state.notifications = state.notifications.filter(n => n.id !== action.payload);
    },
  },
});

export const { notificationAdded, notificationRemoved } = uiSlice.actions;
export default uiSlice.reducer;