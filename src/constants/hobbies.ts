import { CategoryId } from '@/constants/categories';
import { getHobbyImageUrl, HobbyImageId } from '@/constants/images';

export type Hobby = {
  id: HobbyImageId;
  name: string;
  categoryId: CategoryId;
  categoryLabel: string;
  imageUrl: string;
};

export const HOBBIES: Hobby[] = [
  {
    id: 'jogging',
    name: '조깅/러닝',
    categoryId: 'sports',
    categoryLabel: '운동형',
    imageUrl: getHobbyImageUrl('jogging'),
  },
  {
    id: 'yoga',
    name: '요가',
    categoryId: 'sports',
    categoryLabel: '운동형',
    imageUrl: getHobbyImageUrl('yoga'),
  },
  {
    id: 'swimming',
    name: '수영',
    categoryId: 'sports',
    categoryLabel: '운동형',
    imageUrl: getHobbyImageUrl('swimming'),
  },
  {
    id: 'cycling',
    name: '자전거',
    categoryId: 'sports',
    categoryLabel: '운동형',
    imageUrl: getHobbyImageUrl('cycling'),
  },
  {
    id: 'climbing',
    name: '클라이밍',
    categoryId: 'sports',
    categoryLabel: '운동형',
    imageUrl: getHobbyImageUrl('climbing'),
  },
  {
    id: 'dance',
    name: '댄스',
    categoryId: 'sports',
    categoryLabel: '운동형',
    imageUrl: getHobbyImageUrl('dance'),
  },
  {
    id: 'reading',
    name: '독서',
    categoryId: 'intellectual',
    categoryLabel: '지능형',
    imageUrl: getHobbyImageUrl('reading'),
  },
  {
    id: 'puzzle',
    name: '퍼즐',
    categoryId: 'intellectual',
    categoryLabel: '지능형',
    imageUrl: getHobbyImageUrl('puzzle'),
  },
  {
    id: 'chess',
    name: '체스',
    categoryId: 'intellectual',
    categoryLabel: '지능형',
    imageUrl: getHobbyImageUrl('chess'),
  },
  {
    id: 'programming',
    name: '프로그래밍',
    categoryId: 'intellectual',
    categoryLabel: '지능형',
    imageUrl: getHobbyImageUrl('programming'),
  },
  {
    id: 'language-learning',
    name: '외국어 학습',
    categoryId: 'intellectual',
    categoryLabel: '지능형',
    imageUrl: getHobbyImageUrl('language-learning'),
  },
  {
    id: 'photography',
    name: '사진 촬영',
    categoryId: 'intellectual',
    categoryLabel: '지능형',
    imageUrl: getHobbyImageUrl('photography'),
  },
  {
    id: 'drawing',
    name: '그림 그리기',
    categoryId: 'art',
    categoryLabel: '예술형',
    imageUrl: getHobbyImageUrl('drawing'),
  },
  {
    id: 'instrument',
    name: '악기 연주',
    categoryId: 'art',
    categoryLabel: '예술형',
    imageUrl: getHobbyImageUrl('instrument'),
  },
  {
    id: 'cooking',
    name: '요리',
    categoryId: 'art',
    categoryLabel: '예술형',
    imageUrl: getHobbyImageUrl('cooking'),
  },
  {
    id: 'calligraphy',
    name: '서예',
    categoryId: 'art',
    categoryLabel: '예술형',
    imageUrl: getHobbyImageUrl('calligraphy'),
  },
  {
    id: 'pottery',
    name: '도자기 만들기',
    categoryId: 'art',
    categoryLabel: '예술형',
    imageUrl: getHobbyImageUrl('pottery'),
  },
  {
    id: 'gardening',
    name: '정원 가꾸기',
    categoryId: 'art',
    categoryLabel: '예술형',
    imageUrl: getHobbyImageUrl('gardening'),
  },
];

export function getHobbiesByCategory(categoryId: CategoryId): Hobby[] {
  return HOBBIES.filter((hobby) => hobby.categoryId === categoryId);
}
