import api from "./api"

async function createNote(taskId, noteBody) {
  const response = await api.post(`/notes/${taskId}`, noteBody)
  return response.data
}

async function getTaskNotes(taskId) {
  const response = await api.get(`/notes/${taskId}`)
  return response.data
}

async function getMyNotes() {
  const response = await api.get("/notes")
  return response.data
}

async function updateNoteById(noteId, noteBody) {
  const response = await api.put(`/notes/${noteId}`, noteBody)
  return response.data
}

async function deleteNoteById(noteId) {
  await api.delete(`/notes/${noteId}`)
}
export {
createNote,
getTaskNotes,
getMyNotes,
updateNoteById,
deleteNoteById,
};