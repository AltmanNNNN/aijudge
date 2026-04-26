import { z } from 'zod';

const optionalNonEmptyString = z.preprocess(
  (value) => (value === '' ? undefined : value),
  z.string().min(1).optional()
);

const optionalUrl = z.preprocess(
  (value) => (value === '' ? undefined : value),
  z.string().url().optional()
);

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  DATABASE_URL: optionalNonEmptyString,
  AUTH_SECRET: z.preprocess(
    (value) => (value === '' ? undefined : value),
    z.string().min(1).default('change-me-before-production')
  ),
  OPENAI_API_KEY: optionalNonEmptyString,
  STRIPE_SECRET_KEY: optionalNonEmptyString,
  STRIPE_WEBHOOK_SECRET: optionalNonEmptyString,
  NEXT_PUBLIC_APP_URL: optionalUrl,
  NEXT_PUBLIC_POSTHOG_KEY: optionalNonEmptyString,
  NEXT_PUBLIC_POSTHOG_HOST: z.string().url().default('https://app.posthog.com'),
});

const parsed = envSchema.parse({
  ...process.env,
  NEXT_PUBLIC_POSTHOG_HOST:
    process.env.NEXT_PUBLIC_POSTHOG_HOST ?? 'https://app.posthog.com',
});

export const env = parsed;

export function getAppUrl() {
  return env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';
}
