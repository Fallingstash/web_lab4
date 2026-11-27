import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { useDispatch } from 'react-redux';
import { useGetTasksQuery } from '../../api/apiSlice';
import { executeCommand } from '../../features/history/historyThunks';
import styles from './TaskCard.module.css';

function TaskCard() {
  const { listId, taskId } = useParams();
  const dispatch = useDispatch();

  // Берем задачи из кэша RTK Query. selectFromResult достает только нашу задачу.
  const { task, isLoading } = useGetTasksQuery(listId, {
    selectFromResult: ({ data, isLoading }) => ({
      task: data?.find((t) => t.id === taskId),
      isLoading,
    }),
  });

  // Локальные стейты для полей ввода
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [newSubtask, setNewSubtask] = useState('');

  // Синхронизируем локальные поля, когда задача загрузилась (или сменилась)
  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || '');
    }
  }, [task?.id]); // <-- только при смене ID задачи, чтобы не затирать ввод пользователя

  if (isLoading) return <div>Загрузка задачи...</div>;

  if (!task) {
    return (
      <div>
        <h2>Задача не найдена</h2>
        <Link to={`/lists/${listId}`}>Вернуться к списку</Link>
      </div>
    );
  }

  // Сохранение названия и описания
  const handleSave = () => {
    // Если ничего не изменилось — не шлем запрос
    if (title === task.title && description === (task.description || '')) return;

    const command = {
      label: `Изменение задачи "${task.title}"`,
      do: {
        endpoint: 'updateTask',
        arg: { id: task.id, listId, changes: { title, description } },
      },
      undo: {
        endpoint: 'updateTask',
        arg: { id: task.id, listId, changes: { title: task.title, description: task.description || '' } },
      },
    };
    dispatch(executeCommand(command));
  };

  // Добавление подзадачи
  const handleAddSubtask = (e) => {
    e.preventDefault();
    if (!newSubtask.trim()) return;

    const oldSubtasks = task.subtasks || [];
    const newSubtaskObj = { id: crypto.randomUUID(), title: newSubtask.trim(), done: false };
    const newSubtasks = [...oldSubtasks, newSubtaskObj];

    const command = {
      label: `Добавление подзадачи "${newSubtask}"`,
      do: { endpoint: 'updateTask', arg: { id: task.id, listId, changes: { subtasks: newSubtasks } } },
      undo: { endpoint: 'updateTask', arg: { id: task.id, listId, changes: { subtasks: oldSubtasks } } },
    };
    dispatch(executeCommand(command));
    setNewSubtask('');
  };

  // Переключение подзадачи
  const handleToggleSubtask = (subtaskId) => {
    const oldSubtasks = task.subtasks || [];
    const newSubtasks = oldSubtasks.map((st) =>
      st.id === subtaskId ? { ...st, done: !st.done } : st
    );

    const command = {
      label: `Отметка подзадачи`,
      do: { endpoint: 'updateTask', arg: { id: task.id, listId, changes: { subtasks: newSubtasks } } },
      undo: { endpoint: 'updateTask', arg: { id: task.id, listId, changes: { subtasks: oldSubtasks } } },
    };
    dispatch(executeCommand(command));
  };

  // Удаление подзадачи
  const handleRemoveSubtask = (subtaskId) => {
    const oldSubtasks = task.subtasks || [];
    const newSubtasks = oldSubtasks.filter((st) => st.id !== subtaskId);

    const command = {
      label: `Удаление подзадачи`,
      do: { endpoint: 'updateTask', arg: { id: task.id, listId, changes: { subtasks: newSubtasks } } },
      undo: { endpoint: 'updateTask', arg: { id: task.id, listId, changes: { subtasks: oldSubtasks } } },
    };
    dispatch(executeCommand(command));
  };

  return (
    <div>
      <Link to={`/lists/${listId}`} className={styles.backLink}>← Назад к списку</Link>

      <div className={styles.taskDetails}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={handleSave}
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
          {task.subtasks?.map((st) => (
            <li key={st.id} className={styles.subtask}>
              <input
                type="checkbox"
                checked={st.done}
                onChange={() => handleToggleSubtask(st.id)}
              />
              <span className={`${styles.subtaskTitle} ${st.done ? styles.done : ''}`}>
                {st.title}
              </span>
              <button
                onClick={() => handleRemoveSubtask(st.id)}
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