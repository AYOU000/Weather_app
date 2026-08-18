import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import weatherRoutes from "./routes/weatherRoutes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://mongodb:27017/weather_db";

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Connect to MongoDB
mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("Connected to MongoDB successfully."))
  .catch((err) => console.error("MongoDB connection error:", err));

// Register API Routes
app.use("/api/v1", weatherRoutes);

// Health Check Endpoint
app.get("/health", (req: Request, res: Response) => {
  res.json({
    status: "ok",
    service: "weather-backend-typescript",
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`?? Server is running on http://localhost:${PORT}`);
});
