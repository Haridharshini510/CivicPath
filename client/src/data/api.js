import axios from "axios";

const apiBaseFromEnv = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "") || "";
const baseURL = apiBaseFromEnv ? `${apiBaseFromEnv}/api` : "/api";

const api = axios.create({
  baseURL,
  timeout: 70000,
  headers: { "Content-Type": "application/json" },
});

// Chat
export const sendChat = (question, sessionId) =>
  api.post("/chat", { question, sessionId });

// Resources
export const getResources = (params) => api.get("/resources", { params });

// Chat stats
export const getChatStats = () => api.get("/chat/stats");

export default api;
