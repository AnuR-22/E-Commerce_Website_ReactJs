
import "../../Components/Pages/navbar.css";
import SaleImage from "../../assets/SaleImage.png"
import "./HomePage.css"


function SalePage(){

  return (
    <div
    id="sale"
      style={{
        maxWidth: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        marginLeft: "auto",
        marginTop: "40px",
        backgroundColor: "rgb(246, 244, 241)",
        padding: "20px",
        borderRadius: "12px",
         
      }}
    >
        <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
          flexDirection: "row",
          
        }}
      >
        <p
          style={{
            fontSize: "60px",
            fontFamily: "Arial, sans-serif",
            color: "#333",
            margin: 0,
            
          }}
        >
          10% off
    New year sale
        </p>

        <img  src={SaleImage} alt="saleImage" style={{
            maxWidth:"30%",
            marginLeft:"auto"
        }}/>
      
</div>
      
    </div>
  );
};

export default SalePage;
