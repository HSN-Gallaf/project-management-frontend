import { useState, useEffect } from "react"
import { useParams, Link } from "react-router"
import api from "../../services/api"
import { getOneTask } from "../../services/taskService"
import { getAllTaskNotes, deleteOneNote } from "../../services/noteService"
import { useAuth } from "../../context/AuthContext"

function TaskDetails() {
  const [task, setTask] = useState(null)
  const [notes, setNotes] = useState([])
  const [error, setError] = useState("")
  const [formData, setFormData] = useState({
    title: "",
    content: ""
})

const { taskId } = useParams()
const { user } = useAuth()

async function loadTask() {
  try {
    const taskResponse = await getOneTask(taskId)
    setTask(taskResponse)

    const notesResponse = await getAllTaskNotes(taskId)
    setNotes(notesResponse)
  } catch (err) {
    setError(err?.response?.data?.message)
  }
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
    await api.post(`/notes/${taskId}`, formData)
    setFormData({ title: "", content: "" })
    loadTask()
  } catch (err) {
    setError(err?.response?.data?.message)
  }
}

async function handleDeleteNote(noteId) {
  await deleteOneNote(noteId)
  loadTask()
}

if (!task) return <p >{error}</p>

return (
<main >
<Link to={`/projects/${task.project}`} >
  ← Back to project
</Link>

<div>
  <div>
    <h1>{task.name}</h1>
    <p>
      <span >{task.status}</span>{" "}
      <span >{task.priority}</span>
    </p>
  </div>
  {task.assignedTo === user._id ? (
    <Link to={`/tasks/${taskId}/edit`} >
      Edit task
    </Link>
  ) : null}
</div>

<div >
  <p>{task.description || "No description yet."}</p>
  <p>
    {new Date(task.startDate).toLocaleDateString()} to {new Date(task.dueDate).toLocaleDateString()}
  </p>
</div>

<h2 style={{ marginTop: 32 }}>Notes</h2>
<form  onSubmit={handleSubmit}>
  <p>{error}</p>
  <input 
    type="text" 
    name="title" 
    placeholder="Title" 
    value={formData.title} 
    onChange={handleChange} 
    required 
    />
  <textarea
    name="content"
    placeholder="Write something..."
    value={formData.content}
    onChange={handleChange}
    required
    />
  <div>
    <button >Add note</button>
  </div>
</form>

<div>
  {notes.map((oneNote) => (
    <div key={oneNote._id} >
      <h3>{oneNote.title}</h3>
      <p>{oneNote.content}</p>
      <div>
        <span>{new Date(oneNote.updatedAt).toLocaleDateString()}</span>
        {oneNote.user === user._id ? (
          <button  onClick={() => handleDeleteNote(oneNote._id)}>
            Delete
          </button>
        ) : null}
      </div>
    </div>
  ))}
</div>
</main>
)
}

export default TaskDetails
