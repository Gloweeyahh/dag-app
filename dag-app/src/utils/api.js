import axios from "axios";

// Use environment variable in production, localhost in development
// In production on Netlify, functions are at /.netlify/functions/{function-name}
const API_BASE_URL = import.meta.env.VITE_API_URL || '/.netlify/functions';

const API = axios.create({
  baseURL: API_BASE_URL,
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (!err.response) {
      console.error("Network error", err);
      return Promise.reject(err);
    }

    if (err.response.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }

    return Promise.reject(err);
  }
);

export default API;
