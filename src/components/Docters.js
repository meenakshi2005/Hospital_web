import React, { useContext, useEffect, useState } from "react";
import "../css/bootstrap.min.css";
import "../css/style.css";
import { Doctor_Profile } from "../Api/data";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { Link } from "react-router-dom";
import { ThemeContext } from "../ThemeContext";

function Docters() {
  const [data, setData] = useState([]);
  const { theme } = useContext(ThemeContext);

  useEffect(() => {
    fetchuserid();
  }, []);

  async function fetchuserid() {
    try {
      const res = await Doctor_Profile();
      console.log(res?.data, "data response");
      setData(res?.data);
    } catch (error) {
      console.error("Error fetching Doctor data:", error);
    }
  }

  return (
    <>
      {/* Search Start */}
      <div className="container-fluid py-5">
        <div className="container">
          <div
            className="text-center mx-auto mb-5"
            style={{ maxWidth: "500px" }}
          >
            <h5 className="d-inline-block text-primary text-uppercase border-bottom border-5">
              Find A Doctor
            </h5>
            <h1 className="display-4 mb-4">Find A Healthcare Professional</h1>
            <h5 className="fw-normal">
              Duo ipsum erat stet dolor sea ut nonumy tempor. Tempor duo lorem
              eos sit sed ipsum takimata ipsum sit est. Ipsum ea voluptua ipsum
              sit justo
            </h5>
          </div>
          <div className="mx-auto" style={{ width: "100%", maxWidth: "600px" }}>
            <div className="input-group">
              <select
                className="form-select border-primary w-25"
                style={{ height: "60px" }}
              >
                <option selected>Department</option>
                {[0, 1, 2, 3].map((e) => (
                  <option key={e}>{e}</option>
                ))}
              </select>
              <input
                type="text"
                className="form-control border-primary w-50"
                placeholder="Keyword"
              />
              <button className="btn btn-dark border-0 w-25">Search</button>
            </div>
          </div>
        </div>
      </div>
      {/* Search End */}

      {/* Search Result Start */}
      <div className="container-fluid">
        <div className="container">
          <div className="row g-4 d-flex flex-wrap">
            {data?.map((e, i) => (
              <div className="col-12 col-md-6 col-lg-6" key={i}>
                <div className="p-3" to="/doctorprofile" state={{ data: e }}>
                  <div className="team-item bg-light rounded">
                    <div className="row g-0 m-4">
                      <div className="col-12 col-sm-5 ">
                        <img
                          className="img-fluid h-100"
                          src="img/team-1.jpg"
                          alt="Doctor"
                          style={{ objectFit: "cover" }}
                        />
                      </div>
                      <div className="col-12 col-sm-7 d-flex flex-column">
                        <div className=" p-8 m-2 mt-3">
                          <h6
                            className="fw-normal fw-bold"
                            style={{
                              color: "#13C5DD",
                              fontSize: 24,
                            }}
                          >
                            {e.fullname}
                          </h6>
                          <h6
                            className="fw-normal"
                            style={{
                              color: "#6C757D",
                            }}
                          >
                            {e.specialization}
                          </h6>
                          <h6
                            className="fw-normal"
                            style={{
                              color: "#6C757D",
                            }}
                          >
                            {e.qualification}
                          </h6>
                          <h6
                            className="fw-normal"
                            style={{
                              color: "#6C757D",
                            }}
                          >
                            {e.experience}
                          </h6>
                          <h6
                            className="fw-normal"
                            style={{
                              color: "#6C757D",
                            }}
                          >
                            {e.state}
                          </h6>
                          <h6
                            className="fw-normal"
                            style={{
                              color: "#6C757D",
                            }}
                          >
                            {e.gender}
                          </h6>

                          <p
                            className="m-0"
                            style={{
                              color: "#13C5DD",
                            }}
                          >
                            {" "}
                            <i className="fa fa-envelope text-main me-1"></i>
                            {e.email}
                          </p>
                        </div>
                        <div className="d-flex mt-2 border-top">
                          <div className="col-12 text-end px-4">
                            <Link
                              className="btn btn-primary rounded-pill m-1"
                              to="/doctorprofile"
                              state={{ data: e }}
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
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Search Result End */}
    </>
  );
}

export default Docters;
