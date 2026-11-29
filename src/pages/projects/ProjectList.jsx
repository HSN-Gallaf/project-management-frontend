import { useState, useEffect } from "react";
import { Link } from "react-router";
import { getMyProjects } from "../../services/projectService";
import ProjectCard from "../../components/ProjectCard";
import styles from "./Projects.module.css";

function ProjectList() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getMyProjects()
      .then((response) => {
        if (active) setProjects(response);
      })
      .catch((err) => {
        console.error(err);
        if (active) setError("Could not load your projects. Try again.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="container page">
      <div className="page-header">
        <div>
          <h1>Projects</h1>
          <p>
            {projects.length} {projects.length === 1 ? "project" : "projects"}{" "}
            you are part of
          </p>
        </div>
        <Link to="/projects/create" className="btn btn-primary">
          Create project
        </Link>
      </div>

      {error ? <p className="error">{error}</p> : null}

      {loading && projects.length === 0 ? (
        <div className="empty">
          <p>Loading projects...</p>
        </div>
      ) : error && projects.length === 0 ? null : projects.length === 0 ? (
        <div className="empty">
          <p>No projects yet. Create one to get started.</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {projects.map((oneProject) => (
            <ProjectCard key={oneProject._id} project={oneProject} />
          ))}
        </div>
      )}
    </main>
  );
}

export default ProjectList;
