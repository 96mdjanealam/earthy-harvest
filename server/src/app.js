import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import connectCloudinary from "./config/cloudinary.js";
import connectDB from "./config/db.js";
import { env } from "./config/env.js";
import { stripeWebhooks } from "./controllers/order.controller.js";
import { errorHandler, notFoundHandler } from "./middlewares/error.middleware.js";
import apiRouter from "./routes/index.js";

const app = express();

connectCloudinary();

// Stripe webhook must receive raw body before express.json()
app.post("/stripe", express.raw({ type: "application/json" }), stripeWebhooks);

// Core middleware
app.use(cors({ origin: env.allowedOrigins, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Ensure database connection in serverless environments
app.use(async (_req, _res, next) => {
  await connectDB();
  next();
});

// Health & API routes
app.get("/", (_req, res) => {
  res.json({ success: true, message: "EarthyHarvest API is working" });
});
app.use("/api", apiRouter);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
