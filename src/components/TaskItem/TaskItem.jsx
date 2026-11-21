import { Link } from 'react-router'; // Импортируем Link
import { useTodos } from '../../state/TodoContext';
import styles from './TaskItem.module.css';

function TaskItem({ task, listId }) { // Добавили listId для ссылки
  const { dispatch } = useTodos();

  const handleToggle = (e) => {
    e.preventDefault(); // Чтобы клик по чекбоксу не открывал ссылку
    dispatch({ type: 'task/toggled', payload: task.id });
  };

  const handleDelete = (e) => {
    e.stopPropagation(); 
    dispatch({ type: 'task/removed', payload: task.id });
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