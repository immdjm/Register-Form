// src/hooks/useUsers.js
import { useState, useEffect } from "react";

/**
 * useUsers custom hook
 * - Manages users state
 * - Persists users to localStorage
 * - Provides functions to add, delete single, and delete all users
 */
export function useUsers() {
  // Initialize users state from localStorage
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("users");
    return saved ? JSON.parse(saved) : [];
  });

  // Persist users state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  // Add a new user with auto-incremented id
  const addUser = (user) => 
    setUsers(prev => [...prev, { ...user, id: prev.length + 1 }]);

  // Delete a single user by id
  const deleteUser = (id) => 
    setUsers(prev => prev.filter(u => u.id !== id));

  // Delete all users
  const deleteAllUsers = () => setUsers([]);

  return { users, addUser, deleteUser, deleteAllUsers };
}
