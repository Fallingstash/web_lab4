import { Link } from 'react-router'; // Импортируем Link
import styles from './TaskItem.module.css';
import { useUpdateTaskMutation, useDeleteTaskMutation } from '../../api/apiSlice';

function TaskItem({ task, listId }) { // Добавили listId для ссылки

  const [updateTask] = useUpdateTaskMutation();
  const [deleteTask] = useDeleteTaskMutation();

  const handleToggle = (e) => {
    updateTask({ id: task.id, changes: {done: !task.done} });
    e.preventDefault(); // Чтобы клик по чекбоксу не открывал ссылку
  };

  const handleDelete = (e) => {
    e.stopPropagation(); 
    deleteTask(task.id);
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