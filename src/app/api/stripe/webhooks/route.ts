import Stripe from 'stripe';
import { env } from '@/env';
import { getStripe } from '@/lib/stripe/server';
import { syncStripeSubscriptionToDatabase } from '@/lib/stripe/subscriptions';
import { updateUserStripeCustomerId } from '@/lib/db/queries';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  if (!env.STRIPE_WEBHOOK_SECRET) {
    return Response.json(
      {
        message: 'STRIPE_WEBHOOK_SECRET is not configured.',
      },
      { status: 500 }
    );
  }

  const signature = request.headers.get('stripe-signature');

  if (!signature) {
    return Response.json(
      {
        message: 'Missing Stripe signature.',
      },
      { status: 400 }
    );
  }

  const payload = await request.text();
  const stripe = getStripe();

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      payload,
      signature,
      env.STRIPE_WEBHOOK_SECRET
    );
  } catch (error) {
    return Response.json(
      {
        message:
          error instanceof Error ? error.message : 'Invalid Stripe webhook.',
      },
      { status: 400 }
    );
  }

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.metadata?.userId;

      if (userId && typeof session.customer === 'string') {
        await updateUserStripeCustomerId(userId, session.customer);
      }
      break;
    }
    case 'customer.subscription.created':
    case 'customer.subscription.updated':
    case 'customer.subscription.deleted': {
      const subscription = event.data.object as Stripe.Subscription;
      await syncStripeSubscriptionToDatabase(
        subscription,
        subscription.metadata?.userId
      );
      break;
    }
    default:
      break;
  }

  return Response.json({ received: true });
}
