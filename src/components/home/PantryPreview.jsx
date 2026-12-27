import React, { useMemo } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { loadPantry } from '../../utils/pantryStorage';
import { matchRecipesWithPantry } from '../../utils/pantryMatcher';

export function PantryPreview({ recipes, onNavigate, onSelectRecipe }) {
  const pantry = useMemo(() => loadPantry() || [], []);

  const suggestions = useMemo(() => {
    if (pantry.length === 0) return [];
    return matchRecipesWithPantry(recipes, pantry)
      .filter(s => s.matchPercentage >= 60)
      .slice(0, 3);
  }, [recipes, pantry]);

  if (pantry.length === 0) {
    return (
      <section className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-5">
        <div className="flex items-start gap-3">
          <div className="rounded-2xl bg-amber-500/15 p-2.5">
            <Sparkles className="w-5 h-5 text-amber-700" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-stone-900 text-sm">
              Renseignez votre garde-manger
            </h3>
            <p className="text-xs text-stone-600 mt-0.5">
              Ajoutez vos ingrédients pour découvrir ce que vous pouvez cuisiner.
            </p>
            <button
              onClick={() => onNavigate('fridge')}
              className="mt-2 text-xs font-bold text-amber-700 hover:underline flex items-center gap-1"
            >
              Configurer mon frigo
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-5 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="rounded-2xl bg-emerald-500/15 p-2.5">
            <Sparkles className="w-5 h-5 text-emerald-700" />
          </div>
          <div>
            <h3 className="font-bold text-stone-900 text-sm sm:text-base">
              Avec ce que vous avez
            </h3>
            <p className="text-xs text-stone-600 mt-0.5">
              {suggestions.length > 0
                ? `${suggestions.length} recette${suggestions.length > 1 ? 's' : ''} réalisable${suggestions.length > 1 ? 's' : ''} dès maintenant`
                : 'Complétez votre garde-manger pour plus de suggestions'}
            </p>
          </div>
        </div>
        <button
          onClick={() => onNavigate('fridge')}
          className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1 whitespace-nowrap"
        >
          Voir tout
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {suggestions.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {suggestions.map(({ recipe, matchPercentage }) => (
            <button
              key={recipe.id}
              onClick={() => onSelectRecipe(recipe)}
              className="text-left rounded-2xl bg-white/80 hover:bg-white p-3 transition-colors shadow-xs group"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">{recipe.flag}</span>
                <span className="text-[10px] font-black text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded-full">
                  {matchPercentage}%
                </span>
              </div>
              <p className="text-xs font-bold text-stone-900 line-clamp-2 group-hover:text-emerald-700 transition-colors">
                {recipe.title}
              </p>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
