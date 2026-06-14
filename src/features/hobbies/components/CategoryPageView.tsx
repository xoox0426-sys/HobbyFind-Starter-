'use client';

import { CategoryId, getCategoryById } from '@/constants/categories';
import { getHobbiesByCategory } from '@/constants/hobbies';
import { CategoryHeader } from '@/features/hobbies/components/CategoryHeader';
import { HobbyGrid } from '@/features/hobbies/components/HobbyGrid';

type CategoryPageViewProps = {
  categoryId: CategoryId;
};

export function CategoryPageView({ categoryId }: CategoryPageViewProps) {
  const category = getCategoryById(categoryId);
  const hobbies = getHobbiesByCategory(categoryId);

  return (
    <>
      <CategoryHeader category={category} />
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <HobbyGrid hobbies={hobbies} />
      </section>
    </>
  );
}
