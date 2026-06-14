const PICSUM_BASE = 'https://picsum.photos/id';
const THUMBNAIL_BASE = '/thumbnails/thumbnails';

export function buildPicsumUrl(id: number, width = 800, height = 600): string {
  return `${PICSUM_BASE}/${id}/${width}/${height}`;
}

export const CATEGORY_IMAGE_IDS = {
  sports: 338,
  intellectual: 24,
  art: 622,
} as const;

export const HOBBY_THUMBNAIL_PATHS = {
  jogging: 'running.jpg',
  yoga: 'yoga.jpg',
  swimming: 'swimming.jpg',
  cycling: 'cycling.jpg',
  climbing: 'climbing.jpg',
  dance: 'dance.jpg',
  reading: 'reading.jpg',
  puzzle: 'puzzle.jpg',
  chess: 'chess.jpg',
  programming: 'programming.jpg',
  'language-learning': 'foreign_language_learning.jpg',
  photography: 'photography.jpg',
  drawing: 'drawing.jpg',
  instrument: 'instrument_playing.jpg',
  cooking: 'cooking.jpg',
  calligraphy: 'calligraphy.jpg',
  pottery: 'pottery.jpg',
  gardening: 'gardening.jpg',
} as const;

export type CategoryImageId = keyof typeof CATEGORY_IMAGE_IDS;
export type HobbyImageId = keyof typeof HOBBY_THUMBNAIL_PATHS;

export function getCategoryImageUrl(categoryId: CategoryImageId): string {
  return buildPicsumUrl(CATEGORY_IMAGE_IDS[categoryId]);
}

export function getHobbyImageUrl(hobbyId: HobbyImageId): string {
  return `${THUMBNAIL_BASE}/${HOBBY_THUMBNAIL_PATHS[hobbyId]}`;
}
