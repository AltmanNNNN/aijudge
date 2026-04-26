import FaqAccordion from '@/components/sections/faq-accordion';
import PricingSection from '@/components/sections/pricing';
import { productConfig } from '@/config/product';
import { coreFeature } from '@/modules/core-feature/config';
import Link from 'next/link';

const platformFeatures = [
  {
    title: 'Authentication',
    description:
      'Email signup and login are already wired so every new product starts with accounts and protected routes.',
  },
  {
    title: 'Stripe Billing',
    description:
      'Hosted checkout, customer portal, subscription sync, and plan-aware UI all come prebuilt.',
  },
  {
    title: 'Analytics',
    description:
      'Vercel analytics, PostHog hooks, and a database-backed event log give you traffic and product usage visibility.',
  },
  {
    title: 'Deployable App Shell',
    description:
      'Marketing pages, dashboard, settings, and billing are already structured for Vercel deployment.',
  },
];

const workflowSteps = [
  'Clone the repo and connect Postgres on Vercel.',
  'Add Stripe price IDs and webhook secrets.',
  'Swap the sample core feature with your product workflow.',
  'Ship previews from pull requests and promote to production.',
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="wrapper">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-flex items-center rounded-full bg-primary-50 px-4 py-2 text-sm font-semibold text-primary-600 dark:bg-primary-500/10 dark:text-primary-300">
              Launch-ready SaaS template
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-900 dark:text-white/90 md:text-6xl">
              {productConfig.headline}
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-base leading-7 text-gray-500 dark:text-gray-400 md:text-lg">
              {productConfig.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={productConfig.primaryCta.href}
                className="inline-flex items-center justify-center rounded-full bg-primary-500 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-600 transition"
              >
                {productConfig.primaryCta.label}
              </Link>
              <Link
                href={productConfig.secondaryCta.href}
                className="inline-flex items-center justify-center rounded-full border border-gray-200 dark:border-gray-700 px-6 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 transition"
              >
                {productConfig.secondaryCta.label}
              </Link>
            </div>
          </div>

          <div className="mt-14 grid gap-4 lg:grid-cols-4">
            {platformFeatures.map((feature) => (
              <div
                key={feature.title}
                className="rounded-[24px] border border-gray-100 dark:border-gray-800 bg-white dark:bg-dark-primary p-6 shadow-one"
              >
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white/90">
                  {feature.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-gray-500 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-24 dark:bg-dark-primary">
        <div className="wrapper">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[28px] bg-white dark:bg-dark-secondary p-8 shadow-one border border-gray-100 dark:border-gray-800">
              <p className="text-sm font-medium text-primary-500">Default module</p>
              <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white/90">
                {coreFeature.name}
              </h2>
              <p className="mt-4 text-base leading-7 text-gray-500 dark:text-gray-400">
                The sample core feature is a text generator, but this is the
                only part you are expected to swap between products. The rest of
                the platform stays intact.
              </p>
              <Link
                href={coreFeature.route}
                className="mt-6 inline-flex items-center rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-5 py-3 text-sm font-semibold"
              >
                Try the sample feature
              </Link>
            </div>

            <div className="rounded-[28px] bg-gray-900 p-8 text-white">
              <p className="text-sm font-medium text-primary-300">
                What stays fixed
              </p>
              <ul className="mt-6 space-y-4">
                {workflowSteps.map((step) => (
                  <li
                    key={step}
                    className="rounded-2xl border border-white/10 px-4 py-4 text-sm leading-6 text-white/80"
                  >
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <PricingSection />
      <FaqAccordion />
    </>
  );
}
