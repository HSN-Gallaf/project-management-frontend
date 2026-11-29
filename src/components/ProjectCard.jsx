import { Link } from "react-router";
import { capitalize, formatDate, STATUS_LABELS } from "../utils/format";
import styles from "./ProjectCard.module.css";

function ProjectCard({ project }) {
  return (
    <Link to={`/projects/${project._id}`} className={styles.card}>
      <div className={styles.top}>
        <span className={styles.category}>{capitalize(project.category)}</span>
        <span className={`${styles.status} ${styles[project.status] || ""}`}>
          {STATUS_LABELS[project.status] || capitalize(project.status)}
        </span>
      </div>

      <h2 className={styles.name}>{project.name}</h2>
      <p className={styles.description}>
        {project.description || "No description yet."}
      </p>

      <div className={styles.bottom}>
        <span>Due {formatDate(project.dueDate)}</span>
        <span>
          {project.members?.length ?? 0}{" "}
          {(project.members?.length ?? 0) === 1 ? "member" : "members"}
        </span>
      </div>
    </Link>
  );
}

export default ProjectCard;
