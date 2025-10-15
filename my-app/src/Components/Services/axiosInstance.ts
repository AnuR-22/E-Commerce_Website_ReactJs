import axios from "axios";

const axiosInstance = axios.create({
  baseURL:import.meta.env.VITE_API_BASE_URL, 
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});


// Request Interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    console.log(" Request URL:", config.url);
    console.log(" Full Config:", config);
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error(" API Error:", error);
    return Promise.reject(error);
  }
);

export default axiosInstance;


// // Request Interceptor
// axiosInstance.interceptors.request.use(
//   (config) => {
//     const portalPath = window.location.pathname.split("/")?.[1];
//     let token;
//     if (portalPath === "candidate") {
//       token = Cookies.get("candidateToken");
//     } else if (portalPath === "expert") {
//       token = Cookies.get("expertToken");
//     }
//     if (token) {
//       if (config.headers) {
//         config.headers.Authorization = `Bearer ${token}`;
//       }
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // Response Interceptor
// axiosInstance.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       // Clear authentication tokens
//       Cookies.remove("candidateToken");
//       Cookies.remove("organisationToken");

//       // Redirect user to the correct login page
//       const currentPath = window.location.pathname;
//       if (currentPath.startsWith("/candidate")) {
//         window.location.href = "/candidate/sign-in";
//       } else if (currentPath.startsWith("/organisation")) {
//         window.location.href = "/organisation/sign-in";
//       } else {
//         window.location.href = "/"; // Default to home page if no match
//       }
//     }
//     return Promise.reject(error);
   //}
//  );
// export default axiosInstance;
