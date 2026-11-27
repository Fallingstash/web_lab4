import { useSelector, useDispatch } from 'react-redux';
import { notificationRemoved } from '../../features/ui/uiSlice';
import { undoCommand } from '../../features/history/historyThunks';
import styles from './Notifications.module.css';

function Notifications() {
  const dispatch = useDispatch();
  const notifications = useSelector(state => state.ui.notifications);

  if (notifications.length === 0) return null;

  return (
    <div className={styles.container}>
      {notifications.map(notif => (
        <div key={notif.id} className={styles.toast} role="status">
          <span>{notif.message}</span>
          
          {notif.type === 'delete' && (
            <button 
              onClick={() => {
                dispatch(undoCommand());
                dispatch(notificationRemoved(notif.id));
              }}
              className={styles.undoBtn}
            >
              Отменить
            </button>
          )}
          
          <button onClick={() => dispatch(notificationRemoved(notif.id))} className={styles.closeBtn}>✕</button>
        </div>
      ))}
    </div>
  );
}

export default Notifications;