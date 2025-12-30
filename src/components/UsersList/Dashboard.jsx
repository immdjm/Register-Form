import { Link, useNavigate } from "react-router-dom";

export default function Dashboard({
  users,
  onDelete,
  onDeleteAllUsers,
  onLogout,
}) {
  // Hook for programmatic navigation
  const navigate = useNavigate();

  // Handle user logout
  const logout = () => {
    // Clear authentication state (handled in parent)
    onLogout();

    // Redirect user to login page
    navigate("/login");
  };

  return (
    <>
      {/* Top action bar */}
      <div className="container d-flex gap-2 pt-2">
        {/* Navigate to signup page to create a new user */}
        <Link to="/signup">create new user</Link>

        {/* Remove all users from the list */}
        <button onClick={onDeleteAllUsers} className="btn btn-sm btn-danger">
          Delete all
        </button>

        {/* Logout current user */}
        <button onClick={logout} className="btn btn-sm btn-secondary">
          Logout
        </button>
      </div>

      {/* Users list */}
      {users.map((user) => (
        <div key={user.id} className="container border rounded p-2 my-2">
          <div className="d-flex justify-content-between align-items-center">
            {/* User info section */}
            <div className="d-flex justify-content-center align-items-center gap-3">
              {/* User avatar placeholder */}
              <div
                className="bg-secondary rounded-circle"
                style={{ width: "50px", height: "50px" }}
              ></div>

              {/* User details */}
              <div>
                <h5 className="fw-bold">{user.fullName}</h5>
                <h6 className="text-secondary">{user.username}</h6>
              </div>
            </div>

            {/* Delete single user */}
            <button
              onClick={() => onDelete(user.id)}
              className="btn btn-sm btn-danger"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </>
  );
}
