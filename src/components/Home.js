import React from 'react';
import "../css/bootstrap.min.css";
import "../css/style.css";
import Medical from './Medical';
import Excellent from './Excellent';
// import Appointment from './Appointment';
// import Dprofile from './Dprofile'
import Footer from './Footer'
import { Link } from 'react-router-dom';

function Home() {
  return (
    // Hero Start
    <div>
    <div className="container-fluid bg-main py-5 mb-5 hero-header"   style={{ 
       backgroundImage: "url('./img/hero.jpg')", 
       backgroundPosition: "top right", 
       backgroundRepeat: "no-repeat", 
       backgroundSize: "cover" 
     }}>

        <div className="container py-5">
            <div className="row justify-content-start">
                <div className="col-lg-8 text-center text-lg-start">
                    <h5 className="d-inline-block text-main text-uppercase border-bottom border-5" style={{ borderColor: 'rgba(256, 256, 256, .3) !important' }}>
                        Welcome To Medinova
                    </h5>
                    <h1 className="display-1 text-white mb-md-4">Best Healthcare Solution In Your City</h1>
                    <div className="pt-2">
                        <Link to="/Dprofile" className="btn btn-light rounded-pill py-md-3 px-md-5 mx-2">Find Doctor</Link>
                        <Link to="/appointment" className="btn btn-outline-light rounded-pill py-md-3 px-md-5 mx-2">Appointment</Link>
                    </div>
                </div>
            </div>
        </div>
        </div>
        <Medical />
        <Excellent />
        {/* <Appointment /> */}
        {/* <Dprofile /> */}
        <Footer />
    </div>
  
    // Hero End
  );
}

export default Home;
