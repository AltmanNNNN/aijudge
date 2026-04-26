import type { Metadata } from 'next';
import './globals.css';
import { AppProviders } from './providers/app-providers';
import { productConfig } from '@/config/product';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

export const metadata: Metadata = {
  title: {
    default: productConfig.name,
    template: `%s | ${productConfig.shortName}`,
  },
  description: productConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="bg-gray-50 dark:bg-dark-secondary min-h-screen flex flex-col antialiased"
      >
        <AppProviders>
          <div className="isolate flex flex-col flex-1">{children}</div>
          <Analytics />
          <SpeedInsights />
        </AppProviders>
      </body>
    </html>
  );
}
