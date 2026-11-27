import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const authUser = (req, res, next) => {
  const { token } = req.cookies;
  if (!token) {
    return res.status(401).json({ success: false, message: "Not Authorized" });
  }

  try {
    const decoded = jwt.verify(token, env.jwtSecret);
    if (!decoded?.id) {
      return res.status(401).json({ success: false, message: "Not Authorized" });
    }
    req.userId = decoded.id;
    return next();
  } catch (error) {
    return res.status(401).json({ success: false, message: error.message });
  }
};

export const authSeller = (req, res, next) => {
  const { sellerToken } = req.cookies;
  if (!sellerToken) {
    return res.status(401).json({ success: false, message: "Not Authorized" });
  }

  try {
    const decoded = jwt.verify(sellerToken, env.jwtSecret);
    if (decoded?.email !== env.sellerEmail) {
      return res.status(401).json({ success: false, message: "Not Authorized" });
    }
    return next();
  } catch (error) {
    return res.status(401).json({ success: false, message: error.message });
  }
};
