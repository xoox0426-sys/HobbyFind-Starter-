'use client';

import { HOBBIES } from '@/constants/hobbies';
import { CategoryFilter } from '@/features/hobbies/components/CategoryFilter';
import { HobbyGrid } from '@/features/hobbies/components/HobbyGrid';
import { HeroSection } from '@/features/home/components/HeroSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <section className="mx-auto max-w-7xl px-6 py-8">
        <CategoryFilter />
        <div className="mt-8">
          <HobbyGrid hobbies={HOBBIES} />
        </div>
      </section>
    </>
  );
}
