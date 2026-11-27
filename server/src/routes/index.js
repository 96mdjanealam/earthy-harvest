import express from "express";
import addressRouter from "./address.routes.js";
import cartRouter from "./cart.routes.js";
import orderRouter from "./order.routes.js";
import productRouter from "./product.routes.js";
import sellerRouter from "./seller.routes.js";
import userRouter from "./user.routes.js";

const apiRouter = express.Router();

apiRouter.use("/user", userRouter);
apiRouter.use("/seller", sellerRouter);
apiRouter.use("/product", productRouter);
apiRouter.use("/cart", cartRouter);
apiRouter.use("/address", addressRouter);
apiRouter.use("/order", orderRouter);

export default apiRouter;
