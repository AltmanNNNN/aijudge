import { auth } from '@/auth';
import GeneratorWrapper from '@/components/generator/generator-wrapper';
import { getSubscriptionByUserId } from '@/lib/db/queries';
import { AppViewer } from '@/lib/viewer';
import { redirect } from 'next/navigation';

export default async function GeneratorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect('/signin?next=/dashboard');
  }

  const subscription = await getSubscriptionByUserId(session.user.id).catch(
    () => null
  );

  const viewer: AppViewer = {
    id: session.user.id,
    name: session.user.name ?? null,
    email: session.user.email ?? null,
    role: session.user.role,
    planKey: subscription?.planKey ?? 'free',
  };

  return <GeneratorWrapper viewer={viewer}>{children}</GeneratorWrapper>;
}
