import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { undoCommand, redoCommand } from '../features/history/historyThunks';

export function useHotkeys() {
  const dispatch = useDispatch();
  // Проверяем, есть ли что отменять/повторять, чтобы не дергать санки зря
  const pastLength = useSelector(state => state.history.past.length);
  const futureLength = useSelector(state => state.history.future.length);

  useEffect(() => {
    const handleKeyDown = (event) => {
      // 1. Проверяем, что зажат именно Ctrl (или Cmd на Mac)
      const isCtrl = event.ctrlKey || event.metaKey;
      if (!isCtrl) return;

      // 2. Проверяем, что нажата именно Z (event.code не зависит от раскладки)
      if (event.code !== 'KeyZ') return;

      // 3. НЕ ПЕРЕХВАТЫВАЕМ, если фокус в текстовом поле
      const tag = event.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || event.target.isContentEditable) {
        return; // Пусть браузер делает свою отмену ввода
      }

      // 4. Отменяем стандартное поведение браузера (чтобы ничего не ломалось)
      event.preventDefault();

      // 5. Если зажат Shift — это повтор (Ctrl+Shift+Z), иначе отмена (Ctrl+Z)
      if (event.shiftKey) {
        if (futureLength > 0) dispatch(redoCommand());
      } else {
        if (pastLength > 0) dispatch(undoCommand());
      }
    };

    // Вешаем слушатель на все окно
    window.addEventListener('keydown', handleKeyDown);

    // Функция очистки — обязательно удаляем слушатель при размонтировании
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dispatch, pastLength, futureLength]); // <-- зависимости
}