import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import {
  getProjectById,
  updateProjectById,
} from "../../services/projectService";
import "./projects.css";
import toast from "react-hot-toast";

function EditProject() {
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    status: "pending",
    priority: "low",
    startDate: "",
    dueDate: "",
  });

  const navigate = useNavigate();
  const notifyEdit = () =>
    toast("Project Updated Successfully", {
      style: {
        background: "#4b5563", // Gray
        color: "#ffffff",
        fontWeight: "600",
        borderRadius: "8px",
        padding: "12px 16px",
      },
    });

  const { projectId } = useParams();

  async function loadProject() {
    const response = await getProjectById(projectId);
    setFormData({
      name: response.name,
      description: response.description || "",
      category: response.category,
      status: response.status,
      priority: response.priority,
      startDate: response.startDate.slice(0, 10),
      dueDate: response.dueDate.slice(0, 10),
    });
  }

  useEffect(() => {
    loadProject();
  }, [projectId]);

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await updateProjectById(projectId, formData);
      notifyEdit();
      navigate(`/projects/${projectId}`);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  return (
    <main className="container page">
      <h1>Edit Project</h1>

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
              <label htmlFor="category">Category</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select category</option>
                <option value="web development">Web development</option>
                <option value="mobile development">Mobile development</option>
                <option value="desktop development">Desktop development</option>
                <option value="other">Other</option>
              </select>
            </div>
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

          <div className="form-actions">
            <button className="btn btn-primary">Save changes</button>
            <button className="btn" type="button" onClick={() => navigate(-1)}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

export default EditProject;
