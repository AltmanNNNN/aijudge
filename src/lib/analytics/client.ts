type EventPayload = {
  name: string;
  metadata?: Record<string, unknown>;
  path?: string;
};

export async function trackClientEvent(payload: EventPayload) {
  if (typeof window === 'undefined') return;

  const posthog = (window as Window & {
    posthog?: { capture: (name: string, props?: Record<string, unknown>) => void };
  }).posthog;

  if (posthog) {
    posthog.capture(payload.name, payload.metadata);
  }

  try {
    await fetch('/api/analytics/events', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      keepalive: true,
    });
  } catch {
    // Ignore analytics failures so product flows stay responsive.
  }
}
