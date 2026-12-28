/**
 * Gamification : streaks (jours consécutifs), badges, statistiques.
 * 100% local, aucune donnée envoyée.
 */

export const GAMIFICATION_STORAGE_KEY = 'cdm_gamification_v1';

export const BADGES = [
  { id: 'first-cook', emoji: '🍳', label: 'Premier plat', desc: 'Vous avez cuisiné votre première recette.' },
  { id: 'five-cooks', emoji: '👨‍🍳', label: 'Apprenti chef', desc: '5 recettes cuisinées.' },
  { id: 'ten-cooks', emoji: '🏆', label: 'Chef confirmé', desc: '10 recettes cuisinées.' },
  { id: 'explorer-africa', emoji: '🌍', label: 'Saveurs d\'Afrique', desc: 'Une recette africaine cuisinée.' },
  { id: 'explorer-asia', emoji: '🥢', label: 'Saveurs d\'Asie', desc: 'Une recette asiatique cuisinée.' },
  { id: 'explorer-europe', emoji: '🍝', label: 'Saveurs d\'Europe', desc: 'Une recette européenne cuisinée.' },
  { id: 'explorer-americas', emoji: '🌮', label: 'Saveurs des Amériques', desc: 'Une recette du continent américain.' },
  { id: 'week-streak', emoji: '🔥', label: 'Semaine parfaite', desc: '7 jours consécutifs de cuisine.' },
  { id: 'month-streak', emoji: '🌟', label: 'Mois de feu', desc: '30 jours consécutifs de cuisine.' }
];

export function dateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function yesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return dateKey(d);
}

export function loadGamification() {
  try {
    const raw = localStorage.getItem(GAMIFICATION_STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return { ...defaultState(), ...parsed };
  } catch {
    return defaultState();
  }
}

export function defaultState() {
  return {
    streak: { current: 0, best: 0, lastCookDate: null },
    cookedRecipeIds: [],
    badgesUnlocked: []
  };
}

export function saveGamification(state) {
  try {
    localStorage.setItem(GAMIFICATION_STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Impossible de sauvegarder la gamification :', e);
  }
}

/**
 * Enregistre une recette cuisinée. Retourne { state, newBadges }.
 */
export function markRecipeCooked(recipe, currentState) {
  const state = {
    streak: { ...currentState.streak },
    cookedRecipeIds: [...currentState.cookedRecipeIds],
    badgesUnlocked: [...currentState.badgesUnlocked]
  };

  // Ajoute la recette (une seule fois par ID)
  const isNew = !state.cookedRecipeIds.includes(recipe.id);
  if (isNew) state.cookedRecipeIds.push(recipe.id);

  // Met à jour le streak
  const today = dateKey();
  const yest = yesterdayKey();
  if (state.streak.lastCookDate === today) {
    // Déjà cuisiné aujourd'hui → rien
  } else if (state.streak.lastCookDate === yest) {
    state.streak.current += 1;
  } else {
    state.streak.current = 1;
  }
  state.streak.lastCookDate = today;
  if (state.streak.current > state.streak.best) {
    state.streak.best = state.streak.current;
  }

  // Détecte les nouveaux badges
  const newBadges = [];
  const unlock = (id) => {
    if (!state.badgesUnlocked.includes(id)) {
      state.badgesUnlocked.push(id);
      const badge = BADGES.find(b => b.id === id);
      if (badge) newBadges.push(badge);
    }
  };

  const count = state.cookedRecipeIds.length;
  if (count >= 1) unlock('first-cook');
  if (count >= 5) unlock('five-cooks');
  if (count >= 10) unlock('ten-cooks');

  // Badges par continent (on a besoin du continent des recettes cuisinées)
  // Le continent est passé dans recipe.continent
  if (isNew && recipe.continent === 'Afrique') unlock('explorer-africa');
  if (isNew && recipe.continent === 'Asie') unlock('explorer-asia');
  if (isNew && recipe.continent === 'Europe') unlock('explorer-europe');
  if (isNew && (recipe.continent === 'Amériques' || recipe.continent === 'Amérique')) unlock('explorer-americas');

  if (state.streak.current >= 7) unlock('week-streak');
  if (state.streak.current >= 30) unlock('month-streak');

  return { state, newBadges };
}
