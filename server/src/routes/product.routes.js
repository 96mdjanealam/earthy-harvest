import express from "express";
import { upload } from "../config/multer.js";
import {
  addProduct,
  changeStock,
  deleteProduct,
  productById,
  productList,
} from "../controllers/product.controller.js";
import { authSeller } from "../middlewares/auth.middleware.js";

const productRouter = express.Router();

productRouter.post("/add", authSeller, upload.array("images"), addProduct);
productRouter.post("/delete", authSeller, deleteProduct);
productRouter.get("/list", productList);
productRouter.get("/id", productById);
productRouter.get("/id/:id", productById);
productRouter.post("/stock", authSeller, changeStock);

export default productRouter;
