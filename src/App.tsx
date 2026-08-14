import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import Layout from "./component/Layout";
import ProtectedRoute from "./component/ProtectedRoute";

import { protectedRoutes } from "./route";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected */}
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            {protectedRoutes.map((route) => {
              if (route.allowedRoles) {
                return (
                  <Route
                    key={route.path}
                    element={
                      <ProtectedRoute allowedRoles={route.allowedRoles} />
                    }
                  >
                    <Route path={route.path} element={route.element} />
                  </Route>
                );
              }

              return (
                <Route
                  key={route.path}
                  path={route.path}
                  element={route.element}
                />
              );
            })}
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
