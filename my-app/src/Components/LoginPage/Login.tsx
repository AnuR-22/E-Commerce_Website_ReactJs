// import React, { useState } from "react";
// import {
//   Box,
//   Button,
//   TextField,
//   Typography,

// } from "@mui/material";

// import { useNavigate } from "react-router-dom";
// import { AuthLogin } from "../Services/methods";

// const Login: React.FC = () => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState<string | null>(null);
//   const navigate = useNavigate();

//   const handleLogin = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       const res = await AuthLogin({ username, password });

//       localStorage.setItem("token", res.accessToken);
//       localStorage.setItem("user", JSON.stringify(res));

//       alert("Login successful!");
//       navigate("/home");
//     } catch (err) {
//       setError("Invalid username or password");
//     }
//   };

//   return (
//     <Box sx={{display:"flex",justifyContent:"center",alignItem:"center"}}>

//          <Box
//       sx={{
//         padding: 3,
//         borderRadius: 2,
//         boxShadow: 3,
//         bgcolor: "white",
//         mt: 15,
//         textAlign:"center",
//        height:"50vh",
//        backgroundColor: "rgb(246, 244, 241)",
//        width:"40%"
//       }}
//     >
//           <Typography
//             variant="h4"

//           >
//            Login
//           </Typography>

//           <form onSubmit={handleLogin}>
//             <TextField
//               label="Name"
//               name="name"
//               variant="outlined"
//               fullWidth
//               margin="normal"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}

//               required
//             />

//             <TextField
//               label="Password"
//               name="password"
//               type="password"
//               variant="outlined"
//               fullWidth
//               margin="normal"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />

//             <Button
//               type="submit"
//               variant="contained"
//               color="primary"
//               fullWidth

//             >
//               Submit
//             </Button>
//           </form>

//           {error && (
//             <Typography sx={{ color: "red", mt: 2, textAlign: "center" }}>
//               {error}
//             </Typography>
//           )}
//         </Box>

//         </Box>

//   );
// };

// export default Login;
