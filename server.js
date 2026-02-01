import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./Routes/authRoutes.js";
import productRoutes from "./Routes/productRoutes.js";
import { connectDB } from "./DB/db.js";

/* 🔴 ADD THIS AT THE TOP */
process.on("uncaughtException", (err) => {
  console.error("❌ UNCAUGHT EXCEPTION:", err);
  process.exit(1);
});

process.on("unhandledRejection", (err) => {
  console.error("❌ UNHANDLED PROMISE:", err);
  process.exit(1);
});

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.post("/ping", (req, res) => {
  console.log("PING HIT", req.body);
  res.json({ message: "pong", body: req.body });
});

/* ROUTES */
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

/* TEST ROUTE */
app.get("/", (req, res) => {
  res.send("API is running");
});

const PORT = process.env.PORT || 5000;

/* 🔴 CONNECT DB BEFORE LISTEN */
connectDB();

/* 🔴 START SERVER LAST */
app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Server running on port ${PORT}`);
});
