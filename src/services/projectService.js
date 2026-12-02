import api from "./api";

async function createProject(projectBody) {
  const response = await api.post("/projects", projectBody);
  return response.data;
}

async function getMyProjects() {
  const response = await api.get("/projects/my-projects");
  return response.data;
}

async function getProjectById(projectId) {
  const response = await api.get(`/projects/${projectId}`);
  return response.data;
}

async function updateProjectById(projectId, projectBody) {
  const response = await api.put(`/projects/${projectId}`, projectBody);
  return response.data;
}
async function getProjectMembers(projectId) {
  const response = await api.get(`/projects/${projectId}/project-members`);
  return response.data;
}

async function updateMembers(projectId, memberIds) {
  const response = await api.put(
    `/projects/${projectId}/update-memebers`,
    memberIds,
  );
  return response.data;
}

const deleteOneProject = async (projectId) => {
  const response = await api.delete(`/projects/${projectId}`);

  return response.data;
};

export {
  createProject,
  getMyProjects,
  getProjectById,
  updateProjectById,
  getProjectMembers,
  updateMembers,
  deleteOneProject,
};
