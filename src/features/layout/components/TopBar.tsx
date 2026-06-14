'use client';

import Link from 'next/link';

import { CategoryNav } from '@/features/layout/components/CategoryNav';

export function TopBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 sm:h-20 sm:flex-row sm:items-center sm:justify-between sm:py-0">
        <Link
          href="/"
          className="text-xl font-bold text-neutral-800 transition hover:text-brand-500"
        >
          HobbyFind
        </Link>
        <CategoryNav />
      </div>
    </header>
  );
}
