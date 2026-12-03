import Stripe from 'stripe';

export const latestApiVersion = '2026-11-18.preview';

function stripeSecretKey(): string {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error(
      'Please define STRIPE_SECRET_KEY in the environment',
    );
  }
  return key;
}

let stripeClient: Stripe | null = null;

/** Lazily constructed so `next build` can run without Stripe secrets. */
export function getStripe(): Stripe {
  if (!stripeClient) {
    stripeClient = new Stripe(stripeSecretKey(), {
      apiVersion: latestApiVersion,
    });
  }
  return stripeClient;
}

/** @deprecated Prefer `getStripe()` — kept for existing imports. */
export const stripe = new Proxy({} as Stripe, {
  get(_target, prop) {
    return Reflect.get(getStripe() as object, prop);
  },
});
