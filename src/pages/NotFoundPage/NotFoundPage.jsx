import { Link } from 'react-router';
import styles from './NotFoundPage.module.css';

function NotFoundPage() {
  return (
    <div className={styles.notFound}>
      <h1 className={styles.code}>404</h1>
      <h2>Страница не найдена</h2>
      <p>Возможно, вы ввели неверный адрес.</p>
      <Link to="/lists" className={styles.homeLink}>
        Вернуться на главную
      </Link>
    </div>
  );
}

export default NotFoundPage;