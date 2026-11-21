import { Link, Outlet } from 'react-router';
import { useTheme } from '../../state/ThemeContext';
import { useTodos } from '../../state/TodoContext';
import styles from './Layout.module.css';

function Layout() {
  const { state } = useTodos();

  const { theme, toggleTheme } = useTheme();

  return (
    <div className={styles.appLayout}>
      <aside className={styles.sidebar}>
        <h2>Списки</h2>
        <ul>
          {state.lists.map(list => (
            <li key={list.id}>
              <Link to={`/lists/${list.id}`}>{list.title}</Link>
            </li>
          ))}
        </ul>
      </aside>

      <main className={styles.mainContent}>
        <div className={styles.contentWrapper}>
          <Outlet />
        </div>
      </main>
        <button className={styles.themeToggle} onClick={toggleTheme}>
          {theme === 'dark' ? '☀️ Светлая тема' : '🌙 Тёмная тема'}
        </button>
    </div>
  );
}

export default Layout;