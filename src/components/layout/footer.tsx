import { productConfig } from '@/config/product';
import { getCurrentYear } from '@/lib/utils';
import { coreFeature } from '@/modules/core-feature/config';
import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gray-900">
      <div className="relative z-10 py-16 xl:py-24">
        <div className="container px-5 mx-auto sm:px-7">
          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <Link href="/" className="inline-flex items-center gap-3 mb-6">
                <Image
                  src="/images/logo-white.svg"
                  alt={`${productConfig.shortName} logo`}
                  width={144}
                  height={32}
                />
                <span className="inline-block px-2 py-0.5 rounded-full bg-white/10 text-white text-xs font-medium">
                  Template
                </span>
              </Link>

              <p className="text-sm leading-6 text-gray-400 max-w-md">
                {productConfig.description}
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-white mb-5">Product</h2>
              <div className="space-y-3">
                <Link
                  href="/dashboard"
                  className="block text-sm text-gray-400 hover:text-white"
                >
                  Dashboard
                </Link>
                <Link
                  href={coreFeature.route}
                  className="block text-sm text-gray-400 hover:text-white"
                >
                  {coreFeature.name}
                </Link>
                <Link
                  href="/billing"
                  className="block text-sm text-gray-400 hover:text-white"
                >
                  Billing
                </Link>
              </div>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-white mb-5">Company</h2>
              <div className="space-y-3">
                <Link
                  href="/pricing"
                  className="block text-sm text-gray-400 hover:text-white"
                >
                  Pricing
                </Link>
                <Link
                  href="/contact"
                  className="block text-sm text-gray-400 hover:text-white"
                >
                  Contact
                </Link>
                <Link
                  href="/privacy"
                  className="block text-sm text-gray-400 hover:text-white"
                >
                  Privacy
                </Link>
              </div>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-white mb-5">Support</h2>
              <div className="space-y-3">
                <a
                  href={`mailto:${productConfig.supportEmail}`}
                  className="block text-sm text-gray-400 hover:text-white"
                >
                  {productConfig.supportEmail}
                </a>
                <p className="text-sm text-gray-400">
                  Deploy on Vercel, connect Postgres, add Stripe price IDs, and
                  swap the core module.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-6 text-sm text-gray-500 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <p>
              &copy; {getCurrentYear()} {productConfig.companyName}. Built for
              rapid SaaS launches.
            </p>
            <div className="flex items-center gap-4">
              {productConfig.legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
