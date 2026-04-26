import { auth } from '@/auth';
import { analyticsEvents } from '@/lib/analytics/events';
import { trackServerEvent } from '@/lib/analytics/server';
import { getUserById } from '@/lib/db/queries';
import { ensureStripeCustomer } from '@/lib/stripe/subscriptions';
import { getStripe, getStripeAppUrl } from '@/lib/stripe/server';

export async function POST() {
  const session = await auth();

  if (!session?.user?.id) {
    return Response.json(
      {
        message: 'Please sign in to manage billing.',
      },
      { status: 401 }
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

  const stripe = getStripe();
  const customerId = await ensureStripeCustomer({
    id: user.id,
    email: user.email,
    name: user.name,
    stripeCustomerId: user.stripeCustomerId,
  });

  const portalSession = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${getStripeAppUrl()}/billing`,
  });

  await trackServerEvent({
    name: analyticsEvents.portalOpened,
    userId: user.id,
    source: 'server',
    metadata: {
      customerId,
    },
  });

  return Response.json({
    url: portalSession.url,
  });
}
