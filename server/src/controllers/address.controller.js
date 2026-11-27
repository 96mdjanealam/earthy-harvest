import Address from "../models/Address.js";
import { AppError } from "../middlewares/error.middleware.js";

// POST /api/address/add
export const addAddress = async (req, res) => {
  const { address } = req.body;
  if (!address || typeof address !== "object") {
    throw new AppError("Address data is required", 400);
  }

  await Address.create({ ...address, userId: req.userId });
  res.status(201).json({ success: true, message: "Address added successfully" });
};

// GET /api/address/get
export const getAddress = async (req, res) => {
  const addresses = await Address.find({ userId: req.userId });
  res.json({ success: true, addresses });
};
