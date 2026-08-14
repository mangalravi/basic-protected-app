import type { ReactNode } from "react";
import type { Role } from "./context/AuthContext";
import DashboardPage from "./pages/DashboardPage";
import UserFormPage from "./pages/UserFormPage";
import UserDetailPage from "./pages/UserDetailPage";
import SettingsPage from "./pages/SettingsPage";

export type RouteConfig = {
  path: string;
  element: ReactNode;
  allowedRoles?: Role[];
};

export const protectedRoutes: RouteConfig[] = [
  {
    path: "/dashboard",
    element: <DashboardPage />,
  },
  {
    path: "/users",
    element: <UserFormPage />,
  },
  {
    path: "/users/new",
    element: <UserFormPage />,
    allowedRoles: ["admin", "editor"],
  },
  {
    path: "/users/:id",
    element: <UserDetailPage />,
  },
  {
    path: "/settings",
    element: <SettingsPage />,
    allowedRoles: ["admin"],
  },
];
