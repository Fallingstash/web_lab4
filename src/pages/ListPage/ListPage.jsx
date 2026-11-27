import { useParams, useSearchParams } from 'react-router';
import { useState } from 'react';
import { useDebounce } from '../../hooks/useDebounce';
import { useGetTasksQuery, useGetListsQuery } from '../../api/apiSlice'; // Берем оба хука
import TaskList from '../../components/TaskList/TaskList';
import AddTaskForm from '../../components/AddTaskForm/AddTaskForm';
import styles from './ListPage.module.css';
import HistoryControls from '../../components/HistoryControls/HistoryControls';


function ListPage() {
  const { listId } = useParams(); 
  
  // 1. СНАЧАЛА ВЫЗЫВАЕМ ВСЕ ХУКИ (до любых return)
  const { data: tasks = [], isLoading: isTasksLoading, isError: isTasksError, refetch: refetchTasks } = useGetTasksQuery(listId);
  const { data: lists = [], isLoading: isListsLoading } = useGetListsQuery(); // Нужны для заголовка
  
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 300);

  const currentFilter = searchParams.get('filter') || 'all';

  // 2. ТЕПЕРЬ МОЖЕМ ДЕЛАТЬ ПРОВЕРКИ
  if (isTasksLoading || isListsLoading) {
    return <div style={{ padding: '20px' }}>Загрузка...</div>;
  }

  if (isTasksError && tasks.length === 0) {
    return (
      <div style={{ padding: '20px', color: 'red' }}>
        Не удалось загрузить задачи. 
        <button onClick={refetchTasks} style={{ marginLeft: '10px' }}>Повторить</button>
      </div>
    );
  }

  // Ищем текущий список для заголовка (теперь из lists)
  const currentList = lists.find(l => l.id === listId);
  if (!currentList) return <h2>Список не найден</h2>;

  // 3. ФИЛЬТРУЕМ ЗАДАЧИ (tasks уже отфильтрованы сервером по listId!)
  let filteredTasks = tasks; // Берем напрямую из RTK Query

  if (currentFilter === 'active') {
    filteredTasks = filteredTasks.filter(t => !t.done);
  } else if (currentFilter === 'completed') {
    filteredTasks = filteredTasks.filter(t => t.done);
  }

  if (debouncedSearch.trim()) {
    filteredTasks = filteredTasks.filter(t =>
      t.title.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }

  return (
    <div>
      <div className={styles.searchSection}>
        <input 
          type="search"
          placeholder="Поиск по задачам..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={styles.searchInput}
        />
      </div>
      <h1>{currentList.title}</h1>

      <div className={styles.formSection}>
        {/* ВАЖНО: Форма все еще использует старый dispatch, мы это исправим на следующем шаге */}
        <AddTaskForm listId={listId}/> 
      </div>

      <div className={styles.filterButtons}>
        <button onClick={() => setSearchParams({ filter: 'all' })}>Все</button>
        <button onClick={() => setSearchParams({ filter: 'active' })}>Активные</button>
        <button onClick={() => setSearchParams({ filter: 'completed' })}>Выполненные</button>
      </div>

      {filteredTasks.length === 0 && debouncedSearch.trim() !== '' ? (
        <div className={styles.noResults}>
          <p>По запросу "{debouncedSearch}" ничего не найдено</p>
          <button onClick={() => setSearchQuery('')}>Сбросить поиск</button>
        </div>
      ) : (
        <TaskList tasks={filteredTasks} listId={listId} />
      )}
    <HistoryControls>
    </HistoryControls>
    </div>
  );
}

export default ListPage;