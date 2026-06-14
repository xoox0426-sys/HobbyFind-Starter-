import { getCategoryImageUrl } from '@/constants/images';

export type CategoryId = 'sports' | 'intellectual' | 'art';

export type Category = {
  id: CategoryId;
  label: string;
  href: string;
  title: string;
  description: string;
  imageUrl: string;
};

export const CATEGORIES: Category[] = [
  {
    id: 'sports',
    label: '운동형',
    href: '/category/sports',
    title: '운동형 취미',
    description: '활동적이고 건강한 라이프스타일을 위한 취미 모음',
    imageUrl: getCategoryImageUrl('sports'),
  },
  {
    id: 'intellectual',
    label: '지능형',
    href: '/category/intellectual',
    title: '지능형 취미',
    description: '생각하고 배우며 성장할 수 있는 취미 모음',
    imageUrl: getCategoryImageUrl('intellectual'),
  },
  {
    id: 'art',
    label: '예술형',
    href: '/category/art',
    title: '예술형 취미',
    description: '창의력과 감성을 표현할 수 있는 취미 모음',
    imageUrl: getCategoryImageUrl('art'),
  },
];

export function getCategoryById(id: CategoryId): Category {
  const category = CATEGORIES.find((item) => item.id === id);
  if (!category) {
    throw new Error(`Unknown category: ${id}`);
  }
  return category;
}

export function getActiveCategoryFromPath(pathname: string): CategoryId | null {
  if (pathname.startsWith('/category/sports')) return 'sports';
  if (pathname.startsWith('/category/intellectual')) return 'intellectual';
  if (pathname.startsWith('/category/art')) return 'art';
  return null;
}
