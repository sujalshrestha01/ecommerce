import axios from "axios";

const instance = axios.create({
  // This checks for a production URL environment variable first, then falls back to localhost
  baseURL: import.meta.env.VITE_API_URL + "/api" || "http://localhost:5000/api"
});

instance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default instance;