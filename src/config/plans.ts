export type BillingInterval = 'monthly' | 'yearly';
export type PlanKey = 'free' | 'starter' | 'pro' | 'enterprise';

export type PlanDefinition = {
  key: PlanKey;
  name: string;
  description: string;
  cta: string;
  featured?: boolean;
  contactOnly?: boolean;
  features: string[];
  prices: {
    monthly: {
      amount: number | null;
      label: string;
      stripePriceId: string | null;
    };
    yearly: {
      amount: number | null;
      label: string;
      stripePriceId: string | null;
    };
  };
};

export const billingPeriods: Array<{
  key: BillingInterval;
  label: string;
  saving: string | null;
}> = [
  {
    key: 'monthly',
    label: 'Monthly',
    saving: null,
  },
  {
    key: 'yearly',
    label: 'Yearly',
    saving: '20%',
  },
];

export const plans: PlanDefinition[] = [
  {
    key: 'free',
    name: 'Free',
    description:
      'Best for validating a new idea with a branded landing page, auth flow, and a starter dashboard.',
    cta: 'Get Started',
    features: [
      'Landing pages and dashboard shell',
      'Email/password authentication',
      'Basic analytics events',
      'One swappable core feature',
    ],
    prices: {
      monthly: {
        amount: 0,
        label: '$0',
        stripePriceId: null,
      },
      yearly: {
        amount: 0,
        label: '$0',
        stripePriceId: null,
      },
    },
  },
  {
    key: 'starter',
    name: 'Starter',
    description:
      'For solo builders who want a production-ready stack with billing and customer insights.',
    cta: 'Upgrade to Starter',
    featured: true,
    features: [
      'Everything in Free',
      'Stripe subscription billing',
      'PostHog + Vercel analytics hooks',
      'Usage event tracking',
      'Priority template updates',
    ],
    prices: {
      monthly: {
        amount: 19,
        label: '$19',
        stripePriceId:
          process.env.NEXT_PUBLIC_STRIPE_STARTER_MONTHLY_PRICE_ID ?? null,
      },
      yearly: {
        amount: 190,
        label: '$190',
        stripePriceId:
          process.env.NEXT_PUBLIC_STRIPE_STARTER_YEARLY_PRICE_ID ?? null,
      },
    },
  },
  {
    key: 'pro',
    name: 'Pro',
    description:
      'For teams that need higher usage ceilings, internal admin tooling, and more operational controls.',
    cta: 'Upgrade to Pro',
    features: [
      'Everything in Starter',
      'Admin-ready data model',
      'Subscription portal support',
      'Server-side event ingestion',
      'Priority production support',
    ],
    prices: {
      monthly: {
        amount: 49,
        label: '$49',
        stripePriceId: process.env.NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID ?? null,
      },
      yearly: {
        amount: 470,
        label: '$470',
        stripePriceId: process.env.NEXT_PUBLIC_STRIPE_PRO_YEARLY_PRICE_ID ?? null,
      },
    },
  },
  {
    key: 'enterprise',
    name: 'Enterprise',
    description:
      'For larger deployments that need custom limits, support, and deeper compliance requirements.',
    cta: 'Talk to Sales',
    contactOnly: true,
    features: [
      'Everything in Pro',
      'Custom quota and tenancy options',
      'SLA and onboarding support',
      'White-glove implementation help',
    ],
    prices: {
      monthly: {
        amount: null,
        label: "Let's talk",
        stripePriceId: null,
      },
      yearly: {
        amount: null,
        label: "Let's talk",
        stripePriceId: null,
      },
    },
  },
];

export function getPlanByKey(planKey: PlanKey) {
  return plans.find((plan) => plan.key === planKey);
}

export function findPlanByStripePriceId(priceId: string | null | undefined) {
  if (!priceId) return undefined;

  return plans.find(
    (plan) =>
      plan.prices.monthly.stripePriceId === priceId ||
      plan.prices.yearly.stripePriceId === priceId
  );
}
