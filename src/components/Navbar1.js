import React, { useContext, useState } from "react";
import "../css/bootstrap.min.css";
import { NavDropdown } from "react-bootstrap";
import "../css/style.css";
import { Link } from "react-router-dom";
import Example from "./HomeLogin";
import { ThemeContext } from "../ThemeContext";

function Navbar1() {
  const { theme } = useContext(ThemeContext);
  const [open, setOpen] = useState(false);
  return (
    <div className="container-fluid py-2 border-bottom d-none d-lg-block">
      {open && <Example handleClose={() => setOpen(!open)} isOpen={open} />}
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 text-center text-lg-start mb-2 mb-lg-0">
            <div className="d-flex justify-content-center justify-content-lg-start align-items-center">
              <a className="text-decoration-none text-body pe-3" href="#">
                <i className="bi bi-telephone me-2"></i>+012 345 6789
              </a>
              <span className="text-body d-none d-md-inline">|</span>
              <a className="text-decoration-none text-body px-3" href="#">
                <i className="bi bi-envelope me-2"></i>info@example.com
              </a>
            </div>
          </div>
          <div className="col-lg-6 text-center text-lg-end">
            <div className="d-flex justify-content-center justify-content-lg-end align-items-center ">
              <NavDropdown
                title={
                  <img
                    alt="User Avatar"
                    src="img/testimonial-3.jpg"
                    className="rounded-circle"
                    height="30"
                  />
                }
                id="basic-nav-dropdown"
                align="end"
              >
                <NavDropdown.Item href="#">Your Profile</NavDropdown.Item>
                <NavDropdown.Item href="#">Settings</NavDropdown.Item>
                <NavDropdown.Item href="#">Sign out</NavDropdown.Item>
              </NavDropdown>
              <Link
                onClick={() => setOpen(true)}
                className="btn btn-primary px-4 ms-2"
                style={{
                  backgroundColor: theme.primary,
                  borderColor: theme.primary,
                  color: theme.buttonText,
              }}
              >
                Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar1;