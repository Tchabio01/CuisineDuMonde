/**
 * Helpers pour la page d'accueil : salutation contextuelle,
 * recettes du jour déterministes, stats depuis localStorage.
 */

export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 5) return { emoji: '🌙', title: 'Bonne nuit', sub: 'Envie d\'une collation ?' };
  if (hour < 11) return { emoji: '☀️', title: 'Bonjour', sub: 'Que cuisine-t-on ce matin ?' };
  if (hour < 14) return { emoji: '🍽️', title: 'Bon appétit', sub: 'On prépare le déjeuner ?' };
  if (hour < 18) return { emoji: '🌤️', title: 'Bel après-midi', sub: 'Une petite faim ?' };
  if (hour < 22) return { emoji: '🌆', title: 'Bonsoir', sub: 'Que cuisine-t-on ce soir ?' };
  return { emoji: '🌙', title: 'Bonne soirée', sub: 'Envie d\'une douceur ?' };
}

export function getTodayLabel() {
  return new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  }).format(new Date());
}

// PRNG déterministe basé sur la date (mulberry32)
function seededRandom(seed) {
  let t = seed;
  return function () {
    t += 0x6D2B79F5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function getDailyRecipes(recipes, count = 3) {
  if (!recipes || recipes.length === 0) return [];
  const today = new Date();
  const seed =
    today.getFullYear() * 10000 +
    (today.getMonth() + 1) * 100 +
    today.getDate();
  const rng = seededRandom(seed);
  const indices = new Set();
  const maxAttempts = recipes.length * 3;
  let attempts = 0;
  while (indices.size < Math.min(count, recipes.length) && attempts < maxAttempts) {
    indices.add(Math.floor(rng() * recipes.length));
    attempts++;
  }
  return Array.from(indices).map(i => recipes[i]).filter(Boolean);
}

export function readStorageCount(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed.length;
    if (typeof parsed === 'object' && parsed !== null) {
      return Object.values(parsed).filter(Boolean).length;
    }
    return 0;
  } catch {
    return 0;
  }
}
