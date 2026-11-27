import User from "../models/User.js";
import { AppError } from "../middlewares/error.middleware.js";

// POST /api/cart/update
export const updateCart = async (req, res) => {
  const { cartItems } = req.body;
  if (!cartItems || typeof cartItems !== "object" || Array.isArray(cartItems)) {
    throw new AppError("Invalid cart data", 400);
  }

  await User.findByIdAndUpdate(req.userId, { cartItems });
  res.json({ success: true, message: "Cart Updated" });
};
