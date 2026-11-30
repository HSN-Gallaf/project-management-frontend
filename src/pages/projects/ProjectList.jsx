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
<main >
<div >
  <div>
    <h1>Projects</h1>
    <p>{projects.length} projects you are part of</p>
  </div>
  <Link to="/projects/create" >
    New project
  </Link>
</div>

{projects.length === 0 ? (
<div >
  <p>No projects yet. Create one to get your team moving.</p>
  <Link to="/projects/create" >
    Create a project
  </Link>
</div>
) : (
<div >
  {projects.map((oneProject) => (
  <Link key={oneProject._id} to={`/projects/${oneProject._id}`} >
  <div >
    <span >{oneProject.category}</span>
    <span >{oneProject.status}</span>
  </div>

  <h2 >{oneProject.name}</h2>
  <p >{oneProject.description || "No description yet."}</p>

  <div >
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
