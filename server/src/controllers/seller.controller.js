import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AppError } from "../middlewares/error.middleware.js";
import {
  clearAuthCookie,
  setAuthCookie,
  setNoStoreHeaders,
} from "../utils/cookie.js";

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
  clearAuthCookie(res, "token");
  setAuthCookie(res, "sellerToken", token);

  res.json({ success: true, message: "Logged In" });
};

// GET /api/seller/is-auth
export const isSellerAuth = async (_req, res) => {
  setNoStoreHeaders(res);
  res.json({ success: true });
};

// POST /api/seller/logout (and GET for backwards compatibility)
export const sellerLogout = async (_req, res) => {
  setNoStoreHeaders(res);
  clearAuthCookie(res, "sellerToken");
  res.json({ success: true, message: "Logged Out" });
};
