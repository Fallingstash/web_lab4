import { Link, Outlet } from 'react-router';
import { useTheme } from '../../state/ThemeContext';
import { useTodos } from '../../state/TodoContext';
import styles from './Layout.module.css';
import { useGetListsQuery } from '../../api/apiSlice'; // Импортируем хук
import Notifications from '../../components/Notifications/Notifications';
import HistoryControls from '../../components/HistoryControls/HistoryControls';
import { useHotkeys } from '../../hooks/useHotKeys';


function Layout() {
  const { data: lists = [], isLoading, isError, refetch } = useGetListsQuery();

  const { theme, toggleTheme } = useTheme();
  useHotkeys(); 


  if (isLoading) return <div style={{ padding: '20px' }}>Загрузка списков...</div>;

  if (isError) return (
    <div style={{ padding: '20px', color: 'red' }}>
      Не удалось загрузить списки. 
      <button onClick={refetch} style={{ marginLeft: '10px' }}>Повторить</button>
    </div>
  );


  return (
    <div className={styles.appLayout}>
      <aside className={styles.sidebar}>
        <button onClick={toggleTheme} style={{ marginBottom: '20px', width: '100%' }}>
          {theme === 'dark' ? '☀️ Светлая тема' : '🌙 Тёмная тема'}
        </button>


        <h2>Списки</h2>
        <ul>
          {/* Теперь мы рендерим lists из RTK Query */}
          {lists.map(list => (
            <li key={list.id}>
              <Link to={`/lists/${list.id}`}>{list.title}</Link>
            </li>
          ))}
        </ul>
      </aside>

      <Notifications></Notifications>
      <main className={styles.mainContent}>
        <div className={styles.contentWrapper}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}


export default Layout;