'use client';

import Image from 'next/image';

import { Hobby } from '@/constants/hobbies';
import { cn } from '@/lib/utils';

type HobbyCardProps = {
  hobby: Hobby;
  className?: string;
};

export function HobbyCard({ hobby, className }: HobbyCardProps) {
  return (
    <article
      className={cn(
        'overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm transition duration-200 ease-out hover:-translate-y-1 hover:shadow-xl',
        className,
      )}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={hobby.imageUrl}
          alt={`${hobby.name} 취미 이미지`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
        />
      </div>
      <div className="p-6">
        <span className="text-sm font-semibold text-brand-500">
          {hobby.categoryLabel}
        </span>
        <h3 className="mt-3 text-xl font-bold text-neutral-800">{hobby.name}</h3>
      </div>
    </article>
  );
}
