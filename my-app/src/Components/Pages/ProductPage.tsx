import React, { useState, useEffect } from "react";

import "../../Components/Pages/navbar.css";
import "./HomePage.css";
import ProductImage1 from "../../assets/ProductImage1.jpg";
import ProductImage2 from "../../assets/ProductImage2.jpg";
import ProductImage5 from "../../assets/ProductImage5.jpg";
import ProductImage6 from "../../assets/ProductImage6.jpg";
import ProductImage3 from "../../assets/ProductImage3.jpg";
import ProductImage4 from "../../assets/ProductImage4.jpg";
import ProductImage7 from "../../assets/ProductImage7.jpg";

const ProductPage: React.FC = () => {
  const slides = [
    {
      images: [ProductImage1, ProductImage2, ProductImage4, ProductImage5],
    },
    {
      images: [ProductImage4, ProductImage3, ProductImage6, ProductImage7],
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div id="products">
      <div style={{ display: "flex", fontFamily: "Lato, sans-serif" }}>
        <h2 style={{ fontFamily: "Lato, sans-serif" }}>MOBILE PRODUCTS</h2>
        <p
          style={{
            color: "grey",
            textDecoration: "underline",
            marginLeft: "auto",
          }}
        >
          GO TO SHOP
        </p>
      </div>
      {/* Slide Content */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
          maxWidth: "100%",
          padding: "15px",
        }}
      >
        {/* Multiple Images Inside Each Slide */}
        <div
          style={{
            display: "flex",
            marginTop: "20px",
            justifyContent: "center",

            gap: "4px",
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

export default ProductPage;
