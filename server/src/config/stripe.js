import Stripe from "stripe";
import { env } from "./env.js";

let stripeInstance = null;

export const getStripeClient = () => {
  if (!env.stripe.secretKey) {
    throw new Error("STRIPE_SECRET_KEY is not configured");
  }
  if (!stripeInstance) {
    stripeInstance = new Stripe(env.stripe.secretKey);
  }
  return stripeInstance;
};
