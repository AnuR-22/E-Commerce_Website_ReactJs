import React, { useState, useEffect } from "react";

import "../../Components/Pages/navbar.css";
import "./HomePage.css";
import Product1 from "../../assets/product1.jpg"
import Product2 from "../../assets/product2.jpg"
import Product3 from "../../assets/product3.jpg"
import Product4 from "../../assets/product4.jpg"
import Product5 from "../../assets/product5.jpg"



const WatchPage: React.FC = () => {
  const slides = [
    {
      
      images: [Product1,Product2,Product3, Product4],
    },
    {
      
      images: [Product5,Product2, Product3, Product1],
    },

  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div id="watches">
      <div  style={{display:"flex", fontFamily:"Lato, sans-serif"}}>
      <h2 style={{ fontFamily:"Lato, sans-serif"}}>SMART WATCHES</h2>
      <p style={{color:"grey",textDecoration:"underline",marginLeft:"auto"}}>GO TO SHOP</p>
      </div>
      {/* Slide Content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
          maxWidth:"100%",
           padding:"15px"
         
        }}
      >
        

        {/* Multiple Images Inside Each Slide */}
        <div
          style={{
            display: "flex",
            marginTop:"20px",
            justifyContent: "center",
        
            gap:"4px"
          }}
        >
          {slides[currentSlide].images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Slide-${index}`}
             
          style={{
            width: "25%",
           
            
          }}
            />
          ))}
        </div>
       
      </div>

  
      <div
        style={{
          marginTop: "15px",
          marginBottom: "25px",
          display: "flex",
          justifyContent: "center",
          gap: "10px",
        }}
      >
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrentSlide(index)}
            style={{
              width: currentSlide === index ? "14px" : "10px",
              height: "10px",
              borderRadius: "50%",
              backgroundColor: currentSlide === index ? "#007bff" : "#bbb",
              cursor: "pointer",
              transition: "0.3s",
            }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default WatchPage;
