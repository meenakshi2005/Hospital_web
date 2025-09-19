import axios from 'axios';

 export const login_Api = async (data) => {
  console.log("login data::", data);
  const request = {
    email: "minakshi@gmail.com",
    username: "minakshi",
    password: "minakshi",
  };

  try {
    const result = await axios.post(
      "https://hms2-g0vj.onrender.com/api/user/login",
      request
    );
    const token = result?.data?.token;
    if (token) {
      localStorage.setItem('token', token);
    }
    return result?.data;
  } catch (error) {
    console.error(error);
    return error;
  }
  
};


// export const login_Api = async (data) => {
//   console.log("login data::", data);
//   const request = {
//     email: "minakshi@gmail.com",
//     username: "minakshi",
//     password: "minakshi",
//   };

//   try {
//     const result = await axios.post(
//       "https://hms-qtdg.onrender.com/api/user/login",
//       request
//     );
//     // console.log(result)
//     return result?.data;
//   } catch (error) {
//     // console.log(result);
//     return error;
//   }
// };

export const Doctor_Profile = async () => {
  try {
    const result = await axios.get("https://hms2-g0vj.onrender.com/api/doctors");
    return result.data;
  } catch (error) {
    console.error(error);
    return error;
  }
};
