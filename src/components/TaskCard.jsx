import { Link } from "react-router";
import Badge from "./Badge";
import { STATUSES, STATUS_LABELS, formatDate, isOverdue } from "../utils/format";
import styles from "./TaskCard.module.css";

// isMine = the signed in user is assigned to this task (only they can change it)
function TaskCard({ task, isMine, assigneeName, onStatusChange, onDelete }) {
  function handleDragStart(event) {
    event.dataTransfer.setData("text/plain", task._id);
    event.dataTransfer.effectAllowed = "move";
  }

  return (
    <div
      className={`${styles.card} ${isMine ? styles.mine : ""}`}
      draggable={isMine}
      onDragStart={isMine ? handleDragStart : undefined}
    >
      <div className={styles.top}>
        <h3 className={styles.name}>{task.name}</h3>
        <Badge value={task.priority} />
      </div>

      {task.description ? (
        <p className={styles.description}>{task.description}</p>
      ) : null}

      <p className={isOverdue(task) ? styles.overdue : styles.date}>
        Due {formatDate(task.dueDate)}
        {assigneeName ? <span className={styles.assignee}> · {assigneeName}</span> : null}
      </p>

      {isMine ? (
        <div className={styles.actions}>
          <select
            value={task.status}
            onChange={(event) => onStatusChange(task, event.target.value)}
            aria-label="Change status"
          >
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {STATUS_LABELS[status]}
              </option>
            ))}
          </select>
          <Link to={`/tasks/${task._id}/edit`} className="btn btn-small">
            Edit
          </Link>
          <button className="btn btn-small btn-danger" onClick={() => onDelete(task)}>
            Delete
          </button>
        </div>
      ) : null}
    </div>
  );
}

export default TaskCard;
