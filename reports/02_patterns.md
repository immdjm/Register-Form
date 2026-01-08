# Weekly Progress Report — Week 2

## Overview
This week focused on refactoring the previous project to implement component design patterns and avoid spaghetti components.

## What I Learned
- Container / Presentational pattern
- Controlled vs uncontrolled inputs
- Composition over prop drilling
- Creating custom hooks (`useUsers` and `useAuth`)
- Page layer for routing and data passing
- Modular and maintainable React code structure

## Challenges
- Splitting large components while preserving functionality
- Moving state logic into hooks without breaking the UI
- Managing authentication state across pages

## Technical Decisions and Reasons
- Introduced `useUsers` and `useAuth` hooks to separate logic from UI
- Created `UserList` (container) and `UserItem` (presentational) to prevent spaghetti components
- Pages layer (`LoginPage`, `SignupPage`, `DashboardPage`) manages routing and data passing
- Controlled inputs for forms to improve state management and validation
- Avoided prop drilling by using hooks and container components

## Example Code

### useUsers.js
```javascript
import { useState, useEffect } from "react";

export default function useUsers() {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("users");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const addUser = (user) => setUsers((prev) => [...prev, user]);
  const deleteUser = (id) => setUsers((prev) => prev.filter(u => u.id !== id));
  const deleteAllUsers = () => setUsers([]);

  return { users, addUser, deleteUser, deleteAllUsers };
}
