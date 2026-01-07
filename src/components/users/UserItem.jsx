// src/components/users/UserItem.jsx
export default function UserItem({ user, onDelete }) {
  return (
    <div className="container border rounded p-2 my-2">
      <div className="d-flex justify-content-between align-items-center">
        <div className="d-flex gap-3 align-items-center">
          <div
            className="bg-secondary rounded-circle"
            style={{ width: "50px", height: "50px" }}
          ></div>
          <div>
            <h5 className="fw-bold">{user.fullName}</h5>
            <h6 className="text-secondary">{user.username}</h6>
          </div>
        </div>

        <button onClick={() => onDelete(user.id)} className="btn btn-sm btn-danger">
          Delete
        </button>
      </div>
    </div>
  );
}
