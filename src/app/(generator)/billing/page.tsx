import Link from 'next/link';
import { CheckoutButton } from '@/components/billing/checkout-button';
import { PortalButton } from '@/components/billing/portal-button';
import { billingPeriods, plans } from '@/config/plans';
import { getCurrentUser } from '@/lib/auth/get-current-user';
import { getSubscriptionByUserId } from '@/lib/db/queries';
import { redirect } from 'next/navigation';

type PageProps = {
  searchParams: Promise<{
    checkout?: string;
  }>;
};

export default async function BillingPage({ searchParams }: PageProps) {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/signin?next=/billing');
  }

  const resolvedSearchParams = await searchParams;
  const subscription = await getSubscriptionByUserId(user.id).catch(() => null);

  return (
    <main className="flex-1 overflow-y-auto custom-scrollbar px-5 py-8 md:px-10">
      <div className="max-w-6xl mx-auto space-y-8">
        <section className="rounded-[28px] bg-white dark:bg-dark-primary p-8 shadow-one border border-gray-100 dark:border-gray-800">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium text-primary-500">Billing</p>
              <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white/90">
                Subscription and payments
              </h1>
              <p className="mt-3 max-w-2xl text-gray-500 dark:text-gray-400">
                Use Stripe Checkout to start a subscription and the Stripe
                customer portal to manage invoices or cancel later.
              </p>
            </div>

            {subscription?.stripeSubscriptionId ? (
              <PortalButton className="inline-flex items-center justify-center rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-5 py-3 text-sm font-semibold">
                Open Billing Portal
              </PortalButton>
            ) : (
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center rounded-full border border-gray-200 dark:border-gray-700 px-5 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300"
              >
                Compare Plans
              </Link>
            )}
          </div>

          {resolvedSearchParams.checkout === 'success' && (
            <div className="mt-6 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              Checkout completed. Stripe will sync your subscription status here
              in a few moments.
            </div>
          )}
        </section>

        <section className="rounded-[24px] bg-white dark:bg-dark-primary p-6 shadow-one border border-gray-100 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white/90">
            Current subscription
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-4">
            <div className="rounded-2xl bg-gray-50 dark:bg-white/5 p-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">Plan</p>
              <p className="mt-2 text-lg font-semibold capitalize text-gray-900 dark:text-white/90">
                {subscription?.planKey ?? 'free'}
              </p>
            </div>
            <div className="rounded-2xl bg-gray-50 dark:bg-white/5 p-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">Status</p>
              <p className="mt-2 text-lg font-semibold capitalize text-gray-900 dark:text-white/90">
                {subscription?.status ?? 'inactive'}
              </p>
            </div>
            <div className="rounded-2xl bg-gray-50 dark:bg-white/5 p-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Current period end
              </p>
              <p className="mt-2 text-lg font-semibold text-gray-900 dark:text-white/90">
                {subscription?.currentPeriodEnd
                  ? new Date(subscription.currentPeriodEnd).toLocaleDateString()
                  : 'N/A'}
              </p>
            </div>
            <div className="rounded-2xl bg-gray-50 dark:bg-white/5 p-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Customer portal
              </p>
              <p className="mt-2 text-lg font-semibold text-gray-900 dark:text-white/90">
                {subscription?.stripeCustomerId ? 'Ready' : 'Unavailable'}
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-4 xl:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.key}
              className="rounded-[24px] bg-white dark:bg-dark-primary p-6 shadow-one border border-gray-100 dark:border-gray-800"
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white/90">
                  {plan.name}
                </h2>
                {subscription?.planKey === plan.key && (
                  <span className="rounded-full bg-primary-50 px-2 py-1 text-xs font-semibold text-primary-600 dark:bg-primary-500/10 dark:text-primary-300">
                    Current
                  </span>
                )}
              </div>

              <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                {plan.description}
              </p>

              <div className="mt-5 space-y-2">
                {plan.contactOnly && (
                  <Link
                    href="/contact"
                    className="flex items-center justify-between rounded-2xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-3 text-sm font-semibold"
                  >
                    <span>Custom plan</span>
                    <span>Talk to sales</span>
                  </Link>
                )}

                {billingPeriods.map((period) => {
                  const price = plan.prices[period.key];

                  if (plan.contactOnly) {
                    return null;
                  }

                  if (plan.key === 'free') {
                    return (
                      <Link
                        key={period.key}
                        href="/dashboard"
                        className="flex items-center justify-between rounded-2xl border border-gray-200 dark:border-gray-700 px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300"
                      >
                        <span>{period.label}</span>
                        <span>{price.label}</span>
                      </Link>
                    );
                  }

                  if (plan.key !== 'starter' && plan.key !== 'pro') {
                    return null;
                  }

                  return (
                    <CheckoutButton
                      key={period.key}
                      planKey={plan.key}
                      billingInterval={period.key}
                      className="flex w-full items-center justify-between rounded-2xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-3 text-sm font-semibold"
                    >
                      <span>{period.label}</span>
                      <span>{price.label}</span>
                    </CheckoutButton>
                  );
                })}
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
