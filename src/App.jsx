// src/App.jsx

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import { useUsers } from "./hooks/useUsers.js";
import { useAuth } from "./hooks/useAuth.js";

/**
 * Main App component
 * - Sets up the application's routing using react-router-dom
 * - Provides state and actions to pages via custom hooks
 * 
 * Patterns implemented:
 * - Container / Presentational separation via pages
 * - State management abstracted into hooks (useUsers, useAuth)
 * - Protected route for /dashboard
 */
export default function App() {
  // Destructure users state and actions from custom hook
  const { users, addUser, deleteUser, deleteAllUsers } = useUsers();

  // Destructure authentication state and actions from custom hook
  const { isAuthenticated, login, logout } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        {/* Public route for login */}
        <Route
          path="/login"
          element={
            <LoginPage 
              users={users}       // Pass the list of users for validation
              login={login}       // Pass login function to update auth state
            />
          }
        />

        {/* Public route for sign-up */}
        <Route
          path="/signup"
          element={
            <SignupPage 
              addUser={addUser}   // Pass addUser function to register new users
            />
          }
        />

        {/* Protected route for dashboard */}
        <Route
          path="/dashboard"
          element={
            isAuthenticated ? (
              <DashboardPage
                users={users}             // Users list to display
                deleteUser={deleteUser}   // Function to delete a single user
                deleteAllUsers={deleteAllUsers} // Function to clear all users
                logout={logout}           // Function to log out
              />
            ) : (
              <Navigate to="/login" replace /> // Redirect unauthenticated users
            )
          }
        />

        {/* Fallback route: redirect any unknown paths to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
