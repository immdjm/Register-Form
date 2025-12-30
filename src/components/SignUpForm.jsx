import { useState } from "react";
import { Link } from "react-router-dom";

export default function SignUpForm({ addUser }) {
  // Controlled form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");

  // Handle form submission and create a new user
  const submitHandler = (e) => {
    e.preventDefault();

    // Optional validation (currently disabled)
    if (!email || !password || !fullName || !username) {
      alert("همه فیلدها الزامی است");
    }

    const newUser = {
      email,
      password,
      fullName,
      username,
    };

    // Lift new user data up to App component
    addUser(newUser);

    // Reset form fields after successful submission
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
                onChange={(e) => setEmail(e.target.value)}
                value={email}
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
                className="form-control my-1"
                id="floatingPassword"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ width: "300px" }}
              />
              <label htmlFor="floatingPassword">Password</label>
            </div>

            {/* Full name input */}
            <div className="form-floating">
              <input
                type="text"
                className="form-control my-1"
                id="floatingFullName"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                style={{ width: "300px" }}
              />
              <label htmlFor="floatingFullName">Full Name</label>
            </div>

            {/* Username input */}
            <div className="form-floating">
              <input
                type="text"
                className="form-control my-1"
                id="floatingUsername"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{ width: "300px" }}
              />
              <label htmlFor="floatingUsername">Username</label>
            </div>

            <button
              className="btn btn-primary btn-sm m-auto mt-4"
              style={{ width: "300px" }}
            >
              Sign up
            </button>
          </form>

          {/* Redirect to login */}
          <div
            style={{ width: "350px" }}
            className="border rounded m-auto d-flex justify-content-center align-items-center my-2 pt-3"
          >
            <p>
              have an account?{" "}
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
