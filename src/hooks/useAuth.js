// src/hooks/useAuth.js
import { useState, useEffect } from "react";

/**
 * useAuth custom hook
 * - Manages authentication state
 * - Persists auth state in localStorage
 * - Provides login and logout functions
 */
export function useAuth() {
  // Initialize auth state from localStorage
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem("isAuth") === "true"
  );

  // Persist auth state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("isAuth", isAuthenticated);
  }, [isAuthenticated]);

  // Function to log in
  const login = () => setIsAuthenticated(true);

  // Function to log out and clear localStorage
  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("isAuth");
  };

  return { isAuthenticated, login, logout };
}
