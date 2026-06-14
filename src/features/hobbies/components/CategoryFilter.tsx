'use client';

import { CategoryNav } from '@/features/layout/components/CategoryNav';

export function CategoryFilter() {
  return (
    <section aria-label="카테고리 필터">
      <CategoryNav activeCategory={null} />
    </section>
  );
}
