import axios from "axios";

// Vite dev server proxies /api to the backend (see vite.config.js).
// In production, set VITE_API_URL to the deployed backend's base URL.
const baseURL = import.meta.env.VITE_API_URL || "/api";

const api = axios.create({
  baseURL,
  withCredentials: true, // send the httpOnly auth cookie on every request
});

// Attach the bearer token (if present) on every outgoing request as a
// fallback to the cookie — useful for Postman-style testing and resilience
// if cookies are blocked.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("td_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Centralize "session expired" handling: if any request comes back 401,
// clear the stale token so the UI can react (AuthContext listens for this).
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("td_token");
    }
    return Promise.reject(error);
  }
);

export default api;
