import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router"
import api from "../../services/api"
import { getOneTask } from "../../services/taskService"

function EditTask() {
  const [error, setError] = useState("")
  const [projectId, setProjectId] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "pending",
    priority: "low",
    startDate: "",
    dueDate: ""
  })

const navigate = useNavigate()
const { taskId } = useParams()

async function loadTask() {
  const response = await getOneTask(taskId)
  setProjectId(response.project)
  setFormData({
    name: response.name,
    description: response.description || "",
    status: response.status,
    priority: response.priority,
    startDate: response.startDate.slice(0, 10),
    dueDate: response.dueDate.slice(0, 10)
  })
}

useEffect(() => {
  loadTask()
}, [taskId])

function handleChange(event) {
  setFormData({ ...formData, [event.target.name]: event.target.value })
}

async function handleSubmit(event) {
  event.preventDefault()
  try {
    await api.put(`/tasks/${taskId}`, formData)
    navigate(`/projects/${projectId}`)
  } catch (err) {
    setError(err?.response?.data?.message)
  }
}

return (
<main >
  <h1>Edit Task</h1>

<div>
  <form  onSubmit={handleSubmit}>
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
    <button>Save changes</button>
    <button type="button"  onClick={() => navigate(-1)}>
      Cancel
    </button>
  </div>
</form>
</div>
</main>
)
}

export default EditTask
