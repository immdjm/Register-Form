// src/pages/SignupPage.jsx
import SignUpForm from "../components/auth/SignUpForm.jsx";

/**
 * SignupPage
 * - Container page for the signup form
 * - Passes addUser function down to SignUpForm component
 * - Keeps page-level logic separate from presentational components
 */
export default function SignupPage({ addUser }) {
  // Simply render the SignUpForm with the addUser prop
  return <SignUpForm addUser={addUser} />;
}
