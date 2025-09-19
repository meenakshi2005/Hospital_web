import React, { useContext, useState } from "react";
import "../css/bootstrap.min.css";
import "../css/style.css";
import { ThemeContext } from "../ThemeContext";
import { redirect, useLocation, useNavigate } from "react-router-dom";

const Doctorprofile = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const { state } = useLocation();
  console.log(state, "meinasidfninefsn");

  const [showFullText, setShowFullText] = useState(false);
  const [showConsultDetails, setShowConsultDetails] = useState(false);
  const [showVisitDetails, setShowVisitDetails] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [timeSlots, setTimeSlots] = useState([]);

  const toggleText = () => setShowFullText((prev) => !prev);

  const toggleConsultDetails = () => {
    setShowConsultDetails((prev) => !prev);
    if (!showConsultDetails && showVisitDetails) {
      setShowVisitDetails(false);
    }
  };

  const toggleVisitDetails = () => {
    setShowVisitDetails((prev) => !prev);
    if (!showVisitDetails && showConsultDetails) {
      setShowConsultDetails(false);
    }
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    const availableSlots = getAvailableTimeSlots(date);
    setTimeSlots(availableSlots);
  };

  const getAvailableTimeSlots = (date) => {
    switch (date) {
      case 0: // Fri
        return [
          { time: "Morning", available: true, fee: 1000 },
          { time: "Afternoon", available: false, fee: 0 },
          { time: "Evening", available: true, fee: 1000 },
        ];
      case 1: // Sat
        return [
          { time: "Morning", available: false, fee: 0 },
          { time: "Afternoon", available: true, fee: 1000 },
          { time: "Evening", available: true, fee: 1000 },
        ];
      default:
        return [];
    }
  };

  const handleBooking = () => {
    const getToken= localStorage.getItem("token");
    if(getToken){
      navigate("/addPatient")
    }else{
      navigate("/login")
    }
  };

  return (
    <div className="container" style={{marginTop:"50px"}}>
      <div className="row">
        <div className="col-xl-8">
          <div className="section1">
            <div className="row">
              <div className="col-md-3">
                <img
                  className="img-fluid h-100"
                  src="img/team-1.jpg"
                  alt="Team"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="col-md-8">
                <h1>{state?.data.fullname}</h1>
                <h4>  {state?.data.specialization}</h4>
                <p>{state?.data.experience}</p>
                <p>
                  <i className="bx bxs-book" /> {state?.data.qualification}
                </p>
                <p>
                  <i className="bx bx-message-rounded-detail" /> English, Hindi,
                  Telugu, Bengali, Urdu
                </p>
                <div className="pankaj">
                  <p>
                    <i className="bx bxs-location-plus" /> Apollo Hospitals
                    Jubilee Hills
                    <br />
                    Road Number 72, Hyderabad, Film Nagar, Hyderabad, <br />
                    500033
                  </p>
                  <div className="er">
                    <a href="/#" style={{
                                  color:"#13C5DD"
                                }} >Get Directions</a>
                  </div>
                </div>
              </div>
              <div className="col-md-1">
                <div className="kl">
                  <i className="bx bx-share-alt" />
                </div>
              </div>
            </div>
          </div>

          <div className="c mt-5">
            <h1>{state?.data.fullname}</h1>
            <p>
            {state?.data.description}
              <br />
              Book a Digital Consult or Hospital Visit with Dr. Tripti Deb at
              Apollo now.
              <br />
              Dr. Deb has over 40 years of experience as a Cardiologist at
              Apollo Hospitals Jubilee Hills.
            </p>
          </div>
          <div className="sectionl">
            {showFullText ? (
              <>
                <p>
                  Dr. Tripti Deb is a renowned Cardiologist with over 40 years
                  of experience in Hyderabad, holding degrees such as MBBS, MD,
                  DM, FACC, and FESC. She is a member of various prestigious
                  organisations, including the Association of Physicians of
                  India, the Pediatric Cardiology Association of India, the
                  Society for Cardiovascular Angiography and Intervention (USA),
                  and the Indian Medical Association. Dr. Deb is known for
                  treating conditions like cardiac arrhythmias (irregular
                  heartbeats), dilated cardiomyopathy, orthostatic hypotension,
                  and restrictive cardiomyopathy. She manages complex cases
                  requiring heart transplantation and performs various
                  procedures including electrocardiograms (ECGs), angioplasty,
                  cardiac catheterisation, installing pacemakers, and heart
                  transplants. Her consultation fees start from ₹1000. Discounts
                  may be applicable.
                </p>
                <button onClick={toggleText} className="btn btn-primary"
                 style={{
                  backgroundColor: theme.primary,
                  borderColor: theme.primary,
                  color: theme.buttonText,
                }} >
                  Read Less
                </button>
              </>
            ) : (
              <>
                <button onClick={toggleText} className="btn btn-primary"
                 style={{
                  backgroundColor: theme.primary,
                  borderColor: theme.primary,
                  color: theme.buttonText,
                }} >
                  Read More
                </button>
              </>
            )}
          </div>
        </div>

        <div className="col-xl-4">
          <div className="section2">
            <p onClick={toggleConsultDetails} className="clickable-header">
              Digital Consult
            </p>
            {showConsultDetails && (
              <div className="details-container">
                <h6>Digital Consult</h6>
                <p>Available</p>
              </div>
            )}
          </div>

          <h6 onClick={toggleVisitDetails} className="clickable-header">
            Hospital Visit
          </h6>
          {showVisitDetails && (
            <div className="visit-details">
              <h6>Hospital Visit</h6>
              <p>Available</p> <span>₹1000</span>
              <div className="dates-container">
                {["Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"].map(
                  (day, index) => (
                    <button
                      key={index}
                      className={`date-button ${
                        selectedDate === index ? "selected" : ""
                      }`}
                      onClick={() => handleDateSelect(index)}
                    >
                      <span className="day">{day}</span>
                      <span className="date">{index + 1}</span>
                    </button>
                  )
                )}
              </div>
              <div className="time-slots">
                {selectedDate !== null &&
                  timeSlots.map((slot, index) => (
                    <div
                      key={index}
                      className={`time-slot ${
                        slot.available ? "available" : "unavailable"
                      }`}
                    >
                      <p>{slot.time}</p>
                      <p>{slot.available ? `₹${slot.fee}` : "Not Available"}</p>
                    </div>
                  ))}
              </div>
            </div>
          )}

          <div className="contact-details">
            <p>Call 04048215522</p>
          </div>
          <div className="booking-button">
            <button onClick={handleBooking} className="btn btn-primary"  style={{
                                  backgroundColor: theme.primary,
                                  borderColor: theme.primary,
                                  color: theme.buttonText,
                                }} 
                          >
              Continue Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Doctorprofile;
