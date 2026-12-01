import { useState, useEffect } from "react"
import { Link } from "react-router"
import { getMyProjects } from "../../services/projectService"

function ProjectList() {
  const [projects, setProjects] = useState([])

async function loadProjects() {
  const response = await getMyProjects()
  setProjects(response)
}

useEffect(() => {
  loadProjects()
}, [])

return (
<main className="container page">
<div className="page-header">
  <div>
    <h1>Projects</h1>
    <p>{projects.length} projects you are part of</p>
  </div>
  <Link className="btn btn-primary" to="/projects/create" >
    New project
  </Link>
</div>

{projects.length === 0 ? (
<div className="empty">
  <p>No projects yet. Create one to get your team moving.</p>
  <Link className="btn btn-primary" to="/projects/create" >
    Create a project
  </Link>
</div>
) : (
<div className="project-grid">
  {projects.map((oneProject) => (
  <Link className="project-project-card" key={oneProject._id} to={`/projects/${oneProject._id}`} >
  <div className="project-project-top">
    <span className="project-project-category">{oneProject.category}</span>
    <span className={`badge badge-${oneProject.status}`}>{oneProject.status}</span>
  </div>

  <h2 className="project-project-name">{oneProject.name}</h2>
  <p className="project-project-description">{oneProject.description || "No description yet."}</p>

  <div className="project-project-bottom">
    <span>Due {new Date(oneProject.dueDate).toLocaleDateString()}</span>
    <span>{oneProject.members.length} members</span>
  </div>
  </Link>
))}
</div>
)}
</main>
)
}

export default ProjectList
