// src/components/users/DashboardView.jsx
import UserList from "./UserList.jsx";
import { Link } from "react-router-dom";

/**
 * DashboardView component
 * - Container component for user dashboard
 * - Handles top actions: create, delete all, logout
 * - Renders UserList component to display all users
 */
export default function DashboardView({ users, onDelete, onDeleteAll, onLogout }) {
  return (
    <div className="container">
      {/* Top action bar */}
      <div className="d-flex gap-2 pt-2">
        {/* Navigate to create new user */}
        <Link to="/signup">Create new user</Link>

        {/* Delete all users */}
        <button onClick={onDeleteAll} className="btn btn-sm btn-danger">
          Delete all
        </button>

        {/* Logout current user */}
        <button onClick={onLogout} className="btn btn-sm btn-secondary">
          Logout
        </button>
      </div>

      {/* User list */}
      <UserList users={users} onDelete={onDelete} />
    </div>
  );
}
