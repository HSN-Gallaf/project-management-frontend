import { useState, useEffect } from "react";
import { Link } from "react-router";
import { getMyNotes, deleteNoteById } from "../services/noteService";

function NotesPage() {
  const [notes, setNotes] = useState([]);

  async function loadNotes() {
    const response = await getMyNotes();
    setNotes(response);
  }

  useEffect(() => {
    loadNotes();
  }, []);

  async function handleDelete(noteId) {
    await deleteNoteById(noteId);
    loadNotes();
  }

  return (
    <main>
      <div>
        <div>
          <h1>Notes</h1>
          <p>Your notes</p>
        </div>
      </div>

      {notes.length === 0 ? (
        <div>
          <p>No notes yet</p>
        </div>
      ) : (
        <div>
          {notes.map((oneNote) => (
            <div key={oneNote._id}>
              <h3>{oneNote.title}</h3>
              <p>{oneNote.content}</p>
              <div>
                <span>{new Date(oneNote.updatedAt).toLocaleDateString()}</span>
                <div>
                  <Link to={`/tasks/${oneNote.task}`}>Task</Link>{" "}
                  <button onClick={() => handleDelete(oneNote._id)}>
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
