import { useState } from 'react';
import styles from './AddTaskForm.module.css';
import { useAddTaskMutation } from '../../api/apiSlice';

function AddTaskForm({ listId }) {
  const [taskName, setTaskName] = useState("");

  const [addTask, { isLoading }] = useAddTaskMutation(); 

  const handleSubmit = async (event) => {
    event.preventDefault(); 
    
    // Проверяем: если пустая строка или пробелы — выходим
    if (taskName.trim() === "") {
        return; 
    }
    
    const newTask = {
      id: crypto.randomUUID,
      listId: listId,
      title: taskName.trim(),
      done: false,
      subtasks: []
    }

    try {
      await addTask(newTask).unwrap(); 
    
      setTaskName("");


    } catch (error) {
      console.error("Ошибка при добавлении", error);
      alert('Не удалось добавить задачу');
    }
  };

  return (
    <form className={styles.addForm} onSubmit={handleSubmit}>
      <input className={styles.input}
        type="text" 
        value={taskName} 
        onChange={(e) => setTaskName(e.target.value)} 
        placeholder="Новая задача..."
      />
      <button type="submit" disabled={isLoading}> {isLoading ? "Добавление.." : "Добавить"} </button>
    </form>
  );
}

export default AddTaskForm;
