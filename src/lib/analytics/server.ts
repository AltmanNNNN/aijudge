import 'server-only';

import { PostHog } from 'posthog-node';
import { env } from '@/env';
import { recordUsageEvent } from '@/lib/db/queries';

let posthogClient: PostHog | null | undefined;

function getPosthogServer() {
  if (posthogClient !== undefined) {
    return posthogClient;
  }

  if (!env.NEXT_PUBLIC_POSTHOG_KEY) {
    posthogClient = null;
    return posthogClient;
  }

  posthogClient = new PostHog(env.NEXT_PUBLIC_POSTHOG_KEY, {
    host: env.NEXT_PUBLIC_POSTHOG_HOST,
    flushAt: 1,
    flushInterval: 0,
  });

  return posthogClient;
}

export async function trackServerEvent(input: {
  name: string;
  userId?: string | null;
  source: 'server' | 'stripe';
  path?: string | null;
  metadata?: Record<string, unknown> | null;
}) {
  await recordUsageEvent({
    userId: input.userId ?? null,
    name: input.name,
    source: input.source,
    path: input.path ?? null,
    metadata: input.metadata ?? null,
  });

  const posthog = getPosthogServer();

  if (!posthog) return;

  posthog.capture({
    distinctId: input.userId ?? 'anonymous',
    event: input.name,
    properties: input.metadata ?? {},
  });
}
