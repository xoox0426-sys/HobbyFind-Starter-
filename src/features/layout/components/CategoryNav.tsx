'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  CATEGORIES,
  CategoryId,
  getActiveCategoryFromPath,
} from '@/constants/categories';
import { cn } from '@/lib/utils';

type CategoryNavProps = {
  activeCategory?: CategoryId | null;
  className?: string;
};

export function CategoryNav({ activeCategory, className }: CategoryNavProps) {
  const pathname = usePathname();
  const resolvedActiveCategory =
    activeCategory !== undefined
      ? activeCategory
      : getActiveCategoryFromPath(pathname);

  return (
    <nav className={cn('flex flex-wrap gap-3', className)}>
      {CATEGORIES.map((category) => {
        const isActive = resolvedActiveCategory === category.id;

        return (
          <Link
            key={category.id}
            href={category.href}
            className={cn(
              'rounded-full px-5 py-2 text-sm font-medium transition duration-200 ease-out min-h-[44px] inline-flex items-center',
              isActive
                ? 'bg-brand-500 font-semibold text-white hover:bg-brand-600'
                : 'border border-neutral-200 text-neutral-700 hover:bg-neutral-100',
            )}
          >
            {category.label}
          </Link>
        );
      })}
    </nav>
  );
}
