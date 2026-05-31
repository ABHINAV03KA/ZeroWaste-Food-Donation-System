import api from "./api";

export const getDashboardStats = async () => {
  const response = await api.get("/donations/stats");
  return response.data;
};