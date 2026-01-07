// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import { useUsers } from "./hooks/useUsers.js";
import { useAuth } from "./hooks/useAuth.js";

export default function App() {
  const { users, addUser, deleteUser, deleteAllUsers } = useUsers();
  const { isAuthenticated, login, logout } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={<LoginPage users={users} login={login} />}
        />
        <Route
          path="/signup"
          element={<SignupPage addUser={addUser} />}
        />
        <Route
          path="/dashboard"
          element={
            isAuthenticated ? (
              <DashboardPage
                users={users}
                deleteUser={deleteUser}
                deleteAllUsers={deleteAllUsers}
                logout={logout}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
