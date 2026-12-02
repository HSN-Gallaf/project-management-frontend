import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { createTask } from "../../services/taskService";
import "../projects/projects.css";
import { showToast } from "../../components/showToast";

function CreateTask() {
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "pending",
    priority: "low",
    startDate: "",
    dueDate: "",
  });

  const navigate = useNavigate();
  const notifyCreate = () => showToast("Task Created Successfully", "#16a34a");
  const { projectId } = useParams();

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await createTask(projectId, formData);
      notifyCreate();
      navigate(`/projects/${projectId}`);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  return (
    <main className="container page">
      <h1>Create Task</h1>

      <div className="card form-card">
        <form className="form" onSubmit={handleSubmit}>
          <p className="error">{error}</p>

          <div className="field">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
            />
          </div>
          <div className="form-row">
            <div className="field">
              <label htmlFor="priority">Priority</label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="pending">To do</option>
                <option value="started">In progress</option>
                <option value="finished">Done</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label htmlFor="startDate">Start date</label>
              <input
                type="date"
                id="startDate"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="dueDate">Due date</label>
              <input
                type="date"
                id="dueDate"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-actions">
            <button className="btn btn-primary">Add task</button>
            <button className="btn" type="button" onClick={() => navigate(-1)}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

export default CreateTask;
