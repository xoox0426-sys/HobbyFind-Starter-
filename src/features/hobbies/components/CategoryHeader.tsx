'use client';

import { Category } from '@/constants/categories';

type CategoryHeaderProps = {
  category: Category;
};

export function CategoryHeader({ category }: CategoryHeaderProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <p className="text-sm font-semibold text-brand-500">{category.label}</p>
      <h1 className="mt-2 text-4xl font-bold text-neutral-800">{category.title}</h1>
      <p className="mt-4 text-lg text-neutral-600">{category.description}</p>
    </section>
  );
}
