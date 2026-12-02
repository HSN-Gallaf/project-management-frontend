import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getTaskById } from "../../services/taskService";
import {
  getTaskNotes,
  createNote,
  deleteNoteById,
} from "../../services/noteService";
import { useAuth } from "../../context/AuthContext";
import "../projects/projects.css";
import "./tasks.css";
import { showToast } from "../../components/showToast";

function TaskDetails() {
  const [task, setTask] = useState(null);
  const [notes, setNotes] = useState([]);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });

  const { taskId } = useParams();
  const { user } = useAuth();

  const notifyCreate = () => showToast("Note Added Successfully", "#16a34a");
  const notifyDelete = () => showToast("Note Deleted Successfully", "#dc2626");

  async function loadTask() {
    try {
      const taskResponse = await getTaskById(taskId);
      setTask(taskResponse);

      const notesResponse = await getTaskNotes(taskId);
      setNotes(notesResponse);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  useEffect(() => {
    loadTask();
  }, [taskId]);

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await createNote(taskId, formData);
      setFormData({ title: "", content: "" });
      notifyCreate();
      loadTask();
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  }

  async function handleDeleteNote(noteId) {
    await deleteNoteById(noteId);
    notifyDelete();
    loadTask();
  }

  if (!task) return <p>{error}</p>;

  return (
    <main className="container page">
      <Link className="back-link" to={`/projects/${task.project}`}>
        ← Back to project
      </Link>

      <div className="page-header">
        <div>
          <h1>{task.name}</h1>
          <p>
            <span className={`badge badge-${task.status}`}>{task.status}</span>{" "}
            <span className={`badge badge-${task.priority}`}>
              {task.priority}
            </span>
          </p>
        </div>
        {task.assignedTo === user._id ? (
          <Link className="btn" to={`/tasks/${taskId}/edit`}>
            Edit task
          </Link>
        ) : null}
      </div>

      <div className="card">
        <p>{task.description || "No description yet."}</p>
        <p className="help-text">
          {new Date(task.startDate).toLocaleDateString()} to{" "}
          {new Date(task.dueDate).toLocaleDateString()}
        </p>
      </div>

      <h2 style={{ marginTop: 32 }}>Notes</h2>
      <form className="card task-new-note" onSubmit={handleSubmit}>
        <p className="error">{error}</p>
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
          <button className="btn btn-primary">Add note</button>
        </div>
      </form>

      <div className="task-notes-grid">
        {notes.map((oneNote) => (
          <div className="card task-note-card" key={oneNote._id}>
            <h3>{oneNote.title}</h3>
            <p className="task-note-content">{oneNote.content}</p>
            <div className="task-note-foot">
              <span>{new Date(oneNote.updatedAt).toLocaleDateString()}</span>
              {oneNote.user === user._id ? (
                <button
                  className="btn btn-small btn-danger"
                  onClick={() => handleDeleteNote(oneNote._id)}
                >
                  Delete
                </button>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

export default TaskDetails;
