// src/components/auth/LoginForm.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginForm({ users, login }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();

    // پیدا کردن کاربر
    const foundUser = users.find(
      (user) => user.username === username && user.password === password
    );

    if (foundUser) {
      login();                // <-- این جایگزین setIsAuthenticated شد
      navigate("/dashboard"); // هدایت به داشبورد
    } else {
      alert("Username or password is wrong");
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
          <h3 className="text-center">Login</h3>

          <div className="form-floating">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="form-control form-control-sm my-1"
              placeholder="Username"
              style={{ width: "300px" }}
            />
            <label>Username</label>
          </div>

          <div className="form-floating">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-control form-control-sm my-1"
              placeholder="Password"
              style={{ width: "300px" }}
            />
            <label>Password</label>
          </div>

          <button
            type="submit"
            className="form-control btn btn-primary btn-sm m-auto mt-4"
            style={{ width: "300px" }}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
