import { Link } from 'react-router'; // Импортируем Link
import styles from './TaskItem.module.css';
import { executeCommand } from '../../features/history/historyThunks';
import { useDispatch } from 'react-redux';

import { useUpdateTaskMutation, useDeleteTaskMutation } from '../../api/apiSlice';

function TaskItem({ task, listId }) {
  const dispatch = useDispatch();
  // Мутации больше не вызываем напрямую для UI, они будут вызываться внутри санка!
  // Но хуки нам все равно нужны для optimistic updates. Оставляем их.

  const handleToggle = (e) => {
    e.preventDefault(); 
    // Создаем команду
    const command = {
      label: `Отметка задачи "${task.title}"`,
      do: { endpoint: 'updateTask', arg: { id: task.id, listId, changes: { done: !task.done } } },
      undo: { endpoint: 'updateTask', arg: { id: task.id, listId, changes: { done: task.done } } }
    };
    dispatch(executeCommand(command));
  };

  const handleDelete = (e) => {
    e.stopPropagation(); 
    const command = {
      label: `Удаление задачи "${task.title}"`,
      do: { endpoint: 'deleteTask', arg: { id: task.id, listId } },
      // Для отмены удаления нам нужно создать задачу заново (POST) со всеми её полями
      undo: { endpoint: 'addTask', arg: task } 
    };
    dispatch(executeCommand(command));
  };
  // Считаем прогресс
  const total = task.subtasks ? task.subtasks.length : 0;
  const done = task.subtasks ? task.subtasks.filter(st => st.done).length : 0;

  return (
    <li className={styles.taskCard}>
      <div className={styles.taskContent}>
        <span className={styles.taskToggle} onClick={handleToggle}>
          {task.done ? '✅' : '⏳'}
        </span>
        
        {/* Ссылка на карточку задачи */}
        <Link 
          to={`/lists/${listId}/tasks/${task.id}`} 
          className={`${styles.taskLink} ${task.done ? styles.done : ''}`}
        >
          {task.title}
        </Link>

        {/* Показываем прогресс, если есть подзадачи */}
        {total > 0 && (
          <span className={styles.taskProgress}>
            [{done}/{total}]
          </span>
        )}
      </div>
      
      <button className={styles.btnDelete} onClick={handleDelete}>
        Удалить
      </button>
    </li>
  );
}

export default TaskItem;