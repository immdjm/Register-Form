// src/pages/DashboardPage.jsx
import { useNavigate } from "react-router-dom";
import DashboardView from "../components/users/DashboardView.jsx";

export default function DashboardPage({ users, deleteUser, deleteAllUsers, logout }) {
  const navigate = useNavigate();

  const logoutHandler = () => {
    logout();
    navigate("/login");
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
