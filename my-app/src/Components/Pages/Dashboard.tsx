import { Box } from "@mui/material";
import HomePage from "./HomePage";
import ServicesPage from "./ServicesPage";
import ProductPage from "./ProductPage";
import WatchPage from "./WatchPage";
import SalePage from "./SalePage";


export default function Dashboard() {
  return (
    
    <Box>
      
        <Box mb={2}>
          <HomePage/>
        </Box>

        <Box mb={2}>
          <ServicesPage/>
        </Box>
        <Box mb={2}>
          <ProductPage/>
        </Box> 
         <Box mb={2}>
          <WatchPage/>
        </Box> 
           <Box mb={6}>
          <SalePage/>
        </Box> 


       
    </Box>
  );
}