import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { env } from "../config/env.js";
import { AppError } from "../middlewares/error.middleware.js";
import {
  clearAuthCookie,
  setAuthCookie,
  setNoStoreHeaders,
} from "../utils/cookie.js";

// POST /api/user/register
export const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name?.trim() || !email?.trim() || !password) {
    throw new AppError("Missing details", 400);
  }

  if (password.length < 6) {
    throw new AppError("Password must be at least 6 characters", 400);
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    throw new AppError("User already exists", 409);
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
  });

  const token = jwt.sign({ id: user._id }, env.jwtSecret, { expiresIn: "7d" });
  clearAuthCookie(res, "sellerToken");
  setAuthCookie(res, "token", token);

  res.status(201).json({
    success: true,
    user: { email: user.email, name: user.name },
  });
};

// POST /api/user/login
export const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email?.trim() || !password) {
    throw new AppError("Email and password are required", 400);
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() });
  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = jwt.sign({ id: user._id }, env.jwtSecret, { expiresIn: "7d" });
  clearAuthCookie(res, "sellerToken");
  setAuthCookie(res, "token", token);

  res.json({
    success: true,
    user: { email: user.email, name: user.name },
  });
};

// GET /api/user/is-auth
export const isAuth = async (req, res) => {
  setNoStoreHeaders(res);
  const user = await User.findById(req.userId).select("-password");
  if (!user) {
    throw new AppError("User not found", 401);
  }
  res.json({ success: true, user });
};

// POST /api/user/logout (and GET for backwards compatibility)
export const logout = async (_req, res) => {
  setNoStoreHeaders(res);
  clearAuthCookie(res, "token");
  res.json({ success: true, message: "Logged Out" });
};
