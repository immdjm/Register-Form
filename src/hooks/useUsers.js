// src/hooks/useUsers.js
import { useState, useEffect } from "react";

export function useUsers() {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("users");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const addUser = (user) => setUsers(prev => [...prev, { ...user, id: prev.length + 1 }]);
  const deleteUser = (id) => setUsers(prev => prev.filter(u => u.id !== id));
  const deleteAllUsers = () => setUsers([]);

  return { users, addUser, deleteUser, deleteAllUsers };
}
