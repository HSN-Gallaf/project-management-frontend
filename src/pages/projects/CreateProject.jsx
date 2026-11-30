import { useState } from "react";
import { useNavigate } from "react-router";
import { createProject } from "../../services/projectService";

function CreateProject() {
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

function handleChange(event) {
  setFormData({ ...formData, [event.target.name]: event.target.value });
}

async function handleSubmit(event) {
  event.preventDefault();
  try {
    const response = await createProject(formData);
    navigate(`/projects/${response._id}`);
  } catch (err) {
    setError(err?.response?.data?.message);
  }
}

return (
<main>
<h1>Create Project</h1>

<div>
  <form onSubmit={handleSubmit}>
    <p>{error}</p>

    <div>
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
    <div>
      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        name="description"
        value={formData.description}
        onChange={handleChange}
        />
    </div>
    <div>
      <div>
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
      <div>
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
    <div>
      <div>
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
      <div>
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
      <div>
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

      <div>
        <button>Create project</button>
        <button type="button" onClick={() => navigate(-1)}>
          Cancel
        </button>
      </div>
  </form>
</div>
</main>
);
}

export default CreateProject;
