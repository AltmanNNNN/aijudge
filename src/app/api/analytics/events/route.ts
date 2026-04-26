import { auth } from '@/auth';
import { trackServerEvent } from '@/lib/analytics/server';
import { z } from 'zod';

const analyticsPayloadSchema = z.object({
  name: z.string().min(1),
  metadata: z.record(z.string(), z.unknown()).optional(),
  path: z.string().optional(),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = analyticsPayloadSchema.safeParse(body);

  if (!parsed.success) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const session = await auth();

  try {
    await trackServerEvent({
      name: parsed.data.name,
      userId: session?.user?.id ?? null,
      source: 'server',
      path: parsed.data.path ?? null,
      metadata: parsed.data.metadata ?? null,
    });
  } catch {
    return Response.json({ ok: true }, { status: 202 });
  }

  return Response.json({ ok: true });
}
