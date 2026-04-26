'use client';

import { BillingInterval, PlanKey } from '@/config/plans';
import { trackClientEvent } from '@/lib/analytics/client';
import { analyticsEvents } from '@/lib/analytics/events';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

type CheckoutButtonProps = {
  planKey: Extract<PlanKey, 'starter' | 'pro'>;
  billingInterval: BillingInterval;
  className: string;
  children: React.ReactNode;
};

export function CheckoutButton({
  planKey,
  billingInterval,
  className,
  children,
}: CheckoutButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  return (
    <button
      type="button"
      className={className}
      disabled={isLoading}
      onClick={async () => {
        setIsLoading(true);

        try {
          await trackClientEvent({
            name: analyticsEvents.checkoutStarted,
            metadata: {
              planKey,
              billingInterval,
            },
            path: window.location.pathname,
          });

          const response = await fetch('/api/stripe/checkout', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              planKey,
              billingInterval,
            }),
          });

          const payload = await response.json().catch(() => null);

          if (response.status === 401) {
            router.push(`/signin?next=/pricing`);
            return;
          }

          if (!response.ok || !payload?.url) {
            throw new Error(
              payload?.message ?? 'Unable to create Stripe checkout session.'
            );
          }

          window.location.assign(payload.url);
        } catch (error) {
          toast.error(
            error instanceof Error ? error.message : 'Checkout failed.'
          );
          setIsLoading(false);
        }
      }}
    >
      {isLoading ? 'Redirecting...' : children}
    </button>
  );
}
