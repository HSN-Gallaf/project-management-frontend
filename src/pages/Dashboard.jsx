import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  getStatistics,
  getTasksStatus,
  MyProjectProgress,
} from "../services/dashboardService";

import ProgressBar from "react-bootstrap/ProgressBar";
import "bootstrap/dist/css/bootstrap.min.css";

import { progressBarFormula } from "../utils/progressBarFormula";
import { PieChart } from "@mui/x-charts/PieChart";

import styles from "./Dashboard.module.css";
function Dashboard({}) {
  const { user } = useAuth();

  const [error, setError] = useState(null);
  const [statistics, setStatistics] = useState({
    projectCount: 0,
    finishedTasks: 0,
    unCompletedTasks: 0,
    highPriorityTasks: 0,
    overdueTasks: 0,
  });

  const [tasksStatus, setTasksStatus] = useState({
    pendingTasks: 0,
    startedTasks: 0,
    finishedTasks: 0,
    cancelledTasks: 0,
  });

  const [projectProgressInfo, setProjectProgressInfo] = useState([]);

  const loadStatistics = async () => {
    try {
      const statisticsResponse = await getStatistics();
      const statusResponse = await getTasksStatus();
      const projectProgressResponse = await MyProjectProgress();

      setStatistics(statisticsResponse);
      setTasksStatus(statusResponse);
      setProjectProgressInfo(projectProgressResponse);
    } catch (err) {
      setError(err.response.data.message);
    }
  };

  const projectPercentage = useMemo(() => {
    return projectProgressInfo.map((project) => ({
      projectName: project.projectName,
      percentage: progressBarFormula(project.finished, project.notFinished),
    }));
  }, [projectProgressInfo]);

  useEffect(() => {
    loadStatistics();
  }, []);

  return (
    <main className="container page">
      <div className={styles.header}>
        <div>
          <h1>Good morning, {user.username}</h1>
          <p>Here is your work at a glance.</p>
        </div>
      </div>

      {error ? <p className="error">{error}</p> : null}

      <section className={styles.statistics}>
        <div className={styles.statCard}>
          <span>My Projects</span>
          <h2>{statistics.projectCount}</h2>
        </div>

        <div className={styles.statCard}>
          <span>Open tasks</span>
          <h2>{statistics.unCompletedTasks}</h2>
        </div>

        <div className={styles.statCard}>
          <span>Completed Tasks</span>
          <h2>{statistics.finishedTasks}</h2>
        </div>

        <div className={styles.statCard}>
          <span>Overdue Tasks</span>
          <h2>{statistics.overdueTasks}</h2>
        </div>

        <div className={styles.statCard}>
          <span>High Priority Tasks</span>
          <h2>{statistics.highPriorityTasks}</h2>
        </div>
      </section>

      <section className={styles.content}>
        <div className={styles.panel}>
          <h2>Tasks overview</h2>
          <p className={styles.subtitle}>Distribution of tasks by status</p>

          <div className={styles.chart}>
            <PieChart
              series={[
                {
                  data: [
                    {
                      id: 0,
                      value: tasksStatus.pendingTasks,
                      label: "Pending",
                      color: "#ffc107",
                    },
                    {
                      id: 1,
                      value: tasksStatus.startedTasks,
                      label: "Started",
                      color: "#0d6efd",
                    },
                    {
                      id: 2,
                      value: tasksStatus.finishedTasks,
                      label: "Finished",
                      color: "#198754",
                    },
                    {
                      id: 3,
                      value: tasksStatus.cancelledTasks,
                      label: "Cancelled",
                      color: "#dc3545",
                    },
                  ],
                },
              ]}
              width={300}
              height={250}
            />
          </div>
        </div>

        <div className={styles.panel}>
          <h2>My projects</h2>
          <p className={styles.subtitle}>Progress of your projects</p>

          <div className={styles.projects}>
            {projectPercentage.map((project) => (
              <div className={styles.project} key={project.projectName}>
                <div className={styles.projectName}>
                  <span>{project.projectName}</span>
                  <span>{project.percentage}%</span>
                </div>

                <ProgressBar
                  now={project.percentage}
                  label={`${project.percentage}%`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
