// src/pages/LoginPage.jsx
import LoginForm from "../components/auth/LoginForm.jsx";

export default function LoginPage({ users, login }) {
  return <LoginForm users={users} login={login} />;
}
