import axios from "axios";

// On Coolify the build sets REACT_APP_API_URL=/api and nginx proxies /api to the
// backend over the internal network (see nginx.conf). Without it, use the old host.
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "https://openldr-backend.onrender.com",
  // baseURL: "http://localhost:4444",
});

export default api;
