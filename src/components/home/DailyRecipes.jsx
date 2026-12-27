import React, { useMemo } from 'react';
import { Clock, ChefHat, ArrowRight } from 'lucide-react';
import { getDailyRecipes } from '../../utils/homeHelpers';

export function DailyRecipes({ recipes, onSelectRecipe, onNavigate }) {
  const daily = useMemo(() => getDailyRecipes(recipes, 3), [recipes]);

  if (daily.length === 0) return null;

  return (
    <section>
      <div className="flex items-center justify-between mb-3 px-1">
        <h2 className="text-xs font-bold uppercase tracking-wider text-stone-400">
          🌟 Recettes du jour
        </h2>
        <button
          onClick={() => onNavigate('explore')}
          className="text-xs font-bold text-brand-600 hover:underline flex items-center gap-1"
        >
          Tout voir
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      <div className="space-y-2">
        {daily.map((recipe) => {
          const totalTime = (recipe.prepTime || 0) + (recipe.cookTime || 0);
          return (
            <button
              key={recipe.id}
              onClick={() => onSelectRecipe(recipe)}
              className="w-full text-left flex items-center gap-3 bg-white rounded-2xl border border-stone-200/80 hover:border-brand-300 hover:shadow-md p-3 transition-all active:scale-[0.99] group"
            >
              {recipe.image && (
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  loading="lazy"
                  className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                />
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-[11px] text-stone-500 mb-0.5">
                  <span>{recipe.flag}</span>
                  <span>{recipe.country}</span>
                  <span>·</span>
                  <span>{recipe.category}</span>
                </div>
                <h3 className="font-bold text-stone-900 text-sm line-clamp-1 group-hover:text-brand-600 transition-colors">
                  {recipe.title}
                </h3>
                <div className="flex items-center gap-3 text-[11px] text-stone-500 mt-1">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {totalTime} min
                  </span>
                  <span className="flex items-center gap-1">
                    <ChefHat className="w-3 h-3" />
                    {recipe.difficulty}
                  </span>
                  {recipe.calories && (
                    <span>{recipe.calories} kcal</span>
                  )}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-stone-300 group-hover:text-brand-500 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
            </button>
          );
        })}
      </div>
    </section>
  );
}
