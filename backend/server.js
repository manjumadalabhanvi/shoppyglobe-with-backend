import express from "express";
import mongoose from "mongoose";
import productRoutes from "./routes/product.router.js";
import authRoutes from "./routes/auth.router.js";
import cartRoutes from "./routes/cart.router.js";

import cors from "cors";
const app = express();
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);


/* ===============================
   MongoDB Atlas Connection
================================ */
mongoose
  .connect(
    "mongodb+srv://shoppy_user:Shoppy12345@cluster0.7qzdbjt.mongodb.net/shoppyglobe"
  )
  .then(() => {
    console.log("MongoDB Atlas connected");
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err);
  });

/* ===============================
   Routes
================================ */

// Test route
app.get("/", (req, res) => {
  res.send("ShoppyGlobe Backend Running");
});

// Product APIs
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/cart", cartRoutes);



/* ===============================
   Start Server
================================ */
app.listen(5000, () => {
  console.log("Server running on port 5000");
});

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5NTExYmVkNTlkOTBjN2NjMGY2YzkzOCIsImlhdCI6MTc2NjkyNDY0MSwiZXhwIjoxNzY3MDExMDQxfQ.EkDotmyhWrcHSW95eedKSElcyPS1Icw4jprrahxv4uo

// 69511a6469dca5eed70d5011