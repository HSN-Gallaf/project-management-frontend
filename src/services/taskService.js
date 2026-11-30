import api from "./api"
import { getMyProjects } from "./projectService"

async function createTask(projectId, taskBody) {
  const response = await api.post(`/tasks/${projectId}`, taskBody)
  return response.data
}

async function getProjectTasks(projectId) {
  const response = await api.get(`/tasks/${projectId}/all-tasks`)
  return response.data
}

async function getMyProjectTasks(projectId) {
  const response = await api.get(`/tasks/${projectId}/my-tasks`)
  return response.data
}

async function getAllTasks() {
  try {
    const response = await api.get("/tasks")
    return response.data
  } catch (error) {
    if (error.response?.status !== 404) throw error
  }

  const projects = await getMyProjects()
  const projectTasks = await Promise.all(
    projects.map((project) => getMyProjectTasks(project._id))
  )
  return projectTasks.flat()
}

async function getTaskById(taskId) {
  const response = await api.get(`/tasks/${taskId}`)
  return response.data
}

async function updateTaskById(taskId, taskBody) {
  const response = await api.put(`/tasks/${taskId}`, taskBody)
  return response.data
}

async function deleteTaskById(taskId) {
  await api.delete(`/tasks/${taskId}`)
}
export {
createTask,
getAllTasks,
getProjectTasks,
getMyProjectTasks,
getTaskById,
updateTaskById,
deleteTaskById,
};