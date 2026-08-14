import axiosInstance from "./axiosInstance";
import type { UserFormData } from "../schemas/userSchema";

export interface ApiUser extends UserFormData {
  id: number;
}

/**
 * User API service — CRUD operations for users.
 * Uses jsonplaceholder for demo. Replace with real endpoints.
 */
export const userApi = {
  /**
   * Get all users
   */
  getAll: async (): Promise<ApiUser[]> => {
    const response = await axiosInstance.get<ApiUser[]>("/users");
    return response.data;
  },

  /**
   * Get a single user by ID
   */
  getById: async (id: number | string): Promise<ApiUser> => {
    const response = await axiosInstance.get<ApiUser>(`/users/${id}`);
    return response.data;
  },

  /**
   * Create a new user
   */
  create: async (data: UserFormData): Promise<ApiUser> => {
    const response = await axiosInstance.post<ApiUser>("/users", data);
    return response.data;
  },

  /**
   * Update an existing user
   */
  update: async (id: number | string, data: Partial<UserFormData>): Promise<ApiUser> => {
    const response = await axiosInstance.put<ApiUser>(`/users/${id}`, data);
    return response.data;
  },

  /**
   * Delete a user
   */
  delete: async (id: number | string): Promise<void> => {
    await axiosInstance.delete(`/users/${id}`);
  },
};
