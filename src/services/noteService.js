import api from "./api";

const createOneNote = async (taskId) => {
  const response = await api.post(`/notes/${taskId}`);

  return response.data;
};

const getAllTaskNotes = async (taskId) => {
  const respones = await api.get(`/notes/${taskId}`);

  return respones.data;
};

const getAllMyNotes = async () => {
  const response = await api.get(`/notes`);

  return response.data;
};

const updateOneNote = async (noteId) => {
  const response = await api.put(`/notes/${noteId}`);

  return response.data;
};

const deleteOneNote = async (noteId) => {
  const response = await api.delete(`/notes/${noteId}`);

  return response.data;
};

export {
  createOneNote,
  getAllTaskNotes,
  getAllMyNotes,
  updateOneNote,
  deleteOneNote,
};
