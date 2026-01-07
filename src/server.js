import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.routes.js";
import problemRoutes from "./routes/problem.routes.js";
import progressRoutes from "./routes/progress.routes.js";
import atsRoutes from "./routes/ats.routes.js";     // ATS score + resume parse
import jdRoutes from "./routes/jd.routes.js";       // 🔥 JD match
import aiRoutes from "./routes/ai.routes.js";       // 🔥 AI rewrite

dotenv.config();

const app = express();

/* ------------------ MIDDLEWARE ------------------ */
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ------------------ ROUTES ------------------ */
app.use("/api/auth", authRoutes);
app.use("/api/problems", problemRoutes);
app.use("/api/progress", progressRoutes);

app.use("/api/ats", atsRoutes);   // /analyze
app.use("/api/ats", jdRoutes);    // /jd-match
app.use("/api/ai", aiRoutes);     // /rewrite

/* ------------------ HEALTH CHECK ------------------ */
app.get("/", (req, res) => {
  res.send("🚀 Backend is running");
});

/* ------------------ DATABASE ------------------ */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(5000, () =>
      console.log("🔥 Server running on port 5000")
    );
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });
