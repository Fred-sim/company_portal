const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "An error occurred");
  }
  return response.json();
};

export const api = {
  get: (endpoint) => fetch(`${API_BASE_URL}${endpoint}`).then(handleResponse),
  post: (endpoint, data) =>
    fetch(`${API_BASE_URL}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then(handleResponse),
  put: (endpoint, data) =>
    fetch(`${API_BASE_URL}${endpoint}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then(handleResponse),
  delete: (endpoint) =>
    fetch(`${API_BASE_URL}${endpoint}`, { method: "DELETE" }).then(handleResponse),
};

export const authAPI = {
  login: (email, password) => api.post("/auth/login", { email, password }),
  logout: () => api.post("/auth/logout", {}),
};

export const usersAPI = {
  getAll: () => api.get("/users"),
  getByBranch: (branch) => api.get(`/users?branch=${branch}`),
  getById: (id) => api.get(`/users/${id}`),
};

export const tasksAPI = {
  getAll: () => api.get("/tasks"),
  getByBranch: (branch) => api.get(`/tasks?branch=${branch}`),
  getByUser: (userId) => api.get(`/tasks?assignedTo=${userId}`),
  update: (id, data) => api.put(`/tasks/${id}`, data),
};

export const announcementsAPI = {
  getAll: () => api.get("/announcements"),
  getByBranch: (branch) => api.get(`/announcements?branch=${branch}`),
};

export const branchesAPI = {
  getAll: () => api.get("/branches"),
};