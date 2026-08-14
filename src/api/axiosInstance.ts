import axios from "axios";

// Base URL — update this to your actual API base URL
const BASE_URL = "https://jsonplaceholder.typicode.com";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// ─── Request Interceptor ────────────────────────────────────────────────────
// Attaches the auth token to every outgoing request
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("auth_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ─── Response Interceptor ───────────────────────────────────────────────────
// Handles 401 (unauthorized) by clearing auth and redirecting to login
axiosInstance.interceptors.response.use(
  (response) => {
    // Successful response — just pass through
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid — auto logout
      localStorage.removeItem("auth_token");
      localStorage.removeItem("auth_user");

      // Redirect to login (works outside React component tree)
      window.location.href = "/login";
    }

    if (error.response?.status === 403) {
      console.error("Access forbidden: You don't have permission.");
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
