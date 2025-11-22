import React from "react";
import AddProduct from "../widgets/AddProduct";

export default function Dashboard() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f0f0f0",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "#25D366", // WhatsApp green
          padding: "30px",
          borderRadius: "20px",
          width: "100%",
          maxWidth: "600px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        }}
      >
        <h1
          style={{
            color: "white",
            fontSize: "28px",
            marginBottom: "10px",
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          Dashboard
        </h1>

        <p
          style={{
            color: "white",
            textAlign: "center",
            marginBottom: "20px",
            fontSize: "16px",
          }}
        >
          Add products to smartKart using this form.
        </p>

        <AddProduct />
      </div>
    </div>
  );
}
