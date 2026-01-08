// src/pages/LoginPage.jsx
import LoginForm from "../components/auth/LoginForm.jsx";

/**
 * LoginPage
 * - Container page for the login form
 * - Passes users data and login function down to the LoginForm component
 * - Keeps page-level responsibilities separate from presentational logic
 */
export default function LoginPage({ users, login }) {
  // Simply render the LoginForm with props
  return <LoginForm users={users} login={login} />;
}
