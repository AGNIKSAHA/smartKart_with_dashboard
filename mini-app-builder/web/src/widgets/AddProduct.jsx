import React, { useState } from "react";
import axios from "axios";

export default function AddProduct() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const inputStyle = {
    display: "block",
    width: "100%",
    padding: "12px 15px",
    borderRadius: "12px",
    border: "none",
    marginBottom: "12px",
    fontSize: "15px",
    outline: "none",
    background: "white",
    color: "#333",
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = { title, price, description, category, image: imageUrl };

      const res = await axios.post(
        "http://localhost:5000/api/products",
        payload
      );

      alert("Added product: " + res.data._id);

      setTitle("");
      setPrice("");
      setDescription("");
      setCategory("");
      setImageUrl("");
    } catch (err) {
      alert("Error: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: "100%" }}>
      <input
        style={inputStyle}
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        style={inputStyle}
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <input
        style={inputStyle}
        placeholder="Image URL"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
      />

      <input
        style={inputStyle}
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <textarea
        style={{ ...inputStyle, height: "90px" }}
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button
        type="submit"
        style={{
          width: "100%",
          padding: "12px",
          background: "white",
          border: "none",
          borderRadius: "12px",
          boxShadow: "0 3px 10px rgba(0,0,0,0.2)",
          fontWeight: "bold",
          cursor: "pointer",
          transition: "0.2s ease-in-out",
        }}
        onMouseEnter={(e) => {
          e.target.style.background = "#007BFF"; // blue hover
          e.target.style.color = "white";
        }}
        onMouseLeave={(e) => {
          e.target.style.background = "white";
          e.target.style.color = "black";
        }}
        disabled={loading}
      >
        {loading ? "Adding..." : "Add Product"}
      </button>
    </form>
  );
}
