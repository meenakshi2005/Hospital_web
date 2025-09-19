import React, { useContext } from "react";
import "../css/bootstrap.min.css";
import "../css/style.css";
import Footer from "./Footer";
import { Link } from "react-router-dom";
import { ThemeContext } from "../ThemeContext";

function About() {
  const { theme } = useContext(ThemeContext);
  return (
    <>
      {/* About Start */}
      <div className="container-fluid py-5">
        <div className="container">
          <div className="row gx-5">
            <div
              className="col-lg-5 mb-5 mb-lg-0"
              style={{ minHeight: "500px" }}
            >
              <div className="position-relative h-100">
                <img
                  className="position-absolute w-100 h-100 rounded"
                  src="img/about.jpg"
                  alt="About"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
            <div className="col-lg-7">
              <div className="mb-4">
                <h5 className="d-inline-block text-main text-uppercase border-bottom border-5">
                  About Us
                </h5>
                <h1 className="display-4">
                  Best Medical Care For Yourself and Your Family
                </h1>
              </div>
              <p>
                Tempor erat elitr at rebum at at clita aliquyam consetetur. Diam
                dolor diam ipsum et, tempor voluptua sit consetetur sit.
                Aliquyam diam amet diam et eos sadipscing labore. Clita erat
                ipsum et lorem et sit, sed stet no labore lorem sit. Sanctus
                clita duo justo et tempor consetetur takimata eirmod, dolores
                takimata consetetur invidunt magna dolores aliquyam dolores
                dolore. Amet erat amet et magna
              </p>
              <div className="row g-3 pt-3">
                <div className="col-sm-3 col-6">
                  <div className="bg-light text-center rounded-circle py-4">
                    <i className="fa fa-3x fa-user-md text-main mb-3"></i>
                    <h6 className="mb-0">
                      Qualified
                      <small className="d-block text-main">Doctors</small>
                    </h6>
                  </div>
                </div>
                <div className="col-sm-3 col-6">
                  <div className="bg-light text-center rounded-circle py-4">
                    <i className="fa fa-3x fa-procedures text-main mb-3"></i>
                    <h6 className="mb-0">
                      Emergency
                      <small className="d-block text-main">Services</small>
                    </h6>
                  </div>
                </div>
                <div className="col-sm-3 col-6">
                  <div className="bg-light text-center rounded-circle py-4">
                    <i className="fa fa-3x fa-microscope text-main mb-3"></i>
                    <h6 className="mb-0">
                      Accurate
                      <small className="d-block text-main">Testing</small>
                    </h6>
                  </div>
                </div>
                <div className="col-sm-3 col-6">
                  <div className="bg-light text-center rounded-circle py-4">
                    <i className="fa fa-3x fa-ambulance text-main mb-3"></i>
                    <h6 className="mb-0">
                      Free<small className="d-block text-main">Ambulance</small>
                    </h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* About End */}

      {/* Search Start */}
      <div className="container-fluid bg-main my-5 py-5">
        <div className="container py-5">
          <div
            className="text-center mx-auto mb-5"
            style={{ maxWidth: "500px" }}
          >
            <h5 className="d-inline-block text-white text-uppercase border-bottom border-5">
              Find A Doctor
            </h5>
            <h1 className="display-4 mb-4">Find A Healthcare Professionals</h1>
            <h5 className="text-white fw-normal">
              Duo ipsum erat stet dolor sea ut nonumy tempor. Tempor duo lorem
              eos sit sed ipsum takimata ipsum sit est. Ipsum ea voluptua ipsum
              sit justo
            </h5>
          </div>
          <div className="mx-auto" style={{ width: "100%", maxWidth: "600px",borderColor:"#1D2A4D" }}>
            <div className="input-group"  >
              <select
                className="form-select border-primary w-25"
                style={{ height: "60px" }}
              >
                <option selected>Department</option>
                <option value="1">Department 1</option>
                <option value="2">Department 2</option>
                <option value="3">Department 3</option>
              </select>
              <input
                type="text"
                className="form-control border-primary w-50"
                placeholder="Keyword"
              />
              <button className="btn btn-dark border-0 w-25"style={{backgroundColor:"#1D2A4D"}}>Search</button>
            </div>
          </div>
        </div>
      </div>
      {/* Search End */}

      {/* Team Start */}
      <div className="container-fluid py-5">
        <div className="container">
          <div className="owl-carousel team-carousel position-relative">
            <div className="team-item">
              <div className="row  d-flex flex-wrap">
                <div className="col-12 col-md-2 col-lg-6">
                  <Link
                    className="p-3 text-decoration-none"
                    to="/doctorprofile"
                  >
                    <div className="team-item bg-light rounded overflow-hidden h-100">
                      <div className="row g-4">
                        <div className="col-12 col-sm-5">
                          <img
                            className="img-fluid h-100"
                            src="img/team-1.jpg"
                            alt="Doctor"
                            style={{
                              objectFit: "cover",
                              width: "100%",
                              height: "100%",
                            }}
                          />
                        </div>
                        <div className="col-12 col-sm-7 d-flex flex-column">
                          <div className="p-3">
                            <h6
                              style={{
                                color: theme.primary,
                              }}
                            >
                              Dr.Vinod
                            </h6>
                            <h6
                              className="fw-normal"
                              style={{
                                color: theme.primary,
                              }}
                            >
                              mndcm
                            </h6>
                            <h6
                              className="fw-normal"
                              style={{
                                color: theme.primary,
                              }}
                            >
                              years
                            </h6>
                            <h6
                              className="fw-normal"
                              style={{
                                color: theme.primary,
                              }}
                            >
                              ndxnk 28
                            </h6>
                            <p
                              className="m-0"
                              style={{
                                color: theme.primary,
                              }}
                            >
                              kwexx
                            </p>
                          </div>
                          <div className="d-flex mt-2 border-top">
                            <div className="col-12 text-end px-4">
                              <Link
                                to="/doctorprofile"
                                className="btn rounded-pill m-1"
                                style={{
                                  backgroundColor: theme.primary,
                                  borderColor: theme.primary,
                                  color: theme.buttonText,
                                }}
                              >
                                Appointment
                                <i className="fa-solid fa-arrow-right ms-2"></i>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
                <div className="col-12 col-md-6 col-lg-6">
                  <Link
                    className="p-3 text-decoration-none"
                    to="/doctorprofile"
                  >
                    <div className="team-item bg-light rounded overflow-hidden h-100">
                      <div className="row g-4">
                        <div className="col-12 col-sm-5">
                          <img
                            className="img-fluid h-100"
                            src="img/team-1.jpg"
                            alt="Doctor"
                            style={{
                              objectFit: "cover",
                              width: "100%",
                              height: "100%",
                            }}
                          />
                        </div>
                        <div className="col-12 col-sm-7 d-flex flex-column">
                        <div className="p-3">
                            <h6
                              style={{
                                color: theme.primary,
                              }}
                            >
                              Dr.Vinod
                            </h6>
                            <h6
                              className="fw-normal"
                              style={{
                                color: theme.primary,
                              }}
                            >
                              mndcm
                            </h6>
                            <h6
                              className="fw-normal"
                              style={{
                                color: theme.primary,
                              }}
                            >
                              years
                            </h6>
                            <h6
                              className="fw-normal"
                              style={{
                                color: theme.primary,
                              }}
                            >
                              ndxnk 28
                            </h6>
                            <p
                              className="m-0"
                              style={{
                                color: theme.primary,
                              }}
                            >
                              kwexx
                            </p>
                          </div>
                          <div className="d-flex mt-2 border-top">
                            <div className="col-12 text-end px-4">
                              <Link
                                to="/doctorprofile"
                                className="btn rounded-pill m-1"
                                style={{
                                  backgroundColor: theme.primary,
                                  borderColor: theme.primary,
                                  color: theme.buttonText,
                                }}
                              >
                                Appointment
                                <i className="fa-solid fa-arrow-right ms-2"></i>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Team End */}
      <Footer />
    </>
  );
}

export default About;
