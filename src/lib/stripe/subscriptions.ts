import 'server-only';

import Stripe from 'stripe';
import { findPlanByStripePriceId } from '@/config/plans';
import {
  getUserById,
  getUserByStripeCustomerId,
  updateUserStripeCustomerId,
  upsertSubscriptionRecord,
} from '@/lib/db/queries';
import { trackServerEvent } from '@/lib/analytics/server';
import { analyticsEvents } from '@/lib/analytics/events';
import { getStripe } from './server';

function toDate(timestamp?: number | null) {
  return timestamp ? new Date(timestamp * 1000) : null;
}

export async function ensureStripeCustomer(user: {
  id: string;
  email: string;
  name: string;
  stripeCustomerId?: string | null;
}) {
  if (user.stripeCustomerId) {
    return user.stripeCustomerId;
  }

  const stripe = getStripe();

  const customer = await stripe.customers.create({
    email: user.email,
    name: user.name,
    metadata: {
      userId: user.id,
    },
  });

  await updateUserStripeCustomerId(user.id, customer.id);

  return customer.id;
}

export async function syncStripeSubscriptionToDatabase(
  subscription: Stripe.Subscription,
  userId?: string | null
) {
  const normalizedSubscription = subscription as Stripe.Subscription & {
    current_period_start?: number;
    current_period_end?: number;
  };
  const stripeCustomerId =
    typeof subscription.customer === 'string'
      ? subscription.customer
      : subscription.customer.id;

  let resolvedUserId = userId ?? null;

  if (!resolvedUserId && stripeCustomerId) {
    const user = await getUserByStripeCustomerId(stripeCustomerId);
    resolvedUserId = user?.id ?? null;
  }

  if (!resolvedUserId) {
    return null;
  }

  const user = await getUserById(resolvedUserId);

  if (user && stripeCustomerId && !user.stripeCustomerId) {
    await updateUserStripeCustomerId(user.id, stripeCustomerId);
  }

  const priceId = subscription.items.data[0]?.price.id ?? null;
  const plan = findPlanByStripePriceId(priceId);

  const record = await upsertSubscriptionRecord({
    userId: resolvedUserId,
    planKey:
      subscription.status === 'active' || subscription.status === 'trialing'
        ? (plan?.key ?? 'free')
        : 'free',
    status: subscription.status,
    stripeCustomerId,
    stripeSubscriptionId: subscription.id,
    stripePriceId: priceId,
    cancelAtPeriodEnd: subscription.cancel_at_period_end,
    currentPeriodStart: toDate(normalizedSubscription.current_period_start),
    currentPeriodEnd: toDate(normalizedSubscription.current_period_end),
  });

  await trackServerEvent({
    name: analyticsEvents.subscriptionSynced,
    userId: resolvedUserId,
    source: 'stripe',
    metadata: {
      subscriptionId: subscription.id,
      status: subscription.status,
      planKey: record?.planKey ?? 'free',
      priceId,
    },
  });

  return record;
}
