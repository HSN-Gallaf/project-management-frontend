import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { getOneTask, updateOneTask } from "../../services/taskService";
import TaskForm from "../../components/TaskForm";
import Loading from "../../components/Loading";
import { toInputDate } from "../../utils/format";

function EditTask() {
  const [formData, setFormData] = useState(null);
  const [projectId, setProjectId] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const { taskId } = useParams();

  useEffect(() => {
    let active = true;
    getOneTask(taskId)
      .then((response) => {
        if (!active) return;
        setProjectId(response.project);
        setFormData({
          name: response.name,
          description: response.description || "",
          priority: response.priority,
          status: response.status,
          startDate: toInputDate(response.startDate),
          dueDate: toInputDate(response.dueDate),
        });
      })
      .catch((err) => {
        console.error(err);
        if (active) setError("Could not load this task.");
      });

    return () => {
      active = false;
    };
  }, [taskId]);

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await updateOneTask(taskId, formData);
      navigate(`/projects/${projectId}`);
    } catch (err) {
      setError(err?.response?.data?.message || "Could not update the task.");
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
      <h1>Edit task</h1>
      <p className="back-link">Only the person assigned to a task can change it.</p>

      <div className="card form-card">
        <TaskForm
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

export default EditTask;
