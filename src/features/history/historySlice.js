import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  past: [],   // Стек выполненных команд
  future: [], // Стек отменённых команд
};

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {
    // Добавить команду в историю (только после успеха на сервере)
    commandAdded: (state, action) => {
      state.past.push(action.payload);
      state.future = []; // Новая команда очищает "будущее" (как в любом редакторе)
      if (state.past.length > 50) state.past.shift(); // Ограничение глубины
    },
    // Отмена: берем последнюю из past, кладем в future
    undone: (state) => {
      const command = state.past.pop();
      if (command) state.future.push(command);
    },
    // Повтор: берем из future, кладем в past
    redone: (state) => {
      const command = state.future.pop();
      if (command) state.past.push(command);
    },
  },
});

export const { commandAdded, undone, redone } = historySlice.actions;
export default historySlice.reducer;