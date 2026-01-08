// src/components/users/UserList.jsx
import UserItem from "./UserItem.jsx";

/**
 * UserList component
 * - Presentational component to render a list of users
 * - Displays "No users found" if the list is empty
 * - Maps over users array and renders UserItem for each user
 */
export default function UserList({ users, onDelete }) {
  // Show message when there are no users
  if (users.length === 0) return <p>No users found.</p>;

  return (
    <>
      {users.map(user => (
        // Render UserItem for each user
        <UserItem key={user.id} user={user} onDelete={onDelete} />
      ))}
    </>
  );
}
