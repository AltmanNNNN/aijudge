import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth/get-current-user';
import {
  getSubscriptionByUserId,
  listRecentUsageEvents,
  listUsageEventCounts,
} from '@/lib/db/queries';
import type { UsageEvent } from '@/lib/db/schema';
import { analyticsEvents } from '@/lib/analytics/events';
import { coreFeature } from '@/modules/core-feature/config';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/signin?next=/dashboard');
  }

  const [subscription, recentEvents, usageCounts] = await Promise.all([
    getSubscriptionByUserId(user.id).catch(() => null),
    listRecentUsageEvents(user.id, 6).catch(() => [] as UsageEvent[]),
    listUsageEventCounts(user.id).catch(() => ({} as Record<string, number>)),
  ]);

  const totalFeatureRuns =
    usageCounts[analyticsEvents.featureCompleted] ??
    usageCounts[analyticsEvents.featureSubmitted] ??
    0;

  return (
    <main className="flex-1 overflow-y-auto custom-scrollbar px-5 py-8 md:px-10">
      <div className="max-w-6xl mx-auto space-y-8">
        <section className="rounded-[28px] bg-white dark:bg-dark-primary p-8 shadow-one border border-gray-100 dark:border-gray-800">
          <p className="text-sm font-medium text-primary-500">Workspace</p>
          <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white/90">
            Welcome back, {user.name.split(' ')[0]}.
          </h1>
          <p className="mt-3 max-w-2xl text-gray-500 dark:text-gray-400">
            This dashboard is the reusable control center of the template. Keep
            the shell, billing, analytics, and auth. Swap only the core feature
            when you launch the next product.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={coreFeature.route}
              className="inline-flex items-center rounded-full bg-primary-500 px-5 py-3 text-sm font-semibold text-white hover:bg-primary-600 transition"
            >
              Open {coreFeature.name}
            </Link>
            <Link
              href="/billing"
              className="inline-flex items-center rounded-full border border-gray-200 dark:border-gray-700 px-5 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 transition"
            >
              Manage Billing
            </Link>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <div className="rounded-[24px] bg-white dark:bg-dark-primary p-6 shadow-one border border-gray-100 dark:border-gray-800">
            <p className="text-sm text-gray-500 dark:text-gray-400">Current plan</p>
            <p className="mt-3 text-2xl font-semibold capitalize text-gray-900 dark:text-white/90">
              {subscription?.planKey ?? 'free'}
            </p>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Status: {subscription?.status ?? 'inactive'}
            </p>
          </div>

          <div className="rounded-[24px] bg-white dark:bg-dark-primary p-6 shadow-one border border-gray-100 dark:border-gray-800">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Core feature runs
            </p>
            <p className="mt-3 text-2xl font-semibold text-gray-900 dark:text-white/90">
              {totalFeatureRuns}
            </p>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Captured via the built-in analytics event pipeline.
            </p>
          </div>

          <div className="rounded-[24px] bg-white dark:bg-dark-primary p-6 shadow-one border border-gray-100 dark:border-gray-800">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Recent activity
            </p>
            <p className="mt-3 text-2xl font-semibold text-gray-900 dark:text-white/90">
              {recentEvents.length}
            </p>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Server events, billing syncs, and feature usage are all stored in
              one place.
            </p>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
          <div className="rounded-[24px] bg-white dark:bg-dark-primary p-6 shadow-one border border-gray-100 dark:border-gray-800">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white/90">
                  Recent Events
                </h2>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  The template records user activity for product analytics and
                  internal debugging.
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              {recentEvents.length > 0 ? (
                recentEvents.map((event: UsageEvent) => (
                  <div
                    key={event.id}
                    className="rounded-2xl border border-gray-100 dark:border-gray-800 px-4 py-3"
                  >
                    <p className="text-sm font-medium text-gray-900 dark:text-white/90">
                      {event.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                      {new Date(event.createdAt).toLocaleString()}
                    </p>
                  </div>
                ))
              ) : (
                <div className="rounded-2xl border border-dashed border-gray-200 dark:border-gray-700 px-4 py-6 text-sm text-gray-500 dark:text-gray-400">
                  No analytics events yet. Open the core feature and submit your
                  first action to see usage data here.
                </div>
              )}
            </div>
          </div>

          <div className="rounded-[24px] bg-white dark:bg-dark-primary p-6 shadow-one border border-gray-100 dark:border-gray-800">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white/90">
              Core Feature Module
            </h2>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              {coreFeature.shortDescription}
            </p>

            <div className="mt-6 rounded-2xl bg-gray-50 dark:bg-white/5 p-5">
              <p className="text-xs uppercase tracking-wide text-gray-400">
                Current example
              </p>
              <h3 className="mt-2 text-xl font-semibold text-gray-900 dark:text-white/90">
                {coreFeature.name}
              </h3>
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Replace this module with your next differentiating feature while
                leaving auth, billing, analytics, and the dashboard untouched.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
