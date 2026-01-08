// src/components/auth/LoginForm.jsx
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

// Login form component
export default function LoginForm({ users, login }) {
  // Local state for controlled inputs
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); // React Router navigation

  // Handle form submission
  const submitHandler = (e) => {
    e.preventDefault();

    // Find user with matching username and password
    const foundUser = users.find(
      (user) => user.username === username && user.password === password
    );

    if (foundUser) {
      login();                // Set authenticated state
      navigate("/dashboard"); // Redirect to dashboard
    } else {
      alert("Username or password is wrong"); // Simple error handling
    }
  };

  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <div className="position-relative start-50 top-50 translate-middle">
        <form
          onSubmit={submitHandler}
          className="m-auto border rounded d-flex flex-column justify-content-center align-items-center py-5"
          style={{ width: "350px" }}
        >
          {/* Form title */}
          <h3 className="text-center">Login</h3>

          {/* Username input */}
          <div className="form-floating">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="form-control form-control-sm my-1"
              placeholder="Username"
              style={{ width: "300px" }}
              id="username"
            />
            <label htmlFor="username">Username</label>
          </div>

          {/* Password input */}
          <div className="form-floating">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-control form-control-sm my-1"
              placeholder="Password"
              style={{ width: "300px" }}
              id="password"
            />
            <label htmlFor="password">Password</label>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className="form-control btn btn-primary btn-sm m-auto mt-4"
            style={{ width: "300px" }}
          >
            Login
          </button>
        </form>

        {/* Redirect to signup page */}
        <div
          style={{ width: "350px" }}
          className="border rounded m-auto d-flex justify-content-center align-items-center my-2 pt-3"
        >
          <p>
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-primary link-underline link-underline-opacity-0"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
