import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function LoginForm({ users, setIsAuthenticated }) {
  // Controlled form states
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Programmatic navigation after successful login
  const navigate = useNavigate();

  // Handle login form submission
  const submitHandler = (e) => {
    e.preventDefault();

    // Check if entered credentials match an existing user
    const foundUser = users.find(
      (user) => user.username === username && user.password === password
    );

    if (foundUser) {
      // Update authentication state in parent component
      setIsAuthenticated(true);

      // Redirect user to dashboard after successful login
      navigate("/dashboard");
    } else {
      // Invalid credentials
      alert("Username or password is wrong");
    }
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
            <h3 className="text-center">Login</h3>

            {/* Username input */}
            <div className="form-floating">
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                type="text"
                className="form-control form-control-sm my-1"
                id="floatingUsername"
                placeholder="Username"
                style={{ width: "300px" }}
              />
              <label htmlFor="floatingUsername">Username</label>
            </div>

            {/* Password input */}
            <div className="form-floating">
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                className="form-control form-control-sm my-1"
                id="floatingPassword"
                placeholder="Password"
                style={{ width: "300px" }}
              />
              <label htmlFor="floatingPassword">Password</label>
            </div>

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
    </>
  );
}
