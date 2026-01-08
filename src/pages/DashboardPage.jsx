// src/pages/DashboardPage.jsx
import { useNavigate } from "react-router-dom";
import DashboardView from "../components/users/DashboardView.jsx";

/**
 * DashboardPage
 * - Container component for the dashboard
 * - Handles logout and passes user management functions to DashboardView
 * - Keeps routing logic separate from presentational components
 */
export default function DashboardPage({ users, deleteUser, deleteAllUsers, logout }) {
  const navigate = useNavigate();

  // Handler for logging out
  const logoutHandler = () => {
    logout();            // Update auth state via hook
    navigate("/login");  // Redirect user to login page
  };

  return (
    <DashboardView
      users={users}
      onDelete={deleteUser}
      onDeleteAll={deleteAllUsers}
      onLogout={logoutHandler}
    />
  );
}
