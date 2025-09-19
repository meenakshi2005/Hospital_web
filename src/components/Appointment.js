import React, { useContext, useEffect } from 'react';
import "../css/bootstrap.min.css";
import "../css/style.css";
import Footer from './Footer'
import { Link } from 'react-router-dom';
import { ThemeContext } from "../ThemeContext";


function Appointment() {
  const { theme } = useContext(ThemeContext);

  useEffect(()=>{
    window.scrollTo(0, 0);
  },[])
  return (
    <div className="container-fluid py-5">
      <div className="container">
        <div className="row gx-5">
          <div className="col-lg-6 mb-5 mb-lg-0">
            <div className="mb-4">
              <h5 className="d-inline-block text-main text-uppercase border-bottom border-5">Appointment</h5>
              <h1 className="display-4">Make An Appointment For Your Family</h1>
            </div>
            <p className="mb-5">Eirmod sed tempor lorem ut dolores. Aliquyam sit sadipscing kasd ipsum. Dolor ea et dolore et at sea ea at dolor, justo ipsum duo rebum sea invidunt voluptua. Eos vero eos vero ea et dolore eirmod et. Dolores diam duo invidunt lorem. Elitr ut dolores magna sit. Sea dolore sanctus sed et. Takimata takimata sanctus sed.</p>
            <a className="btn btn-primary rounded-pill py-3 px-5 me-3" href="#" style={{
                    backgroundColor: theme.primary,
                    borderColor: theme.primary,
                    color: theme.buttonText,
                  }}>Find Doctor</a>
            <a className="btn btn-outline-primary rounded-pill py-3 px-5" href="#" style={{color:"#13C5DD",borderColor:"#13C5DD"}}>Read More</a>
          </div>
          <div className="col-lg-6">
            <div className="bg-light text-center rounded p-5">
              <h1 className="mb-4" >Book An Appointment</h1>
              <form>
                <div className="row g-3">
                  <div className="col-12 col-sm-6">
                    <select className="form-select bg-white border-0" style={{ height: '55px' }}>
                      <option selected>Choose Department</option>
                      <option value="1">Department 1</option>
                      <option value="2">Department 2</option>
                      <option value="3">Department 3</option>
                      <option value="4">Department 4</option>
                      <option value="5">Department 5</option>
                      <option value="6">Department 6</option>
                    </select>
                  </div>
                  <div className="col-12 col-sm-6">
                    <select className="form-select bg-white border-0" style={{ height: '55px' }}>
                      <option selected>Select Doctor</option>
                      <option value="1">Doctor 1</option>
                      <option value="2">Doctor 2</option>
                      <option value="3">Doctor 3</option>
                      <option value="4">Doctor 4</option>
                      <option value="5">Doctor 5</option>
                      <option value="6">Doctor 6</option>
                    </select>
                  </div>
                  <div className="col-12 col-sm-6">
                    <input type="text" className="form-control bg-white border-0" placeholder="Your Name" style={{ height: '55px' }} />
                  </div>
                  <div className="col-12 col-sm-6">
                    <input type="email" className="form-control bg-white border-0" placeholder="Your Email" style={{ height: '55px' }} />
                  </div>
                  <div className="col-12 col-sm-6">
                    <div className="date" id="date" data-target-input="nearest">
                      <input type="text" className="form-control bg-white border-0 datetimepicker-input" placeholder="Date" data-target="#date" data-toggle="datetimepicker" style={{ height: '55px' }} />
                    </div>
                  </div>
                  <div className="col-12 col-sm-6">
                    <div className="time" id="time" data-target-input="nearest">
                      <input type="text" className="form-control bg-white border-0 datetimepicker-input" placeholder="Time" data-target="#time" data-toggle="datetimepicker" style={{ height: '55px' }} />
                    </div>
                  </div>
                  <div className="col-12">
                  <Link to="/homelogin" className="btn btn-primary rounded-pill py-3 px-5 me-3"
                   style={{
                    backgroundColor: theme.primary,
                    borderColor: theme.primary,
                    color: theme.buttonText,
                  }}>
                  Make An Appointment
                 </Link>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Appointment;
