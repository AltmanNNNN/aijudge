'use client';

import { signOut } from 'next-auth/react';
import { useState } from 'react';

type SignOutButtonProps = {
  className?: string;
  label?: string;
};

export default function SignOutButton({
  className,
  label = 'Sign Out',
}: SignOutButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <button
      type="button"
      className={className}
      disabled={isLoading}
      onClick={async () => {
        setIsLoading(true);
        await signOut({
          callbackUrl: '/',
        });
      }}
    >
      {isLoading ? 'Signing out...' : label}
    </button>
  );
}
