import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { createTask } from "../../services/taskService";
import TaskForm from "../../components/TaskForm";

function CreateTask() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    priority: "low",
    status: "pending",
    startDate: "",
    dueDate: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { projectId } = useParams();

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await createTask(projectId, formData);
      navigate(`/projects/${projectId}`);
    } catch (err) {
      setError(err?.response?.data?.message || "Could not create the task.");
    }
  }

  return (
    <main className="container page">
      <h1>Add task</h1>
      <p className="back-link">The task will be assigned to you.</p>

      <div className="card form-card">
        <TaskForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          submitText="Add task"
          error={error}
          onCancel={() => navigate(`/projects/${projectId}`)}
        />
      </div>
    </main>
  );
}

export default CreateTask;
