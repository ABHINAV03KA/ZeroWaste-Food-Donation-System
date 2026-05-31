import api from "./api";

export const createDonation = async (donationData) => {
  const response = await api.post("/donations", donationData);
  return response.data;
};

export const getAvailableDonations = async (page = 0, size = 9) => {
  const response = await api.get(`/donations?page=${page}&size=${size}`);
  return response.data;
};

export const getClaimedDonations = async (page = 0, size = 9) => {
  const response = await api.get(`/donations/claimed?page=${page}&size=${size}`);
  return response.data;
};

export const getAllDonations = async (page = 0, size = 9) => {
  const response = await api.get(`/donations/all?page=${page}&size=${size}`);
  return response.data;
};

export const claimDonation = async (id) => {
  const response = await api.put(`/donations/${id}/claim`);
  return response.data;
};

export const markAsDelivered = async (id) => {
  const response = await api.put(`/donations/${id}/delivered`);
  return response.data;
};  