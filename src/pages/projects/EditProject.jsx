import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { getOneProject, updateOneProject } from "../../services/projectService";
import ProjectForm from "../../components/ProjectForm";
import Loading from "../../components/Loading";
import { toInputDate } from "../../utils/format";

function EditProject() {
  const [formData, setFormData] = useState(null);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { projectId } = useParams();

  useEffect(() => {
    let active = true;
    getOneProject(projectId)
      .then((response) => {
        if (!active) return;
        setFormData({
          name: response.name,
          description: response.description || "",
          category: response.category,
          priority: response.priority,
          status: response.status,
          startDate: toInputDate(response.startDate),
          dueDate: toInputDate(response.dueDate),
        });
      })
      .catch((err) => {
        console.error(err);
        if (active) setError("Could not load this project.");
      });

    return () => {
      active = false;
    };
  }, [projectId]);

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await updateOneProject(projectId, formData);
      navigate(`/projects/${projectId}`);
    } catch (err) {
      setError(err?.response?.data?.message || "Could not update the project.");
    }
  }

  if (!formData) {
    return error ? (
      <main className="container page">
        <p className="error">{error}</p>
      </main>
    ) : (
      <Loading />
    );
  }

  return (
    <main className="container page">
      <h1>Edit project</h1>
      <p className="back-link">Only the project owner can make changes.</p>

      <div className="card form-card">
        <ProjectForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          submitText="Save changes"
          error={error}
          onCancel={() => navigate(`/projects/${projectId}`)}
        />
      </div>
    </main>
  );
}

export default EditProject;
