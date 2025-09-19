import React from 'react'
import "../css/bootstrap.min.css";
import "../css/style.css";


function Doctorform() {
    return (
        <div className="container-fluid py-5">
          <div className="container">
            <div className="row gx-5">
              <div className="col-lg-6">
                <div className="bg-light text-center rounded p-5">
                  <h1 className="mb-4">Doctor</h1>
                  <form>
                    <div className="row g-3">
                      <div className="col-12 col-sm-6">
                        <input type="text" className="form-control bg-white border-0" placeholder="First Name" style={{ height: '55px' }} />
                      </div>
                      <div className="col-12 col-sm-6">
                        <input type="text" className="form-control bg-white border-0" placeholder="Last Name" style={{ height: '55px' }} />
                      </div>
                      <div className="col-12 col-sm-6">
                        <input type="text" className="form-control bg-white border-0" placeholder="Date of Birth" style={{ height: '55px' }} />
                      </div>
                      <div className="col-12 col-sm-6">
                        <input type="text" className="form-control bg-white border-0" placeholder="Gender" style={{ height: '55px' }} 
                        />
                      </div>
                      <div className="col-12 col-sm-6">
                        <input type="Number" className="form-control bg-white border-0" placeholder="Contact Number" style={{ height: '55px' }} />
                      </div>
                      <div className="col-12 col-sm-6">
                        <input type="email" className="form-control bg-white border-0" placeholder="Your Email" style={{ height: '55px' }} />
                      </div>
                      
                      {/* <div className="col-12 col-sm-6">
                        <div className="date" id="date" data-target-input="nearest">
                          <input type="text" className="form-control bg-white border-0 datetimepicker-input" placeholder="Date" data-target="#date" data-toggle="datetimepicker" style={{ height: '55px' }} />
                        </div>
                      </div>
                      <div className="col-12 col-sm-6">
                        <div className="time" id="time" data-target-input="nearest">
                          <input type="text" className="form-control bg-white border-0 datetimepicker-input" placeholder="Time" data-target="#time" data-toggle="datetimepicker" style={{ height: '55px' }} />
                        </div>
                      </div> */}
                      <div className="col-12 col-sm-6">
                        <select className="form-select bg-white border-0" style={{ height: '55px' }}>
                          <option selected>City Id</option>
                          <option value="1"> 1</option>
                          <option value="2"> 2</option>
                          <option value="3"> 3</option>
                          <option value="4"> 4</option>
                          <option value="5"> 5</option>
                          <option value="6"> 6</option>
                        </select>
                      </div>
                      <div className="col-12 col-sm-6">
                        <select className="form-select bg-white border-0" style={{ height: '55px' }}>
                          <option selected>State Id</option>
                          <option value="1"> 1</option>
                          <option value="2"> 2</option>
                          <option value="3"> 3</option>
                          <option value="4"> 4</option>
                          <option value="5"> 5</option>
                          <option value="6"> 6</option>
                        </select>
                      </div>
                      <div className="col-12 col-sm-6">
                        <select className="form-select bg-white border-0" style={{ height: '55px' }}>
                          <option selected>Specialization</option>
                          <option value="1">Doctor 1</option>
                          <option value="2">Doctor 2</option>
                          <option value="3">Doctor 3</option>
                          <option value="4">Doctor 4</option>
                          <option value="5">Doctor 5</option>
                          <option value="6">Doctor 6</option>
                        </select>
                      </div>
                      <div className="col-12 col-sm-6">
                        <select className="form-select bg-white border-0" style={{ height: '55px' }}>
                          <option selected>experience</option>
                          <option value="1"> 1</option>
                          <option value="2"> 2</option>
                          <option value="3"> 3</option>
                          <option value="4"> 4</option>
                          <option value="5"> 5</option>
                          <option value="6"> 6</option>
                        </select>
                      </div>
                      <div className="col-12">
                        <button className="btn btn-primary w-100 py-3" type="submit">Add</button>
                      </div>
                    </div>
                  </form>
                
                </div>
                
              </div>
              <div className="col-lg-6 mb-5 mb-lg-0">
                <p className="mb-5">Eirmod sed tempor lorem ut dolores. Aliquyam sit sadipscing kasd ipsum. Dolor ea et dolore et at sea ea at dolor, justo ipsum duo rebum sea invidunt voluptua. Eos vero eos vero ea et dolore eirmod et. Dolores diam duo invidunt lorem. Elitr ut dolores magna sit. Sea dolore sanctus sed et. Takimata takimata sanctus sed.</p>
                <a className="btn btn-primary rounded-pill py-3 px-5 me-3" href="#">Find Doctor</a>
                <a className="btn btn-outline-primary rounded-pill py-3 px-5" href="#">Read More</a>
              </div>
            </div>
          </div>
          {/* <Footer /> */}
        </div>
      );
}

export default Doctorform
