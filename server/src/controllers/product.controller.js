import fs from "fs/promises";
import Product from "../models/Product.js";
import { cloudinary } from "../config/cloudinary.js";
import { AppError } from "../middlewares/error.middleware.js";
import { buildPaginationMeta, parsePagination } from "../utils/pagination.js";

// POST /api/product/add
export const addProduct = async (req, res) => {
  const images = req.files || [];

  try {
    if (!req.body?.productData) {
      throw new AppError("Product data is required", 400);
    }

    let productData;
    try {
      productData = JSON.parse(req.body.productData);
    } catch {
      throw new AppError("Invalid productData JSON", 400);
    }

    if (images.length === 0) {
      throw new AppError("At least one product image is required", 400);
    }

    const imagesUrl = await Promise.all(
      images.map(async (item) => {
        const result = await cloudinary.uploader.upload(item.path, {
          resource_type: "image",
          transformation: [
            { width: 1000, crop: "limit" },
            { quality: "auto", fetch_format: "auto" },
          ],
        });
        return result.secure_url;
      })
    );

    await Product.create({ ...productData, image: imagesUrl });
    res.status(201).json({ success: true, message: "Product Added" });
  } finally {
    await Promise.allSettled(images.map((item) => fs.unlink(item.path)));
  }
};

// POST /api/product/delete
export const deleteProduct = async (req, res) => {
  const { id } = req.body;
  if (!id) {
    throw new AppError("Product ID is required", 400);
  }

  const deleted = await Product.findByIdAndDelete(id);
  if (!deleted) {
    throw new AppError("Product not found", 404);
  }

  res.json({ success: true, message: "Product Deleted" });
};

// GET /api/product/list
export const productList = async (req, res) => {
  const filter = {};
  if (req.query.inStock === "true") {
    filter.inStock = true;
  }
  if (req.query.category) {
    filter.category = { $regex: new RegExp(`^${req.query.category}$`, "i") };
  }
  if (req.query.search) {
    const regex = new RegExp(String(req.query.search).trim(), "i");
    filter.$or = [{ name: regex }, { category: regex }];
  }

  const paging = parsePagination(req.query, 10);
  if (!paging) {
    const products = await Product.find(filter).sort({ createdAt: -1 });
    return res.json({ success: true, products });
  }

  const [products, total] = await Promise.all([
    Product.find(filter)
      .sort({ createdAt: -1 })
      .skip(paging.skip)
      .limit(paging.limit),
    Product.countDocuments(filter),
  ]);

  return res.json({
    success: true,
    products,
    pagination: buildPaginationMeta(paging.page, paging.limit, total),
  });
};

// GET /api/product/id (supports ?id=..., /:id, or body.id)
export const productById = async (req, res) => {
  const id = req.query.id || req.params.id || req.body?.id;
  if (!id) {
    throw new AppError("Product ID is required", 400);
  }

  const product = await Product.findById(id);
  if (!product) {
    throw new AppError("Product not found", 404);
  }

  res.json({ success: true, product });
};

// POST /api/product/stock
export const changeStock = async (req, res) => {
  const { id, inStock } = req.body;
  if (!id || typeof inStock !== "boolean") {
    throw new AppError("Product ID and boolean inStock status are required", 400);
  }

  const updated = await Product.findByIdAndUpdate(id, { inStock }, { new: true });
  if (!updated) {
    throw new AppError("Product not found", 404);
  }

  res.json({ success: true, message: "Stock Updated" });
};
