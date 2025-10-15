import React from "react";
import "../../Components/Pages/navbar.css";
import "./HomePage.css";

import { getProducts } from "../Services/methods";
import { useQuery } from "@tanstack/react-query";
import type { Product } from "../Services/contants";

const GroceriesPage: React.FC = () => {
  const { data, isLoading, isError, error } = useQuery<
    { products: Product[] },
    Error
  >({
    queryKey: ["products"],
    queryFn: getProducts,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });

  if (isLoading) return <p>Loading products...</p>;
  if (isError) return <p style={{ color: "red" }}>{error?.message}</p>;

  const products = data?.products ?? [];

  // const handleAddToCart = (product: Product) => {
  //   const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");
  //   const updatedCart = [...existingCart, product];
  //   localStorage.setItem("cart", JSON.stringify(updatedCart));
  //   alert(`${product.title} added to cart`);
  // };
  const handleAddToCart = (product: Product) => {
    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");

    // Check if product already exists in cart
    const found = existingCart.find((item: any) => item.id === product.id);

    if (found) {
      // If product exists, increase quantity
      found.quantity = (found.quantity || 1) + 1;
    } else {
      // If new product, add with quantity = 1
      existingCart.push({ ...product, quantity: 1 });
    }

    // Save updated cart back to localStorage
    localStorage.setItem("cart", JSON.stringify(existingCart));

    alert(`${product.title} added to cart`);
  };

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

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 2fr))",
          gap: "15px",
          marginTop: "70px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "8px",
              backgroundColor: "rgb(246, 244, 241)",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",

              fontFamily: "Arial",
            }}
          >
            <img
              src={product?.thumbnail || ""}
              alt={product.title}
              style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />
            <div style={{ lineHeight: "25px" }}>
              <h3>{product?.title || ""}</h3>
              <p style={{ color: "#666" }}>{product.brand}</p>
              <p style={{ fontWeight: "bold" }}>${product.price}</p>
              <button onClick={() => handleAddToCart(product)}>
                Add To Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GroceriesPage;
