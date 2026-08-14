import axiosInstance from "./axiosInstance";
import type { User } from "../context/AuthContext";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}

/**
 * Auth API service
 * Replace mock endpoints with real ones when backend is ready.
 */
export const authApi = {
  /**
   * Login — sends credentials and returns user + token.
   * Currently uses a mock since jsonplaceholder doesn't have auth.
   */
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    // Simulate an API call via POST
    const response = await axiosInstance.post("/posts", {
      email: credentials.email,
      password: credentials.password,
    });

    // In a real app, the server would return user + token.
    // For demo purposes, we mock the response based on the email.
    if (response.status === 201 || response.status === 200) {
      return getMockLoginResponse(credentials.email, credentials.password);
    }

    throw new Error("Login failed");
  },

  /**
   * Logout — notify the server to invalidate the token.
   */
  logout: async (): Promise<void> => {
    try {
      await axiosInstance.post("/posts", { action: "logout" });
    } catch {
      // Logout should always succeed on client side even if server call fails
    }
  },

  /**
   * Get current user profile using stored token.
   */
  getProfile: async (): Promise<User> => {
    const response = await axiosInstance.get("/users/1");

    // Map jsonplaceholder response to our User type for demo
    const stored = localStorage.getItem("auth_user");
    if (stored) {
      return JSON.parse(stored) as User;
    }

    return response.data;
  },
};

// ─── Mock helper (remove when real API is ready) ────────────────────────────
const MOCK_USERS: Record<string, { password: string; user: User; token: string }> = {
  "admin@example.com": {
    password: "admin123",
    token: "mock-jwt-token-admin-xyz123",
    user: { id: "1", name: "Admin User", email: "admin@example.com", role: "admin" },
  },
  "editor@example.com": {
    password: "editor123",
    token: "mock-jwt-token-editor-xyz456",
    user: { id: "2", name: "Editor User", email: "editor@example.com", role: "editor" },
  },
  "user@example.com": {
    password: "user123",
    token: "mock-jwt-token-user-xyz789",
    user: { id: "3", name: "Regular User", email: "user@example.com", role: "user" },
  },
};

function getMockLoginResponse(email: string, password: string): LoginResponse {
  const entry = MOCK_USERS[email];

  if (!entry || entry.password !== password) {
    throw new Error("Invalid email or password");
  }

  return { user: entry.user, token: entry.token };
}
