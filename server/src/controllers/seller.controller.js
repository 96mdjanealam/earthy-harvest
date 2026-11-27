import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AppError } from "../middlewares/error.middleware.js";
import { clearAuthCookie, setAuthCookie } from "../utils/cookie.js";

// POST /api/seller/login
export const sellerLogin = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new AppError("Email and password are required", 400);
  }

  if (password !== env.sellerPassword || email !== env.sellerEmail) {
    throw new AppError("Invalid Credentials", 401);
  }

  const token = jwt.sign({ email }, env.jwtSecret, { expiresIn: "7d" });
  setAuthCookie(res, "sellerToken", token);

  res.json({ success: true, message: "Logged In" });
};

// GET /api/seller/is-auth
export const isSellerAuth = async (_req, res) => {
  res.json({ success: true });
};

// GET /api/seller/logout
export const sellerLogout = async (_req, res) => {
  clearAuthCookie(res, "sellerToken");
  res.json({ success: true, message: "Logged Out" });
};
