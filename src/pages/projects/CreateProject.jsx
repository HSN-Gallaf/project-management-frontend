import { useState } from "react";
import { useNavigate } from "react-router";
import { createProject } from "../../services/projectService";
import ProjectForm from "../../components/ProjectForm";

function CreateProject() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    priority: "low",
    status: "pending",
    startDate: "",
    dueDate: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const response = await createProject(formData);
      navigate(`/projects/${response._id}`);
    } catch (err) {
      setError(err?.response?.data?.message || "Could not create the project.");
    }
  }

  return (
    <main className="container page">
      <h1>New project</h1>
      <p className="back-link">Fill in the basics. You can change everything later.</p>

      <div className="card form-card">
        <ProjectForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          submitText="Create project"
          error={error}
          onCancel={() => navigate("/projects")}
        />
      </div>
    </main>
  );
}

export default CreateProject;
