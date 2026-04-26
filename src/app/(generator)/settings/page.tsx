import SignOutButton from '@/components/auth/sign-out-button';
import { getCurrentUser } from '@/lib/auth/get-current-user';
import { redirect } from 'next/navigation';

export default async function SettingsPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/signin?next=/settings');
  }

  return (
    <main className="flex-1 overflow-y-auto custom-scrollbar px-5 py-8 md:px-10">
      <div className="max-w-4xl mx-auto space-y-8">
        <section className="rounded-[28px] bg-white dark:bg-dark-primary p-8 shadow-one border border-gray-100 dark:border-gray-800">
          <p className="text-sm font-medium text-primary-500">Settings</p>
          <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white/90">
            Account settings
          </h1>
          <p className="mt-3 max-w-2xl text-gray-500 dark:text-gray-400">
            This screen is intentionally simple: it gives every product cloned
            from the template a place for account management, plan awareness,
            and future preferences.
          </p>
        </section>

        <section className="rounded-[24px] bg-white dark:bg-dark-primary p-6 shadow-one border border-gray-100 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white/90">
            Account profile
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-gray-50 dark:bg-white/5 p-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">Name</p>
              <p className="mt-2 text-lg font-semibold text-gray-900 dark:text-white/90">
                {user.name}
              </p>
            </div>
            <div className="rounded-2xl bg-gray-50 dark:bg-white/5 p-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
              <p className="mt-2 text-lg font-semibold text-gray-900 dark:text-white/90">
                {user.email}
              </p>
            </div>
            <div className="rounded-2xl bg-gray-50 dark:bg-white/5 p-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">Role</p>
              <p className="mt-2 text-lg font-semibold capitalize text-gray-900 dark:text-white/90">
                {user.role}
              </p>
            </div>
            <div className="rounded-2xl bg-gray-50 dark:bg-white/5 p-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Stripe customer
              </p>
              <p className="mt-2 text-lg font-semibold text-gray-900 dark:text-white/90">
                {user.stripeCustomerId ? 'Connected' : 'Not created yet'}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <SignOutButton className="inline-flex items-center justify-center rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-5 py-3 text-sm font-semibold" />
          </div>
        </section>
      </div>
    </main>
  );
}
