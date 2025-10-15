import React, { useEffect, useState } from "react";
import type { Product } from "../Services/contants";

const AddCartPage: React.FC = () => {
  const [cartItems, setCartItems] = useState<Product[]>([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartItems(storedCart);
  }, []);

  const handleRemove = (id: number) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  return (
    <div  style={{marginTop:"80px"}}>
      <h2  style={{fontSize:"30px",fontFamily:"Arial"}}>🛒 My Cart</h2>
      {cartItems.length === 0 ? (
        <p  style={{color:"red",fontSize:"40px",justifyContent:"center",display:"flex"}}>Your cart is empty</p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div
              key={item.id}
               style={{
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "8px",
              backgroundColor: "#fff",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
               display:"flex",
              fontFamily:"Arial",
              marginTop:"4px",
              gap:"10%",
              justifyContent:"center",
              alignItems:"center"
              
            }}
            >
                  <img
              src={item.thumbnail}
              alt={item.title}
              style={{ width: "13%", height: "100px", objectFit: "cover",marginRight:"auto" }}
            />
              <h3>{item.title}</h3>
              <p>{item.quantity}</p>
              <p>${item.price *item.quantity}</p>
              <button onClick={() => handleRemove(item.id)}>Remove</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AddCartPage;
