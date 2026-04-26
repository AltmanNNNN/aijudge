import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
};

export default function PrivacyPage() {
  return (
    <section className="py-20">
      <div className="wrapper">
        <div className="max-w-[800px] mx-auto">
          <p className="text-gray-500 dark:text-gray-400 font-medium mb-2">
            Updated
            <span className="text-gray-800 ml-1 inline-block dark:text-white/90">
              25 Apr, 2026
            </span>
          </p>
          <h2 className="mb-12 text-4xl font-semibold text-gray-800 dark:text-white/90">
            Privacy Policy
          </h2>

          <div className="space-y-8">
            <section>
              <h3 className="mb-3 text-2xl font-semibold text-gray-800 dark:text-white/90">
                What this template stores
              </h3>
              <p className="text-gray-500 dark:text-gray-400 leading-7">
                By default the template stores user account details, subscription
                status, and analytics events needed to operate a SaaS product.
                You are responsible for updating this policy to match the exact
                behavior of the product you launch from the template.
              </p>
            </section>

            <section>
              <h3 className="mb-3 text-2xl font-semibold text-gray-800 dark:text-white/90">
                Billing and third-party services
              </h3>
              <p className="text-gray-500 dark:text-gray-400 leading-7">
                Payments are handled by Stripe, analytics can be handled by
                Vercel and PostHog, and your application data may be stored in
                your configured Postgres database. Replace this placeholder text
                with the vendors and legal language for your production setup.
              </p>
            </section>

            <section>
              <h3 className="mb-3 text-2xl font-semibold text-gray-800 dark:text-white/90">
                Your next step before launch
              </h3>
              <p className="text-gray-500 dark:text-gray-400 leading-7">
                This page is intentionally generic. Before shipping, customize it
                for your company, jurisdiction, retention policy, and any
                additional data flows introduced by your core feature module.
              </p>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
