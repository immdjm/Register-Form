// src/components/users/UserItem.jsx

/**
 * UserItem component
 * - Presentational component to display a single user
 * - Shows avatar placeholder, full name, and username
 * - Provides a Delete button to remove this user
 */
export default function UserItem({ user, onDelete }) {
  return (
    <div className="container border rounded p-2 my-2">
      <div className="d-flex justify-content-between align-items-center">
        {/* User info section: avatar + details */}
        <div className="d-flex gap-3 align-items-center">
          {/* Avatar placeholder */}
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

        {/* Delete user button */}
        <button
          onClick={() => onDelete(user.id)}
          className="btn btn-sm btn-danger"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
