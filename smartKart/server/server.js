require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const PORT = process.env.PORT || 5000;
connectDB(process.env.MONGODB_URI || "mongodb://localhost:27017/smartkart");

app.use("/api/products", require("./routes/products"));
app.use("/api/cart", require("./routes/cart"));

// app.get("/", (req, res, next) => {
//   console.log("Handling / for GET", req.url, req.method);
//   res.send(`<h1>Welcome!</h1>`);
// });

// app.get("/contact-us", (req, res, next) => {
//   console.log("Handling /contact-us for GET", req.url, req.method);
//   res.send(
//     `<h1>give your details</h1>
//      <form action="/contact-us" method="POST">
//         <input type="text" name="name" placeholder="Enter your name"/>
//         <input type="email" name="email" placeholder="Enter your Email"/>
//         <input type="Submit"/>
//      </form>
//     `
//   );
// });

// app.post("/contact-us", (req, res, next) => {
//   console.log("Handling /contact-us for POSt", req.url, req.method);
//   res.send(`<h1>thank you</h1>`);
// });

app.get("/", (req, res) => res.send("smartKart API running"));
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
// const PORT = 3002;
// app.listen(PORT, () => {
//   console.log(`Server running on address http://localhost:${PORT}`);
// });
