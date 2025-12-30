import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginForm from "./components/LoginForm";
import SignUpForm from "./components/SignUpForm";
import Dashboard from "./components/UsersList/Dashboard";

export default function App() {
  // get users from localStorage
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("users");
    return savedUsers ? JSON.parse(savedUsers) : [];
  });

  // Restore authentication state from localStorage on initial render
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem("isAuth") === "true";
  });

  // Persist users data on state updates
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  // Persist users data whenever users state changes
  useEffect(() => {
    localStorage.setItem("isAuth", isAuthenticated);
  }, [isAuthenticated]);

  // Add new user to users list
  const addUser = (newUser) => {
    setUsers((prev) => [...prev, { ...newUser, id: prev.length + 1 }]);
  };

  // Remove a single user by id
  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  // Remove all users from state
  const deleteAllUsers = () => {
    setUsers([]);
  };

  // Clear auth state and log user out
  const logoutHandler = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("isAuth");
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Public route */}
        <Route
          path="/login"
          element={
            <LoginForm users={users} setIsAuthenticated={setIsAuthenticated} />
          }
        />

        {/* Public route (no auth required) */}
        <Route path="/signup" element={<SignUpForm addUser={addUser} />} />

        {/*Protected Route */}
        <Route
          path="/dashboard"
          element={
            isAuthenticated ? (
              <Dashboard
                users={users}
                onDelete={deleteUser}
                onDeleteAllUsers={deleteAllUsers}
                onLogout={logoutHandler}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
