export const productConfig = {
  name: 'LaunchKit SaaS',
  shortName: 'LaunchKit',
  description:
    'A reusable Next.js SaaS template with auth, billing, analytics, and a swappable core feature module.',
  headline: 'Ship the next SaaS idea without rebuilding the foundation.',
  subheadline:
    'Keep auth, billing, analytics, and deployment fixed. Replace only the core feature and launch fast.',
  primaryCta: {
    label: 'Start Building',
    href: '/signup',
  },
  secondaryCta: {
    label: 'Explore Demo',
    href: '/text-generator',
  },
  supportEmail: 'support@example.com',
  companyName: 'LaunchKit Studio',
  legalLinks: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;
