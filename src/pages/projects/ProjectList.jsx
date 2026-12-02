import { useState, useEffect } from "react";
import { Link } from "react-router";
import { getMyProjects } from "../../services/projectService";

function ProjectList() {
  const [projects, setProjects] = useState([]);

  const [searchInput, setSearchInput] = useState({
    searchfield: "",
    dropDownSelection: "",
  });
  const [categories, setCategories] = useState([]);
  function handleChange(event) {
    setSearchInput({ ...searchInput, [event.target.name]: event.target.value });
  }

  async function loadProjects() {
    const response = await getMyProjects();

    setProjects(response.allMyProjects);
    setCategories(response.categories);
  }

  const filteredProjects = projects.filter((projects) => {
    return (
      projects.name
        .toLowerCase()
        .includes(searchInput.searchfield.toLocaleLowerCase()) &&
      projects.category
        .toLocaleLowerCase()
        .includes(searchInput.dropDownSelection.toLocaleLowerCase())
    );
  });

  useEffect(() => {
    loadProjects();
  }, []);

  return (
    <main className="container page">
      <div className="page-header">
        <div>
          <h1>Projects</h1>
          <p>{projects.length} projects you are part of</p>
        </div>

        <Link className="btn btn-primary" to="/projects/create">
          New project
        </Link>
      </div>

      <div className="project-filters">
        <input
          type="text"
          placeholder="Search projects..."
          id="searchfield"
          name="searchfield"
          value={searchInput.searchfield}
          onChange={handleChange}
        />

        <select
          id="dropDownSelection"
          name="dropDownSelection"
          value={searchInput.dropDownSelection}
          onChange={handleChange}
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {projects.length === 0 ? (
        <div className="empty">
          <p>No projects yet. Create one to get your team moving.</p>
          <Link className="btn btn-primary" to="/projects/create">
            Create a project
          </Link>
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="empty">
          <p>No projects match your search.</p>
        </div>
      ) : (
        <div className="project-grid">
          {filteredProjects.map((oneProject) => (
            <Link
              className="project-project-card"
              key={oneProject._id}
              to={`/projects/${oneProject._id}`}
            >
              <div className="project-project-top">
                <span className="project-project-category">
                  {oneProject.category}
                </span>
                <span className={`badge badge-${oneProject.status}`}>
                  {oneProject.status}
                </span>
              </div>

              <h2 className="project-project-name">{oneProject.name}</h2>

              <p className="project-project-description">
                {oneProject.description || "No description yet."}
              </p>

              <div className="project-project-bottom">
                <span>
                  Due {new Date(oneProject.dueDate).toLocaleDateString()}
                </span>
                <span>{oneProject.members.length} members</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}

export default ProjectList;
