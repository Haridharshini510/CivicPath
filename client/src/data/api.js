import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  timeout: 70000, // 70s to handle HF cold starts
  headers: { "Content-Type": "application/json" },
});

// Attach admin secret when stored
api.interceptors.request.use((config) => {
  const secret = sessionStorage.getItem("adminSecret");
  if (secret) config.headers["x-admin-secret"] = secret;
  return config;
});

// Chat
export const sendChat = (question, sessionId) =>
  api.post("/chat", { question, sessionId });

// Knowledge
export const getKnowledge = (params) => api.get("/knowledge", { params });
export const getKnowledgeById = (id) => api.get(`/knowledge/${id}`);
export const createKnowledge = (data) => api.post("/knowledge", data);
export const updateKnowledge = (id, data) => api.put(`/knowledge/${id}`, data);
export const deleteKnowledge = (id) => api.delete(`/knowledge/${id}`);
export const toggleVerify = (id) => api.patch(`/knowledge/${id}/verify`);
export const getKnowledgeStats = () => api.get("/knowledge/stats");

// Resources
export const getResources = (params) => api.get("/resources", { params });

// Chat stats
export const getChatStats = () => api.get("/chat/stats");

export default api;