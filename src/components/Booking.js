import React from 'react';
import "../css/bootstrap.min.css";
import "../css/style.css";


const Booking = () => {

  return (
    <div className="container-fluid py-5">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-6 team-item">
            <div className="row g-0 bg-light rounded overflow-hidden">
              <div className="col-12 col-sm-5 h-100">
              <img
                      className="img-fluid h-100"
                      src="img/team-1.jpg"
                      alt="Team"
                      style={{ objectFit: "cover" }}
                    />
              </div>
              <div className="col-12 col-sm-7 h-100 d-flex flex-column">
                <div className="mt-auto p-4">
                  <h3>Name</h3>
                  <h6 className="fw-normal fst-italic text-main mb-4">
                    Cardiology Specialist
                  </h6>
                  <p className="m-0">
              HBJEF
                  </p>
                </div>
                <div className="d-flex mt-auto border-top p-4">
                  <div className="col-12 text-center">
                    <button className="btn btn-primary py-3 px-5">
                      Appointment
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6 team-item">
            {/* Placeholder for booking slots */}
            <div className="row g-0 bg-light rounded overflow-hidden">
              {/* Booking slots content (to be replaced with actual data) */}
              <p>Booking slots content here...</p>
            </div>
          </div>
          <div className="col-12 text-center">
            <button className="btn btn-primary py-3 px-5">Load More</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
