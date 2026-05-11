// TODO — lazy init / error handling for missing keys (Phase 3 / 7)

import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "sk_test_placeholder", {
  typescript: true,
});
