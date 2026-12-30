import express from "express";
import cors from "cors";
import connectDB from "./src/config/db.js";
import authRoutes from "./src/routes/auth.js";

const app = express();

// ---------- Middleware ----------
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

// ---------- Routes ----------
app.get("/", (req, res) => res.send("ConnectIQ API is running 🚀"));

// Day 3 homework
app.get("/api/health", (req, res) => res.status(200).json({ status: "ok" }));

// Day 4: signup, login and current user
app.use("/api/auth", authRoutes);

// Friendly 404 for every unknown route (must stay after all routes)
app.use((req, res) => res.status(404).json({ message: "Route not found" }));

// ---------- Start ----------
const PORT = process.env.PORT || 8000;
await connectDB();
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
