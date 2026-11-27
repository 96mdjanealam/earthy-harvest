import { env } from "../config/env.js";

export class AppError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
  }
}

export const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

export const errorHandler = (err, _req, res, _next) => {
  const statusCode = err.statusCode || (err.name === "CastError" ? 400 : 500);
  const message =
    err.name === "CastError"
      ? "Invalid resource ID"
      : err.message || "Internal server error";

  if (!env.isProd || statusCode >= 500) {
    console.error(`[Error ${statusCode}]:`, err.message);
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};
