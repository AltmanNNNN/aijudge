import { authValidation } from '@/lib/zod/auth.schema';
import { createUser, getUserByEmail } from '@/lib/db/queries';
import { hashPassword } from '@/lib/auth/password';
import { analyticsEvents } from '@/lib/analytics/events';
import { trackServerEvent } from '@/lib/analytics/server';

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = authValidation.register.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      {
        message: parsed.error.issues[0]?.message ?? 'Invalid signup payload.',
      },
      { status: 400 }
    );
  }

  const email = parsed.data.email.toLowerCase();
  const existingUser = await getUserByEmail(email);

  if (existingUser) {
    return Response.json(
      {
        message: 'An account with this email already exists.',
      },
      { status: 409 }
    );
  }

  const passwordHash = await hashPassword(parsed.data.password);
  const name = `${parsed.data.firstName} ${parsed.data.lastName}`.trim();
  const userId = crypto.randomUUID();

  await createUser({
    id: userId,
    email,
    name,
    passwordHash,
  });

  await trackServerEvent({
    name: analyticsEvents.signUpCompleted,
    userId,
    source: 'server',
    metadata: {
      email,
    },
  });

  return Response.json({
    message: 'Account created successfully.',
  });
}
