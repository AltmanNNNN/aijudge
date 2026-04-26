import 'server-only';

import Stripe from 'stripe';
import { env, getAppUrl } from '@/env';

let stripeClient: Stripe | null = null;

export function getStripe() {
  if (!env.STRIPE_SECRET_KEY) {
    throw new Error('STRIPE_SECRET_KEY is required to use Stripe.');
  }

  if (!stripeClient) {
    stripeClient = new Stripe(env.STRIPE_SECRET_KEY);
  }

  return stripeClient;
}

export function getStripeAppUrl() {
  return getAppUrl();
}
