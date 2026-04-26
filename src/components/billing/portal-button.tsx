'use client';

import { useState } from 'react';
import { toast } from 'sonner';

type PortalButtonProps = {
  className: string;
  children: React.ReactNode;
};

export function PortalButton({ className, children }: PortalButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <button
      type="button"
      className={className}
      disabled={isLoading}
      onClick={async () => {
        setIsLoading(true);

        try {
          const response = await fetch('/api/stripe/portal', {
            method: 'POST',
          });

          const payload = await response.json().catch(() => null);

          if (!response.ok || !payload?.url) {
            throw new Error(
              payload?.message ?? 'Unable to open the billing portal.'
            );
          }

          window.location.assign(payload.url);
        } catch (error) {
          toast.error(
            error instanceof Error ? error.message : 'Billing portal failed.'
          );
          setIsLoading(false);
        }
      }}
    >
      {isLoading ? 'Opening...' : children}
    </button>
  );
}
