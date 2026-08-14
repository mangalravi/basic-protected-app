import { createContext, useState, useCallback, type ReactNode } from "react";
import { authApi } from "../api/authApi";

export type Role = "admin" | "user" | "editor";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("auth_user");
    return stored ? JSON.parse(stored) : null;
  });

  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem("auth_token");
  });

  const login = useCallback(async (email: string, password: string) => {
    const response = await authApi.login({ email, password });

    setUser(response.user);
    setToken(response.token);
    localStorage.setItem("auth_user", JSON.stringify(response.user));
    localStorage.setItem("auth_token", response.token);
  }, []);

  const logout = useCallback(async () => {
    await authApi.logout();

    setUser(null);
    setToken(null);
    localStorage.removeItem("auth_user");
    localStorage.removeItem("auth_token");
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, token, isAuthenticated: !!user && !!token, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
