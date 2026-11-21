import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { useTodos } from '../../state/TodoContext';
import styles from './TaskCard.module.css';

function TaskCard() {
  const { listId, taskId } = useParams();
  const { state, dispatch } = useTodos();

  // Находим задачу по ID
  const task = state.tasks.find(t => t.id === taskId);

  // Локальные стейты для полей ввода (чтобы не менять глобальный стейт на каждую букву)
  const [title, setTitle] = useState(task ? task.title : '');
  const [description, setDescription] = useState(task ? task.description || '' : '');
  const [newSubtask, setNewSubtask] = useState('');

  // Если задачи нет (например, неверный URL)
  if (!task) {
    return (
      <div>
        <h2>Задача не найдена</h2>
        <Link to={`/lists/${listId}`}>Вернуться к списку</Link>
      </div>
    );
  }

  // Сохранение заголовка и описания (срабатывает при потере фокуса)
  const handleSave = () => {
    dispatch({
      type: 'task/updated',
      payload: { id: task.id, changes: { title, description } }
    });
  };

  // Добавление подзадачи
  const handleAddSubtask = (e) => {
    e.preventDefault();
    if (!newSubtask.trim()) return;

    dispatch({
      type: 'subtask/added',
      payload: {
        taskId: task.id,
        subtask: { id: crypto.randomUUID(), title: newSubtask, done: false }
      }
    });
    setNewSubtask('');
  };

  return (
    <div>
      <Link to={`/lists/${listId}`} className={styles.backLink}>← Назад к списку</Link>
      
      <div className={styles.taskDetails}>
        <input 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          onBlur={handleSave} // Сохраняем, когда кликаем мимо
          className={styles.titleInput}
        />
        <textarea 
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          onBlur={handleSave}
          placeholder="Добавить описание..."
          className={styles.descriptionInput}
        />

        <h3>Подзадачи</h3>
        <ul className={styles.subtasks}>
          {task.subtasks?.map(st => (
            <li key={st.id} className={styles.subtask}>
              <input 
                type="checkbox" 
                checked={st.done} 
                onChange={() => dispatch({ type: 'subtask/toggled', payload: { taskId: task.id, subtaskId: st.id } })}
              />
              <span className={`${styles.subtaskTitle} ${st.done ? styles.done : ''}`}>{st.title}</span>
              <button 
                onClick={() => dispatch({ type: 'subtask/removed', payload: { taskId: task.id, subtaskId: st.id } })}
                className={styles.removeSubtaskButton}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        <form onSubmit={handleAddSubtask} className={styles.addForm}>
          <input 
            value={newSubtask} 
            onChange={(e) => setNewSubtask(e.target.value)} 
            placeholder="Новая подзадача..."
          />
          <button type="submit">Добавить</button>
        </form>
      </div>
    </div>
  );
}

export default TaskCard;