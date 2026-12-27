/**
 * Batch cooking : consolide les ingrédients de plusieurs recettes planifiées
 * en une liste de courses unique, avec agrégation des quantités.
 */

export const MEAL_PLAN_STORAGE_KEY = 'cdm_meal_plan_v1';

const MEALS = ['lunch', 'dinner'];

export function dateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getMonday(date) {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  const day = (result.getDay() + 6) % 7;
  result.setDate(result.getDate() - day);
  return result;
}

export function getWeekDateKeys(monday) {
  const keys = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(d.getDate() + i);
    keys.push(dateKey(d));
  }
  return keys;
}

export function loadMealPlan() {
  try {
    const raw = localStorage.getItem(MEAL_PLAN_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export function extractWeekRecipeIds(plan, weekStart = getMonday(new Date())) {
  const days = getWeekDateKeys(getMonday(weekStart));
  const ids = [];
  for (const dayKey of days) {
    for (const meal of MEALS) {
      const recipeId = plan[`${dayKey}-${meal}`];
      if (recipeId) ids.push(recipeId);
    }
  }
  return ids;
}

export function extractAllRecipeIds(plan) {
  return Object.values(plan).filter(Boolean);
}

export function consolidateIngredients(recipeIds, recipes, options = {}) {
  const { targetServings = null } = options;
  const recipesById = new Map(recipes.map(r => [r.id, r]));
  const buckets = new Map();

  for (const recipeId of recipeIds) {
    const recipe = recipesById.get(recipeId);
    if (!recipe || !Array.isArray(recipe.ingredients)) continue;

    const base = Number(recipe.baseServings) || 1;
    const servings = targetServings ?? base;
    const ratio = servings / base;

    for (const ing of recipe.ingredients) {
      const name = String(ing.name || '').trim();
      if (!name) continue;

      const unit = String(ing.unit || '').trim();
      const category = ing.category || 'Épicerie';
      const numeric = typeof ing.amount === 'number' && isFinite(ing.amount);
      const amount = numeric ? round(ing.amount * ratio) : null;

      const key = `${name.toLowerCase()}|${unit.toLowerCase()}|${category}`;
      const existing = buckets.get(key);

      if (!existing) {
        buckets.set(key, {
          name,
          unit,
          category,
          amount,
          hasAmount: amount !== null,
          recipeTitles: new Set([recipe.title].filter(Boolean)),
        });
      } else {
        if (recipe.title) existing.recipeTitles.add(recipe.title);
        if (amount !== null) {
          if (existing.hasAmount) existing.amount = round(existing.amount + amount);
          else { existing.amount = amount; existing.hasAmount = true; }
        }
      }
    }
  }

  const now = Date.now();
  return Array.from(buckets.values()).map((b, idx) => ({
    id: `batch-${now}-${idx}`,
    name: b.name,
    amount: b.amount,
    unit: b.unit,
    category: b.category,
    recipeTitle: summarizeTitles(b.recipeTitles),
    completed: false,
  }));
}

function round(n) {
  return Math.round(n * 100) / 100;
}

function summarizeTitles(set) {
  const arr = Array.from(set);
  if (arr.length === 0) return 'Batch cooking';
  if (arr.length <= 3) return arr.join(', ');
  return `${arr.slice(0, 3).join(', ')} +${arr.length - 3}`;
}

const itemKey = (it) =>
  `${String(it.name || '').toLowerCase()}|${String(it.unit || '').toLowerCase()}|${it.category || 'Épicerie'}`;

export function mergeConsolidatedItems(existingItems, newItems) {
  const map = new Map();
  for (const item of existingItems) {
    map.set(itemKey(item), { ...item });
  }
  for (const item of newItems) {
    const k = itemKey(item);
    const prev = map.get(k);
    if (prev) {
      if (item.amount !== null && prev.amount !== null) {
        prev.amount = round(prev.amount + item.amount);
      } else if (item.amount !== null && prev.amount === null) {
        prev.amount = item.amount;
        prev.unit = item.unit || prev.unit;
      }
      if (item.recipeTitle && !String(prev.recipeTitle || '').includes(item.recipeTitle)) {
        prev.recipeTitle = prev.recipeTitle
          ? `${prev.recipeTitle}, ${item.recipeTitle}`
          : item.recipeTitle;
      }
    } else {
      map.set(k, { ...item });
    }
  }
  return Array.from(map.values());
}
