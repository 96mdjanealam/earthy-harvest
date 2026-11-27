import Product from "../models/Product.js";

const TAX_RATE = 0.02;

/**
 * Validates order items against DB products and computes subtotal, tax, and total amount.
 * @param {Array<{product: string, quantity: number}>} items
 */
export const calculateOrderDetails = async (items) => {
  let subtotal = 0;
  const lineDetails = [];

  for (const item of items) {
    if (!item?.product || !Number.isInteger(item.quantity) || item.quantity <= 0) {
      throw Object.assign(new Error("Invalid item or quantity"), { statusCode: 400 });
    }

    const product = await Product.findById(item.product);
    if (!product) {
      throw Object.assign(new Error("Product not found"), { statusCode: 404 });
    }

    subtotal += product.offerPrice * item.quantity;
    lineDetails.push({
      name: product.name,
      price: product.offerPrice,
      quantity: item.quantity,
    });
  }

  const tax = Math.floor(subtotal * TAX_RATE);
  const totalAmount = subtotal + tax;

  return { subtotal, tax, totalAmount, lineDetails, taxRate: TAX_RATE };
};
