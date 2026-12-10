
import api from "../lib/api.ts";

export const registerUser = async (userData) => {
  const response = await api.post("/auth/register", userData);
  return response.data?.data ?? response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post("/auth/login", credentials);
  return response.data?.data ?? response.data;
};

export const getUserProfile = async () => {
  const response = await api.get("/auth/profile");
  return response.data?.data ?? response.data;
};

export const getOrganizationContext = async () => {
  const response = await api.get("/auth/organization-context");
  return response.data?.data ?? response.data;
};
