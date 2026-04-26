import 'server-only';

import { auth } from '@/auth';
import { getUserById } from '@/lib/db/queries';

export async function getCurrentUser() {
  const session = await auth();

  if (!session?.user?.id) {
    return null;
  }

  return getUserById(session.user.id);
}
