'use client'

import { useState } from 'react'
import { Modal, Button } from 'react-bootstrap'
import { login_Api } from "../Api/data";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "../css/bootstrap.min.css";
import "../css/style.css";


export default function Example({isOpen,handleClose}) {
  const [show, setShow] = useState(isOpen)

  
  let navigate =useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");

const handleSubmit = async(event) => {
  event.preventDefault();
  const data={
    email,password,username
  }
  const result=await login_Api (data);
  console.log("login response:",result);

  if (result.statuscode = 1) {
    
    window.alert("Login successful!");
    handleClose()
    navigate("/docters");  
  } else {
    window.alert("Login failed. Please try again.");
  }
};

  return (
    <>
      <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
        <Modal.Header closeButton>
          <Modal.Title>Welcome Back</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {/* Your content */}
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
              style={{ backgroundColor: "#13C5DD", borderColor: "#13C5DD",marginRight:"20px"}}
            >
              Login
            </button>
          </div>
          </form>
        </Modal.Body>
        <Modal.Footer>
        {/* <Button variant="secondary" onClick={handleClose}>
            Close
          </Button> */}
        </Modal.Footer>
      </Modal>
    </>
  )
}
