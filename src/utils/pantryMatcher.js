export function normalizeForPantry(text) {
  const base = (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .replace(/[^a-z0-9\s-]/g, '');

  if (base.length > 3 && (base.endsWith('s') || base.endsWith('x'))) {
    return base.slice(0, -1);
  }
  return base;
}

export function tokensMatch(a, b) {
  const na = normalizeForPantry(a);
  const nb = normalizeForPantry(b);
  if (!na || !nb) return false;
  return na === nb || na.includes(nb) || nb.includes(na);
}

export function matchRecipeWithPantry(recipe, selectedIngredients) {
  if (!selectedIngredients || selectedIngredients.length === 0) {
    return null;
  }

  let matchCount = 0;
  const matchedItems = [];
  const missingItems = [];

  recipe.ingredients.forEach(ing => {
    const isMatched = selectedIngredients.some(sel => tokensMatch(ing.name, sel));
    if (isMatched) {
      matchCount++;
      matchedItems.push(ing.name);
    } else {
      missingItems.push(ing.name);
    }
  });

  if (matchCount === 0) return null;

  const totalIngredients = recipe.ingredients.length;
  const matchPercentage = Math.round((matchCount / totalIngredients) * 100);

  return {
    recipe,
    matchCount,
    totalIngredients,
    matchPercentage,
    matchedItems,
    missingItems
  };
}

export function matchRecipesWithPantry(recipes, selectedIngredients) {
  return recipes
    .map(recipe => matchRecipeWithPantry(recipe, selectedIngredients))
    .filter(Boolean)
    .sort((a, b) => b.matchPercentage - a.matchPercentage || b.matchCount - a.matchCount);
}

export function categorizeByCoverage(scored) {
  const ready = [];
  const almost = [];
  const partial = [];
  for (const s of scored) {
    if (s.matchPercentage === 100) ready.push(s);
    else if (s.matchPercentage >= 60) almost.push(s);
    else partial.push(s);
  }
  return { ready, almost, partial };
}
