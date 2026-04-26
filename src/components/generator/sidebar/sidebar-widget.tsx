import Link from 'next/link';
import { AppViewer } from '@/lib/viewer';
import { getCurrentYear } from '@/lib/utils';
import SignOutButton from '@/components/auth/sign-out-button';

export default function SidebarWidget({ viewer }: { viewer: AppViewer }) {
  return (
    <div>
      <div className="pt-5 pb-3 px-3 rounded-2xl widget-bg">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-800 dark:text-white/90 truncate">
              {viewer.name ?? 'Account Owner'}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
              {viewer.email}
            </p>
          </div>

          <span className="bg-white dark:bg-white/10 text-[#344054] dark:text-white/70 px-2 py-0.5 text-xs font-medium rounded-full capitalize">
            {viewer.planKey}
          </span>
        </div>

        <div className="mt-5 space-y-2">
          <Link
            href="/billing"
            className="rounded-full gradient-btn text-white flex gap-2 items-center justify-center text-xs font-semibold w-full px-6 py-3"
          >
            Manage Plan
          </Link>

          <SignOutButton className="rounded-full border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 flex items-center justify-center text-xs font-semibold w-full px-6 py-3 hover:bg-gray-50 dark:hover:bg-white/5" />
        </div>
      </div>
      <div className="mt-3 px-3 text-center tracking-wide text-xs text-gray-400">
        &copy; {getCurrentYear()} LaunchKit SaaS
      </div>
    </div>
  );
}
