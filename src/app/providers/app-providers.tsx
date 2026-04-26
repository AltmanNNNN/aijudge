'use client';

import { ThemeProvider } from 'next-themes';
import { PostHogProvider } from './posthog-provider';
import { ToasterProvider } from './toaster';

export function AppProviders({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ThemeProvider disableTransitionOnChange>
      <PostHogProvider>
        <ToasterProvider />
        {children}
      </PostHogProvider>
    </ThemeProvider>
  );
}
