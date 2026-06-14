'use client';

import Image from 'next/image';
import Link from 'next/link';

import { Category } from '@/constants/categories';

type HeroCategoryCardProps = {
  category: Category;
};

export function HeroCategoryCard({ category }: HeroCategoryCardProps) {
  return (
    <Link
      href={category.href}
      className="group relative overflow-hidden rounded-2xl bg-white shadow-sm transition duration-200 ease-out hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={category.imageUrl}
          alt={`${category.label} 취미 이미지`}
          fill
          className="object-cover transition duration-200 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <span className="text-sm font-semibold text-white/90">{category.label}</span>
        <p className="mt-1 text-lg font-bold text-white">{category.title}</p>
      </div>
    </Link>
  );
}
