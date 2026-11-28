import { apiSlice } from '../../api/apiSlice.js';
import { commandAdded, undone, redone } from './historySlice.js';
import { notificationAdded } from '../ui/uiSlice.js/index.js';

export const executeCommand = (command) => async (dispatch) => {
  try {
    await dispatch(
      apiSlice.endpoints[command.do.endpoint].initiate(command.do.arg, { forceRefetch: true })
    ).unwrap();
    
    // Добавляем в историю
    dispatch(commandAdded(command));

    // Показываем уведомление, если команда его требует
    if (command.successMessage) {
      dispatch(notificationAdded(command.successMessage, { type: command.notificationType || 'info' }));
    }
  } catch (error) {
    dispatch(notificationAdded('Не удалось выполнить операцию', { type: 'error' }));
  }
};


// 2. Отмена последней команды
export const undoCommand = () => async (dispatch, getState) => {
  const state = getState();
  const past = state.history.past;
  if (past.length === 0) return; // Нечего отменять

  const lastCommand = past[past.length - 1];

  try {
    // Выполняем обратный запрос (undo)
    await dispatch(
      apiSlice.endpoints[lastCommand.undo.endpoint].initiate(lastCommand.undo.arg, { forceRefetch: true })
    ).unwrap();
    
    // Если успех — переносим команду из past в future
    dispatch(undone());
  } catch (error) {
    dispatch(notificationAdded('Не удалось отменить операцию', { type: 'error' }));
  }
};

// 3. Повтор отмененной команды
export const redoCommand = () => async (dispatch, getState) => {
  const state = getState();
  const future = state.history.future;
  if (future.length === 0) return; // Нечего повторять

  const nextCommand = future[future.length - 1];

  try {
    // Выполняем прямой запрос (do)
    await dispatch(
      apiSlice.endpoints[nextCommand.do.endpoint].initiate(nextCommand.do.arg, { forceRefetch: true })
    ).unwrap();
    
    // Если успех — переносим команду из future в past
    dispatch(redone());
  } catch (error) {
    dispatch(notificationAdded('Не удалось повторить операцию', { type: 'error' }));
  }
};