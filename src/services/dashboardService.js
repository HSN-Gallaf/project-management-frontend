import api from "./api";

const getStatistics = async () => {
  const response = await api.get("/statistics");

  return response.data;
};

export { getStatistics };
