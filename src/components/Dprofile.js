import React from "react";
import "../css/bootstrap.min.css";
import "../css/style.css";

function Dprofile() {

  return (
    <>
      {/* Search Start */}
      <div className="container-fluid pt-5">
        <div className="container">
          <div
            className="text-center mx-auto mb-5"
            style={{ maxWidth: "500px" }}
          >
            <h5 className="d-inline-block text-main text-uppercase border-bottom border-5">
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
                {
                  [0,1,2,3].map((e)=>(
                    <option >  {e}</option>
                  ))
                }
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
      <div className="container-fluid py-5">
        <div className="container">
          <div className="row g-5">
            {[1, 2, 3, 4,5,6,7,8].map((item) => (
              <div className="col-lg-6 team-item" key={item}>
                <div className="row g-0 bg-light rounded overflow-hidden">
                  <div className="col-12 col-sm-5 h-100">
                    <img
                      className="img-fluid h-100"
                      src={`img/team-${(item % 3) + 1}.jpg`}
                      style={{ objectFit: "cover" }}
                      alt="Doctor"
                    />
                  </div>
                  <div className="col-10 col-sm-7 h-100 d-flex flex-column ">
                    <div className="mt-auto">
                      <h3>Doctor Name</h3>
                      <h6 className="fw-normal fst-italic text-main mb-4">
                        Cardiology Specialist
                      </h6>
                      <p className="m-0">
                        Dolor lorem eos dolor duo eirmod sea. Dolor sit magna
                        rebum clita rebum dolor
                      </p>
                    </div>
                    <div className="d-flex mt-auto  ">
                      <div className="col-12 text-center">
                        <button className="btn btn-primary px-2 px-4">
                          Appointment
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <div className="col-12 text-center">
              <button className="btn btn-primary py-3 px-5">Load More</button>
            </div>
          </div>
        </div>
      </div>
      {/* Search Result End */}
    </>
  );
}

export default Dprofile;



// import React, { useEffect, useState } from "react";
// // import { loginapis } from "./api/ocrdata";
// import { usertask_Status } from "./api/ocrdata";

// import {
//   CircularProgressbar,
//   CircularProgressbarWithChildren,
//   buildStyles,
// } from "react-circular-progressbar";
// import "react-circular-progressbar/dist/styles.css";
// import "./custom.css";
// import { Link, useLocation } from "react-router-dom";
// import report from "./report.json";
// function Home({}) {
//   const [data, setData] = useState([]);
//   useEffect(() => {
//     fetchusertask();
//   }, []);

//   async function fetchusertask() {
//     try {
//       const res = await usertask_Status();
//       console.log(res);
//       setData(res);
//     } catch (error) {
//       console.error("Error fetching student data:", error);
//     }
//   }

//   return (
//     <div className="p-4">
//       <section
//         aria-labelledby="summary-heading"
//         className="w-full flex-1 justify-between items-center xl:w-full mb-12 xl:mb-0 px-3 mx-auto mt-5"
//       >
//         <ul role="list" className="flex flex-wrap ">
//           {data?.map((e) => (
//             <Link
//               key={e.id}
//               className="p-3"
//               to={"/tabledash"}
//               state={{ data: e }}
//             >
//               <li className="card flex py-0 border rounded-md w-full sm:w-1/3 md:w-1/2 lg:w-80 mb-4">
//                 <div className="py-1" style={{ backgroundColor: "#0d98b0" }}>
//                   <img
//                     src="/train.png"
//                     alt="Moss green canvas compact backpack with double top zipper, zipper front pouch, and matching carry handle and backpack straps."
//                     className="imge w-18 h-15 px-5 py-9 object-cover bg-white-500"
//                   />
//                 </div>
//                 <div className="ml-2 mt-5 flex-1 flex justify-between">
//                   <div className="linep">
//                     <h4 className="card1 text-sm border-b-2 uppercase font-bold">
//                     <span>{e.taskid}</span>
//                     </h4>
//                     <p className="text-sm text-gray-500 font-semibold">
//                       User Id:
//                       <span className="text-sm text-gray-500">
//                         {e.registereduserid}
//                       </span>
//                     </p>
//                     <p className="text-sm text-gray-500 font-semibold">
//                       Total Wagons:
//                       <span className="text-sm text-gray-500">
//                         {e.total_count}
//                       </span>
//                     </p>
//                     <p className="text-sm text-gray-500 font-semibold">
//                       Date:{" "}
//                       <span className="text-sm text-gray-500">
//                         {e.upload_date.slice(0, 10)}
//                       </span>
//                     </p>
//                   </div>
//                 </div>
//                 <div className="flex justify-center items-center pr-4">
//                   <div style={{ width: 46, height: 46 }}>
//                     <CircularProgressbarWithChildren
//                       styles={buildStyles({
//                         pathColor: "#0d98b0 ", // Change this to your desired color
//                         trailColor: "#d6d6d6", // Optional: change the color of the trail (background)
//                       })}
//                       value={90}
//                     >
//                       <div
//                         style={{
//                           fontSize: 10,
//                           color: "grey",
//                           display: "flex",
//                           flexDirection: "column",
//                           justifyContent: "center",
//                           alignItems: "center",
//                         }}
//                       >
//                         <strong>90%</strong>
//                         <strong>OCR</strong>
//                       </div>
//                     </CircularProgressbarWithChildren>
//                   </div>
//                 </div>
//               </li>
//             </Link>
//           ))}
//         </ul>
//       </section>
//     </div>
//   );
// }

// export default Home;
