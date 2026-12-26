import cors from "cors";
import dotenv from "dotenv";
import express, { NextFunction, Request, Response } from "express";

import { tempCoreCheck } from "@core/temp.js";

// todo [19.11.2026]: refactor all routes to named export from default export
import activityRoutes from "./routes/activity.js";
import authRoutes from "./routes/authRoutes.js";
import catRoutes from "./routes/catRoutes.js";
import dictionaryRoutes from "./routes/dictionaryRoutes.js";
import leaderboardRoutes from "./routes/leaderboardRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import habitTrackerRoutes from "./routes/time-tracker/habitTrackerRoutes.js";
import sessionRoutes from "./routes/time-tracker/sessionRoutes.js";
import statsRoutes from "./routes/time-tracker/statsRoutes.js";
import tagRoutes from "./routes/time-tracker/tagRoutes.js";
import timeTrackerRoutes from "./routes/time-tracker/timeTrackerRoutes.js";
import wordRoutes from "./routes/wordRoutes.js";

import { languageDailyActivityRoutes } from "./routes/language-learning/language-daily-activity.routes.js";

dotenv.config();

console.log(tempCoreCheck({ label: "backend" }));

export const app = express();

// Middleware
app.use(
  cors({
    origin: [
      "http://localhost:1414",
      "https://debilingo-dev.vercel.app",
      "https://debilingo-main.vercel.app",
      "https://debilingo.com",
      "https://www.debilingo.com",
      "https://caffeinic-enriqueta-unevasive.ngrok-free.dev",
    ],
    credentials: true,
  })
);

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Request logging middleware
app.use((req: Request, res: Response, next: NextFunction) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get("/health", (req: Request, res: Response) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use("/api/auth", authRoutes); // має бути першим, щоб authMiddleware не застосовувався до цього роуту
app.use("/api/dictionaries", dictionaryRoutes);
app.use("/api/cats", catRoutes);
app.use("/api", activityRoutes);
app.use("/api", wordRoutes);
app.use("/api", profileRoutes);
app.use("/api", leaderboardRoutes);
app.use("/api", tagRoutes);
app.use("/api", timeTrackerRoutes);
app.use("/api", habitTrackerRoutes);
app.use("/api", sessionRoutes);
app.use("/api", statsRoutes);
app.use("/api", languageDailyActivityRoutes);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: "Route not found",
    path: req.path,
  });
});

// Global error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error("Global error handler:", err);
  res.status(500).json({
    success: false,
    error: "Internal server error",
    message: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});
