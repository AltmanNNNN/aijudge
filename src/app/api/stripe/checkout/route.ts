import { auth } from '@/auth';
import { analyticsEvents } from '@/lib/analytics/events';
import { trackServerEvent } from '@/lib/analytics/server';
import { getUserById } from '@/lib/db/queries';
import { BillingInterval, getPlanByKey, PlanKey } from '@/config/plans';
import { ensureStripeCustomer } from '@/lib/stripe/subscriptions';
import { getStripe, getStripeAppUrl } from '@/lib/stripe/server';
import { z } from 'zod';

const checkoutSchema = z.object({
  planKey: z.enum(['starter', 'pro']),
  billingInterval: z.enum(['monthly', 'yearly']),
});

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user?.id) {
    return Response.json(
      {
        message: 'Please sign in before starting checkout.',
      },
      { status: 401 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = checkoutSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      {
        message: 'Invalid checkout request.',
      },
      { status: 400 }
    );
  }

  const user = await getUserById(session.user.id);

  if (!user) {
    return Response.json(
      {
        message: 'Unable to load account details.',
      },
      { status: 404 }
    );
  }

  const plan = getPlanByKey(parsed.data.planKey as PlanKey);
  const interval = parsed.data.billingInterval as BillingInterval;
  const priceId = plan?.prices[interval].stripePriceId;

  if (!plan || !priceId) {
    return Response.json(
      {
        message:
          'This plan is not configured yet. Add the Stripe price ID to your environment variables first.',
      },
      { status: 400 }
    );
  }

  const stripe = getStripe();
  const customerId = await ensureStripeCustomer({
    id: user.id,
    email: user.email,
    name: user.name,
    stripeCustomerId: user.stripeCustomerId,
  });
  const appUrl = getStripeAppUrl();

  const checkoutSession = await stripe.checkout.sessions.create({
    mode: 'subscription',
    customer: customerId,
    success_url: `${appUrl}/billing?checkout=success`,
    cancel_url: `${appUrl}/pricing?checkout=cancelled`,
    allow_promotion_codes: true,
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    metadata: {
      userId: user.id,
      planKey: plan.key,
      billingInterval: interval,
    },
    subscription_data: {
      metadata: {
        userId: user.id,
        planKey: plan.key,
        billingInterval: interval,
      },
    },
  });

  await trackServerEvent({
    name: analyticsEvents.checkoutStarted,
    userId: user.id,
    source: 'server',
    metadata: {
      planKey: plan.key,
      billingInterval: interval,
      priceId,
    },
  });

  return Response.json({
    url: checkoutSession.url,
  });
}
