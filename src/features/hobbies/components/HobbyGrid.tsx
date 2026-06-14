'use client';

import { Hobby } from '@/constants/hobbies';
import { HobbyCard } from '@/features/hobbies/components/HobbyCard';

type HobbyGridProps = {
  hobbies: Hobby[];
};

export function HobbyGrid({ hobbies }: HobbyGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {hobbies.map((hobby) => (
        <HobbyCard key={hobby.id} hobby={hobby} />
      ))}
    </div>
  );
}
