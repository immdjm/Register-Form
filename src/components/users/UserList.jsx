// src/components/users/UserList.jsx
import UserItem from "./UserItem.jsx";

export default function UserList({ users, onDelete }) {
  if (users.length === 0) return <p>No users found.</p>;

  return (
    <>
      {users.map(user => (
        <UserItem key={user.id} user={user} onDelete={onDelete} />
      ))}
    </>
  );
}
