
import axios from "axios";

import {
    USER_TOKEN_KEY,
    ADMIN_TOKEN_KEY,
    ADMIN_INFO_KEY,
} from "../config/constants.js";

const http = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "/api",
    timeout: 15000,
});

// Check whether this request belongs to the admin
const isAdminRequest = (url = "") => url.startsWith("/admin");

// Attach the correct authentication token
http.interceptors.request.use((config) => {
    const key = isAdminRequest(config.url)
        ? ADMIN_TOKEN_KEY
        : USER_TOKEN_KEY;

    const token = localStorage.getItem(key);

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    } else {
        delete config.headers.Authorization;
    }

    return config;
});

// Handle authentication errors
http.interceptors.response.use(
    (response) => response,

    (error) => {
        const url = error.config?.url || "";

        // Don't redirect when login itself fails
        if (
            error.response?.status === 401 &&
            !url.includes("/login")
        ) {
            const admin = isAdminRequest(url);

            const tokenKey = admin
                ? ADMIN_TOKEN_KEY
                : USER_TOKEN_KEY;

            localStorage.removeItem(tokenKey);

            if (admin) {
                localStorage.removeItem(ADMIN_INFO_KEY);
            }

            window.location.assign(
                admin ? "/admin/login" : "/login"
            );
        }

        return Promise.reject(error);
    }
);

export default http;