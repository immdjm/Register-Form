// src/components/users/DashboardView.jsx
import UserList from "./UserList.jsx";
import { Link } from "react-router-dom";

export default function DashboardView({ users, onDelete, onDeleteAll, onLogout }) {
  return (
    <div className="container">
      <div className="d-flex gap-2 pt-2">
        <Link to="/signup">Create new user</Link>
        <button onClick={onDeleteAll} className="btn btn-sm btn-danger">Delete all</button>
        <button onClick={onLogout} className="btn btn-sm btn-secondary">Logout</button>
      </div>

      <UserList users={users} onDelete={onDelete} />
    </div>
  );
}
