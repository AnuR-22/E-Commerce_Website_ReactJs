import { Container } from "@mui/material";
import "./App.css";
import { Route, Routes } from "react-router-dom";
// import Login from "./Components/LoginPage/Login.tsx";
import MainLayout from "./Components/layout/main";
import Dashboard from "./Components/Pages/Dashboard.tsx";
import Groceries from "./Components/Pages/GroceriesPages.tsx";
import AddCartPage from "./Components/Pages/AddCartpage.tsx";

function App() {
  return (
    <Container maxWidth="lg">
      <Routes>
        {/* MainLayout wraps all child routes */}
        {/* <Route path="/" element={<Login />} /> */}
        {/* <Route path="/" element={<MainLayout />}> */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="/home/grocery" element={<Groceries />} />
          <Route path="/home/addcart" element={<AddCartPage />} />
        </Route>
      </Routes>
    </Container>
  );
}

export default App;
