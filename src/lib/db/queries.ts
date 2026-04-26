import 'server-only';

import { desc, eq } from 'drizzle-orm';
import { getDb } from './index';
import { subscriptions, usageEvents, users } from './schema';

export async function getUserByEmail(email: string) {
  const db = getDb();

  return db.query.users.findFirst({
    where: eq(users.email, email.toLowerCase()),
  });
}

export async function getUserById(userId: string) {
  const db = getDb();

  return db.query.users.findFirst({
    where: eq(users.id, userId),
  });
}

export async function getUserByStripeCustomerId(stripeCustomerId: string) {
  const db = getDb();

  return db.query.users.findFirst({
    where: eq(users.stripeCustomerId, stripeCustomerId),
  });
}

export async function createUser(input: {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
}) {
  const db = getDb();

  await db.insert(users).values({
    id: input.id,
    email: input.email.toLowerCase(),
    name: input.name,
    passwordHash: input.passwordHash,
  });

  return getUserById(input.id);
}

export async function updateUserStripeCustomerId(
  userId: string,
  stripeCustomerId: string
) {
  const db = getDb();

  await db
    .update(users)
    .set({
      stripeCustomerId,
      updatedAt: new Date(),
    })
    .where(eq(users.id, userId));
}

export async function getSubscriptionByUserId(userId: string) {
  const db = getDb();

  return db.query.subscriptions.findFirst({
    where: eq(subscriptions.userId, userId),
  });
}

export async function upsertSubscriptionRecord(input: {
  userId: string;
  planKey: string;
  status: string;
  stripeCustomerId?: string | null;
  stripeSubscriptionId?: string | null;
  stripePriceId?: string | null;
  cancelAtPeriodEnd?: boolean;
  currentPeriodStart?: Date | null;
  currentPeriodEnd?: Date | null;
}) {
  const db = getDb();
  const existing = await getSubscriptionByUserId(input.userId);

  if (existing) {
    await db
      .update(subscriptions)
      .set({
        planKey: input.planKey,
        status: input.status,
        stripeCustomerId: input.stripeCustomerId ?? existing.stripeCustomerId,
        stripeSubscriptionId:
          input.stripeSubscriptionId ?? existing.stripeSubscriptionId,
        stripePriceId: input.stripePriceId ?? existing.stripePriceId,
        cancelAtPeriodEnd:
          input.cancelAtPeriodEnd ?? existing.cancelAtPeriodEnd ?? false,
        currentPeriodStart:
          input.currentPeriodStart === undefined
            ? existing.currentPeriodStart
            : input.currentPeriodStart,
        currentPeriodEnd:
          input.currentPeriodEnd === undefined
            ? existing.currentPeriodEnd
            : input.currentPeriodEnd,
        updatedAt: new Date(),
      })
      .where(eq(subscriptions.id, existing.id));

    return getSubscriptionByUserId(input.userId);
  }

  await db.insert(subscriptions).values({
    id: crypto.randomUUID(),
    userId: input.userId,
    planKey: input.planKey,
    status: input.status,
    stripeCustomerId: input.stripeCustomerId ?? null,
    stripeSubscriptionId: input.stripeSubscriptionId ?? null,
    stripePriceId: input.stripePriceId ?? null,
    cancelAtPeriodEnd: input.cancelAtPeriodEnd ?? false,
    currentPeriodStart: input.currentPeriodStart ?? null,
    currentPeriodEnd: input.currentPeriodEnd ?? null,
  });

  return getSubscriptionByUserId(input.userId);
}

export async function recordUsageEvent(input: {
  userId?: string | null;
  name: string;
  source: 'client' | 'server' | 'stripe';
  path?: string | null;
  metadata?: Record<string, unknown> | null;
}) {
  const db = getDb();

  await db.insert(usageEvents).values({
    id: crypto.randomUUID(),
    userId: input.userId ?? null,
    name: input.name,
    source: input.source,
    path: input.path ?? null,
    metadata: input.metadata ?? null,
  });
}

export async function listRecentUsageEvents(userId: string, limit = 8) {
  const db = getDb();

  return db.query.usageEvents.findMany({
    where: eq(usageEvents.userId, userId),
    orderBy: desc(usageEvents.createdAt),
    limit,
  });
}

export async function listUsageEventCounts(userId: string) {
  const db = getDb();

  const rows = await db.query.usageEvents.findMany({
    where: eq(usageEvents.userId, userId),
  });

  return rows.reduce<Record<string, number>>((acc, event) => {
    acc[event.name] = (acc[event.name] ?? 0) + 1;
    return acc;
  }, {});
}
