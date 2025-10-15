import React, { useState, useEffect } from "react";
import HomeImage from "../../assets/HomeImage.jpg";
import "../../Components/Pages/navbar.css";
import "./HomePage.css";

const HomePage: React.FC = () => {
  const slides = [
    {
      text: "Technology Hacks You Won't Get Anywhere Else",
      image: HomeImage,
    },
    {
      text: "Explore the Future of Innovation with Us",
      image: HomeImage,
    },
    {
      text: "Master the Latest Tech Trends in 2025",
      image: HomeImage,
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
    <div
      id="home"
      style={{
        maxWidth: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        marginLeft: "auto",
        marginTop: "80px",
        backgroundColor: "rgb(246, 244, 241)",
        padding: "20px",
        borderRadius: "12px",
      }}
    >
      {/* Slide Content */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
          flexDirection: "row",
        }}
      >
        <div>
          <p
            style={{
              fontSize: "60px",
              fontFamily: "Arial, sans-serif",
              color: "#333",
              margin: 0,
            }}
          >
            {slides[currentSlide].text}
          </p>
          <br />
          <br />
          <button
            style={{
              backgroundColor: "black",
              marginLeft: "30px",
              color: "white",
              width: "20%",
              padding: "15px",
            }}
          >
            SHOP PRODUCT
          </button>
        </div>
        {/* Image inside slide */}
        <img
          src={slides[currentSlide].image}
          alt="Slide"
          className="HomepageImage"
          style={{
            maxWidth: "300px",
            height: "auto",
            marginLeft: "auto",
          }}
        />
      </div>

      {/* Dots Pagination */}
      <div
        style={{
          marginTop: "15px",
          marginBottom: "25px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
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

export default HomePage;
