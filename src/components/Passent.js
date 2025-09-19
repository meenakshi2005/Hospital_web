import React from "react";
import "../css/bootstrap.min.css";
import "../css/style.css";

function Passent() {
  return (
    <div className="bg-light p-4">
      <div className="container bg-white rounded shadow p-4">
        <div className="d-flex align-items-center mb-4">
          <img
            className="rounded-circle me-3"
            src="img/team-1.jpg"
            alt="Team"
            width="96"
            height="96"
            style={{ objectFit: "cover" }}
          />
          <div>
            <h2 className="h5 mb-1">Dr. D Bhanu Prakash</h2>
            <p className="text-muted">GENERAL PRACTITIONER | 10 Yrs. Exp</p>
          </div>
        </div>
        <div className="mb-4">
          <h3 className="h6 mb-2">Appointment Details</h3>
          <p className="text-dark">Online Consultation</p>
          <p className="text-dark">Tomorrow, 01:03 PM</p>
        </div>
        <div className="mb-4">
          <h3 className="h6 mb-2">Select Member</h3>
          <p className="text-muted mb-2">
            Who is the patient? Make sure to add valid patient details, it will
            be reflected on Prescription and Invoice
          </p>
          <div className="d-flex align-items-center">
            <button className="btn btn-warning text-white me-3">
              Test, 21, Male
            </button>
            <button className="btn btn-secondary">+ ADD MEMBER</button>
          </div>
        </div>
        <div className="mb-4">
          <div className="bg-warning p-3 rounded d-flex justify-content-between align-items-center">
            <div>
              <p className="text-warning mb-1">
                You will SAVE ₹83.00 on this Consult
              </p>
              <p className="text-muted">
                Free Doctor on call + Upto 150 Cashback & more
              </p>
            </div>
            <button className="btn btn-warning text-white">
              ₹199 for 12 months
            </button>
          </div>
          <button className="mt-2 btn btn-link text-main">View Plans</button>
        </div>
        <div className="mb-4">
          <button className="btn btn-primary">Apply Coupon</button>
        </div>
        <div className="border-top pt-3">
          <h3 className="h6 mb-2">Total Charges</h3>
          <p className="text-dark">Consult Fee: ₹550</p>
        </div>
      </div>
    </div>
  );
}

export default Passent;
