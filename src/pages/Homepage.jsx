import { Link } from "react-router";
import { useAuth } from "../context/AuthContext";
import styles from "./Homepage.module.css";

const HIGHLIGHTS = [
  {
    title: "Everything in one place",
    lines: [
      "Tasks, files, updates, and schedules.",
      "Keep your team focused on the work",
      "that matters most.",
    ],
  },
  {
    title: "Built for collaboration",
    lines: [
      "Know who is doing what, and when.",
      "Share progress and unblock work",
      "without switching tools.",
    ],
  },
  {
    title: "See progress clearly",
    lines: [
      "Boards, calendars, and reports keep",
      "every deadline visible and every",
      "milestone moving forward.",
    ],
  },
];

const LANES = [
  {
    title: "To do",
    tasks: [
      { title: "Finalize brief", badge: "Important", tone: "amber" },
      { title: "Collect assets", detail: "Due Jun 18" },
    ],
  },
  {
    title: "In progress",
    tasks: [
      { title: "Design campaign", badge: "In progress", tone: "green" },
      { title: "Review copy", detail: "65% complete" },
    ],
  },
  {
    title: "Review",
    tasks: [
      { title: "Landing page QA", badge: "Review", tone: "blue" },
      { title: "Approve email", detail: "Due Jun 25" },
    ],
  },
  {
    title: "Done",
    tasks: [
      { title: "Kickoff plan", badge: "Done", tone: "green" },
      { title: "Launch date", detail: "Completed" },
    ],
  },
];

function BoardPreview() {
  return (
    <div className={styles.board} aria-label="Sample project board">
      <header className={styles.boardHeader}>
        <strong>Q3 product launch</strong>
        <span className={styles.progressBadge}>68% complete</span>
      </header>
      <div className={styles.lanes}>
        {LANES.map((lane) => (
          <section className={styles.lane} key={lane.title}>
            <h3>{lane.title}</h3>
            {lane.tasks.map((task) => (
              <article className={styles.task} key={task.title}>
                <strong>{task.title}</strong>
                {task.badge ? (
                  <span className={`${styles.badge} ${styles[task.tone]}`}>
                    {task.badge}
                  </span>
                ) : null}
                <span className={styles.taskDetail}>{task.detail}</span>
              </article>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}

function Homepage() {
  const { user } = useAuth();

  return (
    <main>
      <section className={`container ${styles.hero}`}>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>
            PROJECT MANAGEMENT, MADE SIMPLE
          </span>
          <h1 className={styles.title}>
            Make great work
            <span>happen together.</span>
          </h1>
          <p className={styles.lead}>
            Plan projects, organize tasks, and keep every
            <br />
            teammate in sync from kickoff to done.
          </p>
          <div className={styles.cta}>
            {user ? (
              <Link to="/dashboard" className="btn btn-primary">
                Go to my dashboard
              </Link>
            ) : (
              <>
                <Link to="/sign-up" className="btn btn-primary">
                  Start for free
                </Link>
                <Link to="/sign-in" className="btn">
                  Sign in
                </Link>
              </>
            )}
          </div>
          <p className={styles.note}>Set up your workspace in minutes</p>
        </div>

        <BoardPreview />

        <div className={styles.highlights}>
          {HIGHLIGHTS.map((item) => (
            <article key={item.title}>
              <h2>{item.title}</h2>
              <p>
                {item.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Homepage;
