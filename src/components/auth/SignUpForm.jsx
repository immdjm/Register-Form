// src/components/auth/SignUpForm.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

/**
 * SignUpForm component
 * - Controlled form for user registration
 * - Lifts new user data to parent via `addUser` prop
 * - Resets fields after successful submission
 */
export default function SignUpForm({ addUser }) {
  // Controlled input states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");

  /**
   * Handle form submission
   * - Validates that all fields are filled
   * - Constructs newUser object
   * - Calls addUser prop to lift state to parent
   * - Resets form fields
   */
  const submitHandler = (e) => {
    e.preventDefault();

    // Basic validation
    if (!email || !password || !fullName || !username) {
      alert("All fields are required"); // translated message
      return; // Stop submission if validation fails
    }

    // Create new user object
    const newUser = {
      email,
      password,
      fullName,
      username,
    };

    // Lift new user data to parent
    addUser(newUser);

    // Reset form fields
    setEmail("");
    setPassword("");
    setFullName("");
    setUsername("");
  };

  return (
    <>
      {/* Full viewport height container */}
      <div style={{ height: "100vh", width: "100%" }}>
        <div className="position-relative start-50 top-50 translate-middle">
          <form
            onSubmit={submitHandler}
            className="m-auto border rounded d-flex flex-column justify-content-center align-items-center py-5"
            style={{ width: "350px" }}
          >
            <h3 className="text-center">Sign-Up</h3>

            {/* Email input */}
            <div className="form-floating">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-control my-1"
                id="floatingEmail"
                placeholder="Email"
                style={{ width: "300px" }}
              />
              <label htmlFor="floatingEmail">Email</label>
            </div>

            {/* Password input */}
            <div className="form-floating">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-control my-1"
                id="floatingPassword"
                placeholder="Password"
                style={{ width: "300px" }}
              />
              <label htmlFor="floatingPassword">Password</label>
            </div>

            {/* Full name input */}
            <div className="form-floating">
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="form-control my-1"
                id="floatingFullName"
                placeholder="Full Name"
                style={{ width: "300px" }}
              />
              <label htmlFor="floatingFullName">Full Name</label>
            </div>

            {/* Username input */}
            <div className="form-floating">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="form-control my-1"
                id="floatingUsername"
                placeholder="Username"
                style={{ width: "300px" }}
              />
              <label htmlFor="floatingUsername">Username</label>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="btn btn-primary btn-sm m-auto mt-4"
              style={{ width: "300px" }}
            >
              Sign up
            </button>
          </form>

          {/* Redirect to login page */}
          <div
            style={{ width: "350px" }}
            className="border rounded m-auto d-flex justify-content-center align-items-center my-2 pt-3"
          >
            <p>
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-primary link-underline link-underline-opacity-0"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
