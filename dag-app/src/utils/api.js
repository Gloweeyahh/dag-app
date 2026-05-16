import axios from "axios";

// API routing logic:
// 1. Use VITE_API_URL env variable if set (frontend deploy-time config)
// 2. On localhost: use local backend
// 3. In production: use Render backend URL from window.__RENDER_BACKEND_URL__ or VITE_RENDER_BACKEND_URL
const getAPIBaseURL = () => {
  // First priority: explicit env variable
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }
  
  // Development: use local backend
  if (window.location.hostname === 'localhost') {
    return 'http://localhost:3001/api';
  }
  
  // Production: use Render backend
  const renderBackend = import.meta.env.VITE_RENDER_BACKEND_URL || window.__RENDER_BACKEND_URL__;
  if (renderBackend) {
    return `${renderBackend}/api`;
  }
  
  // Fallback: try Netlify Functions (if no backend deployed)
  return '/.netlify/functions';
};

const API_BASE_URL = getAPIBaseURL();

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
