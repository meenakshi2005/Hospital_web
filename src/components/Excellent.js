import React, { useContext } from "react";
import "../css/bootstrap.min.css";
import "../css/style.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { Link } from "react-router-dom";
import { ThemeContext } from "../ThemeContext";

function Excellent() {
   const { theme } = useContext(ThemeContext);
  return (
    <div className="container-fluid py-5">
      <div className="container">
        {/* <div className="text-center mx-auto mb-5" style={{ maxWidth: '500px' }}>
                    <h5 className="d-inline-block text-main text-uppercase border-bottom border-5">Services</h5>
                    <h1 className="display-4">Excellent Medical Services</h1>
                </div> */}
        <div className="row g-5">
          <h4 className="mb-3 px-4">
            Select Speciality{" "}
            <hr style={{ color: "#13C5DD", height: "3px", width: "25%" }}></hr>
          </h4>
          <div className="col-lg-4 col-md-6  px-8 ">
            <div className="service-item bg-light rounded d-flex flex-column align-items-center justify-content-center text-center">
              <div className="service-icon mb-4">
                <i className="fa fa-2x fa-solid fa-heart-pulse text-white "></i>
              </div>
              <h4 className="mb-3">Cardiology</h4>
              <p className="m-0">
                For heart and blood pressure problems Chest pain, Heart Failure,
                Cholesterol
              </p>
              <Link
                className="btn btn-lg btn-primary rounded-pill"
                to="/docters"
                style={{
                  backgroundColor: theme.primary,
                  borderColor: theme.primary,
                  color: theme.buttonText,
                }}
              >
                <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="service-item bg-light rounded d-flex flex-column align-items-center justify-content-center text-center">
              <div className="service-icon mb-4">
                <i className="fa fa-2x fa-procedures text-white"></i>
                {/* <FontAwesomeIcon icon="fa-light fa-user-hair" /> */}
              </div>
              <h4 className="mb-3">Dermatology</h4>
              <p className="m-0">
                Specialists for skin and hair treatments Rashes, Pimples, Acne,
                Hairfall, Dandruff
              </p>
              <Link
                className="btn btn-lg btn-primary rounded-pill"
                to="/docters"
                style={{
                  backgroundColor: theme.primary,
                  borderColor: theme.primary,
                  color: theme.buttonText,
                }}
              >
                <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="service-item bg-light rounded d-flex flex-column align-items-center justify-content-center text-center">
              <div className="service-icon mb-4">
                <i className="fa fa-2x fa-solid fa-user-tie text-white"></i>
                {/* <i class="fa-regular fa-user-tie"></i> */}
              </div>
              <h4 className="mb-3">ENT</h4>
              <p className="m-0">
                ENT specialists for Ear, Nose and Throat Earache, Bad breath,
                Swollen neck, Vertigo
              </p>
              <Link
                className="btn btn-lg btn-primary rounded-pill"
                to="/docters"
                style={{
                  backgroundColor: theme.primary,
                  borderColor: theme.primary,
                  color: theme.buttonText,
                }}
              >
                <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="service-item bg-light rounded d-flex flex-column align-items-center justify-content-center text-center">
              <div className="service-icon mb-4">
                {/* <i className="fa fa-2x fa-ambulance text-white"></i> */}
                <i className="fa fa-2x fa-user-md text-white"></i>
              </div>
              <h4 className="mb-3">General Physician/ Internal Medicine</h4>
              <p className="m-0">
                Managing acute medical conditions Typhoid, Abdominal Pain,
                Migraine, Infections
              </p>
              <Link
                className="btn btn-lg btn-primary rounded-pill"
                to="/docters"
                style={{
                  backgroundColor: theme.primary,
                  borderColor: theme.primary,
                  color: theme.buttonText,
                }}
              >
                <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="service-item bg-light rounded d-flex flex-column align-items-center justify-content-center text-center">
              <div className="service-icon mb-4">
                <i className="fa fa-2x fa-solid fa-brain text-white"></i>
                {/* <i class="fa-solid fa-brain"></i> */}
              </div>
              <h4 className="mb-3">Neurology</h4>
              <p className="m-0">
                Managing issues of the nervous system, brain Stroke, Dementia,
                Epilepsy, Movement issues
              </p>
              <Link
                className="btn btn-lg btn-primary rounded-pill"
                to="/docters"
                style={{
                  backgroundColor: theme.primary,
                  borderColor: theme.primary,
                  color: theme.buttonText,
                }}
              >
                <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>
          </div>
          <div className="col-lg-4 col-md-6">
            <div className="service-item bg-light rounded d-flex flex-column align-items-center justify-content-center text-center">
              <div className="service-icon mb-4">
                <i className="fa fa-2x fa-microscope text-white"></i>
              </div>
              <h4 className="mb-3">Orthopaedics</h4>
              <p className="m-0">
                Kasd dolor no lorem nonumy sit labore tempor at justo rebum
                rebum stet, justo elitr dolor amet sit
              </p>
              <Link
                className="btn btn-lg btn-primary rounded-pill"
                to="/docters"
                style={{
                  backgroundColor: theme.primary,
                  borderColor: theme.primary,
                  color: theme.buttonText,
                }}
              >
                <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Excellent;
