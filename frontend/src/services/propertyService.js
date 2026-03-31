import axios from "axios";

const API_URL = "http://localhost:5000/api/property";

const getAuthConfig = () => {
  const token = localStorage.getItem("token");

  return token
    ? {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    : {};
};

export const getProperties = (params = {}) => {
  return axios.get(API_URL, { params });
};

export const getProperty = (id) => {
  return axios.get(`${API_URL}/${id}`);
};

export const getMyProperties = () => {
  return axios.get(`${API_URL}/my-properties`, getAuthConfig());
};

export const createProperty = (data) => {
  return axios.post(API_URL, data, getAuthConfig());
};

export const updateProperty = (id, data) => {
  return axios.put(`${API_URL}/${id}`, data, getAuthConfig());
};

export const deleteProperty = (id) => {
  return axios.delete(`${API_URL}/${id}`, getAuthConfig());
};