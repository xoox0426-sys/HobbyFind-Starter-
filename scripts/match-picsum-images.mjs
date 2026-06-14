const hobbies = {
  jogging: ['run', 'jog', 'runner', 'marathon', 'trail run', 'sprint', 'running'],
  yoga: ['yoga', 'meditation', 'asana', 'stretch', 'pilates'],
  swimming: ['swim', 'pool', 'swimmer', 'swimming'],
  cycling: ['cycl', 'bike', 'bicycle', 'cycling'],
  climbing: ['climb', 'boulder', 'rock climb', 'mountaineer', 'climbing'],
  dance: ['dance', 'ballet', 'dancer', 'dancing'],
  reading: ['read', 'book', 'library', 'bookshelf', 'novel', 'reading'],
  puzzle: ['puzzle', 'jigsaw'],
  chess: ['chess', 'checkmate', 'chessboard'],
  programming: ['code', 'coding', 'laptop', 'developer', 'programming', 'computer'],
  'language-learning': ['language', 'dictionary', 'translate', 'learn', 'study'],
  photography: ['camera', 'photography', 'photographer', 'lens'],
  drawing: ['draw', 'sketch', 'painting', 'canvas', 'watercolor', 'illustration', 'paint'],
  instrument: ['guitar', 'piano', 'violin', 'music', 'drum', 'instrument', 'concert'],
  cooking: ['cook', 'kitchen', 'chef', 'food', 'baking', 'recipe', 'meal'],
  calligraphy: ['calligraphy', 'handwriting', 'pen', 'lettering', 'write', 'writing'],
  pottery: ['pottery', 'ceramic', 'clay', 'wheel'],
  gardening: ['garden', 'gardening', 'plant', 'greenhouse', 'flowers', 'flower'],
  sports: ['sport', 'fitness', 'gym', 'workout', 'athlete', 'exercise', 'training'],
  intellectual: ['study', 'library', 'books', 'learning', 'education', 'research', 'desk'],
  art: ['art', 'artist', 'creative', 'gallery', 'sculpture', 'craft', 'museum'],
};

async function fetchAll() {
  const all = [];
  for (let page = 1; page <= 35; page += 1) {
    const res = await fetch(
      `https://picsum.photos/v2/list?page=${page}&limit=100`,
    );
    if (!res.ok) break;
    const data = await res.json();
    if (!data.length) break;
    all.push(...data);
  }
  return all;
}

function getPhotoSlug(url) {
  return url.split('/photos/')[1]?.split('?')[0] ?? '';
}

async function getUnsplashMeta(slug) {
  const res = await fetch(`https://unsplash.com/napi/photos/${slug}`, {
    headers: { 'User-Agent': 'Mozilla/5.0' },
  });

  if (!res.ok) return '';

  const data = await res.json();
  const tags = (data.tags ?? []).map((tag) => tag.title).join(' ');
  return `${data.alt_description ?? ''} ${data.description ?? ''} ${tags}`.toLowerCase();
}

function scoreMeta(meta, keywords) {
  return keywords.reduce((score, keyword) => {
    return meta.includes(keyword) ? score + 1 : score;
  }, 0);
}

const all = await fetchAll();
console.log(`Total images: ${all.length}`);

const catalog = [];

for (const [index, img] of all.entries()) {
  const slug = getPhotoSlug(img.url);
  const meta = await getUnsplashMeta(slug);

  catalog.push({
    id: Number(img.id),
    meta,
    url: img.url,
  });

  if ((index + 1) % 100 === 0) {
    console.log(`Fetched meta ${index + 1}/${all.length}`);
  }

  await new Promise((resolve) => setTimeout(resolve, 80));
}

const usedIds = new Set();
const suggested = {};

for (const [key, keywords] of Object.entries(hobbies)) {
  const ranked = catalog
    .map((item) => ({
      ...item,
      score: scoreMeta(item.meta, keywords),
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.id - b.id);

  const best = ranked.find((item) => !usedIds.has(item.id)) ?? ranked[0];

  if (best) {
    usedIds.add(best.id);
    suggested[key] = {
      id: best.id,
      score: best.score,
      meta: best.meta.slice(0, 120),
    };
    console.log(`${key}: ${best.id} score=${best.score} ${best.meta.slice(0, 100)}`);
  } else {
    console.log(`${key}: NONE`);
  }
}

console.log('\nSuggested IDs:');
console.log(
  JSON.stringify(
    Object.fromEntries(
      Object.entries(suggested).map(([key, value]) => [key, value.id]),
    ),
    null,
    2,
  ),
);
