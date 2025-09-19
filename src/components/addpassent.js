import React, { useContext } from 'react';
import "../css/bootstrap.min.css";
import "../css/style.css";
import { ThemeContext } from "../ThemeContext";

function AddPatient() {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-4">
          <div className="consult-card text-center">
          <img
            className="rounded-circle me-3"
            src="img/team-1.jpg"
            alt="Team"
            width="120"
            height="120"
            style={{ objectFit: "cover" }}
          />
            <h4 className="mt-3">Vikas Dubey</h4>
            <p>GENERAL PRACTITIONER | 10 Yrs. Exp</p>
            <hr />
            <h5>Appointment Details</h5>
            <p>Online Consultation</p>
            <p><strong>Tomorrow, 01:03 PM</strong></p>
            <hr />
          </div>
        </div>
        <div className="col-md-8">
          <div className="consult-card">
            <h5>SELECT MEMBER</h5>
            {/* <p>Who is the patient?</p> */}
            <h6 className="fw-normal text-main ">Who is the patient?</h6>
            <p className="m-0"> Make sure to add valid patient details, it will be reflected on Prescription and Invoice</p>
            <br />
            <div className="d-flex align-items-center">
              <div className="mr-2">
              <button className="btn btn-primary text-white me-3 p-2" style={{
                                  backgroundColor: theme.primary,
                                  borderColor: theme.primary,
                                  color: theme.buttonText,
                                }} >
              Test<br/> 21, Male
            </button>
                {/* <span className="circle-badge">Test</span> 21, MALE */}
              </div>
              <button className="btn btn-link" style={{color:"#13C5DD"}}>+ ADD MEMBER</button>
            </div>
            <hr />
            <div className="alert alert-warning d-flex justify-content-between align-items-center">
              <div>
                <strong>You will SAVE ₹83.00 on this Consult</strong><br />
                Free Doctor on call + Upto 150 Cashback & more
              </div>
              <br/>
              <button className="btn btn-primary" style={{
                                  backgroundColor: theme.primary,
                                  borderColor: theme.primary,
                                  color: theme.buttonText,
                                }} >₹199 for 12 months +</button>
              <button className="btn btn-primary"
               style={{
                backgroundColor: theme.primary,
                borderColor: theme.primary,
                color: theme.buttonText,
              }} >View Plans  <i className="fa-solid fa-arrow-right" style={{textAlign:"end"}}></i></button>
           
              </div>
              
           
            <hr />
            {/* <h5>Appointment Details</h5>
            <p>Online Consultation</p>
            <p><strong>Tomorrow, 01:03 PM</strong></p>
            <hr /> */}
            <button className="btn btn-link "style={{color:"#13C5DD"}}>Apply Coupon  <i className="fa-solid fa-arrow-right" style={{textAlign:"end"}}></i></button>
            <hr />
            <h5>Total Charges</h5>
            <p><strong>Consult Fee</strong> ₹550</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddPatient;
