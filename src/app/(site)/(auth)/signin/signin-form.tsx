'use client';

import { Input, PasswordInput } from '@/components/ui/inputs';
import { Label } from '@/components/ui/label';
import { trackClientEvent } from '@/lib/analytics/client';
import { analyticsEvents } from '@/lib/analytics/events';
import { authValidation } from '@/lib/zod/auth.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { signIn } from 'next-auth/react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

type Inputs = z.infer<typeof authValidation.login>;

export default function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get('next') ?? '/dashboard';
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<Inputs>({
    resolver: zodResolver(authValidation.login),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  async function onSubmit(data: Inputs) {
    setIsLoading(true);

    const result = await signIn('credentials', {
      email: data.email,
      password: data.password,
      redirect: false,
    });

    if (result?.error) {
      toast.error('Incorrect email or password.');
      setIsLoading(false);
      return;
    }

    await trackClientEvent({
      name: analyticsEvents.loginCompleted,
      metadata: {
        email: data.email,
      },
      path: '/signin',
    });

    router.push(nextUrl);
    router.refresh();
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <div className="grid gap-5">
        <Controller
          control={form.control}
          name="email"
          render={({ field, fieldState }) => (
            <div>
              <Label htmlFor="signin-email">Email address</Label>
              <Input
                id="signin-email"
                type="email"
                placeholder="you@example.com"
                disabled={isLoading}
                error={Boolean(fieldState.error?.message)}
                {...field}
              />
              {fieldState.error?.message && (
                <p className="text-red-500 text-sm mt-1.5">
                  {fieldState.error.message}
                </p>
              )}
            </div>
          )}
        />

        <Controller
          control={form.control}
          name="password"
          render={({ field, fieldState }) => (
            <PasswordInput
              label="Password"
              placeholder="Enter your password"
              disabled={isLoading}
              error={fieldState.error?.message}
              {...field}
            />
          )}
        />

        <div className="flex items-center justify-end">
          <Link href="/reset-password" className="text-primary-500 text-sm">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="bg-primary-500 hover:bg-primary-600 transition py-3 px-6 w-full font-medium text-white text-sm rounded-full"
        >
          {isLoading ? 'Signing in...' : 'Sign In'}
        </button>
      </div>
    </form>
  );
}
