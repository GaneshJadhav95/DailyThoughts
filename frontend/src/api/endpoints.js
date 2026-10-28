
import http from "./http.js";

// Authentication
export const authApi = {
    register: (payload) => http.post("/auth/register", payload),

    login: ({ email, password }) =>
        http.post("/auth/login", { email, password }),
};

// User profile, thoughts, and tasks
export const userApi = {
    getProfile: () => http.get("/auth/profile"),

    updateProfile: (payload) =>
        http.put("/auth/profile", payload),

    getThoughts: () => http.get("/auth/thoughts"),

    createThought: ({ title, content, mood }) =>
        http.post("/auth/thoughts", { title, content, mood }),

    pinThought: (id, isPinned) =>
        http.patch(`/auth/thoughts/${id}/pin`, {
            is_pinned: isPinned,
        }),

    deleteThought: (id) =>
        http.delete(`/auth/thoughts/${id}`),

    getTasks: () => http.get("/auth/tasks"),

    createTask: (payload) =>
        http.post("/auth/tasks", payload),

    updateTaskStatus: (id, status) =>
        http.patch(`/auth/tasks/${id}/status`, { status }),

    deleteTask: (id) =>
        http.delete(`/auth/tasks/${id}`),
};

// Admin
export const adminApi = {
    login: ({ email, password }) =>
        http.post("/admin/login", { email, password }),

    getDashboard: () => http.get("/admin/dashboard"),

    getUsers: () => http.get("/admin/users"),
};