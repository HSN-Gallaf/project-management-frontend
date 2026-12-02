import { useState, useEffect } from "react";
import { Link } from "react-router";
import { getMyNotes, deleteNoteById } from "../services/noteService";
import "./NotesPage.css";
import { showToast } from "../components/showToast";

function NotesPage() {
  const [notes, setNotes] = useState([]);

  const notifyDelete = () => showToast("Note Deleted Successfully", "#dc2626");

  async function loadNotes() {
    const response = await getMyNotes();
    setNotes(response);
  }

  useEffect(() => {
    loadNotes();
  }, []);

  async function handleDelete(noteId) {
    await deleteNoteById(noteId);
    notifyDelete();
    loadNotes();
  }

  return (
    <main className="container page">
      <div className="page-header">
        <div>
          <h1>Notes</h1>
          <p>Your notes</p>
        </div>
      </div>

      {notes.length === 0 ? (
        <div className="empty">
          <p>No notes yet</p>
        </div>
      ) : (
        <div className="notes-grid">
          {notes.map((oneNote) => (
            <div className="card notes-note-card" key={oneNote._id}>
              <h3>{oneNote.title}</h3>
              <p className="notes-note-content">{oneNote.content}</p>
              <div className="notes-note-foot">
                <span>{new Date(oneNote.updatedAt).toLocaleDateString()}</span>
                <div>
                  <Link className="btn btn-small" to={`/tasks/${oneNote.task}`}>
                    Task
                  </Link>{" "}
                  <button
                    className="btn btn-small btn-danger"
                    onClick={() => handleDelete(oneNote._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default NotesPage;
