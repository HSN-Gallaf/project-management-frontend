import api from "./api";
const getStatistics = async () => {
  const response = await api.get("/statistics");

  return response.data;
};

const getTasksStatus = async () => {
  const response = await api.get("/statistics/task-status");

  return response.data;
};

const MyProjectProgress = async () => {
  const response = await api.get("/statistics/project-progress");

  return response.data;
};

export { getStatistics, getTasksStatus, MyProjectProgress };
