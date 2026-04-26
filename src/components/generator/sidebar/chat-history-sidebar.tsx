'use client';

import { AppViewer } from '@/lib/viewer';
import Link from 'next/link';
import { NewChat } from './new-chat';

type PropsType = {
  isOpen: boolean;
  toggleIsOpen: () => void;
  viewer: AppViewer;
};

export default function RightSidebar({
  isOpen,
  toggleIsOpen,
  viewer,
}: PropsType) {
  return (
    <aside
      className={`max-xl:absolute inset-y-0 right-0 z-50 min-w-[288px] max-w-[288px] bg-white dark:bg-dark-primary border-l border-gray-100 dark:border-gray-800 transform transition-transform duration-300 ease-in-out xl:translate-x-0 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      <div className="p-6 flex flex-col gap-6 h-full">
        <div className="space-y-4">
          <NewChat toggleSidebar={toggleIsOpen} />

          <div className="rounded-2xl border border-gray-100 dark:border-gray-800 p-4 space-y-3">
            <p className="text-sm font-semibold text-gray-800 dark:text-white/90">
              Quick Actions
            </p>
            <Link
              href="/dashboard"
              onClick={toggleIsOpen}
              className="block text-sm text-gray-500 dark:text-gray-400 hover:text-primary-500"
            >
              View dashboard
            </Link>
            <Link
              href="/billing"
              onClick={toggleIsOpen}
              className="block text-sm text-gray-500 dark:text-gray-400 hover:text-primary-500"
            >
              Open billing
            </Link>
            <Link
              href="/settings"
              onClick={toggleIsOpen}
              className="block text-sm text-gray-500 dark:text-gray-400 hover:text-primary-500"
            >
              Account settings
            </Link>
          </div>

          <div className="rounded-2xl border border-gray-100 dark:border-gray-800 p-4">
            <p className="text-sm font-semibold text-gray-800 dark:text-white/90">
              Template Status
            </p>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Logged in as {viewer.email}. Your current plan is{' '}
              <span className="capitalize">{viewer.planKey}</span>.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
