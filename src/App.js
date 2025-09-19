import React from "react";
import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar1 from "./components/Navbar1";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Login from "./components/Login";
import About from "./components/About";
import Service from "./components/Service";
import Contact from "./components/Contact";
import Medical from "./components/Medical";
import Excellent from "./components/Excellent";
import Appointment from "./components/Appointment";
import Department from "./components/Department";
import Footer from "./components/Footer";
import Dprofile from "./components/Dprofile";
import Booking from "./components/Booking";
import Doctorform from "./components/Doctorform";
import Docters from "./components/Docters.js";
import Passent from "./components/Passent.js";
import AddPatient from "./components/addpassent.js";
import HomeLogin from "./components/HomeLogin.js";
import Doctorprofile from "./components/Docterprofile.js";

function App() {
  return (
    <Router>
      <Navbar1/>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} /> 
        <Route path="/homelogin" element={<HomeLogin />} /> 
        <Route path="/login" element={<Login />} />
        <Route path="/About" element={<About />} /> 
        <Route path="/service" element={<Service />} /> 
        <Route path="/contact" element={<Contact />} /> 
        <Route path="/medical" element={<Medical />} /> 
        <Route path="/excellent" element={<Excellent />} /> 
        <Route path="/appointment" element={<Appointment />} /> 
        <Route path="/department" element={<Department />} /> 
        <Route path="/dprofile" element={<Dprofile />} /> 
        <Route path="/footer" element={<Footer />} /> 
        <Route path="/booking" element={<Booking />} /> 
        <Route path="/doctorform" element={<Doctorform />} /> 
        <Route path="/docters" element={<Docters />} /> 
        <Route path="/Passent" element={<Passent />} /> 
        <Route path="/addPatient" element={<AddPatient />} /> 
        <Route path="/doctorprofile" element={<Doctorprofile />} /> 
      </Routes>
    </Router>
  );
}
export default App;
