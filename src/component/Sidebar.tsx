import { NavLink } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import type { Role } from "../context/AuthContext";

interface SidebarItem {
  label: string;
  path: string;
  roles?: Role[];
}

const sidebarItems: SidebarItem[] = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Users", path: "/users" },
  { label: "User Form", path: "/users/new", roles: ["editor"] },
  { label: "Settings", path: "/settings", roles: ["admin"] },
];

const Sidebar = () => {
  const { user, logout } = useAuth();

  const visibleItems = sidebarItems.filter(
    (item) => !item.roles || (user && item.roles.includes(user.role)),
  );
  return (
    <aside className="flex h-screen w-64 flex-col bg-gray-900 text-white">
      {/* Header */}
      <div className="border-b border-gray-700 px-6 py-5">
        <h2 className="text-lg font-bold">My App</h2>
        {user && (
          <p className="mt-1 text-xs text-gray-400">
            {user.name}
            <span className="rounded bg-gray-700 px-1.5 py-0.5 text-xs uppercase">
              {user.role}
            </span>
          </p>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {visibleItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block rounded px-4 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="border-t border-gray-700 px-3 py-4">
        <button
          onClick={logout}
          className="w-full rounded px-4 py-2.5 text-left text-sm font-medium text-gray-300 transition-colors hover:bg-red-600 hover:text-white"
        >
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
