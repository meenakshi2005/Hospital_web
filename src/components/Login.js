import React, { useState } from "react";
import { login_Api } from "../Api/data";
import { useNavigate } from "react-router-dom";

function Login() {
  let navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const data = { email, password, username };
    const result = await login_Api(data);
    console.log("login response:", result);
    if (result.statuscode = 1) {
      window.alert("Login successful!");
      navigate("/docters");  
    } else {
      window.alert("Login failed. Please try again.");
    }
  };

  return (
    <div className="py-5">
      <div className="container d-flex bg-white p-4 rounded shadow-lg mx-auto" style={{ width: "30%" }}>
        <div className="w-100 p-4">
          <h2 className="text-center" style={{ color: "#13C5DD" }}>Welcome Back</h2>
          <form className="mt-3" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label" htmlFor="username">Username</label>
              <input
                id="username"
                type="username"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="form-control"
              />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="form-control"
              />
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="password">Password</label>
              <input
                placeholder="Enter password"
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="form-control"
              />
            </div>
            <div className="d-flex justify-content-between align-items-center mt-4">
              <a href="#" className="text-muted">Forgot Password?</a>
              <button
                type="submit"
                className="btn btn-primary"
                style={{ backgroundColor: "#13C5DD", borderColor: "#13C5DD" }}
              >
                Login
              </button>
            </div>
          </form>
          <p className="mt-3 text-center">
            New User?{" "}
            <a href="#" className="text-main" style={{ color: "#13C5DD" }}>
              Create Account
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
