import { useSelector, useDispatch } from 'react-redux';
import { undoCommand, redoCommand } from '../../features/history/historyThunks';
import styles from './HistoryControls.module.css'; // Не забудь создать CSS-модуль

function HistoryControls() {
  const dispatch = useDispatch();
  const pastLength = useSelector(state => state.history.past.length);
  const futureLength = useSelector(state => state.history.future.length);

  return (
    <div className={styles.controls}>
      <button 
        onClick={() => dispatch(undoCommand())} 
        disabled={pastLength === 0}
        title="Отменить последнее действие"
      >
        ↶ Отменить
      </button>
      <button 
        onClick={() => dispatch(redoCommand())} 
        disabled={futureLength === 0}
        title="Повторить отмененное действие"
      >
        ↷ Повторить
      </button>
    </div>
  );
}

export default HistoryControls;