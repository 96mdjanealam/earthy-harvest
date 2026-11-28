import Order from "../models/Order.js";
import User from "../models/User.js";
import { env } from "../config/env.js";
import { getStripeClient } from "../config/stripe.js";
import { AppError } from "../middlewares/error.middleware.js";
import { buildPaginationMeta, parsePagination } from "../utils/pagination.js";
import { calculateOrderDetails } from "../utils/pricing.js";

// POST /api/order/cod
export const placeOrderCOD = async (req, res) => {
  const userId = req.userId;
  const { items, address } = req.body;

  if (!address || !Array.isArray(items) || items.length === 0) {
    throw new AppError("Invalid order data", 400);
  }

  const { totalAmount } = await calculateOrderDetails(items);

  await Order.create({
    userId,
    items,
    amount: totalAmount,
    address,
    paymentType: "COD",
  });

  await User.findByIdAndUpdate(userId, { cartItems: {} });

  res.status(201).json({ success: true, message: "Order Placed Successfully" });
};

// POST /api/order/stripe
export const placeOrderStripe = async (req, res) => {
  const userId = req.userId;
  const { items, address } = req.body;
  const origin = req.headers.origin || env.allowedOrigins[0];

  if (!address || !Array.isArray(items) || items.length === 0) {
    throw new AppError("Invalid order data", 400);
  }

  const { totalAmount, lineDetails, taxRate } = await calculateOrderDetails(items);

  const order = await Order.create({
    userId,
    items,
    amount: totalAmount,
    address,
    paymentType: "Online",
  });

  const stripeInstance = getStripeClient();

  const line_items = lineDetails.map((item) => ({
    price_data: {
      currency: "usd",
      product_data: { name: item.name },
      unit_amount: Math.round(item.price * (1 + taxRate) * 100),
    },
    quantity: item.quantity,
  }));

  const session = await stripeInstance.checkout.sessions.create({
    line_items,
    mode: "payment",
    success_url: `${origin}/loader?next=my-orders&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/cart`,
    metadata: {
      orderId: order._id.toString(),
      userId,
    },
  });

  res.json({ success: true, url: session.url });
};

// POST /api/order/verify-stripe
export const verifyStripePayment = async (req, res) => {
  const { sessionId } = req.body;
  if (!sessionId || typeof sessionId !== "string") {
    throw new AppError("Missing Stripe sessionId", 400);
  }

  const stripeInstance = getStripeClient();
  const session = await stripeInstance.checkout.sessions.retrieve(sessionId);

  if (session.metadata?.userId !== req.userId) {
    throw new AppError("Not Authorized", 403);
  }

  if (session.payment_status !== "paid") {
    return res.json({ success: false, message: "Payment not completed" });
  }

  if (session.metadata?.orderId) {
    await Promise.all([
      Order.findByIdAndUpdate(session.metadata.orderId, { isPaid: true }),
      User.findByIdAndUpdate(req.userId, { cartItems: {} }),
    ]);
  }

  return res.json({ success: true, message: "Payment verified" });
};

// POST /stripe
export const stripeWebhooks = async (req, res) => {
  if (!env.stripe.webhookSecret) {
    return res.status(500).send("Webhook Error: STRIPE_WEBHOOK_SECRET is not configured");
  }

  const stripeInstance = getStripeClient();
  const sig = req.headers["stripe-signature"];

  let event;
  try {
    event = stripeInstance.webhooks.constructEvent(
      req.body,
      sig,
      env.stripe.webhookSecret
    );
  } catch (error) {
    return res.status(400).send(`Webhook Error: ${error.message}`);
  }

  switch (event.type) {
    case "payment_intent.succeeded": {
      const paymentIntentId = event.data.object.id;
      const sessions = await stripeInstance.checkout.sessions.list({
        payment_intent: paymentIntentId,
      });
      const metadata = sessions.data[0]?.metadata;
      if (metadata?.orderId && metadata?.userId) {
        await Promise.all([
          Order.findByIdAndUpdate(metadata.orderId, { isPaid: true }),
          User.findByIdAndUpdate(metadata.userId, { cartItems: {} }),
        ]);
      }
      break;
    }
    case "payment_intent.payment_failed": {
      const paymentIntentId = event.data.object.id;
      const sessions = await stripeInstance.checkout.sessions.list({
        payment_intent: paymentIntentId,
      });
      const orderId = sessions.data[0]?.metadata?.orderId;
      if (orderId) {
        await Order.findByIdAndDelete(orderId);
      }
      break;
    }
    default:
      console.warn(`Unhandled Stripe event type: ${event.type}`);
      break;
  }

  return res.json({ received: true });
};

// GET /api/order/user
export const getUserOrders = async (req, res) => {
  const filter = {
    userId: req.userId,
    $or: [{ paymentType: "COD" }, { isPaid: true }],
  };

  const paging = parsePagination(req.query, 5);
  if (!paging) {
    const orders = await Order.find(filter)
      .populate("items.product address")
      .sort({ createdAt: -1 });
    return res.json({ success: true, orders });
  }

  const [orders, total] = await Promise.all([
    Order.find(filter)
      .populate("items.product address")
      .sort({ createdAt: -1 })
      .skip(paging.skip)
      .limit(paging.limit),
    Order.countDocuments(filter),
  ]);

  return res.json({
    success: true,
    orders,
    pagination: buildPaginationMeta(paging.page, paging.limit, total),
  });
};

// GET /api/order/seller
export const getAllOrders = async (req, res) => {
  const filter = {
    $or: [{ paymentType: "COD" }, { isPaid: true }],
  };

  const paging = parsePagination(req.query, 10);
  if (!paging) {
    const orders = await Order.find(filter)
      .populate("items.product address")
      .sort({ createdAt: -1 });
    return res.json({ success: true, orders });
  }

  const [orders, total] = await Promise.all([
    Order.find(filter)
      .populate("items.product address")
      .sort({ createdAt: -1 })
      .skip(paging.skip)
      .limit(paging.limit),
    Order.countDocuments(filter),
  ]);

  return res.json({
    success: true,
    orders,
    pagination: buildPaginationMeta(paging.page, paging.limit, total),
  });
};
