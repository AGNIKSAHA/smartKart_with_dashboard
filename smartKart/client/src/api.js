import axios from "axios";
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});
export const fetchProducts = (params) =>
  API.get("/products", { params }).then((r) => r.data);
export const getProduct = (id) =>
  API.get(`/products/${id}`).then((r) => r.data);
export const addToCart = (payload) =>
  API.post("/cart/add", payload).then((r) => r.data);
export const getCart = (payload) =>
  API.post("/cart", payload).then((r) => r.data);
export const removeFromCart = (payload) =>
  API.post("/cart/remove", payload).then((r) => r.data);
