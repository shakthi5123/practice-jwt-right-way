// server.js
// Purpose: App entrypoint – wires up env, DB, middleware, and routes.

import express from "express"
import dotenv from "dotenv"
import { connectDB } from "./config/db"
import authRoutes from "./routes/authRoutes.js"

dotenv.config()
await connectDB()// top-level await is available in ESM

const app = express()
app.use(express.json()); // Parse JSON bodies

// Simple healthcheck
app.get("/health", (req, res) => res.json({ status: "ok" }));

// Auth routes
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server listening on :${PORT}`));